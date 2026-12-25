import "./styles.css";
import { CandlestickSeries, ColorType, CrosshairMode, createChart, type IChartApi, type ISeriesApi, type Time } from "lightweight-charts";
import { DrawingManager, type Drawing, type DrawingKind } from "lightweight-charts-drawing";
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
import { formatNyShort, nextSessionOpenUtc } from "./core/ny-dst";
import { TradingEngine, formatDur } from "./core/trading-engine";

type ThemeId = "openmarket" | "tv-dark" | "tv-light";

const THEMES: Record<ThemeId, { bg: string; text: string; grid: string; border: string; up: string; down: string; bodyClass: string }> = {
  openmarket: {
    bg: "#000000",
    text: "#848b99",
    grid: "rgba(255,255,255,0.03)",
    border: "rgba(255,255,255,0.08)",
    up: "#d9dde5",
    down: "#d97757",
    bodyClass: "",
  },
  "tv-dark": {
    bg: "#131722",
    text: "#787b86",
    grid: "rgba(255,255,255,0.04)",
    border: "rgba(255,255,255,0.1)",
    up: "#089981",
    down: "#f23645",
    bodyClass: "theme-tv-dark",
  },
  "tv-light": {
    bg: "#e9ecf1",
    text: "#5d6270",
    grid: "rgba(0,0,0,0.05)",
    border: "rgba(0,0,0,0.12)",
    up: "#131722",
    down: "#5d6270",
    bodyClass: "theme-tv-light",
  },
};

const TOOL_ICONS: { kind: DrawingKind | null; label: string; svg: string }[] = [
  { kind: null, label: "Cursor", svg: `<path d="M4 4l7 16 2.5-6.5L20 11z"/>` },
  { kind: "trend-line", label: "Trendline", svg: `<line x1="4" y1="19" x2="20" y2="5"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="5" r="2"/>` },
  { kind: "horizontal-line", label: "H-Line", svg: `<line x1="3" y1="12" x2="21" y2="12"/><circle cx="12" cy="12" r="2"/>` },
  { kind: "rectangle", label: "Box", svg: `<rect x="4" y="6" width="16" height="12" rx="1"/>` },
  { kind: "fib-retracement", label: "Fib", svg: `<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>` },
  { kind: "long-position", label: "Long", svg: `<rect x="4" y="5" width="16" height="7"/><rect x="4" y="12" width="16" height="7"/><line x1="3" y1="12" x2="21" y2="12"/>` },
  { kind: "short-position", label: "Short", svg: `<rect x="4" y="5" width="16" height="7"/><rect x="4" y="12" width="16" height="7"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 15v2"/>` },
  { kind: "brush", label: "Brush", svg: `<path d="M4 20c3-1 6-6 9-9l4-4 3 3-4 4c-3 3-8 6-12 6z"/>` },
];

// ── State ──
const broker = new TradingEngine();
let theme: ThemeId = (localStorage.getItem("xtradin:theme") as ThemeId) || "openmarket";
let spread = Number(localStorage.getItem("xtradin:spread") ?? "0.20");
let qty = Number(localStorage.getItem("xtradin:qty") ?? "1");
let indicators: IndicatorState = (() => {
  try {
    const raw = localStorage.getItem("xtradin:ind");
    return raw ? { ...DEFAULT_INDICATORS, ...JSON.parse(raw) } : { ...DEFAULT_INDICATORS };
  } catch {
    return { ...DEFAULT_INDICATORS };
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
        <span>Data</span>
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
function showToast(msg: string, ms = 2400) {
  const el = document.getElementById("toast")!;
  el.textContent = msg;
  el.classList.add("is-show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-show"), ms);
}

function saveInd() {
  localStorage.setItem("xtradin:ind", JSON.stringify(indicators));
}

function curBar(): Bar | null {
  return bars.length && replayCount > 0 ? bars[Math.min(bars.length - 1, replayCount - 1)] : null;
}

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
    series.applyOptions({
      upColor: cfg.up,
      downColor: cfg.down,
      wickUpColor: cfg.up,
      wickDownColor: cfg.down,
      borderVisible: false,
    });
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
  const d = selectedId ? dm.get(selectedId) : undefined;
  if (!d) {
    barEl.classList.add("is-hidden");
    return;
  }
  barEl.classList.remove("is-hidden");
  const isPos = d.kind === "long-position" || d.kind === "short-position";
  lmtBtn.style.display = isPos ? "inline-flex" : "none";
  mktBtn.style.display = isPos ? "inline-flex" : "none";
  rrEl.style.display = isPos ? "inline" : "none";
  if (isPos) {
    const isLong = d.kind === "long-position";
    const entry = d.points[0]?.price ?? b.close;
    const stop = Math.max(0.01, Math.abs((d.style as { stopLevel?: number }).stopLevel ?? 3.5));
    const profit = Math.max(0.01, Math.abs((d.style as { profitLevel?: number }).profitLevel ?? 10.5));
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
  if (prevT !== null && bars.length > 0) {
    replayCount = Math.min(bars.length, idxAtOrBefore(prevT) + 1);
  } else {
    replayCount = Math.max(1, Math.round(bars.length * 0.45));
  }
  renderVisibleBars();
  if (!preserveCursor) chart.timeScale().scrollToRealTime();
}

// ── Init Chart & DrawingManager ──
const chartEl = document.getElementById("chart")!;
const initTheme = THEMES[theme];
document.body.className = initTheme.bodyClass;

chart = createChart(chartEl, {
  layout: { background: { type: ColorType.Solid, color: initTheme.bg }, textColor: initTheme.text, fontSize: 10 },
  grid: { vertLines: { color: initTheme.grid }, horzLines: { color: initTheme.grid } },
  crosshair: { mode: CrosshairMode.Normal },
  rightPriceScale: { borderColor: initTheme.border },
  timeScale: { borderColor: initTheme.border, timeVisible: true, secondsVisible: false, rightOffset: 10 },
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
  magnet: "weak",
});

const pushUndo = () => {
  undoStack.push(dm.drawings().map((d) => structuredClone(d)));
  if (undoStack.length > 40) undoStack.shift();
  redoStack = [];
};

dm.on("selection", (id) => {
  selectedId = typeof id === "string" ? id : null;
  updateHeaderAndSel();
});
dm.on("tool", (kind) => {
  document.querySelectorAll<HTMLElement>(".rail-tool[data-tool]").forEach((el) => {
    el.classList.toggle("is-active", (el.dataset.tool || null) === kind);
  });
});
dm.on("add", () => pushUndo());
dm.on("update", () => updateHeaderAndSel());
dm.on("remove", () => {
  selectedId = null;
  updateHeaderAndSel();
});

// Auto-resize chart cleanly
new ResizeObserver(() => {
  chart.applyOptions({ width: chartEl.clientWidth, height: chartEl.clientHeight });
}).observe(chartEl);

// ── Wire Drawing Rail ──
document.getElementById("rail-toggle")!.onclick = () => {
  railCollapsed = !railCollapsed;
  document.getElementById("draw-rail")!.classList.toggle("is-collapsed", railCollapsed);
};
document.querySelectorAll<HTMLElement>(".rail-tool[data-tool]").forEach((btn) => {
  btn.onclick = () => {
    const k = (btn.dataset.tool || null) as DrawingKind | null;
    dm.setTool(k);
  };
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

// ── Long / Short Orders ──
function placeOrder(orderType: "limit" | "market") {
  const b = curBar();
  const d = selectedId ? dm.get(selectedId) : undefined;
  if (!b || !d || (d.kind !== "long-position" && d.kind !== "short-position")) return;
  const isLong = d.kind === "long-position";
  const entry = orderType === "market" ? b.close : (d.points[0]?.price ?? b.close);
  const stop = Math.max(0.01, Math.abs((d.style as { stopLevel?: number }).stopLevel ?? 3.5));
  const profit = Math.max(0.01, Math.abs((d.style as { profitLevel?: number }).profitLevel ?? 10.5));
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
document.getElementById("btn-del")!.onclick = () => {
  if (!selectedId) return;
  pushUndo();
  dm.remove(selectedId);
};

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
  if (playing) {
    stopPlay();
    return;
  }
  playing = true;
  document.getElementById("r-play")!.textContent = "❚❚";
  document.getElementById("r-play")!.classList.add("is-active");
  playTimer = window.setInterval(stepForward, speedMs);
};
const speeds = [
  { label: "0.5x", ms: 900 },
  { label: "1x", ms: 450 },
  { label: "2x", ms: 220 },
  { label: "5x", ms: 90 },
];
let spIdx = 1;
document.getElementById("r-speed")!.onclick = () => {
  spIdx = (spIdx + 1) % speeds.length;
  speedMs = speeds[spIdx].ms;
  document.getElementById("r-speed")!.textContent = speeds[spIdx].label;
  if (playing) {
    stopPlay();
    document.getElementById("r-play")!.click();
  }
};

// DST-aware Session Jump menu
const sessPop = document.getElementById("sess-pop")!;
document.getElementById("r-sess")!.onclick = () => sessPop.classList.toggle("is-hidden");
sessPop.querySelectorAll<HTMLElement>(".sess-item").forEach((item) => {
  item.onclick = () => {
    sessPop.classList.add("is-hidden");
    const b = curBar();
    if (!b) return;
    const kind = item.dataset.sess as "weekly" | "daily" | "asia" | "london" | "ny";
    const target = nextSessionOpenUtc(b.time, kind);
    const idx = idxAtOrBefore(target);
    for (let i = replayCount; i <= idx && i < bars.length; i++) {
      broker.onBar(bars[i], spread);
    }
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

// ── CSV Import (Continuous single session — preserves replay candle!) ──
const csvInput = document.getElementById("csv-input") as HTMLInputElement;
document.getElementById("btn-upload")!.onclick = () => csvInput.click();
csvInput.onchange = async () => {
  const file = csvInput.files?.[0];
  csvInput.value = "";
  if (!file) return;
  showToast("Importing Exness CSV…", 10000);
  const incoming = await parseCsvFile(file, (pct) => showToast(`Parsing CSV… ${pct}%`, 10000));
  if (!incoming.length) {
    showToast("No valid Exness tick or OHLC rows found.");
    return;
  }
  const merged = mergeBars(baseBars, incoming);
  await saveBarsToIdb(merged);
  applyBaseBars(merged, true);
  showToast(`Merged ${incoming.length.toLocaleString()} bars · Kept replay candle`);
};

// ── Sheets (Indicators / Journal / Data & Theme) ──
const backdrop = document.getElementById("sheet-backdrop")!;
const sheetTitle = document.getElementById("sheet-title")!;
const sheetBody = document.getElementById("sheet-body")!;
const closeSheet = () => {
  backdrop.classList.add("is-hidden");
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("is-active", (b as HTMLElement).dataset.nav === "chart"));
};
document.getElementById("sheet-close")!.onclick = closeSheet;
backdrop.onclick = (e) => { if (e.target === backdrop) closeSheet(); };

function openIndicatorsSheet() {
  sheetTitle.textContent = "Indicators (Auto NY DST)";
  const rows: { key: keyof IndicatorState; label: string }[] = [
    { key: "showDailyHodLod", label: "Daily HOD / LOD / 18:00" },
    { key: "showSessions", label: "Sessions (Asia / London / NY)" },
    { key: "showWeeklyHotwLotw", label: "Weekly HOTW / LOTW / W.OPEN" },
    { key: "showDayBoxes", label: "Day Boxes (Mon–Fri)" },
    { key: "showVectors", label: "Vector Candles (Pre/Post Sessions)" },
    { key: "showThisWeek", label: "Show This Week" },
    { key: "showPrevWeek", label: "Show Previous Week" },
  ];
  sheetBody.innerHTML = rows
    .map(
      (r) => `<label class="row-toggle">
        <span>${r.label}</span>
        <input type="checkbox" data-ind="${r.key}" ${indicators[r.key] ? "checked" : ""} />
      </label>`
    )
    .join("");
  sheetBody.querySelectorAll<HTMLInputElement>("input[data-ind]").forEach((inp) => {
    inp.onchange = () => {
      const k = inp.dataset.ind as keyof IndicatorState;
      (indicators as Record<string, boolean | number>)[k] = inp.checked;
      saveInd();
      indPrimitive.setData(bars.slice(0, replayCount), indicators);
    };
  });
  backdrop.classList.remove("is-hidden");
}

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
    ${broker.trades
      .map((t) => {
        const dur = t.entryTime ? formatDur((t.exitTime ?? t.entryTime) - t.entryTime) : "—";
        const right =
          t.status === "closed"
            ? `<strong style="color:${t.rMultiple >= 0 ? "var(--green)" : "var(--red)"}">${t.rMultiple >= 0 ? "+" : ""}${t.rMultiple.toFixed(2)}R</strong>`
            : `<button class="pill-btn" data-close="${t.id}">${t.status === "pending" ? "Cancel" : "Close"}</button>`;
        return `<div class="trade-row">
          <div>
            <strong>${t.side.toUpperCase()} ${t.orderType}</strong> · ${t.session}
            <div style="color:var(--muted);font-size:11px">Entry ${t.entryPrice.toFixed(2)} · Dur ${dur}</div>
          </div>
          ${right}
        </div>`;
      })
      .join("")}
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

function openDataSheet() {
  sheetTitle.textContent = "Data, Spread & Theme";
  sheetBody.innerHTML = `
    <button class="primary-btn" id="sheet-import-csv">Add Exness CSV Month (${baseBars.length.toLocaleString()} bars loaded)</button>
    <div style="font-size:12px;color:var(--muted);margin-top:6px">Theme</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
      <button class="r-btn${theme === "openmarket" ? " is-active" : ""}" data-theme="openmarket">OpenMarket</button>
      <button class="r-btn${theme === "tv-dark" ? " is-active" : ""}" data-theme="tv-dark">TV Dark</button>
      <button class="r-btn${theme === "tv-light" ? " is-active" : ""}" data-theme="tv-light">TV Light</button>
    </div>
    <div style="font-size:12px;color:var(--muted);margin-top:6px">Exness Spread (price): <strong id="lbl-spread">${spread.toFixed(2)}</strong></div>
    <input type="range" id="inp-spread" min="0" max="1" step="0.01" value="${spread}" />
    <div style="font-size:12px;color:var(--muted);margin-top:6px">Default Lot Qty: <strong id="lbl-qty">${qty}</strong></div>
    <input type="range" id="inp-qty" min="0.01" max="5" step="0.01" value="${qty}" />
  `;
  sheetBody.querySelector("#sheet-import-csv")!.addEventListener("click", () => {
    closeSheet();
    csvInput.click();
  });
  sheetBody.querySelectorAll<HTMLElement>("button[data-theme]").forEach((btn) => {
    btn.onclick = () => {
      applyTheme(btn.dataset.theme as ThemeId);
      openDataSheet();
    };
  });
  (sheetBody.querySelector("#inp-spread") as HTMLInputElement).oninput = (e) => {
    spread = Number((e.target as HTMLInputElement).value);
    localStorage.setItem("xtradin:spread", String(spread));
    document.getElementById("lbl-spread")!.textContent = spread.toFixed(2);
    updateHeaderAndSel();
  };
  (sheetBody.querySelector("#inp-qty") as HTMLInputElement).oninput = (e) => {
    qty = Number((e.target as HTMLInputElement).value);
    localStorage.setItem("xtradin:qty", String(qty));
    document.getElementById("lbl-qty")!.textContent = String(qty);
  };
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

// ── Boot immediately (no splash screen!) ──
void (async () => {
  const cached = await loadBarsFromIdb();
  applyBaseBars(cached.length > 0 ? cached : generateSampleXauusd(), false);
})();
