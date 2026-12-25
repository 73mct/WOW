import "./styles.css";
import { CandlestickSeries, ColorType, CrosshairMode, PriceScaleMode, createChart, type IChartApi, type ISeriesApi, type Time } from "lightweight-charts";
import { DrawingManager, type Drawing, type DrawingKind, type DrawingStyle, type MagnetMode } from "lightweight-charts-drawing";
type LineStyle = DrawingStyle["lineStyle"];
import {
  generateSampleXauusd,
  loadBarsFromIdb,
  mergeBars,
  parseCsvFile,
  resampleBars,
  saveBarsToIdb,
  TIMEFRAMES,
  type Bar,
  type TimeframeId,
} from "./core/csv-engine";
import { DEFAULT_INDICATORS, XtradinIndicatorsPrimitive, type IndicatorState } from "./core/indicators-primitive";
import { formatNyShort, getNyParts, nextSessionOpenUtc } from "./core/ny-dst";
import { TradingEngine, formatDur } from "./core/trading-engine";

type ThemeId = "openmarket" | "tv-dark" | "tv-light";
type StyleTemplate = { id: string; name: string; kind: DrawingKind; style: Partial<DrawingStyle> };

const THEMES: Record<ThemeId, { bg: string; text: string; grid: string; border: string; up: string; down: string; bodyClass: string }> = {
  openmarket: { bg: "#000000", text: "#848b99", grid: "rgba(255,255,255,0.03)", border: "rgba(255,255,255,0.08)", up: "#d9dde5", down: "#d97757", bodyClass: "" },
  "tv-dark": { bg: "#131722", text: "#787b86", grid: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.1)", up: "#089981", down: "#f23645", bodyClass: "theme-tv-dark" },
  "tv-light": { bg: "#e9ecf1", text: "#5d6270", grid: "rgba(0,0,0,0.05)", border: "rgba(0,0,0,0.12)", up: "#131722", down: "#5d6270", bodyClass: "theme-tv-light" },
};

const SWATCHES = ["#ffffff", "#d9dde5", "#787b86", "#2962ff", "#00c896", "#089981", "#f59e0b", "#f23645", "#ff416c", "#ab47bc", "#00bcd4"];

const TOOL_ICONS: { kind: DrawingKind | null; label: string; svg: string }[] = [
  { kind: null, label: "Cursor", svg: `<path d="M4 4l7 16 2.5-6.5L20 11z"/>` },
  { kind: "trend-line", label: "Trendline", svg: `<line x1="4" y1="19" x2="20" y2="5"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="5" r="2"/>` },
  { kind: "ray", label: "Ray", svg: `<line x1="5" y1="18" x2="21" y2="4"/><circle cx="5" cy="18" r="2"/>` },
  { kind: "extended-line", label: "Extended", svg: `<line x1="2" y1="20" x2="22" y2="4"/>` },
  { kind: "horizontal-line", label: "H-Line", svg: `<line x1="3" y1="12" x2="21" y2="12"/><circle cx="12" cy="12" r="2"/>` },
  { kind: "vertical-line", label: "V-Line", svg: `<line x1="12" y1="3" x2="12" y2="21"/><circle cx="12" cy="12" r="2"/>` },
  { kind: "rectangle", label: "Box", svg: `<rect x="4" y="6" width="16" height="12" rx="1"/>` },
  { kind: "fib-retracement", label: "Fib", svg: `<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>` },
  { kind: "parallel-channel", label: "Channel", svg: `<line x1="3" y1="15" x2="19" y2="5"/><line x1="5" y1="19" x2="21" y2="9"/>` },
  { kind: "long-position", label: "Long", svg: `<rect x="4" y="5" width="16" height="7"/><rect x="4" y="12" width="16" height="7"/><line x1="3" y1="12" x2="21" y2="12"/>` },
  { kind: "short-position", label: "Short", svg: `<rect x="4" y="5" width="16" height="7"/><rect x="4" y="12" width="16" height="7"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 15v2"/>` },
  { kind: "price-range", label: "Range", svg: `<line x1="12" y1="4" x2="12" y2="20"/><path d="M8 8l4-4 4 4M8 16l4 4 4-4"/>` },
  { kind: "text", label: "Text", svg: `<path d="M5 6h14M12 6v13M9 19h6"/>` },
  { kind: "path", label: "Path", svg: `<path d="M3 17l5-8 5 6 8-10"/>` },
  { kind: "brush", label: "Brush", svg: `<path d="M4 20c3-1 6-6 9-9l4-4 3 3-4 4c-3 3-8 6-12 6z"/>` },
];

// ── State ──
const broker = new TradingEngine();
let theme: ThemeId = (localStorage.getItem("xtradin:theme") as ThemeId) || "openmarket";
let spread = Number(localStorage.getItem("xtradin:spread") ?? "0.20");
let qty = Number(localStorage.getItem("xtradin:qty") ?? "1");
let magnetMode: MagnetMode = (localStorage.getItem("xtradin:magnet") as MagnetMode) || "weak";
let stayInDraw = localStorage.getItem("xtradin:stay") === "1";
let logScale = false;
let drawingsVisible = true;
let indicators: IndicatorState = (() => {
  try {
    const raw = localStorage.getItem("xtradin:ind");
    return raw ? { ...DEFAULT_INDICATORS, ...JSON.parse(raw) } : { ...DEFAULT_INDICATORS };
  } catch {
    return { ...DEFAULT_INDICATORS };
  }
})();
let templates: StyleTemplate[] = (() => {
  try {
    const raw = localStorage.getItem("xtradin:tpl");
    return raw ? (JSON.parse(raw) as StyleTemplate[]) : [];
  } catch {
    return [];
  }
})();

let baseBars: Bar[] = [];
let bars: Bar[] = [];
let tf: TimeframeId = "5m";
let replayCount = 0;
let playing = false;
let playTimer: number | null = null;
let speedMs = 450;
let selectedId: string | null = null;
let undoStack: Drawing[][] = [];
let redoStack: Drawing[][] = [];
let railCollapsed = false;

let chart: IChartApi;
let series: ISeriesApi<"Candlestick">;
let dm: DrawingManager;
let indPrimitive: XtradinIndicatorsPrimitive;

// ── Build DOM Shell ──
const app = document.getElementById("app")!;
app.innerHTML = `
  <div class="shell">
    <header class="topbar">
      <div class="sym-group">
        <span class="sym-name">XAUUSDm</span>
        <span class="quotes">
          <span class="q-bid" id="q-bid">--</span>
          <span class="q-spread" id="q-spread">${spread.toFixed(2)}</span>
          <span class="q-ask" id="q-ask">--</span>
        </span>
      </div>
      <div class="top-actions">
        <button class="icon-circle" id="btn-undo" title="Undo">↩</button>
        <button class="icon-circle" id="btn-redo" title="Redo">↪</button>
        <button class="icon-circle" id="btn-upload" title="Add Exness CSV month">＋</button>
      </div>
    </header>

    <main class="chart-wrap">
      <div id="chart"></div>

      <div class="draw-rail" id="draw-rail">
        <button class="rail-tool rail-toggle" id="rail-toggle" title="Tools">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="18" r="1.2"/></svg>
        </button>
        <div class="rail-sep"></div>
        ${TOOL_ICONS.map(
          (t) => `<button class="rail-tool" data-tool="${t.kind ?? ""}" title="${t.label}">
            <svg viewBox="0 0 24 24">${t.svg}</svg>
          </button>`
        ).join("")}
      </div>

      <div class="sel-bar is-hidden" id="sel-bar">
        <span class="sel-rr" id="sel-rr"></span>
        <button class="pill-btn is-green" id="btn-lmt">LMT</button>
        <button class="pill-btn" id="btn-mkt">MKT</button>
        <button class="pill-btn" id="btn-style">Style</button>
        <button class="pill-btn" id="btn-lock">Lock</button>
        <button class="pill-btn is-red" id="btn-del">Del</button>
      </div>

      <div class="toast" id="toast"></div>
    </main>

    <div class="replay-strip">
      <button class="r-btn" id="r-back" title="Step back">◀</button>
      <button class="r-btn" id="r-play" title="Play / Pause">▶</button>
      <button class="r-btn" id="r-fwd" title="Step forward">▶|</button>
      <button class="r-btn" id="r-speed">1x</button>
      <button class="r-btn" id="r-sess">Sess ▾</button>
      <span style="font-size:10.5px;color:var(--muted);margin-left:4px;font-variant-numeric:tabular-nums" id="r-time">--</span>
    </div>

    <div class="tf-strip" id="tf-strip">
      ${TIMEFRAMES.map((t) => `<button class="tf-pill${t.id === tf ? " is-active" : ""}" data-tf="${t.id}">${t.label}</button>`).join("")}
    </div>

    <nav class="bottom-nav">
      <button class="nav-btn is-active" data-nav="chart">
        <svg viewBox="0 0 24 24"><path d="M4 18l5-6 4 3 7-9"/></svg>
        <span>Chart</span>
      </button>
      <button class="nav-btn" data-nav="indicators">
        <svg viewBox="0 0 24 24"><path d="M6 19v-7M12 19V5M18 19v-4"/></svg>
        <span>Indicators</span>
      </button>
      <button class="nav-btn" data-nav="journal">
        <svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg>
        <span>Journal</span>
      </button>
      <button class="nav-btn" data-nav="data">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>
        <span>Settings</span>
      </button>
    </nav>
  </div>

  <div class="sess-pop is-hidden" id="sess-pop">
    <button class="sess-item" data-sess="weekly">Weekly Open <span>Sun 18:00 NY</span></button>
    <button class="sess-item" data-sess="daily">Daily Open <span>18:00 NY</span></button>
    <button class="sess-item" data-sess="asia">Asia Open <span>20:00 NY</span></button>
    <button class="sess-item" data-sess="london">London Open <span>02:00 NY</span></button>
    <button class="sess-item" data-sess="ny">New York Open <span>08:00 NY</span></button>
  </div>

  <div class="sheet-backdrop is-hidden" id="sheet-backdrop">
    <div class="sheet">
      <div class="sheet-head">
        <span id="sheet-title"></span>
        <button class="icon-circle" id="sheet-close">×</button>
      </div>
      <div class="sheet-body" id="sheet-body"></div>
    </div>
  </div>

  <input type="file" id="csv-input" accept=".csv,.txt" style="display:none" />
`;

// ── Helpers ──
let toastTimer: number | null = null;
function showToast(msg: string, ms = 2200) {
  const el = document.getElementById("toast")!;
  el.textContent = msg;
  el.classList.add("is-show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-show"), ms);
}
const saveInd = () => localStorage.setItem("xtradin:ind", JSON.stringify(indicators));
const saveTpl = () => localStorage.setItem("xtradin:tpl", JSON.stringify(templates));
const curBar = (): Bar | null => (bars.length && replayCount > 0 ? bars[Math.min(bars.length - 1, replayCount - 1)] : null);

function applyTheme(t: ThemeId) {
  theme = t;
  localStorage.setItem("xtradin:theme", t);
  const cfg = THEMES[t];
  document.body.className = cfg.bodyClass;
  if (chart && series) {
    chart.applyOptions({
      layout: { background: { type: ColorType.Solid, color: cfg.bg }, textColor: cfg.text },
      grid: { vertLines: { color: cfg.grid }, horzLines: { color: cfg.grid } },
      rightPriceScale: { borderColor: cfg.border },
      timeScale: { borderColor: cfg.border },
    });
    series.applyOptions({ upColor: cfg.up, downColor: cfg.down, wickUpColor: cfg.up, wickDownColor: cfg.down, borderVisible: false });
  }
}

function updateHeaderAndSel() {
  const b = curBar();
  if (!b) return;
  const bid = b.close - spread * 0.5;
  const ask = b.close + spread * 0.5;
  document.getElementById("q-bid")!.textContent = bid.toFixed(2);
  document.getElementById("q-ask")!.textContent = ask.toFixed(2);
  document.getElementById("q-spread")!.textContent = spread.toFixed(2);
  document.getElementById("r-time")!.textContent = formatNyShort(b.time);

  const barEl = document.getElementById("sel-bar")!;
  const rrEl = document.getElementById("sel-rr")!;
  const lmtBtn = document.getElementById("btn-lmt")!;
  const mktBtn = document.getElementById("btn-mkt")!;
  const lockBtn = document.getElementById("btn-lock")!;
  const d = selectedId ? dm.get(selectedId) : undefined;
  if (!d) {
    barEl.classList.add("is-hidden");
    return;
  }
  barEl.classList.remove("is-hidden");
  lockBtn.textContent = d.locked ? "Unlock" : "Lock";
  const isPos = d.kind === "long-position" || d.kind === "short-position";
  lmtBtn.style.display = isPos ? "inline-flex" : "none";
  mktBtn.style.display = isPos ? "inline-flex" : "none";
  rrEl.style.display = isPos ? "inline" : "none";
  if (isPos) {
    const isLong = d.kind === "long-position";
    const entry = d.points[0]?.price ?? b.close;
    const stop = Math.max(0.01, Math.abs(d.style.stopLevel ?? 3.5));
    const profit = Math.max(0.01, Math.abs(d.style.profitLevel ?? 10.5));
    const livePrice = isLong ? bid : ask;
    const liveRR = isLong ? (livePrice - entry) / stop : (entry - livePrice) / stop;
    rrEl.textContent = `${liveRR >= 0 ? "+" : ""}${liveRR.toFixed(2)}R / ${(profit / stop).toFixed(1)}R`;
    rrEl.className = `sel-rr ${liveRR >= 0 ? "is-pos" : "is-neg"}`;
  }
}

function renderVisibleBars() {
  const slice = bars.slice(0, Math.max(1, replayCount));
  series.setData(slice.map((b) => ({ time: b.time as Time, open: b.open, high: b.high, low: b.low, close: b.close })));
  indPrimitive.setData(slice, indicators);
  updateHeaderAndSel();
}

function idxAtOrBefore(sec: number): number {
  let lo = 0;
  let hi = bars.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (bars[mid].time <= sec) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function applyBaseBars(next: Bar[], preserveCursor: boolean) {
  const prevT = preserveCursor && curBar() ? curBar()!.time : null;
  baseBars = next;
  bars = resampleBars(baseBars, tf);
  replayCount = prevT !== null && bars.length > 0 ? Math.min(bars.length, idxAtOrBefore(prevT) + 1) : Math.max(1, Math.round(bars.length * 0.45));
  renderVisibleBars();
  if (!preserveCursor) chart.timeScale().scrollToRealTime();
}

// ── Init Chart & DrawingManager ──
const chartEl = document.getElementById("chart")!;
const initTheme = THEMES[theme];
document.body.className = initTheme.bodyClass;

const pad2 = (n: number) => String(n).padStart(2, "0");
chart = createChart(chartEl, {
  layout: {
    background: { type: ColorType.Solid, color: initTheme.bg },
    textColor: initTheme.text,
    fontSize: 10,
    attributionLogo: false,
  },
  localization: {
    timeFormatter: (time: Time) => formatNyShort(Number(time)),
  },
  grid: { vertLines: { color: initTheme.grid }, horzLines: { color: initTheme.grid } },
  crosshair: { mode: CrosshairMode.Normal },
  rightPriceScale: { borderColor: initTheme.border },
  timeScale: {
    borderColor: initTheme.border,
    timeVisible: true,
    secondsVisible: false,
    rightOffset: 10,
    tickMarkFormatter: (time: Time) => {
      const p = getNyParts(Number(time));
      return p.hour === 0 && p.minute === 0 ? `${pad2(p.month + 1)}-${pad2(p.day)}` : `${pad2(p.hour)}:${pad2(p.minute)}`;
    },
  },
  handleScale: { pinch: true, axisPressedMouseMove: true },
  handleScroll: { pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: true },
});

series = chart.addSeries(CandlestickSeries, {
  upColor: initTheme.up,
  downColor: initTheme.down,
  wickUpColor: initTheme.up,
  wickDownColor: initTheme.down,
  borderVisible: false,
});

indPrimitive = new XtradinIndicatorsPrimitive();
series.attachPrimitive(indPrimitive);

dm = new DrawingManager(chart, series, {
  touchHitTolerance: 18,
  magnet: magnetMode,
  stayInDrawingMode: stayInDraw,
});

const pushUndo = () => {
  undoStack.push(dm.drawings().map((d) => structuredClone(d)));
  if (undoStack.length > 40) undoStack.shift();
  redoStack = [];
};

dm.on("selection", (id) => { selectedId = typeof id === "string" ? id : null; updateHeaderAndSel(); });
dm.on("tool", (kind) => {
  document.querySelectorAll<HTMLElement>(".rail-tool[data-tool]").forEach((el) => {
    el.classList.toggle("is-active", (el.dataset.tool || null) === kind);
  });
});
dm.on("add", () => pushUndo());
dm.on("update", () => updateHeaderAndSel());
dm.on("remove", () => { selectedId = null; updateHeaderAndSel(); });

new ResizeObserver(() => {
  chart.applyOptions({ width: chartEl.clientWidth, height: chartEl.clientHeight });
}).observe(chartEl);

// ── Wire Drawing Rail ──
document.getElementById("rail-toggle")!.onclick = () => {
  railCollapsed = !railCollapsed;
  document.getElementById("draw-rail")!.classList.toggle("is-collapsed", railCollapsed);
};
document.querySelectorAll<HTMLElement>(".rail-tool[data-tool]").forEach((btn) => {
  btn.onclick = () => dm.setTool((btn.dataset.tool || null) as DrawingKind | null);
});
document.querySelector('.rail-tool[data-tool=""]')?.classList.add("is-active");

document.getElementById("btn-undo")!.onclick = () => {
  const prev = undoStack.pop();
  if (!prev) return;
  redoStack.push(dm.drawings().map((d) => structuredClone(d)));
  for (const d of [...dm.drawings()]) dm.remove(d.id);
  for (const d of prev) dm.add(d);
};
document.getElementById("btn-redo")!.onclick = () => {
  const next = redoStack.pop();
  if (!next) return;
  undoStack.push(dm.drawings().map((d) => structuredClone(d)));
  for (const d of [...dm.drawings()]) dm.remove(d.id);
  for (const d of next) dm.add(d);
};

// ── Selected Drawing Actions ──
function placeOrder(orderType: "limit" | "market") {
  const b = curBar();
  const d = selectedId ? dm.get(selectedId) : undefined;
  if (!b || !d || (d.kind !== "long-position" && d.kind !== "short-position")) return;
  const isLong = d.kind === "long-position";
  const entry = orderType === "market" ? b.close : (d.points[0]?.price ?? b.close);
  const stop = Math.max(0.01, Math.abs(d.style.stopLevel ?? 3.5));
  const profit = Math.max(0.01, Math.abs(d.style.profitLevel ?? 10.5));
  broker.placeOrder({
    side: isLong ? "long" : "short",
    orderType,
    qty,
    entryPrice: entry,
    stopLoss: isLong ? entry - stop : entry + stop,
    takeProfit: isLong ? entry + profit : entry - profit,
    currentTime: b.time,
    currentMid: b.close,
    spread,
  });
  showToast(`${orderType.toUpperCase()} ${isLong ? "LONG" : "SHORT"} placed`);
}
document.getElementById("btn-lmt")!.onclick = () => placeOrder("limit");
document.getElementById("btn-mkt")!.onclick = () => placeOrder("market");
document.getElementById("btn-lock")!.onclick = () => {
  const d = selectedId ? dm.get(selectedId) : undefined;
  if (!d) return;
  dm.update({ ...d, locked: !d.locked });
  updateHeaderAndSel();
};
document.getElementById("btn-del")!.onclick = () => {
  if (!selectedId) return;
  pushUndo();
  dm.remove(selectedId);
};
document.getElementById("btn-style")!.onclick = () => openDrawingSettingsSheet();

// ── Replay Controls ──
function stopPlay() {
  playing = false;
  if (playTimer) clearInterval(playTimer);
  playTimer = null;
  document.getElementById("r-play")!.textContent = "▶";
  document.getElementById("r-play")!.classList.remove("is-active");
}
function stepForward() {
  if (replayCount >= bars.length) {
    stopPlay();
    showToast("End of imported data — add next month CSV");
    return;
  }
  replayCount++;
  broker.onBar(bars[replayCount - 1], spread);
  renderVisibleBars();
}
document.getElementById("r-fwd")!.onclick = stepForward;
document.getElementById("r-back")!.onclick = () => {
  if (replayCount <= 2) return;
  replayCount--;
  renderVisibleBars();
};
document.getElementById("r-play")!.onclick = () => {
  if (playing) return stopPlay();
  playing = true;
  document.getElementById("r-play")!.textContent = "❚❚";
  document.getElementById("r-play")!.classList.add("is-active");
  playTimer = window.setInterval(stepForward, speedMs);
};
const speeds = [{ label: "0.5x", ms: 900 }, { label: "1x", ms: 450 }, { label: "2x", ms: 220 }, { label: "5x", ms: 90 }];
let spIdx = 1;
document.getElementById("r-speed")!.onclick = () => {
  spIdx = (spIdx + 1) % speeds.length;
  speedMs = speeds[spIdx].ms;
  document.getElementById("r-speed")!.textContent = speeds[spIdx].label;
  if (playing) { stopPlay(); document.getElementById("r-play")!.click(); }
};
const sessPop = document.getElementById("sess-pop")!;
document.getElementById("r-sess")!.onclick = () => sessPop.classList.toggle("is-hidden");
sessPop.querySelectorAll<HTMLElement>(".sess-item").forEach((item) => {
  item.onclick = () => {
    sessPop.classList.add("is-hidden");
    const b = curBar();
    if (!b) return;
    const target = nextSessionOpenUtc(b.time, item.dataset.sess as "weekly" | "daily" | "asia" | "london" | "ny");
    const idx = idxAtOrBefore(target);
    for (let i = replayCount; i <= idx && i < bars.length; i++) broker.onBar(bars[i], spread);
    replayCount = Math.min(bars.length, idx + 1);
    renderVisibleBars();
    chart.timeScale().scrollToRealTime();
  };
});

// ── Timeframes ──
document.querySelectorAll<HTMLElement>(".tf-pill").forEach((btn) => {
  btn.onclick = () => {
    const nextTf = btn.dataset.tf as TimeframeId;
    if (nextTf === tf) return;
    const prevT = curBar()?.time;
    tf = nextTf;
    document.querySelectorAll(".tf-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
    bars = resampleBars(baseBars, tf);
    replayCount = prevT ? Math.min(bars.length, idxAtOrBefore(prevT) + 1) : Math.max(1, Math.round(bars.length * 0.45));
    renderVisibleBars();
    chart.timeScale().scrollToRealTime();
  };
});

// ── CSV Import ──
const csvInput = document.getElementById("csv-input") as HTMLInputElement;
document.getElementById("btn-upload")!.onclick = () => csvInput.click();
csvInput.onchange = async () => {
  const file = csvInput.files?.[0];
  csvInput.value = "";
  if (!file) return;
  showToast("Importing Exness CSV…", 10000);
  const incoming = await parseCsvFile(file, (pct) => showToast(`Parsing CSV… ${pct}%`, 10000));
  if (!incoming.length) return showToast("No valid Exness tick or OHLC rows found.");
  const merged = mergeBars(baseBars, incoming);
  await saveBarsToIdb(merged);
  applyBaseBars(merged, true);
  showToast(`Merged ${incoming.length.toLocaleString()} bars · Kept replay candle`);
};

// ── Sheets ──
const backdrop = document.getElementById("sheet-backdrop")!;
const sheetTitle = document.getElementById("sheet-title")!;
const sheetBody = document.getElementById("sheet-body")!;
const closeSheet = () => {
  backdrop.classList.add("is-hidden");
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("is-active", (b as HTMLElement).dataset.nav === "chart"));
};
document.getElementById("sheet-close")!.onclick = closeSheet;
backdrop.onclick = (e) => { if (e.target === backdrop) closeSheet(); };

// ── Full OpenTrader Drawing Settings & Templates Sheet ──
function openDrawingSettingsSheet() {
  const d = selectedId ? dm.get(selectedId) : undefined;
  if (!d) return;
  const st = d.style;
  const isPos = d.kind === "long-position" || d.kind === "short-position";
  const patch = (p: Partial<DrawingStyle>) => {
    const cur = dm.get(d.id);
    if (!cur) return;
    dm.update({ ...cur, style: { ...cur.style, ...p } });
  };

  sheetTitle.textContent = `Drawing Settings · ${d.kind}`;
  const kindTpls = templates.filter((t) => t.kind === d.kind);
  sheetBody.innerHTML = `
    <div class="color-grid">
      ${SWATCHES.map((c) => `<button class="color-dot${st.color === c ? " is-active" : ""}" data-sw="${c}" style="background:${c}"></button>`).join("")}
      <input type="color" class="color-inp" id="ds-color" value="${st.color?.startsWith("#") ? st.color : "#2962ff"}" />
    </div>
    <div class="set-row">
      <label>Width (${st.width ?? 1}px)</label>
      <input type="range" id="ds-width" min="1" max="6" step="0.5" value="${st.width ?? 1.5}" />
    </div>
    <div class="set-row">
      <label>Line Style</label>
      <div style="display:flex;gap:6px">
        ${(["solid", "dashed", "dotted"] as LineStyle[]).map((ls) => `<button class="r-btn${st.lineStyle === ls ? " is-active" : ""}" data-ls="${ls}">${ls}</button>`).join("")}
      </div>
    </div>
    <div class="set-row">
      <label>Fill Opacity (${100 - (st.transparency ?? 85)}%)</label>
      <input type="range" id="ds-transp" min="0" max="100" step="5" value="${100 - (st.transparency ?? 85)}" />
    </div>
    <label class="row-toggle"><span>Fill Background</span><input type="checkbox" id="ds-fill" ${st.fillBackground !== false ? "checked" : ""} /></label>
    <div class="set-row"><label>Extend</label>
      <div style="display:flex;gap:6px">
        <button class="r-btn${st.extendLeft ? " is-active" : ""}" id="ds-ext-l">Left</button>
        <button class="r-btn${st.extendRight ? " is-active" : ""}" id="ds-ext-r">Right</button>
      </div>
    </div>
    <div style="font-size:11px;color:var(--muted);margin-top:4px">Text Label</div>
    <input type="text" class="set-input" id="ds-text" placeholder="Add custom text…" value="${st.text ?? ""}" />
    <div class="set-row">
      <label>Text Size (${st.fontSize ?? 12}px)</label>
      <input type="range" id="ds-fsize" min="9" max="28" value="${st.fontSize ?? 12}" />
    </div>
    <div class="set-row">
      <label>Text Color &amp; Style</label>
      <div style="display:flex;gap:6px;align-items:center">
        <input type="color" class="color-inp" id="ds-tcol" value="${st.textColor?.startsWith("#") ? st.textColor : "#ffffff"}" />
        <button class="r-btn${st.bold ? " is-active" : ""}" id="ds-bold"><b>B</b></button>
        <button class="r-btn${st.italic ? " is-active" : ""}" id="ds-italic"><i>I</i></button>
      </div>
    </div>
    <div class="set-row">
      <label>Align</label>
      <div style="display:flex;gap:4px">
        ${(["left", "center", "right"] as const).map((a) => `<button class="r-btn${st.horzLabelsAlign === a ? " is-active" : ""}" data-ha="${a}">${a[0].toUpperCase()}</button>`).join("")}
        ${(["top", "middle", "bottom"] as const).map((a) => `<button class="r-btn${st.vertLabelsAlign === a ? " is-active" : ""}" data-va="${a}">${a[0].toUpperCase()}</button>`).join("")}
      </div>
    </div>
    ${isPos ? `
      <div class="set-row"><label>Target Color</label><input type="color" class="color-inp" id="ds-tpcol" value="${st.targetColor ?? "#089981"}" /></div>
      <div class="set-row"><label>Stop Color</label><input type="color" class="color-inp" id="ds-slcol" value="${st.stopColor ?? "#f23645"}" /></div>
    ` : ""}
    <div style="font-size:11px;color:var(--muted);margin-top:6px">Templates</div>
    <div style="display:flex;gap:6px">
      <input type="text" class="set-input" id="ds-tpl-name" placeholder="Template name…" />
      <button class="r-btn is-active" id="ds-tpl-save">Save</button>
    </div>
    ${kindTpls.map((t) => `<div class="tpl-row"><span>${t.name}</span><div style="display:flex;gap:6px"><button class="pill-btn" data-tpl-apply="${t.id}">Apply</button><button class="pill-btn is-red" data-tpl-del="${t.id}">×</button></div></div>`).join("")}
  `;

  sheetBody.querySelectorAll<HTMLElement>("[data-sw]").forEach((b) => {
    b.onclick = () => { patch({ color: b.dataset.sw!, backgroundColor: b.dataset.sw! }); openDrawingSettingsSheet(); };
  });
  (sheetBody.querySelector("#ds-color") as HTMLInputElement).oninput = (e) => {
    const v = (e.target as HTMLInputElement).value;
    patch({ color: v, backgroundColor: v });
  };
  (sheetBody.querySelector("#ds-width") as HTMLInputElement).oninput = (e) => patch({ width: Number((e.target as HTMLInputElement).value) });
  sheetBody.querySelectorAll<HTMLElement>("[data-ls]").forEach((b) => {
    b.onclick = () => { patch({ lineStyle: b.dataset.ls as LineStyle }); openDrawingSettingsSheet(); };
  });
  (sheetBody.querySelector("#ds-transp") as HTMLInputElement).oninput = (e) => patch({ transparency: 100 - Number((e.target as HTMLInputElement).value) });
  (sheetBody.querySelector("#ds-fill") as HTMLInputElement).onchange = (e) => patch({ fillBackground: (e.target as HTMLInputElement).checked });
  sheetBody.querySelector("#ds-ext-l")!.addEventListener("click", () => { patch({ extendLeft: !st.extendLeft }); openDrawingSettingsSheet(); });
  sheetBody.querySelector("#ds-ext-r")!.addEventListener("click", () => { patch({ extendRight: !st.extendRight }); openDrawingSettingsSheet(); });
  (sheetBody.querySelector("#ds-text") as HTMLInputElement).oninput = (e) => patch({ text: (e.target as HTMLInputElement).value });
  (sheetBody.querySelector("#ds-fsize") as HTMLInputElement).oninput = (e) => patch({ fontSize: Number((e.target as HTMLInputElement).value) });
  (sheetBody.querySelector("#ds-tcol") as HTMLInputElement).oninput = (e) => patch({ textColor: (e.target as HTMLInputElement).value });
  sheetBody.querySelector("#ds-bold")!.addEventListener("click", () => { patch({ bold: !st.bold }); openDrawingSettingsSheet(); });
  sheetBody.querySelector("#ds-italic")!.addEventListener("click", () => { patch({ italic: !st.italic }); openDrawingSettingsSheet(); });
  sheetBody.querySelectorAll<HTMLElement>("[data-ha]").forEach((b) => { b.onclick = () => { patch({ horzLabelsAlign: b.dataset.ha as "left" | "center" | "right" }); openDrawingSettingsSheet(); }; });
  sheetBody.querySelectorAll<HTMLElement>("[data-va]").forEach((b) => { b.onclick = () => { patch({ vertLabelsAlign: b.dataset.va as "top" | "middle" | "bottom" }); openDrawingSettingsSheet(); }; });
  if (isPos) {
    (sheetBody.querySelector("#ds-tpcol") as HTMLInputElement).oninput = (e) => patch({ targetColor: (e.target as HTMLInputElement).value });
    (sheetBody.querySelector("#ds-slcol") as HTMLInputElement).oninput = (e) => patch({ stopColor: (e.target as HTMLInputElement).value });
  }
  sheetBody.querySelector("#ds-tpl-save")!.addEventListener("click", () => {
    const name = (sheetBody.querySelector("#ds-tpl-name") as HTMLInputElement).value.trim() || `${d.kind} ${kindTpls.length + 1}`;
    const cur = dm.get(d.id);
    if (!cur) return;
    templates.push({ id: `tpl_${Date.now()}`, name, kind: d.kind, style: structuredClone(cur.style) });
    saveTpl();
    openDrawingSettingsSheet();
  });
  sheetBody.querySelectorAll<HTMLElement>("[data-tpl-apply]").forEach((b) => {
    b.onclick = () => {
      const tpl = templates.find((t) => t.id === b.dataset.tplApply);
      if (tpl) { patch(tpl.style); openDrawingSettingsSheet(); showToast(`Applied "${tpl.name}"`); }
    };
  });
  sheetBody.querySelectorAll<HTMLElement>("[data-tpl-del]").forEach((b) => {
    b.onclick = () => { templates = templates.filter((t) => t.id !== b.dataset.tplDel); saveTpl(); openDrawingSettingsSheet(); };
  });

  backdrop.classList.remove("is-hidden");
}

// ── Full Per-Indicator Settings Sheet ──
function openIndicatorsSheet() {
  sheetTitle.textContent = "Indicators (Auto NY DST)";
  const toggles: { key: keyof IndicatorState; label: string; colorKey?: keyof IndicatorState }[] = [
    { key: "showDailyHodLod", label: "Daily HOD / LOD / 18:00", colorKey: "hodColor" },
    { key: "showSessions", label: "Sessions (Asia / London / NY)", colorKey: "asiaColor" },
    { key: "showWeeklyHotwLotw", label: "Weekly HOTW / LOTW / W.OPEN", colorKey: "hotwColor" },
    { key: "showDayBoxes", label: "Day Boxes (Mon–Fri)", colorKey: "dayBoxColor" },
    { key: "showVectors", label: "Vector Candles (Pre/Post)", colorKey: "bullVecColor" },
    { key: "showThisWeek", label: "Show This Week" },
    { key: "showPrevWeek", label: "Show Previous Week" },
  ];
  sheetBody.innerHTML = `
    ${toggles.map((r) => `<label class="row-toggle">
      <span>${r.label}</span>
      <div style="display:flex;align-items:center;gap:10px">
        ${r.colorKey ? `<input type="color" class="color-inp" data-indc="${r.colorKey}" value="${String(indicators[r.colorKey])}" />` : ""}
        <input type="checkbox" data-ind="${r.key}" ${indicators[r.key] ? "checked" : ""} />
      </div>
    </label>`).join("")}
    <div class="set-row"><label>London / NY Colors</label>
      <div style="display:flex;gap:8px">
        <input type="color" class="color-inp" data-indc="londonColor" value="${indicators.londonColor}" />
        <input type="color" class="color-inp" data-indc="nyColor" value="${indicators.nyColor}" />
      </div>
    </div>
    <div class="set-row"><label>LOTW / W.OPEN Colors</label>
      <div style="display:flex;gap:8px">
        <input type="color" class="color-inp" data-indc="lotwColor" value="${indicators.lotwColor}" />
        <input type="color" class="color-inp" data-indc="wopenColor" value="${indicators.wopenColor}" />
      </div>
    </div>
    <div class="set-row"><label>Box Opacity (${Math.round(indicators.boxOpacity * 100)}%)</label>
      <input type="range" id="ind-opac" min="0.03" max="0.4" step="0.01" value="${indicators.boxOpacity}" />
    </div>
    <div class="set-row"><label>Line Width (${indicators.lineWidth.toFixed(1)})</label>
      <input type="range" id="ind-lw" min="0.5" max="4" step="0.1" value="${indicators.lineWidth}" />
    </div>
    <div class="set-row"><label>Text Size (${indicators.fontSize}px)</label>
      <input type="range" id="ind-fs" min="8" max="18" step="1" value="${indicators.fontSize}" />
    </div>
  `;
  const refresh = () => { saveInd(); indPrimitive.setData(bars.slice(0, replayCount), indicators); };
  sheetBody.querySelectorAll<HTMLInputElement>("input[data-ind]").forEach((inp) => {
    inp.onchange = () => { (indicators as Record<string, boolean | number | string>)[inp.dataset.ind!] = inp.checked; refresh(); };
  });
  sheetBody.querySelectorAll<HTMLInputElement>("input[data-indc]").forEach((inp) => {
    inp.oninput = () => { (indicators as Record<string, boolean | number | string>)[inp.dataset.indc!] = inp.value; refresh(); };
  });
  (sheetBody.querySelector("#ind-opac") as HTMLInputElement).oninput = (e) => { indicators.boxOpacity = Number((e.target as HTMLInputElement).value); refresh(); };
  (sheetBody.querySelector("#ind-lw") as HTMLInputElement).oninput = (e) => { indicators.lineWidth = Number((e.target as HTMLInputElement).value); refresh(); };
  (sheetBody.querySelector("#ind-fs") as HTMLInputElement).oninput = (e) => { indicators.fontSize = Number((e.target as HTMLInputElement).value); refresh(); };
  backdrop.classList.remove("is-hidden");
}

// ── Journal Sheet ──
function openJournalSheet() {
  sheetTitle.textContent = "Trade Journal";
  const st = broker.stats();
  sheetBody.innerHTML = `
    <div class="stat-grid">
      <div class="stat-box"><small>Trades</small><strong>${st.total}</strong></div>
      <div class="stat-box"><small>Win Rate</small><strong>${st.winRate.toFixed(1)}%</strong></div>
      <div class="stat-box"><small>Avg RR</small><strong>${st.avgRR.toFixed(2)}R</strong></div>
      <div class="stat-box"><small>Net P&L</small><strong>$${st.netPnl.toFixed(2)}</strong></div>
      <div class="stat-box"><small>Win Speed</small><strong>${formatDur(st.avgWinSec)}</strong></div>
      <div class="stat-box"><small>Loss Speed</small><strong>${formatDur(st.avgLossSec)}</strong></div>
    </div>
    ${broker.trades.length === 0 ? `<div style="color:var(--muted);text-align:center;padding:24px 0">Select Long/Short tool and tap LMT or MKT to log trades.</div>` : ""}
    ${broker.trades.map((t) => {
      const dur = t.entryTime ? formatDur((t.exitTime ?? t.entryTime) - t.entryTime) : "—";
      const right = t.status === "closed"
        ? `<strong style="color:${t.rMultiple >= 0 ? "var(--green)" : "var(--red)"}">${t.rMultiple >= 0 ? "+" : ""}${t.rMultiple.toFixed(2)}R</strong>`
        : `<button class="pill-btn" data-close="${t.id}">${t.status === "pending" ? "Cancel" : "Close"}</button>`;
      return `<div class="trade-row"><div><strong>${t.side.toUpperCase()} ${t.orderType}</strong> · ${t.session}<div style="color:var(--muted);font-size:11px">Entry ${t.entryPrice.toFixed(2)} · Dur ${dur}</div></div>${right}</div>`;
    }).join("")}
  `;
  sheetBody.querySelectorAll<HTMLElement>("button[data-close]").forEach((btn) => {
    btn.onclick = () => {
      const b = curBar();
      if (b) broker.closeById(btn.dataset.close!, b.close, b.time, spread);
      openJournalSheet();
    };
  });
  backdrop.classList.remove("is-hidden");
}

// ── Full Chart Settings & Data Sheet ──
function openDataSheet() {
  sheetTitle.textContent = "Chart Settings & Data";
  sheetBody.innerHTML = `
    <button class="primary-btn" id="sheet-import-csv">Add Exness CSV Month (${baseBars.length.toLocaleString()} bars)</button>
    <div style="font-size:11px;color:var(--muted);margin-top:4px">Theme</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
      <button class="r-btn${theme === "openmarket" ? " is-active" : ""}" data-theme="openmarket">OpenMarket</button>
      <button class="r-btn${theme === "tv-dark" ? " is-active" : ""}" data-theme="tv-dark">TV Dark</button>
      <button class="r-btn${theme === "tv-light" ? " is-active" : ""}" data-theme="tv-light">TV Light</button>
    </div>
    <div class="set-row"><label>Magnet</label>
      <div style="display:flex;gap:6px">
        ${(["off", "weak", "strong"] as MagnetMode[]).map((m) => `<button class="r-btn${magnetMode === m ? " is-active" : ""}" data-mag="${m}">${m === "off" ? "Off" : m}</button>`).join("")}
      </div>
    </div>
    <label class="row-toggle"><span>Stay in Drawing Mode</span><input type="checkbox" id="opt-stay" ${stayInDraw ? "checked" : ""} /></label>
    <label class="row-toggle"><span>Show All Drawings</span><input type="checkbox" id="opt-vis" ${drawingsVisible ? "checked" : ""} /></label>
    <label class="row-toggle"><span>Logarithmic Price Scale</span><input type="checkbox" id="opt-log" ${logScale ? "checked" : ""} /></label>
    <div class="set-row"><label>Exness Spread: <strong id="lbl-spread">${spread.toFixed(2)}</strong></label><input type="range" id="inp-spread" min="0" max="1" step="0.01" value="${spread}" /></div>
    <div class="set-row"><label>Default Qty: <strong id="lbl-qty">${qty}</strong></label><input type="range" id="inp-qty" min="0.01" max="5" step="0.01" value="${qty}" /></div>
    <button class="pill-btn is-red" style="width:100%;padding:9px;margin-top:4px" id="btn-clear-draw">Clear All Drawings (${dm.drawings().length})</button>
  `;
  sheetBody.querySelector("#sheet-import-csv")!.addEventListener("click", () => { closeSheet(); csvInput.click(); });
  sheetBody.querySelectorAll<HTMLElement>("button[data-theme]").forEach((btn) => { btn.onclick = () => { applyTheme(btn.dataset.theme as ThemeId); openDataSheet(); }; });
  sheetBody.querySelectorAll<HTMLElement>("button[data-mag]").forEach((btn) => {
    btn.onclick = () => { magnetMode = btn.dataset.mag as MagnetMode; localStorage.setItem("xtradin:magnet", magnetMode); dm.setMagnet(magnetMode); openDataSheet(); };
  });
  (sheetBody.querySelector("#opt-stay") as HTMLInputElement).onchange = (e) => { stayInDraw = (e.target as HTMLInputElement).checked; localStorage.setItem("xtradin:stay", stayInDraw ? "1" : "0"); dm.setStayInDrawingMode(stayInDraw); };
  (sheetBody.querySelector("#opt-vis") as HTMLInputElement).onchange = (e) => { drawingsVisible = (e.target as HTMLInputElement).checked; dm.setDrawingsVisible(drawingsVisible); };
  (sheetBody.querySelector("#opt-log") as HTMLInputElement).onchange = (e) => { logScale = (e.target as HTMLInputElement).checked; chart.priceScale("right").applyOptions({ mode: logScale ? PriceScaleMode.Logarithmic : PriceScaleMode.Normal }); };
  (sheetBody.querySelector("#inp-spread") as HTMLInputElement).oninput = (e) => { spread = Number((e.target as HTMLInputElement).value); localStorage.setItem("xtradin:spread", String(spread)); document.getElementById("lbl-spread")!.textContent = spread.toFixed(2); updateHeaderAndSel(); };
  (sheetBody.querySelector("#inp-qty") as HTMLInputElement).oninput = (e) => { qty = Number((e.target as HTMLInputElement).value); localStorage.setItem("xtradin:qty", String(qty)); document.getElementById("lbl-qty")!.textContent = String(qty); };
  sheetBody.querySelector("#btn-clear-draw")!.addEventListener("click", () => { pushUndo(); for (const d of [...dm.drawings()]) dm.remove(d.id); openDataSheet(); showToast("Cleared all drawings"); });
  backdrop.classList.remove("is-hidden");
}

document.querySelectorAll<HTMLElement>(".nav-btn").forEach((btn) => {
  btn.onclick = () => {
    const nav = btn.dataset.nav;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    if (nav === "chart") closeSheet();
    else if (nav === "indicators") openIndicatorsSheet();
    else if (nav === "journal") openJournalSheet();
    else if (nav === "data") openDataSheet();
  };
});

// ── Boot immediately ──
void (async () => {
  const cached = await loadBarsFromIdb();
  applyBaseBars(cached.length > 0 ? cached : generateSampleXauusd(), false);
})();
