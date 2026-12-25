var Kr = Object.defineProperty;
var Qr = (e, t, n) => t in e ? Kr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var O = (e, t, n) => Qr(e, typeof t != "symbol" ? t + "" : t, n);
let Qt = 6;
function z() {
  return Qt;
}
function pe() {
  return Qt - 6;
}
function ut() {
  return 6 + Qt;
}
function Jr(e, t) {
  const n = Qt;
  Qt = Math.max(6, Number.isFinite(e) ? e : 6);
  try {
    return t();
  } finally {
    Qt = n;
  }
}
const bo = 9;
function P(e) {
  if (e.lineStyle === "dashed") return "6 4";
  if (e.lineStyle === "dotted") return "2 3";
}
function yt(e) {
  return Math.max(Qt, ((e == null ? void 0 : e.width) ?? 1) / 2 + 2 + pe());
}
function Oe(e) {
  if (e.fillBackground === !1) return { fill: "none", fillOpacity: 0 };
  const t = e.backgroundColor || e.color, n = e.transparency != null ? Math.max(0, Math.min(1, (100 - e.transparency) / 100)) : 0.08;
  return { fill: t, fillOpacity: n };
}
function D(e, t, n, o) {
  const i = o.x - n.x, r = o.y - n.y, l = i * i + r * r;
  if (l === 0) return Math.hypot(e - n.x, t - n.y);
  let s = ((e - n.x) * i + (t - n.y) * r) / l;
  return s = Math.max(0, Math.min(1, s)), Math.hypot(e - (n.x + s * i), t - (n.y + s * r));
}
function he(e, t, n) {
  let o = !1;
  for (let i = 0, r = n.length - 1; i < n.length; r = i++) {
    const l = n[i].x, s = n[i].y, c = n[r].x, a = n[r].y;
    s > t != a > t && e < (c - l) * (t - s) / (a - s || 1e-9) + l && (o = !o);
  }
  return o;
}
function at(e, t) {
  const n = Math.min(e.x, t.x), o = Math.max(e.x, t.x), i = Math.min(e.y, t.y), r = Math.max(e.y, t.y);
  return [
    { x: n, y: i },
    { x: o, y: i },
    { x: o, y: r },
    { x: n, y: r }
  ];
}
function _(e) {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isFinite(t) ? t / 1e3 : null;
  }
  return typeof e == "object" && e !== null && "year" in e ? Date.UTC(e.year, e.month - 1, e.day) / 1e3 : null;
}
const _n = {
  color: "#2962ff",
  width: 1,
  lineStyle: "solid"
};
function tl(e, t) {
  if (!e || !t) return !0;
  const n = /^(\d+)([A-Z]+)?$/.exec(t.trim().toUpperCase());
  if (!n) return !0;
  const o = Math.max(1, parseInt(n[1], 10)), i = (r, l) => r.on && l >= r.from && l <= r.to;
  switch (n[2]) {
    case "T":
      return e.ticks;
    // tick charts  ("1T".."1000T")
    case "R":
      return e.ranges;
    // range charts ("1R".."1000R")
    case "S":
      return i(e.seconds, o);
    case "D":
      return i(e.days, o);
    case "W":
      return i(e.weeks, o);
    case "M":
      return i(e.months, o);
    case void 0:
      return o % 60 === 0 ? i(e.hours, o / 60) : o < 60 ? i(e.minutes, o) : i(e.hours, Math.round(o / 60));
    default:
      return !0;
  }
}
const K = "#808080", st = "#f23645", it = "#ff9800", lt = "#4caf50", Q = "#089981", et = "#00bcd4", C = "#2962ff", me = "#9c27b0", wt = "#e91e63", ae = "#673ab7", $t = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: C, visible: !0 },
  { coeff: 2.618, color: st, visible: !0 },
  { coeff: 3.618, color: me, visible: !0 },
  { coeff: 4.236, color: wt, visible: !0 },
  { coeff: 1.272, color: it, visible: !1 },
  { coeff: 1.414, color: st, visible: !1 },
  { coeff: 2.272, color: it, visible: !1 },
  { coeff: 2.414, color: lt, visible: !1 },
  { coeff: 2, color: Q, visible: !1 },
  { coeff: 3, color: et, visible: !1 },
  { coeff: 3.272, color: K, visible: !1 },
  { coeff: 3.414, color: C, visible: !1 },
  { coeff: 4, color: st, visible: !1 },
  { coeff: 4.272, color: me, visible: !1 },
  { coeff: 4.414, color: wt, visible: !1 },
  { coeff: 4.618, color: it, visible: !1 },
  { coeff: 4.764, color: Q, visible: !1 }
], Bt = [
  { coeff: 0.25, color: "#ffb74d", visible: !1 },
  // light orange
  { coeff: 0.382, color: "#81c784", visible: !1 },
  // light green
  { coeff: 0.5, color: Q, visible: !0 },
  { coeff: 0.618, color: Q, visible: !1 },
  { coeff: 0.75, color: et, visible: !1 },
  { coeff: 1, color: C, visible: !0 },
  { coeff: 1.5, color: me, visible: !1 },
  { coeff: 1.75, color: wt, visible: !1 },
  { coeff: 2, color: "#f77c80", visible: !1 }
  // light red
], Fn = [
  { coeff: 1 / 8, color: it, visible: !0, label: "1/8" },
  { coeff: 1 / 4, color: Q, visible: !0, label: "1/4" },
  { coeff: 1 / 3, color: lt, visible: !0, label: "1/3" },
  { coeff: 1 / 2, color: Q, visible: !0, label: "1/2" },
  { coeff: 1, color: et, visible: !0, label: "1/1" },
  { coeff: 2, color: C, visible: !0, label: "2/1" },
  { coeff: 3, color: me, visible: !0, label: "3/1" },
  { coeff: 4, color: wt, visible: !0, label: "4/1" },
  { coeff: 8, color: st, visible: !0, label: "8/1" }
], Nn = [
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: C, visible: !1 },
  { coeff: 2.618, color: st, visible: !1 },
  { coeff: 3.618, color: ae, visible: !1 },
  { coeff: 4.236, color: wt, visible: !1 },
  { coeff: 4.618, color: wt, visible: !1 }
], Ze = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 0.25, color: it, visible: !0 },
  { coeff: 0.382, color: et, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.75, color: C, visible: !0 },
  { coeff: 1, color: K, visible: !0 }
], Yn = [
  { coeff: 0, color: K, visible: !0, width: 2, style: "solid" },
  { coeff: 0.382, color: st, visible: !0, width: 2, style: "solid" },
  { coeff: 0.5, color: "#81c784", visible: !1, width: 2, style: "solid" },
  { coeff: 0.618, color: lt, visible: !0, width: 2, style: "solid" },
  { coeff: 1, color: Q, visible: !0, width: 2, style: "solid" },
  { coeff: 1.382, color: et, visible: !0, width: 2, style: "solid" },
  { coeff: 1.618, color: K, visible: !0, width: 2, style: "solid" },
  { coeff: 2, color: C, visible: !0, width: 2, style: "solid" },
  { coeff: 2.382, color: wt, visible: !0, width: 2, style: "solid" },
  { coeff: 2.618, color: me, visible: !0, width: 2, style: "solid" },
  { coeff: 3, color: "#673ab7", visible: !0, width: 2, style: "solid" }
], Un = { visible: !0, color: K, width: 2, style: "dashed" }, Vn = Un, el = { visible: !0, color: K, width: 2, style: "solid" }, re = (e, t) => ({ color: e, width: 2, visible: t }), j = (e, t, n, o) => ({ color: e, width: 2, visible: t, x: n, y: o }), Ke = [re(K, !0), re(it, !0), re(et, !0), re(lt, !0), re(Q, !0), re(K, !0)], Qe = [
  j("#b39ddb", !1, 8, 1),
  j(st, !1, 5, 1),
  j(K, !1, 4, 1),
  j(it, !1, 3, 1),
  j(et, !0, 2, 1),
  j(lt, !0, 1, 1),
  j(Q, !0, 1, 2),
  j(Q, !1, 1, 3),
  j(C, !1, 1, 4),
  j("#9575cd", !1, 1, 5),
  j("#b39ddb", !1, 1, 8)
], Je = [
  j(it, !0, 1, 0),
  j(it, !0, 1, 1),
  j(it, !0, 1.5, 0),
  j(et, !0, 2, 0),
  j(et, !0, 2, 1),
  j(lt, !0, 3, 0),
  j(lt, !0, 3, 1),
  j(Q, !0, 4, 0),
  j(Q, !0, 4, 1),
  j(C, !0, 5, 0),
  j(C, !0, 5, 1)
], oi = { visible: !0, color: "rgba(21, 56, 153, 0.8)", width: 1, style: "solid" }, Gn = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 1, color: C, visible: !0 },
  { coeff: 2, color: C, visible: !0 },
  { coeff: 3, color: C, visible: !0 },
  { coeff: 5, color: C, visible: !0 },
  { coeff: 8, color: C, visible: !0 },
  { coeff: 13, color: C, visible: !0 },
  { coeff: 21, color: C, visible: !0 },
  { coeff: 34, color: C, visible: !0 },
  { coeff: 55, color: C, visible: !0 },
  { coeff: 89, color: C, visible: !0 }
], Xn = [
  // Factory: band #1 on, #2 / #3 off.
  { coeff: 1, color: lt, visible: !0 },
  { coeff: 2, color: "#808000", visible: !1 },
  { coeff: 3, color: "#00897b", visible: !1 }
], go = [
  { visible: !0, color: lt, width: 1, style: "solid" },
  { visible: !0, color: "#808000", width: 1, style: "solid" },
  { visible: !0, color: "#00897b", width: 1, style: "solid" }
], jn = [
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: Q, visible: !0 },
  { coeff: 0.618, color: lt, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: C, visible: !0 },
  { coeff: 2.618, color: wt, visible: !0 },
  { coeff: 3.618, color: C, visible: !0 },
  { coeff: 4.236, color: wt, visible: !0 },
  { coeff: 4.618, color: st, visible: !0 }
], qn = [
  { coeff: 0.236, color: st, visible: !0 },
  { coeff: 0.382, color: it, visible: !0 },
  { coeff: 0.5, color: Q, visible: !0 },
  { coeff: 0.618, color: lt, visible: !0 },
  { coeff: 0.786, color: et, visible: !0 },
  { coeff: 1, color: K, visible: !0 },
  { coeff: 1.618, color: C, visible: !0 },
  { coeff: 2.618, color: wt, visible: !0 },
  { coeff: 3.618, color: C, visible: !0 },
  { coeff: 4.236, color: wt, visible: !0 },
  { coeff: 4.618, color: st, visible: !0 }
], tn = [
  { coeff: 0, color: K, visible: !0 },
  { coeff: 0.25, color: it, visible: !0 },
  { coeff: 0.382, color: et, visible: !0 },
  { coeff: 0.5, color: lt, visible: !0 },
  { coeff: 0.618, color: Q, visible: !0 },
  { coeff: 0.75, color: C, visible: !0 },
  { coeff: 1, color: K, visible: !0 }
], nl = 7, ol = {
  upColor: "#ACE5DC",
  downColor: "#FAA1A4",
  drawBorder: !0,
  borderUpColor: "#089981",
  borderDownColor: "#F23645",
  drawWick: !0,
  wickColor: "#808080"
}, ii = {
  base: { visible: !0, color: st, width: 1, style: "dashed" },
  up: { visible: !0, color: C, width: 2, style: "solid" },
  down: { visible: !0, color: C, width: 2, style: "solid" }
};
function il(e) {
  const t = (n, o, i) => ({ visible: n, color: o, width: i, style: "solid" });
  return {
    rowsLayout: "rows",
    rows: 24,
    volume: "upDown",
    vaVolume: 70,
    extendRight: !1,
    visible: !0,
    showValues: !1,
    valuesColor: "#DBDBDB",
    percentWidth: 30,
    placement: e === "anchored-volume-profile" ? "right" : "left",
    upColor: "rgba(38, 198, 218, 0.5)",
    downColor: "rgba(236, 64, 122, 0.5)",
    vaUpColor: "rgba(38, 198, 218, 0.75)",
    vaDownColor: "rgba(236, 64, 122, 0.75)",
    vah: t(!1, "#DBDBDB", 2),
    val: t(!1, "#DBDBDB", 2),
    poc: t(!0, "#DBDBDB", 2),
    developingPoc: t(!1, "#DBDBDB", 1),
    developingVah: t(!1, "#00BCD4", 1),
    developingVal: t(!1, "#00BCD4", 1),
    boxColor: "rgba(38, 198, 218, 0.05)"
  };
}
function Zn(e, t) {
  return { ...il(e), ...t.vp ?? {} };
}
const an = [-0.25, 0, 0.25, 0.5, 0.75, 1, 1.25].map((e, t) => ({
  coeff: e,
  color: C,
  visible: t === 1 || t === 3 || t === 5,
  width: t === 1 || t === 5 ? 2 : 1,
  style: t === 3 ? "dashed" : "solid"
})), rl = Bt.map(
  (e) => e.coeff === 0.5 ? { ...e, color: et } : e
), fn = {
  // 1-point
  "horizontal-line": { kind: "horizontal-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + H", defaults: { width: 2, textColor: "#2962ff", showPriceLabels: !0 } },
  "horizontal-ray": { kind: "horizontal-ray", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + J", defaults: { width: 2, showPriceLabels: !0 } },
  "vertical-line": { kind: "vertical-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + V", defaults: { width: 2, textColor: "#2962ff", showTime: !0, extendLine: !0 } },
  "cross-line": { kind: "cross-line", pointCount: 1, preview: "none", isBbox: !1, hotkey: "Alt + C", defaults: { width: 2, textColor: "#ffffff", showPriceLabels: !0, showTime: !0 } },
  // Factory: blue (#1e53e5) body + text, 16px bold.
  "arrow-marker": { kind: "arrow-marker", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#1e53e5", width: 2, textColor: "#1e53e5", fontSize: 16, bold: !0 } },
  // Arrow marks: the arrow colour is also the text colour, font 14 (green
  // #089981 up, red #cc2f3c down).
  "arrow-mark-up": { kind: "arrow-mark-up", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#089981", fontSize: 14 } },
  "arrow-mark-down": { kind: "arrow-mark-down", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#cc2f3c", fontSize: 14 } },
  // Price label factory: bold 14px white on blue (#2962ff), blue border,
  // transparency 0.
  "price-label": { kind: "price-label", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: C, textColor: "#ffffff", fontSize: 14, backgroundColor: C, borderColor: C, transparency: 0 } },
  // flag marker (single anchor; the flag flies above the point)
  "flag-mark": { kind: "flag-mark", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#2962ff" } },
  // 2-point
  "trend-line": { kind: "trend-line", pointCount: 2, preview: "line", isBbox: !1, hotkey: "Alt + T", defaults: { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom" } },
  ray: { kind: "ray", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", extendRight: !0 } },
  "extended-line": { kind: "extended-line", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, textColor: "#2962ff", fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", extendLeft: !0, extendRight: !0 } },
  "info-line": {
    kind: "info-line",
    pointCount: 2,
    preview: "line",
    isBbox: !1,
    // Info line's identity: the stats badge with every granular row on.
    defaults: {
      width: 2,
      textColor: "#2962ff",
      fontSize: 14,
      horzLabelsAlign: "center",
      vertLabelsAlign: "bottom",
      showStats: !0,
      showPriceRange: !0,
      showPercentPriceRange: !0,
      showPipsPriceRange: !0,
      showBarsRange: !0,
      showDateTimeRange: !0,
      showDistance: !0,
      showAngle: !0
    }
  },
  "trend-angle": {
    kind: "trend-angle",
    pointCount: 2,
    preview: "line",
    isBbox: !1,
    defaults: { width: 2, fontSize: 12 }
  },
  // Risk / reward factory style: lines #808080 1px, text white 12px,
  // stop #F23645 / target #089981 at 80 transparency, price labels on.
  "long-position": { kind: "long-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: K, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
  "short-position": { kind: "short-position", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: K, width: 1, textColor: "#ffffff", fontSize: 12, stopColor: "#f23645", stopTransparency: 80, targetColor: "#089981", targetTransparency: 80, showPriceLabels: !0, accountSize: 1e3, riskPercent: 25, lotSize: 1, riskDisplayMode: "percents", leverage: 1e4, qtyPrecision: "default" } },
  "gann-fan": { kind: "gann-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Fn, fillBackground: !0, transparency: 80 } },
  // Factory: price and time levels alike, all four label sides on, both
  // backgrounds on at 80, angles off (#9C9C9C).
  "gann-box": { kind: "gann-box", pointCount: 2, preview: "rect", isBbox: !0, defaults: { color: "rgba(21, 56, 153, 0.8)", width: 2, lineStyle: "solid", levels: tn, vLevels: tn, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, fillBackground: !0, transparency: 80, fillVertBackground: !0, vertTransparency: 80, fans: { visible: !1, color: "#9C9C9C" }, reverse: !1 } },
  // Factory: fills default OFF (unlike the retracement family).
  // Fib time zone labels: on, right / bottom.
  "fib-time-zone": { kind: "fib-time-zone", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Gn, fillBackground: !1, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
  "fib-circles": { kind: "fib-circles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: K, width: 2, levels: qn, fillBackground: !0, transparency: 80 } },
  "fib-speed-resistance-fan": { kind: "fib-speed-resistance-fan", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: Ze, vLevels: Ze, fillBackground: !0, transparency: 80, showLeftLabels: !0, showRightLabels: !0, showTopLabels: !0, showBottomLabels: !0, reverse: !1, fanGrid: oi } },
  "fib-speed-resistance-arcs": { kind: "fib-speed-resistance-arcs", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, levels: jn, fillBackground: !0, transparency: 80 } },
  // Factory: cyan (#00bcd4), 2px.
  "fib-spiral": { kind: "fib-spiral", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: et, width: 2 } },
  // Trend-based fib time (3 clicks), Gann square fixed / Gann square (2
  // clicks), Sector = projection (3 clicks, wedge model, one level).
  "trend-based-fib-time": { kind: "trend-based-fib-time", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: Yn, fibTrendLine: Un, fillBackground: !0, transparency: 80, showLabels: !0, horzLabelsAlign: "right", vertLabelsAlign: "bottom" } },
  "gann-square-fixed": { kind: "gann-square-fixed", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: Ke, gannFans: Qe, gannArcs: Je, fillBackground: !0, transparency: 80, reverse: !1 } },
  "gann-square": { kind: "gann-square", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, gannLevels: Ke, gannFans: Qe, gannArcs: Je, fillBackground: !0, transparency: 80, reverse: !1, showLabels: !0, labelFontSize: 12 } },
  sector: { kind: "sector", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#9c9c9c", width: 2, fillBackground: !0, transparency: 80, sectorColor1: C, sectorColor2: me } },
  "fib-wedge": { kind: "fib-wedge", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: Nn, fillBackground: !0, transparency: 80 } },
  pitchfan: { kind: "pitchfan", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: rl, fillBackground: !0, transparency: 80 } },
  // Factories: cyclic #80ccdb 2px; sine #159980 1px; time-cycles #159980
  // with the green fill (#6aa84f) on by default.
  "cyclic-lines": { kind: "cyclic-lines", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#80ccdb", width: 2 } },
  "sine-line": { kind: "sine-line", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2 } },
  "time-cycles": { kind: "time-cycles", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: "#159980", width: 2, fillBackground: !0, backgroundColor: "#6aa84f", transparency: 50 } },
  "fib-retracement": { kind: "fib-retracement", pointCount: 2, preview: "line", isBbox: !1, hotkey: "Alt + F", defaults: { width: 2, levels: $t, fillBackground: !0, transparency: 80 } },
  // Arrow: the trend line with an arrow as `rightEnd`. Factory text: #2962FF,
  // 14px, centre / bottom.
  arrow: { kind: "arrow", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, textColor: C, fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", leftEnd: 0, rightEnd: 1 } },
  rectangle: { kind: "rectangle", pointCount: 2, preview: "rect", isBbox: !0, hotkey: "Alt + Shift + R", defaults: { color: "#9c27b0", width: 2, fillBackground: !0, backgroundColor: "#9c27b0", transparency: 50, rectMiddleLine: { visible: !1, color: "#9c27b0", width: 1, style: "dashed" } } },
  // Model: p0 = center, p1 = radius point (radius = their SCREEN distance).
  circle: { kind: "circle", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, color: "#ff9800", fillBackground: !0, backgroundColor: "#ff9800", transparency: 80 } },
  ellipse: { kind: "ellipse", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#f23645", fillBackground: !0, backgroundColor: "#f23645", transparency: 50 } },
  "price-range": { kind: "price-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: C, fillBackground: !0, backgroundColor: C, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: C, customTextSize: 12 } },
  "date-range": { kind: "date-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: C, fillBackground: !0, backgroundColor: C, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: C, customTextSize: 12 } },
  "date-and-price-range": { kind: "date-and-price-range", pointCount: 2, preview: "rect", isBbox: !1, defaults: { width: 2, color: C, fillBackground: !0, backgroundColor: C, transparency: 85, textColor: "#ffffff", fontSize: 12, customTextColor: C, customTextSize: 12 } },
  // forecast: p0 = entry, p1 = target (vector + success/failure zones)
  // Factory: blue (#2962FF) line and balloons, white texts, green / red
  // status banners, transparency 10.
  "position-forecast": { kind: "position-forecast", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, color: "#2962FF", transparency: 10, sourceTextColor: "#ffffff", sourceBackColor: "#2962FF", sourceStrokeColor: "#2962FF", targetTextColor: "#ffffff", targetBackColor: "#2962FF", targetStrokeColor: "#2962FF", successTextColor: "#ffffff", successBackground: "#4caf50", failureTextColor: "#ffffff", failureBackground: "#F23645" } },
  // data-driven bbox kinds (sampled / synthesised candles inside the box)
  "bar-pattern": { kind: "bar-pattern", pointCount: 2, preview: "rect", isBbox: !0 },
  // Factory: variance 50. Variable-length: every click after the first adds
  // another drift segment; finished like the polylines (re-click the last
  // vertex / double-click).
  "ghost-feed": { kind: "ghost-feed", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { variance: 50, transparency: 50 } },
  // 3-point
  triangle: { kind: "triangle", pointCount: 3, preview: "none", isBbox: !1, defaults: { width: 2, color: "#089981", fillBackground: !0, backgroundColor: "#089981", transparency: 80 } },
  // Label factory: blue (#2962ff) text, 14px, left, bottom.
  "parallel-channel": { kind: "parallel-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: an, fillBackground: !0, transparency: 80, textColor: C, fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom" } },
  pitchfork: { kind: "pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Bt, fillBackground: !0, transparency: 80 } },
  "trend-based-fib-extension": { kind: "trend-based-fib-extension", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: $t, fillBackground: !0, transparency: 80 } },
  // Label factory: text in the line colour, 14px, left, bottom.
  // Factory: fill in the line colour at 0.2, prices off (12px, line
  // colour), no line ends, no extend.
  "disjoint-channel": { kind: "disjoint-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#089981", width: 2, fillBackground: !0, backgroundColor: "#089981", transparency: 80, textColor: "#089981", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#089981", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
  "flat-top-bottom": { kind: "flat-top-bottom", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#ff9800", width: 2, fillBackground: !0, backgroundColor: "#ff9800", transparency: 80, textColor: "#ff9800", fontSize: 14, horzLabelsAlign: "left", vertLabelsAlign: "bottom", showPrices: !1, priceLabelTextColor: "#ff9800", priceLabelFontSize: 12, leftEnd: 0, rightEnd: 0 } },
  "schiff-pitchfork": { kind: "schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Bt, fillBackground: !0, transparency: 80 } },
  "modified-schiff-pitchfork": { kind: "modified-schiff-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Bt, fillBackground: !0, transparency: 80 } },
  "inside-pitchfork": { kind: "inside-pitchfork", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#f23645", width: 2, levels: Bt, fillBackground: !0, transparency: 80 } },
  "fib-channel": { kind: "fib-channel", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, levels: $t, fillBackground: !0, transparency: 80, showPrices: !0, showCoeffs: !0, fibLevelsAsPercents: !1, labelFontSize: 12, horzLabelsAlign: "left", vertLabelsAlign: "middle" } },
  "rotated-rectangle": { kind: "rotated-rectangle", pointCount: 3, preview: "line", isBbox: !1, defaults: { color: "#4caf50", width: 2, fillBackground: !0, backgroundColor: "#4caf50", transparency: 50 } },
  // Bezier factory: fill off by default, blue back @ 50.
  curve: { kind: "curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { width: 2, fillBackground: !1, backgroundColor: "#2962ff", transparency: 50 } },
  // Model: p0/p1 = chord ends, p2 = bulge; a 60° circular cap scaled to the
  // bulge height, filled to the chord (factory: pink #e91e63, fill at
  // transparency 80).
  arc: { kind: "arc", pointCount: 3, preview: "line", isBbox: !1, defaults: { width: 2, color: "#e91e63", fillBackground: !0, backgroundColor: "#e91e63", transparency: 80 } },
  // 4-point
  "double-curve": { kind: "double-curve", pointCount: 2, preview: "line", isBbox: !1, defaults: { color: ae, width: 2, fillBackground: !1, backgroundColor: ae, transparency: 80 } },
  // N-point pattern / Elliott family (labeled polylines/polygons).
  // Factories: abcd teal green + white labels; xabcd / cypher blue line +
  // background @ transparency 85, white labels.
  "abcd-pattern": { kind: "abcd-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: Q, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "xabcd-pattern": { kind: "xabcd-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: C, width: 2, textColor: "#ffffff", backgroundColor: C, fillBackground: !0, transparency: 85, fontSize: 12 } },
  "cypher-pattern": { kind: "cypher-pattern", pointCount: 5, preview: "line", isBbox: !1, defaults: { color: C, width: 2, textColor: "#ffffff", backgroundColor: C, fillBackground: !0, transparency: 85, fontSize: 12 } },
  "head-and-shoulders": { kind: "head-and-shoulders", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: Q, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: Q, transparency: 85 } },
  "triangle-pattern": { kind: "triangle-pattern", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: ae, width: 2, textColor: "#ffffff", fontSize: 12, fillBackground: !0, backgroundColor: ae, transparency: 85 } },
  "three-drives-pattern": { kind: "three-drives-pattern", pointCount: 7, preview: "line", isBbox: !1, defaults: { color: ae, width: 2, textColor: "#ffffff", fontSize: 12 } },
  "elliott-impulse": { kind: "elliott-impulse", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-correction": { kind: "elliott-correction", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#3d85c6", width: 2 } },
  "elliott-triangle": { kind: "elliott-triangle", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: it, width: 2 } },
  "elliott-double-combo": { kind: "elliott-double-combo", pointCount: 4, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
  "elliott-triple-combo": { kind: "elliott-triple-combo", pointCount: 6, preview: "line", isBbox: !1, defaults: { color: "#6aa84f", width: 2 } },
  // freehand polylines (variable-length, double-click to finalize; pointCount = minimum)
  polyline: { kind: "polyline", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { color: et, width: 2, fillBackground: !0, transparency: 80 } },
  // Path factory: width 2, no left end, arrow right end.
  path: { kind: "path", pointCount: 2, preview: "line", isBbox: !1, variableLength: !0, defaults: { width: 2, leftEnd: 0, rightEnd: 1 } },
  // freehand brushes (drawn with the button held; sampled from pointer-move)
  // Brush factory: no fill (backgroundColor rgba(0, 188, 212, 0.2) =
  // cyan at transparency 80), no line ends.
  brush: { kind: "brush", pointCount: 2, preview: "line", isBbox: !1, freehand: !0, defaults: { color: et, width: 2, fillBackground: !1, backgroundColor: et, transparency: 80, leftEnd: 0, rightEnd: 0 } },
  highlighter: { kind: "highlighter", pointCount: 2, preview: "line", isBbox: !1, freehand: !0, defaults: { color: "#f23645", width: 20 } },
  // text annotations (inline editor on placement / double-click)
  // Text factory: blue (#2962ff) 14px, no background (rgba(41,98,255,0.25)),
  // no border (#707070), no wrap (200px).
  text: { kind: "text", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: C, fontSize: 14, fillBackground: !1, backgroundColor: C, transparency: 75, drawBorder: !1, borderColor: "#707070", wordWrap: !1, wordWrapWidth: 200 } },
  // Note: anchor + text label, leader line #DBDBDB, label #DBDBDB on #2E2E2E.
  note: { kind: "note", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: "#dbdbdb", textColor: "#dbdbdb", backgroundColor: "#2e2e2e", fillBackground: !0, fontSize: 14 } },
  // Pin: the map pin (marker #2962FF) with a text card.
  pin: { kind: "pin", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: "#2962ff", textColor: "#dbdbdb", fontSize: 14, fillBackground: !0, backgroundColor: "#2e2e2e", transparency: 0, drawBorder: !1, borderColor: "#4a4a4a" } },
  // Comment factory: white 16px text on a blue (#2962ff) balloon, blue
  // border (2px), transparency 0.
  comment: { kind: "comment", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { color: C, textColor: "#ffffff", fontSize: 16, backgroundColor: C, borderColor: C, transparency: 0 } },
  // Price note text factory: blue (#2962ff), 14px, centre / bottom (the box
  // sits above the line).
  "price-note": { kind: "price-note", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: C, textColor: C, fontSize: 14, horzLabelsAlign: "center", vertLabelsAlign: "bottom", priceLabelTextColor: "#ffffff", priceLabelFontSize: 12, priceLabelBackgroundColor: C, priceLabelBorderColor: C } },
  // Signpost factory: 12px label, no emoji pin (plate blue #2962ff), label
  // halfway between the bar and the pane edge (position 50).
  signpost: { kind: "signpost", pointCount: 1, preview: "none", isBbox: !1, textEditable: !0, defaults: { fontSize: 12, showImage: !1, plateColor: C, signpostPosition: 50 } },
  // Callout factory: sky blue (#0097a7) border (2px) and background at
  // transparency 50, white 14px text, no wrap (200px).
  callout: { kind: "callout", pointCount: 2, preview: "line", isBbox: !1, textEditable: !0, defaults: { color: "#0097a7", width: 2, textColor: "#ffffff", fontSize: 14, backgroundColor: "#0097a7", transparency: 50, wordWrap: !1, wordWrapWidth: 200 } },
  // font-icon (emoji / sticker / icon glyph placed at one point)
  // Icon factory: size 72, colour blue #2962ff (font icons; emoji keep their
  // own colours).
  "font-icon": { kind: "font-icon", pointCount: 1, preview: "none", isBbox: !1, defaults: { fontSize: 72, color: C } },
  // Table (dark theme factory): 3 x 3 empty cells, columns 120px, rows auto;
  // background #0F0F0F, border #575757 (the toolbar line colour), text
  // #DBDBDB 14px, left.
  table: { kind: "table", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#575757", backgroundColor: "#0f0f0f", textColor: "#dbdbdb", fontSize: 14, horzLabelsAlign: "left" } },
  // Image: transparency 0; the file comes from the Image dialog opened when
  // the tool is armed.
  image: { kind: "image", pointCount: 1, preview: "none", isBbox: !1, defaults: { transparency: 0 } },
  // data-driven (computed over the chart's bars in the selected range).
  // Regression trend: base ± dev·σ study with "Upper/Lower Deviation" inputs
  // (+2/−2), channel fills, an "Extend Lines" toggle (right only) and the
  // Pearson's R label (`showPearsons`).
  // Factory styles: up / down lines #2962FF 2px solid, base line #F23645
  // 1px dashed, fills at transparency 70.
  "regression-trend": { kind: "regression-trend", pointCount: 2, preview: "line", isBbox: !1, defaults: { upperDeviation: 2, lowerDeviation: -2, useUpperDeviation: !0, useLowerDeviation: !0, regressionSource: "close", showPearsons: !0, fillBackground: !0, transparency: 70, regressionLines: ii } },
  // fillBackground defined (off) so the Settings Background checkbox shows —
  // the renderer's band-interior fill gates on it.
  // Anchored VWAP factory: VWAP #1e88e5 1px; band fill #4caf50 at
  // transparency 95 between the upper and lower band #1, on.
  "anchored-vwap": { kind: "anchored-vwap", pointCount: 1, preview: "none", isBbox: !1, defaults: { color: "#1e88e5", width: 1, vwapSource: "hlc3", levels: Xn, fillBackground: !0, backgroundColor: "#4caf50", transparency: 95 } },
  "fixed-range-volume-profile": { kind: "fixed-range-volume-profile", pointCount: 2, preview: "rect", isBbox: !0 },
  "anchored-volume-profile": { kind: "anchored-volume-profile", pointCount: 1, preview: "none", isBbox: !1 }
}, ll = new Set(Object.keys(fn));
function Tn(e) {
  if (e && ll.has(e))
    return fn[e];
}
function ue(e) {
  const t = { ..._n, ...fn[e].defaults, ...ri(e) };
  return t.levels && (t.levels = t.levels.map((n) => ({ ...n }))), t;
}
function Kf(e) {
  const t = { ..._n, ...fn[e].defaults };
  return t.levels && (t.levels = t.levels.map((n) => ({ ...n }))), t;
}
let ri = () => {
};
function Qf(e) {
  ri = e;
}
function sl(e, t) {
  const n = e[0];
  return Math.hypot(n.x - t.x, n.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.x - n.x) <= bo + z() && Math.abs(t.y - n.y) <= bo + z() ? { hit: "body" } : null;
}
const cl = [
  { font: 11, circle: 14, bold: !0 },
  { font: 16, circle: 22, bold: !1 },
  { font: 18, circle: 22, bold: !1 },
  { font: 20, circle: 28, bold: !1 },
  { font: 24, circle: 36, bold: !0 }
], al = {
  "elliott-impulse": ["0", "1", "2", "3", "4", "5"],
  "elliott-correction": ["0", "A", "B", "C"],
  "elliott-triangle": ["0", "A", "B", "C", "D", "E"],
  "elliott-double-combo": ["0", "W", "X", "Y"],
  "elliott-triple-combo": ["0", "W", "X", "Y", "X", "Z"]
}, wo = ["0", "i", "ii", "iii", "iv", "v"];
function fl(e, t) {
  const n = al[e] ?? [];
  return e === "elliott-impulse" ? t === 1 ? wo : t === 3 ? wo.map((o) => o.toUpperCase()) : n : t % 2 === 1 ? n.map((o) => o.toLowerCase()) : n;
}
function li(e, t, n) {
  const i = 14 - Math.max(0, Math.min(14, Math.round(e.style.elliottDegree ?? nl))), r = Math.floor(i / 3), l = ["", "brackets", "circle"][i % 3], s = cl[r], c = fl(e.kind, r), a = 10 + s.circle / 2, f = t.length > 2 ? Math.sign(t[2].y - t[1].y) : 1, h = [];
  return t.forEach((x, u) => {
    if (u === 0 && !n) return;
    const d = u % 2 === 0 ? f : -f, p = c[u] ?? String(u);
    h.push({
      index: u,
      text: l === "brackets" ? `(${p})` : p,
      cx: x.x,
      cy: x.y + (d === 1 ? a : -a),
      radius: s.circle / 2,
      font: s.font,
      bold: s.bold,
      deco: l
    });
  }), h;
}
function si(e, t) {
  const [n, o, i] = e, r = o.x - n.x, l = o.y - n.y, s = Math.hypot(r, l) || 1, c = l / s, a = -r / s;
  if (t) {
    const h = i ? Math.abs((i.x - n.x) * c + (i.y - n.y) * a) : 0;
    return [
      { x: n.x + c * h, y: n.y + a * h },
      { x: o.x + c * h, y: o.y + a * h },
      { x: o.x - c * h, y: o.y - a * h },
      { x: n.x - c * h, y: n.y - a * h }
    ];
  }
  const f = i ? (i.x - o.x) * -c + (i.y - o.y) * -a : 0;
  return [n, o, { x: o.x - c * f, y: o.y - a * f }, { x: n.x - c * f, y: n.y - a * f }];
}
function Tt(e, t) {
  var i;
  const n = { ...t, ...e == null ? void 0 : e.labelContext }, o = (i = e == null ? void 0 : e.formatLabel) == null ? void 0 : i.call(e, n);
  return o == null ? n : { ...n, text: o };
}
function V(e, t) {
  return e != null && e.formatLabel ? Tt(e, t).text : t.text;
}
function ci(e, t, n) {
  if (!(e != null && e.formatLabel)) return n();
  const o = e.labelContext;
  e.labelContext = { kind: t.kind, drawingId: t.id };
  try {
    return n();
  } finally {
    e.labelContext = o;
  }
}
let ct;
function Jf(e) {
  ct = e;
}
function hl() {
  return ct;
}
const ul = "−";
function Re(e, t, n) {
  const o = Math.abs(e), i = n ? o.toLocaleString("en-US", { minimumFractionDigits: t, maximumFractionDigits: t }) : o.toFixed(t);
  return e < 0 ? `${ul}${i}` : i;
}
function ai(e) {
  const t = [[1e9, " B"], [1e6, " M"], [1e3, " K"]];
  for (const [n, o] of t) if (Math.abs(e) >= n) return `${Number((e / n).toFixed(2))}${o}`;
  return String(Math.round(e));
}
const th = {
  formatNumber: Re,
  formatPercent: (e, t) => `${Re(e, t, !1)}%`,
  formatVolume: ai
};
function te(e, t) {
  return ct ? ct.formatNumber(e, t, !1) : e.toFixed(t);
}
function fi(e, t) {
  return ct ? ct.formatNumber(e, t, !1) : Re(e, t, !1);
}
function hi(e, t) {
  return ct ? ct.formatNumber(e, t, !0) : Re(e, t, !0);
}
function Me(e, t, n = !0) {
  return ct ? ct.formatPercent(e, t) : `${n ? Re(e, t, !1) : e.toFixed(t)}%`;
}
function ui(e, t) {
  return ct ? ct.formatVolume(e) : t ? t(e) : ai(e);
}
function nt(e, t = String(e)) {
  if (!ct || !Number.isFinite(e) || /e/i.test(t)) return t;
  const n = t.indexOf(".");
  return ct.formatNumber(e, n < 0 ? 0 : t.length - n - 1, !1);
}
const xl = [
  ["tpPriceOffset", "TP price offset", !0],
  ["tpPercentOffset", "TP percent offset", !0],
  ["tpTickOffset", "TP tick offset", !0],
  ["tpAmount", "TP amount", !0],
  ["tpPL", "TP PL", !1],
  ["openClosePL", "Open/closed PL", !0],
  ["qty", "Qty", !0],
  ["riskRewardRatio", "Risk/reward ratio", !0],
  ["slPriceOffset", "SL price offset", !0],
  ["slPercentOffset", "SL percent offset", !0],
  ["slTickOffset", "SL tick offset", !0],
  ["slAmount", "SL amount", !0],
  ["slPL", "SL PL", !1]
];
function Xe(e, t) {
  var o;
  return ((o = e.positionStats) == null ? void 0 : o[t]) ?? xl.find((i) => i[0] === t)[2];
}
function Ye(e, t) {
  return hi(e, t);
}
function dl(e, t) {
  return fi(e, t);
}
function Mo(e, t, n, o, i, r, l, s, c) {
  const a = (y) => Xe(e, t + y), f = !!e.compactStats, h = Ye(n, r), x = o !== 0 ? 100 * n / o : 0, u = Me(o !== 0 ? Math.round(100 * 1e3 * n / o) / 1e3 : 0, 3, !1), d = Math.round(n / i);
  let p = "";
  return a("PriceOffset") && (p += f ? h : `${t === "tp" ? "Target" : "Stop"}: ${h}`), a("PercentOffset") && (p += p !== "" ? ` (${u})` : u), a("TickOffset") && (p += (p !== "" ? " " : "") + Ye(d, 0)), a("Amount") && (p += f ? (p !== "" ? " " : "") + nt(l) : (p !== "" ? ", " : "") + `Amount: ${nt(l)}`), a("PL") && (p += f ? (p !== "" ? " " : "") + Ye(s, r) : (p !== "" ? ", " : "") + `PnL: ${Ye(s, r)}`), p && V(c, {
    id: t === "tp" ? "position-target" : "position-stop",
    text: p,
    distance: n,
    percent: x,
    ticks: d,
    amount: l,
    pnl: s,
    digits: r
  });
}
function yl(e, t, n, o, i, r, l) {
  const s = !!e.compactStats, c = t != null ? dl(t, r) : null;
  let a = "";
  return Xe(e, "openClosePL") && c && (a += s ? c : `${n ? "Closed" : "Open"} PnL: ${c}`), Xe(e, "qty") && (a += (a !== "" ? s ? " ~ " : ", " : "") + (s ? nt(o) : `Qty: ${nt(o)}`)), Xe(e, "riskRewardRatio") && (a += (a !== "" ? `
` : "") + (s ? nt(i) : `Risk/reward ratio: ${nt(i)}`)), a && V(l, {
    id: "position-middle",
    text: a,
    pnl: t,
    closed: n,
    qty: o,
    ratio: i
  });
}
const Pe = { accountSize: 1e3, risk: 25, leverage: 1e4 };
function xi(e, t) {
  const n = e.points[0], o = e.points[1], i = n && o ? Math.abs(o.price - n.price) : 0;
  return {
    stop: e.style.stopLevel ?? (i || t * 100),
    profit: e.style.profitLevel ?? (i || t * 100)
  };
}
function pl(e) {
  const t = e.accountSize ?? Pe.accountSize;
  return e.riskDisplayMode === "money" ? Math.min(e.riskAmount ?? t * (e.riskPercent ?? Pe.risk) / 100, t) : (e.riskPercent ?? Pe.risk) / 100 * t;
}
function ml(e, t) {
  if (!t || t === "default") return Math.floor(e);
  const n = Math.pow(10, parseInt(t, 10));
  return Math.round(e * n) / n;
}
function bl(e, t, n) {
  const o = e.accountSize ?? Pe.accountSize, i = e.leverage ?? Pe.leverage, r = n > 0 ? pl(e) / n : 1 / 0, l = t > 0 ? i * o / t : 1 / 0, s = Math.min(r, l), c = Number.isFinite(s) ? s : 0, a = e.lotSize && e.lotSize > 0 ? e.lotSize : 1;
  return { qty: c, shown: ml(c / a, e.qtyPrecision) };
}
function Kn(e, t, n) {
  if (e.kind !== "long-position" && e.kind !== "short-position") return null;
  const [o, i] = t, r = e.points[0].price, { stop: l, profit: s } = xi(e, (n == null ? void 0 : n.pipSize()) ?? 0.01), c = e.kind === "long-position" ? 1 : -1, a = (n == null ? void 0 : n.priceToY(r + c * s)) ?? o.y - 40, f = (n == null ? void 0 : n.priceToY(r - c * l)) ?? o.y + 40;
  return a == null || f == null ? null : {
    anchors: [o, { x: i.x, y: o.y }, { x: o.x, y: f }, { x: o.x, y: a }],
    yStop: f,
    yTarget: a,
    stop: l,
    profit: s
  };
}
function gl(e, t, n, o, i) {
  if (!i || e.points.length < 2) return null;
  const r = i.bars();
  if (r.length === 0) return null;
  const l = r.length - 1, s = i.timeToBarIndex(e.points[0].time), c = e.points[1];
  if (!c) return null;
  const a = i.timeToBarIndex(c.time);
  if (s == null || a == null || a < 0) return null;
  const f = e.points[0].price, h = Math.min(l, a - 1);
  let x = null;
  for (let y = Math.max(s, 0); y <= h; y++)
    if (r[y].high >= f && r[y].low <= f) {
      x = y;
      break;
    }
  let u = null, d = null;
  if (x != null)
    for (let y = x; y <= h; y++) {
      const m = r[y];
      if (t === "long" ? m.low <= n ? d = n : m.high >= o && (d = o) : m.high >= n ? d = n : m.low <= o && (d = o), d != null) {
        u = y;
        break;
      }
    }
  if (u != null && d != null)
    return { entryIndex: x, closeIndex: u, closed: !0, closePrice: d, barIndex: Math.min(l, u) };
  const p = Math.min(l, a);
  return { entryIndex: x, closeIndex: null, closed: !1, closePrice: r[p].close, barIndex: p };
}
function di(e, t) {
  const [n, o] = t;
  if (!n || !o) return null;
  if (e.kind === "gann-square-fixed") {
    const l = o.x - n.x, s = o.y - n.y, c = Math.hypot(l, s);
    if (c < 1e-9) return null;
    const a = { x: n.x + 5 * c * (l < 0 ? -1 : 1), y: n.y + 5 * c * (s < 0 ? -1 : 1) };
    return { start: n, end: a, dx: a.x - n.x, dy: a.y - n.y };
  }
  const [i, r] = e.style.reverse ? [o, n] : [n, o];
  return { start: i, end: r, dx: r.x - i.x, dy: r.y - i.y };
}
function yi(e, t) {
  return t.map((n, o) => ({ l: n, t: o / 5 })).filter((n) => n.l.visible).map(({ l: n, t: o }) => ({ color: n.color, width: n.width, x: e.start.x + o * e.dx, y: e.start.y + o * e.dy }));
}
function pi(e, t) {
  return t.filter((n) => n.visible).map((n) => {
    const o = n.x > n.y ? { x: e.end.x, y: e.start.y + n.y / n.x * e.dy } : { x: e.start.x + n.x / n.y * e.dx, y: e.end.y };
    return { color: n.color, width: n.width, from: e.start, to: o };
  });
}
function mi(e, t) {
  const n = e.dx !== 0 ? e.dy / e.dx : 0, o = (l, s) => n !== 0 ? Math.hypot(l, s / n) : Math.abs(l);
  let i = 0;
  const r = [];
  for (const l of t) {
    if (!l.visible) continue;
    const s = o(l.x / 5 * e.dx, l.y / 5 * e.dy);
    r.push({ color: l.color, width: l.width, r: s, prev: i }), i = s;
  }
  return r;
}
function wl(e, t, n) {
  const o = e.dx < 0 ? -1 : 1, i = e.dy < 0 ? -1 : 1, r = e.dx !== 0 ? Math.abs(e.dy / e.dx) : 1, l = o * i > 0 ? 1 : 0, { x: s, y: c } = e.start, a = `M ${s + o * t} ${c} A ${t} ${t * r} 0 0 ${l} ${s} ${c + i * t * r}`, f = n > 0 ? `L ${s} ${c + i * n * r} A ${n} ${n * r} 0 0 ${1 - l} ${s + o * n} ${c}` : `L ${s} ${c}`, h = `M ${s + o * n} ${c} L ${s + o * t} ${c} A ${t} ${t * r} 0 0 ${l} ${s} ${c + i * t * r} ${f} Z`;
  return { stroke: a, fill: h };
}
function bi(e) {
  return {
    left: Math.min(e.start.x, e.end.x),
    top: Math.min(e.start.y, e.end.y),
    right: Math.max(e.start.x, e.end.x),
    bottom: Math.max(e.start.y, e.end.y)
  };
}
function gi(e, t, n) {
  var w;
  const o = e.style, [i, r] = t, l = Math.min(i.x, r.x), s = Math.max(i.x, r.x), c = Math.min(i.y, r.y), a = Math.max(i.y, r.y), f = o.levels ?? tn, h = o.vLevels ?? tn, [x, u] = e.points, d = !!o.reverse, p = (M) => {
    const v = d ? u.price : x.price, k = d ? x.price - u.price : u.price - x.price;
    return (n == null ? void 0 : n.priceToY(v + M * k)) ?? (d ? r.y + M * (i.y - r.y) : i.y + M * (r.y - i.y));
  }, y = (n == null ? void 0 : n.timeToBarIndex(x.time)) ?? null, m = (n == null ? void 0 : n.timeToBarIndex(u.time)) ?? null, b = (M) => {
    if (n && y != null && m != null) {
      const v = d ? m : y, k = d ? y - m : m - y, A = n.barIndexToTime(Math.round(v + M * k)), L = A != null ? n.timeToX(A) : null;
      if (L != null) return L;
    }
    return d ? r.x + M * (i.x - r.x) : i.x + M * (r.x - i.x);
  }, g = [];
  if ((w = o.fans) != null && w.visible)
    for (let M = 0; M < f.length; M++) {
      const v = b(f[M].coeff);
      g.push([{ x: l, y: a }, { x: v, y: c }], [{ x: s, y: a }, { x: v, y: c }], [{ x: l, y: c }, { x: v, y: a }], [{ x: s, y: c }, { x: v, y: a }]);
      const k = h[M];
      if (!k) continue;
      const A = p(k.coeff);
      g.push([{ x: l, y: a }, { x: s, y: A }], [{ x: s, y: a }, { x: l, y: A }], [{ x: l, y: c }, { x: s, y: A }], [{ x: s, y: c }, { x: l, y: A }]);
    }
  return {
    left: l,
    right: s,
    top: c,
    bottom: a,
    h: f.filter((M) => M.visible).map((M) => ({ ...M, y: p(M.coeff) })),
    v: h.filter((M) => M.visible).map((M) => ({ ...M, x: b(M.coeff) })),
    fanLines: g
  };
}
const wi = [0.236, 0.382, 0.5, 0.618, 1];
function hn(e, t, n, o) {
  const i = e.style;
  if (e.kind === "fib-retracement" && t.length >= 2 && e.points.length >= 2) {
    const [r, l] = t, s = e.points[0].price, c = e.points[1].price, a = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0, f = (x) => {
      const u = i.reverse ? s : c, d = i.reverse ? c : s;
      return a ? Math.exp(Math.log(u) + x * (Math.log(d) - Math.log(u))) : u + x * (d - u);
    }, h = (x) => i.reverse ? r.y + (l.y - r.y) * x : l.y + (r.y - l.y) * x;
    return {
      // Levels span the anchors' x-range; the extend flags (default off)
      // stretch them to the pane edges.
      left: i.extendLeft ? 0 : Math.min(r.x, l.x),
      right: i.extendRight ? n : Math.max(r.x, l.x),
      yOf: (x) => a ? h(x) : (o == null ? void 0 : o.priceToY(f(x))) ?? h(x),
      priceOf: f
    };
  }
  if (e.kind === "trend-based-fib-extension" && t.length >= 3 && e.points.length >= 3) {
    const [, r, l] = t, s = e.points[0].price, c = e.points[1].price, a = e.points[2].price, f = i.reverse ? s - c : c - s, h = i.reverse ? t[0].y - t[1].y : t[1].y - t[0].y, x = !!i.fibLevelsBasedOnLogScale && !!(o != null && o.isLog()) && s > 0 && c > 0 && a > 0, u = (p) => {
      if (!x) return a + f * p;
      const y = i.reverse ? Math.log(s) - Math.log(c) : Math.log(c) - Math.log(s);
      return Math.exp(Math.log(a) + p * y);
    }, d = (p) => l.y + h * p;
    return {
      left: i.extendLeft ? 0 : Math.min(r.x, l.x),
      right: i.extendRight ? n : Math.max(r.x, l.x),
      yOf: (p) => x ? d(p) : (o == null ? void 0 : o.priceToY(u(p))) ?? d(p),
      priceOf: u
    };
  }
  return null;
}
function Ct(e, t) {
  return (e.levels ?? t).filter((n) => n.visible).slice().sort((n, o) => n.coeff - o.coeff);
}
function J(e) {
  return e.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (e.transparency ?? 80)) / 100));
}
function pt(e, t) {
  return e.width ?? t.width;
}
function St(e, t) {
  return e.style ? P({ ...t, lineStyle: e.style }) : P(t);
}
function en(e, t, n, o, i) {
  const r = t.x - e.x, l = t.y - e.y, s = Math.hypot(r, l) || 1;
  return {
    l: n ? { x: e.x - r / s * i, y: e.y - l / s * i } : e,
    r: o ? { x: t.x + r / s * i, y: t.y + l / s * i } : t
  };
}
function Mi(e, t, n) {
  const o = t.x - e.x || 1, i = t.y - e.y;
  return { x: o * n, y: i };
}
function vi(e, t) {
  const [n, o, i] = t, r = { x: (o.x + i.x) / 2, y: (o.y + i.y) / 2 }, l = { x: (i.x - o.x) / 2, y: (i.y - o.y) / 2 };
  let s = n, c;
  if (e === "schiff-pitchfork")
    s = { x: n.x, y: (n.y + o.y) / 2 }, c = { x: r.x - s.x, y: r.y - s.y };
  else if (e === "modified-schiff-pitchfork")
    s = { x: (n.x + o.x) / 2, y: (n.y + o.y) / 2 }, c = { x: r.x - s.x, y: r.y - s.y };
  else if (e === "inside-pitchfork") {
    const a = { x: (n.x + o.x) / 2, y: (n.y + o.y) / 2 };
    s = r, c = { x: i.x - a.x, y: i.y - a.y };
  } else
    c = { x: r.x - s.x, y: r.y - s.y };
  return Math.hypot(c.x, c.y) < 1e-6 ? null : { pivot: s, dir: c, t1: o, t2: i, mid: r, half: l };
}
function fe(e, t, n) {
  if (t.x <= 0) return e;
  const o = (n - e.x) / t.x;
  return { x: n, y: e.y + t.y * o };
}
function ki(e, t, n, o) {
  const [i, r, l] = t;
  if (!i || !r || !l) return [];
  const [s, c, a] = e.points, f = n && s ? n.timeToBarIndex(s.time) : null, h = n && c ? n.timeToBarIndex(c.time) : null, x = n && a ? n.timeToBarIndex(a.time) : null;
  return f != null && h != null && f === h ? [] : o.map((u) => {
    let d = null;
    if (n && f != null && h != null && x != null) {
      const p = n.barIndexToTime(Math.round(x + u.coeff * (h - f)));
      d = p != null ? n.timeToX(p) : null;
    }
    return { ...u, x: d ?? l.x + u.coeff * (r.x - i.x) };
  });
}
let Ie = null, vo = null;
function Ut(e, t, n, o) {
  return Ie || (Ie = document.createElement("canvas").getContext("2d")), Ie ? (vo ?? (vo = getComputedStyle(document.body).fontFamily), Ie.font = `${o ? "italic " : ""}${n ? "bold " : ""}${t}px ${vo}`, Ie.measureText(e).width) : e.length * t * 0.6;
}
function un(e, t, n, o, i) {
  const r = e.split(/\r\n|\r|\n/);
  if (i == null || !Number.isFinite(i) || i <= 0) return r;
  const l = (a) => Ut(a, t, n, o);
  if (l("x") > i) return r;
  const s = (a) => {
    const f = [];
    for (; a.length; ) {
      let h = 0, x = a.length;
      for (; h < x; ) {
        const d = h + x >> 1;
        l(a.slice(0, d + 1)) > i ? x = d : h = d + 1;
      }
      const u = Math.max(1, h);
      f.push(a.slice(0, u)), a = a.slice(u);
    }
    return f;
  }, c = [];
  for (const a of r) {
    if (l(a) <= i) {
      c.push(a);
      continue;
    }
    const f = [];
    let h = a;
    do {
      const d = h.match(/\s+/);
      if (!d || d.index === void 0) {
        f.push({ word: h, spaces: "" });
        break;
      }
      f.push({ word: h.slice(0, d.index), spaces: d[0] }), h = h.slice(d.index + d[0].length);
    } while (h.length);
    let x = "", u = 0;
    for (; u < f.length; ) {
      const d = f[u];
      let p = `${x}${d.word}`;
      if (l(p) > i) {
        if (x !== "")
          c.push(x), x = "";
        else if (p.length === 1)
          c.push(p), d.word = "";
        else {
          const y = s(p);
          for (let m = 0; m < y.length - 1; m++) c.push(y[m]);
          d.word = y[y.length - 1];
        }
        continue;
      }
      if (p = `${x}${d.word}${d.spaces}`, l(p) < i) {
        x = p, u += 1;
        continue;
      }
      c.push(s(p)[0]), x = "", u += 1;
    }
    x !== "" && c.push(x);
  }
  return c;
}
function q(e) {
  const t = e.fs;
  let n = e.wrapWidth != null ? un(e.text, t, !!e.bold, !!e.italic, e.wrapWidth) : e.text.split(`
`);
  e.maxHeight != null && (n = n.slice(0, Math.max(0, Math.floor(e.maxHeight / t))));
  const o = e.padV ?? t / 3, i = e.padH ?? t / 3, r = e.offsetX ?? 0, l = e.offsetY ?? 0, s = e.boxWidthFromWrap && e.wrapWidth != null ? e.wrapWidth : Math.max(0, ...n.map((M) => Ut(M, t, !!e.bold, !!e.italic)));
  let c = Math.round(s + 2 * i);
  c % 2 && (c += 1);
  const a = e.lineSpacing ?? 0, f = t * n.length + a * Math.max(0, n.length - 1) + 2 * o, h = e.vert === "bottom" ? e.y - f - l : e.vert === "middle" ? e.y - f / 2 : e.y + l, x = e.horz === "left" ? e.x + r : e.horz === "center" ? e.x - c / 2 : e.x - c - r, u = e.horz === "center" ? x + c / 2 : e.horz === "left" ? x : x + c, d = e.vert === "middle" ? h + f / 2 : e.vert === "top" ? h : h + f, p = e.horz === "left" ? x + i : e.horz === "right" ? x + c - i : x + c / 2, y = e.horz === "left" ? "start" : e.horz === "right" ? "end" : "middle", m = e.angle ?? 0, b = Math.cos(m), g = Math.sin(m), w = (M, v) => ({ x: (M - u) * b - (v - d) * g + u, y: (M - u) * g + (v - d) * b + d });
  return {
    lines: n,
    fs: t,
    /** Distance between two line centres (fs + lineSpacing). */
    lineStep: t + a,
    tx: p,
    y0: h + o + t / 2 + 0.05 * t,
    anchor: y,
    rotate: `rotate(${m * 180 / Math.PI} ${u} ${d})`,
    box: { left: x, top: h, width: c, height: f },
    poly: [w(x, h), w(x + c, h), w(x + c, h + f), w(x, h + f)]
  };
}
function Ai(e, t, n, o) {
  const [i, r] = t, l = e.points[0];
  if (!i || !r || !l) return null;
  const s = Math.round(Math.atan2(r.y - i.y, r.x - i.x) * 180 / Math.PI), [c, a] = s >= -135 && s <= -45 ? ["center", "bottom"] : s > -45 && s < 45 ? ["left", "middle"] : s >= 45 && s <= 135 ? ["center", "top"] : ["right", "middle"], f = e.style, h = te(l.price, n), x = V(o, {
    id: "price",
    text: h,
    price: l.price,
    digits: n
  });
  return q({
    x: r.x,
    y: r.y,
    text: x,
    fs: f.priceLabelFontSize ?? 12,
    bold: f.priceLabelBold,
    italic: f.priceLabelItalic,
    horz: c,
    vert: a,
    padV: 6,
    padH: 8
  });
}
function Li(e, t, n) {
  const [o, i] = t;
  if (!e.text || !o || !i) return null;
  const r = e.style, l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y), f = !!r.extendLeft, h = !!r.extendRight, x = (l <= n || f) && (s >= 0 || h), u = r.fontSize ?? 14, d = u / 3, p = r.horzLabelsAlign ?? "center", y = r.vertLabelsAlign ?? "middle", m = y === "middle", b = m ? d : 0, w = {
    x: p === "left" ? f ? x ? 0 : s : l : p === "right" ? h ? x ? n : l : s : ((f && x ? 0 : l) + (h && x ? n : s)) / 2,
    y: m ? (c + a) / 2 : y === "top" ? a : c,
    text: e.text,
    fs: u,
    bold: r.bold,
    italic: r.italic,
    vert: y,
    horz: p,
    padV: d,
    padH: b,
    wrapWidth: m ? (h ? n : s) - (f ? 0 : l) - 2 * b : void 0,
    maxHeight: m ? a - c : void 0
  }, M = q(w);
  if (p === "left" && f || p === "right" && h) {
    const v = f ? 0 : Math.max(l, 0), A = (h ? n : Math.min(s, n)) - v - M.box.width;
    if (A < 0) return q({ ...w, offsetX: A });
  }
  return M;
}
function Ue(e, t) {
  return Math.floor(e / t + 0.5 + 1e-7);
}
function Ti(e) {
  const t = new Array(e.length);
  let n = NaN, o = !0;
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    let l;
    r.close > r.open ? l = !0 : r.close < r.open ? l = !1 : r.close > n ? l = !0 : r.close < n ? l = !1 : l = o, t[i] = l, n = r.close, o = l;
  }
  return t;
}
function Ml(e, t, n, o) {
  const i = Math.max(1, Math.round(o)), r = Math.max(0, t - e);
  if (n === "Ticks Per Row") {
    const l = Math.floor(e / i) * i;
    return { start: l, tpr: i, count: Math.max(1, Math.ceil((t - l) / i)) };
  }
  return { start: e, ...vl(r, i) };
}
function vl(e, t) {
  const n = (l) => Math.max(1, Math.ceil(e / l)), o = Math.max(1, Math.floor(e / t)), i = Math.max(1, Math.ceil(e / t)), r = Math.abs(n(o) - t) <= Math.abs(n(i) - t) ? o : i;
  return { tpr: r, count: n(r) };
}
function kl(e) {
  let t = 0;
  const n = (e.length - 1) / 2;
  for (let o = 1; o < e.length; o++)
    (e[o] > e[t] || e[o] === e[t] && Math.abs(o - n) <= Math.abs(t - n)) && (t = o);
  return t;
}
function Al(e, t, n) {
  let o = 0;
  for (const a of e) o += a;
  const i = o * Math.max(0, Math.min(100, n)) / 100;
  let r = t, l = t, s = e[t] ?? 0;
  const c = e.length;
  for (; r > 0 || l < c - 1; ) {
    const a = l < c - 1 ? e[l + 1] : -1, f = r > 0 ? e[r - 1] : -1;
    let h;
    a !== f ? h = a > f : h = l + 1 - t <= t - (r - 1);
    const x = h ? a : f;
    if (s + x > i) break;
    s += x, h ? l++ : r--;
  }
  return [r, l];
}
function ko(e, t, n, o, i, r, l) {
  if (o < n) return null;
  let s = 1 / 0, c = -1 / 0;
  for (let b = n; b <= o; b++) {
    const g = Ue(e[b].low, i), w = Ue(e[b].high, i);
    g < s && (s = g), w > c && (c = w);
  }
  if (!Number.isFinite(s) || !Number.isFinite(c)) return null;
  let a, f, h;
  "fixedTpr" in r ? (f = Math.max(1, r.fixedTpr), a = Math.floor(s / f) * f, h = Math.max(1, Math.ceil((c - a) / f))) : { start: a, tpr: f, count: h } = Ml(s, c, r.layout, r.rowSize);
  const x = new Array(h).fill(0), u = new Array(h).fill(0);
  for (let b = n; b <= o; b++) {
    const g = e[b], w = g.volume ?? 0;
    if (!(w > 0)) continue;
    const M = t[b] ? x : u, v = Ue(g.low, i) - a, k = Ue(g.high, i) - a;
    if (k <= v) {
      M[Math.min(h - 1, Math.max(0, Math.floor(v / f)))] += w;
      continue;
    }
    const A = k - v, L = Math.max(0, Math.floor(v / f)), S = Math.min(h - 1, Math.ceil(k / f) - 1);
    for (let T = L; T <= S; T++) {
      const B = Math.max(v, T * f), W = Math.min(k, (T + 1) * f);
      W > B && (M[T] += w * (W - B) / A);
    }
  }
  const d = x.map((b, g) => b + u[g]), p = kl(d), [y, m] = Al(d, p, l);
  return { lo: a * i, step: f * i, up: x, down: u, poc: p, vaLo: y, vaHi: m, boxLo: s * i, boxHi: c * i };
}
function Ll(e) {
  return { poc: e.lo + (e.poc + 0.5) * e.step, vah: e.lo + (e.vaHi + 1) * e.step, val: e.lo + e.vaLo * e.step };
}
const Tl = [["1", 60], ["5", 300], ["15", 900], ["30", 1800], ["60", 3600], ["240", 14400], ["1D", 86400]];
function Cl(e, t) {
  if (t || e <= 300) return "1S";
  for (const [n, o] of Tl) if (e / o < 5e3) return n;
  return "1D";
}
function Ao(e, t) {
  let n = 0, o = e.length;
  for (; n < o; ) {
    const i = n + o >> 1;
    e[i].time < t ? n = i + 1 : o = i;
  }
  return n;
}
function xn(e, t, n) {
  const o = Math.min(t, n), i = Math.max(t, n), r = [];
  for (const l of e) {
    const s = _(l.time);
    s != null && s >= o && s <= i && r.push(l);
  }
  return r;
}
function Sl(e) {
  const t = e.length;
  if (t < 2) return null;
  let n = 0, o = 0, i = 0, r = 0, l = 0;
  for (let u = 0; u < t; u++) {
    const d = e[u];
    n += u, o += d, i += u * u, r += u * d, l += d * d;
  }
  const s = t * i - n * n;
  if (Math.abs(s) < 1e-9) return null;
  const c = (t * r - n * o) / s, a = (o - c * n) / t;
  let f = 0;
  for (let u = 0; u < t; u++) {
    const d = e[u] - (a + c * u);
    f += d * d;
  }
  const h = t * l - o * o, x = h > 1e-12 ? (t * r - n * o) / Math.sqrt(s * h) : 0;
  return { m: c, b: a, sd: Math.sqrt(f / (t - 1)), r: x };
}
function Il(e, t) {
  const [n, o] = e;
  if (o.x <= n.x || t <= o.x) return e;
  const i = (t - n.x) / (o.x - n.x);
  return [n, { x: t, y: n.y + (o.y - n.y) * i }];
}
function Ci(e, t, n) {
  const o = e.points[1], i = _(e.points[0].time), r = o ? _(o.time) : null;
  if (!t || i == null || r == null) return null;
  const l = xn(t.bars(), i, r), s = e.style.regressionSource ?? "close", c = Sl(l.map((A) => Si(A, s)));
  if (!c) return null;
  const a = l.length, f = c.b, h = c.b + c.m * (a - 1);
  let x = -1 / 0, u = -1 / 0;
  for (let A = 0; A < a; A++) {
    const L = c.b + c.m * A;
    x = Math.max(x, l[A].high - L), u = Math.max(u, L - l[A].low);
  }
  const d = e.style.useUpperDeviation === !1 ? x : (e.style.upperDeviation ?? 2) * c.sd, p = e.style.useLowerDeviation === !1 ? -u : (e.style.lowerDeviation ?? -2) * c.sd, y = (A, L) => {
    const S = t.timeToX(A), T = t.priceToY(L);
    return S == null || T == null ? null : { x: S, y: T };
  }, m = y(l[0].time, f), b = y(l[a - 1].time, h);
  if (!m || !b) return null;
  const g = y(l[0].time, f + d), w = y(l[a - 1].time, h + d), M = y(l[0].time, f + p), v = y(l[a - 1].time, h + p), k = (A) => e.style.extendRight && n != null ? Il(A, n) : A;
  return {
    center: k([m, b]),
    upper: g && w ? k([g, w]) : null,
    lower: M && v ? k([M, v]) : null,
    pearsons: c.r,
    anchors: i <= r ? [m, b] : [b, m]
  };
}
function Si(e, t) {
  switch (t) {
    case "open":
      return e.open;
    case "high":
      return e.high;
    case "low":
      return e.low;
    case "close":
      return e.close;
    case "hl2":
      return (e.high + e.low) / 2;
    case "ohlc4":
      return (e.open + e.high + e.low + e.close) / 4;
    case "hlcc4":
      return (e.high + e.low + e.close + e.close) / 4;
    case "hlc3":
    default:
      return (e.high + e.low + e.close) / 3;
  }
}
function Cn(e, t, n) {
  const o = n === "upper" ? e.vwapUpper : e.vwapLower, i = (e.levels ?? Xn)[t], r = go[t] ?? go[0];
  return (o == null ? void 0 : o[t]) ?? { ...r, color: (i == null ? void 0 : i.color) ?? r.color, width: (i == null ? void 0 : i.width) ?? r.width };
}
const Lo = /* @__PURE__ */ new WeakMap();
function Ii(e, t, n, o) {
  const i = t[t.length - 1], r = `${n}|${o}|${t.length}|${i ? `${_(i.time)}:${i.close}:${i.volume}` : ""}`;
  let l = Lo.get(t);
  l || (l = /* @__PURE__ */ new Map(), Lo.set(t, l));
  const s = l.get(e.id);
  if (s && s.key === r) return s.data;
  let c = 0, a = t.length;
  for (; c < a; ) {
    const m = c + a >> 1, b = _(t[m].time);
    b != null && b < n ? c = m + 1 : a = m;
  }
  const f = t.length - c, h = new Float64Array(Math.max(0, f)), x = new Float64Array(Math.max(0, f));
  let u = 0, d = 0, p = 0;
  for (let m = 0; m < f; m++) {
    const b = t[c + m], g = Si(b, o), w = b.volume && b.volume > 0 ? b.volume : 1;
    u += g * w, d += g * g * w, p += w;
    const M = u / p;
    h[m] = M, x[m] = Math.sqrt(Math.max(0, d / p - M * M));
  }
  const y = { start: c, vwap: h, sd: x };
  return l.set(e.id, { key: r, data: y }), y;
}
function To(e, t) {
  let n = 0, o = e.length;
  for (; n < o; ) {
    const i = n + o >> 1, r = _(e[i].time);
    r != null && r < t ? n = i + 1 : o = i;
  }
  return n;
}
function El(e, t) {
  var n;
  return t ? ((n = Bl(e, t.bars())) == null ? void 0 : n.vwap) ?? null : null;
}
function Bl(e, t) {
  const n = e.points[0] ? _(e.points[0].time) : null;
  if (n == null || t.length === 0) return null;
  const o = Ii(e, t, n, e.style.vwapSource ?? "hlc3"), i = o.vwap.length - 1;
  return i >= 0 ? { vwap: o.vwap[i], sd: o.sd[i] } : null;
}
function Ei(e, t) {
  const n = _(e.points[0].time), o = { line: [], bands: [] };
  if (!t || n == null) return o;
  const i = e.style.vwapSource ?? "hlc3";
  o.bands = (e.style.levels ?? Xn).map((h, x) => ({ level: h, index: x, upper: [], lower: [] })).filter((h) => h.level.visible);
  const r = e.style.vwapBandsMode === "percent", l = t.bars();
  if (l.length === 0) return o;
  const s = Ii(e, l, n, i);
  let c = s.start, a = l.length;
  const f = t.visibleTimeRange();
  f && (c = Math.max(c, To(l, f.from) - 1), a = Math.min(a, To(l, f.to) + 2));
  for (let h = c; h < a; h++) {
    const x = h - s.start, u = l[h], d = s.vwap[x], p = t.timeToX(u.time), y = t.priceToY(d);
    if (!(p == null || y == null) && (o.line.push({ x: p, y }), o.bands.length > 0)) {
      const m = r ? d * 0.01 : s.sd[x];
      for (const b of o.bands) {
        const g = t.priceToY(d + b.level.coeff * m), w = t.priceToY(d - b.level.coeff * m);
        g != null && b.upper.push({ x: p, y: g }), w != null && b.lower.push({ x: p, y: w });
      }
    }
  }
  return o;
}
function Bi(e, t, n = 32) {
  const o = t.x - e.x, i = t.y - e.y;
  if (Math.abs(o) < 1 || Math.abs(i) < 1) return [e, t];
  const r = Math.abs(o), l = Math.abs(i), s = i < 0 ? Math.PI / 2 : -Math.PI / 2, c = o > 0 ? 0 : i < 0 ? Math.PI : -Math.PI, a = [];
  for (let f = 0; f <= n; f++) {
    const h = s + (c - s) * f / n;
    a.push({ x: e.x + r * Math.cos(h), y: t.y + l * Math.sin(h) });
  }
  return a;
}
function $l(e, t) {
  const n = e.points[1];
  if (!t || !n) return "waiting";
  const o = _(n.time);
  if (o == null) return "waiting";
  const i = t.bars();
  if (i.length === 0) return "waiting";
  const r = _(i[i.length - 1].time);
  if (r == null || o > r) return "waiting";
  let l = null, s = !1;
  for (let a = i.length - 1; a >= 0; a--) {
    const f = _(i[a].time);
    if (f != null && f <= o) {
      l = i[a], s = a === i.length - 1;
      break;
    }
  }
  return l ? (n.price > e.points[0].price ? l.high >= n.price : l.low <= n.price) ? "success" : s ? "waiting" : "failure" : "waiting";
}
const Co = /* @__PURE__ */ new WeakMap();
function Pl(e) {
  let t = Co.get(e);
  return (!t || t.length !== e.length) && (t = Ti(e), Co.set(e, t)), t;
}
function $i(e, t, n, o = {}) {
  const i = xn(e, t, n);
  if (i.length === 0) return null;
  const r = Math.min(1, Math.max(0, o.vaShare ?? 0.7)) * 100, l = o.tick && o.tick > 0 ? o.tick : 0.01, s = { layout: o.rowsLayout === "ticks" ? "Ticks Per Row" : "Number Of Rows", rowSize: Math.max(1, Math.round(o.rows ?? 24)) }, c = _(i[0].time) ?? 0, a = _(i[i.length - 1].time) ?? c;
  let f = i, h = 0, x = i.length - 1;
  const u = o.lower;
  if (u) {
    const g = u.barEnd(a), w = u.bars(Cl(g - c, u.seconds), c);
    if (w && w.length) {
      const M = w, v = Ao(M, c), k = Ao(M, g) - 1;
      k >= v && (f = w, h = v, x = k);
    }
  }
  const d = f === i ? Ti(i) : Pl(f), p = ko(f, d, h, x, l, s, r);
  if (!p) return null;
  let y = null;
  if (o.developing) {
    y = [];
    let g = h;
    for (let w = 0; w < i.length; w++) {
      const M = w + 1 < i.length ? _(i[w + 1].time) ?? 1 / 0 : 1 / 0;
      for (; g + 1 <= x && (_(f[g + 1].time) ?? 0) < M; ) g++;
      if ((_(f[h].time) ?? 0) >= M) continue;
      const v = g === x ? p : ko(f, d, h, g, l, s, r);
      if (!v) continue;
      const k = Ll(v);
      y.push({ time: i[w].time, poc: k.poc, vah: k.vah, val: k.val });
    }
  }
  const m = p.up.map((g, w) => ({ up: g, down: p.down[w] })), b = m.map((g) => g.up + g.down);
  return {
    lo: p.lo,
    hi: p.lo + m.length * p.step,
    step: p.step,
    rows: m,
    poc: p.poc,
    vaFrom: p.vaLo,
    vaTo: p.vaHi,
    maxTotal: Math.max(...b),
    maxDelta: Math.max(...m.map((g) => Math.abs(g.up - g.down))),
    lastTime: i[i.length - 1].time,
    developing: y
  };
}
function Pi(e, t) {
  const n = Zn(e.kind, e.style);
  return {
    rowsLayout: n.rowsLayout,
    rows: n.rows,
    tick: t.pipSize(),
    vaShare: n.vaVolume / 100,
    developing: n.developingPoc.visible || n.developingVah.visible || n.developingVal.visible,
    lower: t.lowerTimeframe
  };
}
function Ri(e, t, n) {
  if (!n) return null;
  const o = n.bars();
  if (o.length === 0) return null;
  const i = _(e.points[0].time), r = _(o[o.length - 1].time);
  if (i == null || r == null) return null;
  const l = $i(o, i, r, Pi(e, n));
  if (!l) return null;
  const s = n.timeToX(l.lastTime), c = n.priceToY(l.hi), a = n.priceToY(l.lo);
  return s == null || c == null || a == null ? null : { left: t[0].x, right: s, top: Math.min(c, a), bottom: Math.max(c, a), vp: l };
}
function Di(e, t, n) {
  if (!n || e.points.length < 2 || t.length < 2) return null;
  const o = _(e.points[0].time), i = _(e.points[1].time);
  if (o == null || i == null) return null;
  const r = n.bars(), l = Zn(e.kind, e.style).extendRight, s = r.length ? _(r[r.length - 1].time) : null, c = Math.min(o, i), a = l && s != null ? Math.max(s, c) : Math.max(o, i), f = $i(r, c, a, Pi(e, n));
  if (!f) return null;
  const h = n.priceToY(f.hi), x = n.priceToY(f.lo);
  if (h == null || x == null) return null;
  const u = Math.min(t[0].x, t[1].x), d = l ? n.timeToX(f.lastTime) : null, p = d != null ? Math.max(u, d) : Math.max(t[0].x, t[1].x);
  return { left: u, right: p, top: Math.min(h, x), bottom: Math.max(h, x), vp: f };
}
function Oi(e, t, n, o) {
  const [i, r] = t, l = (e.style.levels ?? o).filter((M) => M.visible), s = (e.style.vLevels ?? e.style.levels ?? o).filter((M) => M.visible), c = !!e.style.reverse, a = e.points[0], f = e.points[1] ?? e.points[0], h = c ? a.price : f.price, x = c ? f.price - a.price : a.price - f.price, u = c ? i.y : r.y, d = c ? r.y - i.y : i.y - r.y, p = l.map((M) => {
    const v = (n == null ? void 0 : n.priceToY(h + M.coeff * x)) ?? u + M.coeff * d;
    return { coeff: M.coeff, color: M.color, y: v };
  }), y = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, m = (n == null ? void 0 : n.timeToBarIndex(f.time)) ?? null, b = c ? i.x : r.x, g = c ? r.x - i.x : i.x - r.x, w = s.map((M) => {
    let v = null;
    if (n && y != null && m != null) {
      const k = n.barIndexToTime(Math.round((c ? y : m) + M.coeff * (c ? m - y : y - m)));
      v = k != null ? n.timeToX(k) : null;
    }
    return { coeff: M.coeff, color: M.color, x: v ?? b + M.coeff * g };
  });
  return {
    h: p,
    v: w,
    box: { left: Math.min(i.x, r.x), top: Math.min(i.y, r.y), right: Math.max(i.x, r.x), bottom: Math.max(i.y, r.y) }
  };
}
function Sn(e, t, n, o) {
  const i = t.x - e.x, r = t.y - e.y, l = Math.hypot(i, r);
  if (l < 1e-9) return t;
  const s = Math.max(1, 2 * (n + o) / l);
  return { x: e.x + i * s, y: e.y + r * s };
}
const Rl = ["bars", "oc", "line", "line-open", "line-high", "line-low", "line-hl2"];
function So(e, t) {
  const [n, o, i, r] = e;
  switch (t) {
    case "bars":
      return [o, i];
    case "oc":
      return [n, r];
    case "line":
      return [r];
    case "line-open":
      return [n];
    case "line-high":
      return [o];
    case "line-low":
      return [i];
    default:
      return [(o + i) / 2];
  }
}
function Io(e, t, n, o) {
  const [i, r, l, s] = e;
  if (t === "line-hl2") return (r + l) / 2;
  const c = n !== o;
  switch (t) {
    case "bars":
      return c ? r : l;
    case "oc":
      return c ? i : s;
    case "line":
      return s;
    case "line-open":
      return i;
    case "line-high":
      return r;
    default:
      return l;
  }
}
function zi(e, t, n) {
  var W;
  if (e.kind !== "bar-pattern" || !n) return null;
  const o = ((W = e.pattern) == null ? void 0 : W.bars) ?? [];
  if (o.length === 0 || t.length < 2) return null;
  const i = e.style, [r, l] = t, s = Rl.includes(i.patternMode ?? "") ? i.patternMode : "bars";
  let c = o;
  if (i.mirrored) {
    let H = 1 / 0, N = -1 / 0;
    for (const $ of c)
      H = Math.min(H, $[2], $[1]), N = Math.max(N, $[1], $[2]);
    if (H < N) {
      const $ = (H + N) / 2, E = (R) => $ - (R - $);
      c = c.map(([R, U, X, Mt]) => [E(R), E(U), E(X), E(Mt)]);
    }
  }
  i.flipped && (c = [...c].reverse());
  const a = !!i.mirrored != !!i.flipped, f = a ? e.points[1].price : e.points[0].price, h = a ? e.points[0].price : e.points[1].price, x = n.priceToY(f), u = n.priceToY(h), d = Io(c[0], s, !0, !!i.flipped), p = Io(c[c.length - 1], s, !1, !!i.flipped), y = n.priceToY(d), m = n.priceToY(p);
  if (x == null || u == null || y == null || m == null) return null;
  const b = m !== y ? +((u - x) / (m - y)).toFixed(8) : 1, g = (H) => (n.priceToY(H) ?? 0) * b, w = n.timeToBarIndex(e.points[0].time), M = n.timeToBarIndex(e.points[1].time), k = w == null || M == null || w <= M ? { x: r.x, y: x } : { x: l.x, y: u }, A = c.length, L = A > 1 ? Math.abs(r.x - l.x) / (A - 1) : 0, S = k.y - g(d), T = c.map((H, N) => Math.round(k.x + N * L + 0.5)), B = s !== "bars" && s !== "oc";
  return B ? { lineMode: B, bars: [], line: c.map((H, N) => ({ x: T[N], y: Math.round(g(So(H, s)[0])) + S })) } : {
    lineMode: B,
    line: [],
    bars: c.map((H, N) => {
      const [$, E] = So(H, s), R = Math.round(g($)) + S, U = Math.round(g(E)) + S;
      return { x: T[N], top: Math.min(R, U), bottom: Math.max(R, U) };
    })
  };
}
let Ee = null;
function Dl(e, t) {
  return Ee || (Ee = document.createElement("canvas").getContext("2d")), Ee ? (Ee.font = t, Ee.measureText(e).width) : e.length * 8;
}
function Wi(e, t) {
  const n = e.text ?? "";
  if (n === "" || e.kind !== "arrow-mark-up" && e.kind !== "arrow-mark-down") return null;
  const o = e.style, i = o.fontSize ?? 14, r = i / 3, l = Math.ceil(i), s = n.split(`
`), c = `${o.italic ? "italic " : ""}${o.bold ? "bold " : ""}${i}px ${getComputedStyle(document.body).fontFamily}`;
  let a = Math.round(Math.max(...s.map((x) => Dl(x, c))) + 2 * r);
  a % 2 && (a += 1);
  const f = s.length * l + 2 * r, h = e.kind === "arrow-mark-up" ? t.y + 20 : t.y - 20 - f;
  return { left: t.x - a / 2, top: h, width: a, height: f, lines: s, lineH: l, pad: r };
}
const Jt = 8, gt = 1, Ol = 2, Hi = 120, _i = 1.3, zl = "#2962ff", Wl = "rgba(41, 98, 255, 0.2)", Eo = 3, xe = 1024;
function Hl(e) {
  return xe + (e.row == null ? 0 : e.row + 1) * xe + (e.col == null ? 0 : e.col + 1);
}
function Fi(e) {
  if (e < xe) return null;
  const t = e - xe, n = Math.floor(t / xe), o = t % xe;
  return { row: n === 0 ? null : n - 1, col: o === 0 ? null : o - 1 };
}
function Vt(e) {
  return e.tableCells ?? [["", "", ""], ["", "", ""], ["", "", ""]];
}
function ze(e) {
  var o;
  const t = ((o = Vt(e)[0]) == null ? void 0 : o.length) ?? 0, n = e.tableColWidths ?? [];
  return Array.from({ length: t }, (i, r) => n[r] ?? Hi);
}
function Qn(e) {
  const t = Vt(e).length, n = e.tableRowHeights ?? [];
  return Array.from({ length: t }, (o, i) => n[i] ?? 0);
}
const Ni = (e) => e.fontSize ?? 14, Yi = (e) => Ut("0", e, !1, !1);
function _l(e) {
  return Yi(e) + 2 * Jt + 2 * gt;
}
function Ui(e) {
  return e + 2 * Jt + gt;
}
function Fl(e, t) {
  return Math.max(e - 2 * Jt - 2 * gt, Yi(t));
}
function Vi(e, t, n) {
  return e === "" ? [] : un(e, n, !1, !1, Fl(t, n));
}
function Nl(e, t) {
  return e * t + (e - 1) * t * (_i - 1) + 2 * Jt + 2 * gt;
}
function Gi(e, t = Vt(e), n = ze(e)) {
  const o = Ni(e), i = Qn(e), r = [];
  return { heights: i.map((s, c) => {
    var f;
    let a = Ui(o);
    for (let h = 0; h < n.length; h++) a = Math.max(a, Nl(Vi(((f = t[c]) == null ? void 0 : f[h]) ?? "", n[h], o).length, o));
    return r.push(a), Math.max(s, a);
  }), mins: r };
}
function Jn(e, t) {
  const n = e.style, o = Ni(n), i = Vt(n), r = ze(n), { heights: l } = Gi(n, i, r), s = [Math.round(t.x)];
  let c = 0;
  for (const h of r)
    c += h, s.push(Math.round(t.x + c));
  const a = [Math.round(t.y)];
  c = 0;
  for (const h of l)
    c += h, a.push(Math.round(t.y + c));
  const f = i.map((h) => h.map((x, u) => Vi(x, r[u], o)));
  return { left: s[0], top: a[0], right: s[s.length - 1], bottom: a[a.length - 1], xs: s, ys: a, cells: i, lines: f, fs: o };
}
function Xi(e) {
  return [
    { x: e.left, y: e.top },
    { x: e.left, y: e.bottom },
    { x: e.right, y: e.top },
    { x: e.right, y: e.bottom }
  ];
}
function Yl(e, t, n) {
  if (n) {
    let o = null, i = null;
    if (t.x >= e.left && t.x <= e.right) {
      for (let r = 0; r < e.ys.length - 1; r++) if (Math.abs(t.y - e.ys[r + 1]) <= Eo + pe()) {
        o = r;
        break;
      }
    }
    if (t.y >= e.top && t.y <= e.bottom) {
      for (let r = 0; r < e.xs.length - 1; r++) if (Math.abs(t.x - e.xs[r + 1]) <= Eo + pe()) {
        i = r;
        break;
      }
    }
    if (o != null || i != null) return { edge: { row: o, col: i } };
  }
  for (let o = 0; o < e.ys.length - 1; o++)
    for (let i = 0; i < e.xs.length - 1; i++)
      if (t.x >= e.xs[i] && t.x <= e.xs[i + 1] && t.y >= e.ys[o] && t.y <= e.ys[o + 1]) return { cell: [o, i] };
  return null;
}
function In(e, t, n) {
  const o = (c) => c.reduce((a, f) => a + f, 0);
  let i = o(e), r = Math.max(n, o(t));
  if (i === r) return [...e];
  if (r < i)
    for (let c = 0; c < e.length; c++) e[c] === t[c] && (i -= e[c], r -= e[c]);
  const l = r / i, s = e.map((c, a) => Math.max(t[a], c * l));
  return o(s) > r + 0.01 ? In(s, t, n) : s;
}
function Ul(e, t, n) {
  var c;
  const o = Vt(e).map((a) => [...a]), i = ze(e), r = Qn(e), [l, s] = n ?? [o.length - 1, (((c = o[0]) == null ? void 0 : c.length) ?? 1) - 1];
  if (t === "row") {
    const a = l + 1;
    o.splice(a, 0, new Array(i.length).fill("")), r.splice(a, 0, 0);
  } else {
    const a = s + 1;
    for (const f of o) f.splice(a, 0, "");
    i.splice(a, 0, Hi);
  }
  return { tableCells: o, tableColWidths: i, tableRowHeights: r };
}
function Vl(e, t) {
  var o;
  const n = Vt(e);
  return t === "row" ? n.length > 1 : (((o = n[0]) == null ? void 0 : o.length) ?? 0) > 1;
}
function Gl(e, t, n) {
  const o = Vt(e).map((a) => [...a]), i = ze(e), r = Qn(e), [l, s] = n;
  if (t === "row")
    o.splice(l, 1), r.splice(l, 1);
  else {
    for (const a of o) a.splice(s, 1);
    i.splice(s, 1);
  }
  const c = [Math.min(l, o.length - 1), Math.min(s, i.length - 1)];
  return { patch: { tableCells: o, tableColWidths: i, tableRowHeights: r }, cell: c };
}
function Xl(e, t, n) {
  const o = Vt(e).map((i) => [...i]);
  return o[t[0]] && (o[t[0]][t[1]] = n), { tableCells: o };
}
const eh = 2e6, Bo = 2e3, nh = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }, Wt = /* @__PURE__ */ new Map();
let ji = () => Promise.reject(new Error("no image reader"));
const En = /* @__PURE__ */ new Set();
function oh(e) {
  ji = e;
}
function jl(e) {
  return En.add(e), () => En.delete(e);
}
function qi() {
  for (const e of En) e();
}
function ql(e) {
  return new Promise((t, n) => {
    const o = new Image();
    o.onload = () => t({ url: e, width: o.naturalWidth, height: o.naturalHeight }), o.onerror = () => n(new Error("image decode failed")), o.src = e;
  });
}
function to(e) {
  if (!e) return null;
  const t = Wt.get(e);
  return t && t !== "loading" && t !== "error" ? t : (t || (Wt.set(e, "loading"), ji(e).then((n) => ql(URL.createObjectURL(n))).then(
    (n) => Wt.set(e, n),
    (n) => {
      Wt.set(e, "error"), console.warn("[image] read failed:", n);
    }
  ).then(qi)), null);
}
function Zl(e) {
  return !!e && Wt.get(e) === "error";
}
function Zi(e, t) {
  const n = e.image, o = to(n == null ? void 0 : n.name);
  if (!n || !o || o.width > Bo || o.height > Bo) return null;
  const i = t.x + (n.dx ?? 0);
  return { left: i - n.cssWidth / 2, top: t.y - n.cssHeight / 2, right: i + n.cssWidth / 2, bottom: t.y + n.cssHeight / 2 };
}
function Ki(e) {
  return [
    { x: e.left + 1, y: e.top + 1 },
    { x: e.right - 1, y: e.top + 1 },
    { x: e.left + 1, y: e.bottom - 1 },
    { x: e.right - 1, y: e.bottom - 1 }
  ];
}
const Kl = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
function Ql(e, t, n, o) {
  const i = Math.min(Math.min(1, n / 4 / e), Math.min(1, o / 4 / t));
  return { cssWidth: Math.round(i * e), cssHeight: Math.round(i * t) };
}
function ih(e, t) {
  (!Wt.has(e) || Wt.get(e) === "error") && Wt.set(e, t), qi();
}
const Qi = (e, t) => V(e, { id: "caption", text: t }), Jl = "Add text", ts = {
  text: "Text",
  note: "Add text",
  pin: "Note",
  comment: "Comment",
  "price-note": "Price note",
  signpost: "Signpost",
  callout: "Callout"
};
function es(e, t) {
  const n = !!(e.text && e.text.length > 0);
  return { txt: n ? e.text : Qi(t, ts[e.kind] ?? "Text"), faint: !n };
}
function Ji(e, t, n, o, i) {
  const { txt: r, faint: l } = es(e, i), s = t.fontSize ?? 14, c = Ut(r, s, !1, !1) + 16, a = s + 12, f = Math.round(180 * Math.atan2(o.y - n.y, o.x - n.x) / Math.PI);
  let h = o.x, x = o.y - a / 2;
  return f >= -135 && f <= -45 ? (h = o.x - c / 2, x = o.y - a) : f > -45 && f < 45 ? h = o.x : f >= 45 && f <= 135 ? (h = o.x - c / 2, x = o.y) : h = o.x - c, { txt: r, faint: l, fs: s, box: { left: h, top: x, width: c, height: a } };
}
function It(e, t) {
  return e.text ? { text: e.text, faint: !1 } : { text: Qi(t, Jl), faint: !0 };
}
function tr(e, t, n) {
  const o = e.style, i = o.fontSize ?? 14, r = i / 6;
  return q({
    x: t.x,
    y: t.y,
    text: It(e, n).text,
    fs: i,
    bold: o.bold,
    italic: o.italic,
    vert: "top",
    horz: "left",
    padV: r,
    padH: r,
    wrapWidth: o.wordWrap ? o.wordWrapWidth ?? 200 : void 0,
    boxWidthFromWrap: !0
  });
}
function er(e, t, n) {
  const i = e.style.fontSize ?? 16, r = Math.round(i / 1.3), l = q({ x: t.x, y: t.y, text: It(e, n).text, fs: i, vert: "bottom", horz: "left", padV: r, padH: 12 }), s = Math.min(l.box.width, i + 2 * r) / 2;
  return { l, r: s };
}
function ns(e, t, n, o, [i, r, l, s]) {
  return `M ${e + i} ${t} H ${e + n - r} A ${r} ${r} 0 0 1 ${e + n} ${t + r} V ${t + o - l} A ${l} ${l} 0 0 1 ${e + n - l} ${t + o} H ${e + s} A ${s} ${s} 0 0 1 ${e} ${t + o - s} V ${t + i} A ${i} ${i} 0 0 1 ${e + i} ${t} Z`;
}
const os = "m12 30 .88-.77C20.25 22.73 24 17.07 24 12.09 24 5.04 18.54 0 12 0S0 5.04 0 12.1c0 4.97 3.75 10.64 11.12 17.13L12 30Zm0-13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z";
function nr(e, t, n, o) {
  const i = e.style, r = i.fontSize ?? 14, l = Math.min(236, n), s = un(It(e, o).text, r, !!i.bold, !!i.italic, l - 24);
  let c = s.length * r + 24;
  s.length > 1 && (c += 5 * (s.length - 1));
  let a = Math.round(t.x - l / 2), f = Math.round(t.y - 30 - c - 13);
  const h = t.x < 24 || t.x + 24 > n;
  let x = h ? null : "top";
  return f < 10 ? f = t.y + 13 : h || (x = "bottom"), a < 10 ? a = 10 : a + l + 10 > n && (a = n - l - 10), { fs: r, width: l, height: c, left: a, top: f, lines: s, caret: x, marker: { left: t.x - 12, top: t.y - 30, right: t.x + 12, bottom: t.y } };
}
function $o(e, t) {
  const { left: n, top: o, width: i, height: r, caret: l } = e, s = 4, c = t - 6, a = t + 6;
  let f = `M ${n} ${o + s} A ${s} ${s} 0 0 1 ${n + s} ${o}`;
  return l === "top" && (f += ` L ${c} ${o} L ${t} ${o - 10} L ${a} ${o}`), f += ` L ${n + i - s} ${o} A ${s} ${s} 0 0 1 ${n + i} ${o + s} L ${n + i} ${o + r - s} A ${s} ${s} 0 0 1 ${n + i - s} ${o + r}`, l === "bottom" && (f += ` L ${a} ${o + r} L ${t} ${o + r + 10} L ${c} ${o + r}`), f += ` L ${n + s} ${o + r} A ${s} ${s} 0 0 1 ${n} ${o + r - s} Z`, f;
}
function is(e) {
  const t = (e == null ? void 0 : e.pipSize()) ?? 0.01;
  return Math.max(0, Math.min(8, Math.round(-Math.log10(t))));
}
function or(e, t) {
  const n = is(t), o = te(e, n);
  return V(t, { id: "price", text: o, price: e, digits: n });
}
function ir(e, t, n) {
  const o = Ut(e, n, !0, !1) + 20, i = n + 10, r = t.x + 9, l = t.y - (i + 15);
  return { x: r, y: l, w: o, h: i, fs: n };
}
function rs(e) {
  const { x: t, y: n, w: o, h: i } = e, r = 3;
  return `M ${t + 12} ${n + i} L ${t - 9} ${n + i + 15} L ${t + 5} ${n + i} L ${t + r} ${n + i} A ${r} ${r} 0 0 1 ${t} ${n + i - r} L ${t} ${n + r} A ${r} ${r} 0 0 1 ${t + r} ${n} L ${t + o - r} ${n} A ${r} ${r} 0 0 1 ${t + o} ${n + r} L ${t + o} ${n + i - r} A ${r} ${r} 0 0 1 ${t + o - r} ${n + i} Z`;
}
function rr(e, t, n) {
  const o = e.style, i = o.fontSize ?? 14, r = o.wordWrap ? o.wordWrapWidth ?? 200 : void 0, l = un(It(e, n).text, i, !!o.bold, !!o.italic, r), s = r ?? Math.max(0, ...l.map((u) => Ut(u, i, !!o.bold, !!o.italic))), c = i * l.length, a = s + 20, f = c + 20, h = t.x - a / 2, x = t.y - f / 2;
  return { fs: i, lines: l, textW: s, textH: c, x: h, y: x, w: a, h: f, wrap: r };
}
function ls(e, t, n) {
  const { x: o, y: i, w: r, h: l, textW: s, textH: c } = e, a = t.x - o, f = t.y - i, h = n.x - o, x = n.y - i;
  let u = 0;
  t.x > o + r ? u = 20 : t.x > o && (u = 10), t.y > i + l ? u += 2 : t.y > i && (u += 1);
  const d = s + 4 > 16, p = c + 4 > 16, y = (g, w) => `${o + g} ${i + w}`, m = (g, w) => `A 8 8 0 0 1 ${y(g, w)}`;
  let b = `M ${y(8, 0)}`;
  return u === 10 ? b += d ? ` L ${y(h - 8, 0)} L ${y(a, f)} L ${y(h + 8, 0)} L ${y(r - 8, 0)}` : ` L ${y(a, f)} L ${y(r - 8, 0)}` : b += ` L ${y(r - 8, 0)}`, b += u === 20 ? ` L ${y(a, f)} L ${y(r, 8)}` : ` ${m(r, 8)}`, u === 21 ? b += p ? ` L ${y(r, x - 8)} L ${y(a, f)} L ${y(r, x + 8)} L ${y(r, l - 8)}` : ` L ${y(a, f)} L ${y(r, l - 8)}` : b += ` L ${y(r, l - 8)}`, b += u === 22 ? ` L ${y(a, f)} L ${y(r - 8, l)}` : ` ${m(r - 8, l)}`, u === 12 ? b += d ? ` L ${y(h + 8, l)} L ${y(a, f)} L ${y(h - 8, l)} L ${y(8, l)}` : ` L ${y(a, f)} L ${y(8, l)}` : b += ` L ${y(8, l)}`, b += u === 2 ? ` L ${y(a, f)} L ${y(0, l - 8)}` : ` ${m(0, l - 8)}`, u === 1 ? b += p ? ` L ${y(0, x + 8)} L ${y(a, f)} L ${y(0, x - 8)} L ${y(0, 8)}` : ` L ${y(a, f)} L ${y(0, 8)}` : b += ` L ${y(0, 8)}`, b += u === 0 ? ` L ${y(a, f)} L ${y(8, 0)}` : ` ${m(8, 0)}`, b + " Z";
}
const jt = { pole: "#808080", labelBg: "#0f0f0f", labelBorder: "#2e2e2e", labelText: "#dbdbdb", plateBorder: "#0f0f0f" };
function lr(e, t) {
  const n = e.barAt(t.time);
  return n ? { high: n.high, low: n.low } : null;
}
function sr(e, t, n) {
  const o = lr(e, t), i = e.priceToY(t.price);
  if (i == null) return 50;
  let r = 1, l = n / 2;
  o ? (r = t.price >= o.low ? 1 : -1, l = e.priceToY(r === 1 ? o.high : o.low) ?? l) : r = i <= n / 2 ? 1 : -1;
  const s = r === 1 ? l : n - l, c = Math.min(n, Math.abs(i - l));
  return s > 0 ? Math.max(0, Math.min(100, 100 * c / s)) * r : 50 * r;
}
function ss(e, t, n, o) {
  const i = Math.min(t, Math.max(0, o === 1 ? n : t - n));
  return n - o * Math.abs(i * e / 100);
}
function eo(e, t, n, o) {
  const i = e.style, r = i.signpostPosition ?? 50, l = r >= 0 ? 1 : -1, s = lr(n, e.points[0]), c = s ? n.priceToY(l === 1 ? s.high : s.low) : null, a = c != null, f = a ? c : o / 2, h = a ? f - l * 3 : o, x = i.fontSize ?? 12, u = (v) => q({
    x: t.x,
    y: v,
    text: It(e, n).text,
    fs: x,
    bold: i.bold,
    italic: i.italic,
    vert: l === 1 ? "top" : "bottom",
    horz: "center",
    padV: 6,
    padH: 8,
    wrapWidth: 134,
    lineSpacing: 3
  });
  let d = ss(r, o, f, l), p = u(d);
  const y = p.box.height, m = l === 1 ? Math.min(h - y, d) : Math.max(h + y, d);
  m !== d && (d = m, p = u(d));
  const b = i.showImage ? 80 : 0, g = d + (y + b) * l, w = d + (y + 10 + 35) * l, M = i.showImage ? [d + y * l, d + y * l + 10 * l] : null;
  return { l: p, anchor: { x: t.x, y: d }, poleStart: h, poleEnd: g, plateY: w, gap: M, n: l, x: t.x };
}
function Po(e, t, n, o) {
  const i = t.yToPrice(o);
  return i == null ? null : sr(t, { time: e.points[0].time, price: i }, n);
}
const Z = () => ({ hit: "body", background: !0 }), qt = (e, t) => t && (e == null ? void 0 : e.hit) === "body" && e.background ? { hit: "body" } : e, rt = (e) => e.style.fillBackground !== !1;
function dn(e, t, n) {
  for (let o = 0; o < t.length; o++)
    if (D(e.x, e.y, t[o], t[(o + 1) % t.length]) <= n) return !0;
  return !1;
}
function Yt(e, t, n, o, i) {
  return Math.abs(e.y - t) <= i && e.x >= Math.min(n, o) - i && e.x <= Math.max(n, o) + i;
}
function be(e, t, n, o, i) {
  return Math.abs(e.x - t) <= i && e.y >= Math.min(n, o) - i && e.y <= Math.max(n, o) + i;
}
function ee(e, t, n, o, i) {
  return e.x >= Math.min(t, o) && e.x <= Math.max(t, o) && e.y >= Math.min(n, i) && e.y <= Math.max(n, i);
}
function cr(e, t, n, o, i) {
  return (e / (n + i)) ** 2 + (t / (o + i)) ** 2 > 1 ? !1 : !(n > i && o > i && (e / (n - i)) ** 2 + (t / (o - i)) ** 2 < 1);
}
const Ft = (e, t) => yt({ ...e, width: t ?? e.width });
function Ro(e, t, n = {}) {
  const o = n.fills !== !1;
  let i = null;
  for (let r = e.length - 1; r >= 0; r--) {
    const l = t(e[r]);
    if (l) {
      if (l.hit === "body" && l.background) {
        o && (i ?? (i = { item: e[r], hit: l }));
        continue;
      }
      return { item: e[r], hit: l };
    }
  }
  return i;
}
function At(e, t) {
  return Zt(e, t.left, t.top, t.left + t.width, t.top + t.height);
}
function Zt(e, t, n, o, i) {
  const r = pe();
  return e.x >= t - r && e.x <= o + r && e.y >= n - r && e.y <= i + r;
}
function I(e, t) {
  let n = -1, o = ut();
  for (let i = 0; i < e.length; i++) {
    const r = Math.hypot(e[i].x - t.x, e[i].y - t.y);
    r <= o && (n < 0 || r < o) && (n = i, o = r);
  }
  return n < 0 ? null : { hit: "handle", handleIndex: n };
}
function cs(e, t, n, o = z()) {
  const i = e[0];
  return Math.hypot(0.9 * n - t.x, i.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.y - i.y) <= o ? { hit: "body" } : null;
}
function as(e, t, n, o = z()) {
  const i = e[0];
  return Math.hypot(i.x - t.x, 0.9 * n - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.x - i.x) <= o ? { hit: "body" } : null;
}
function fs(e, t, n = z()) {
  const o = e[0];
  return Math.hypot(o.x - t.x, o.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : Math.abs(t.y - o.y) <= n || Math.abs(t.x - o.x) <= n ? { hit: "body" } : null;
}
function ar(e, t, n = z()) {
  const o = e[0];
  return Math.hypot(o.x - t.x, o.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : t.x >= o.x - ut() && Math.abs(t.y - o.y) <= n ? { hit: "body" } : null;
}
function hs(e, t, n, o, i) {
  const r = I(t, n);
  if (r) return r;
  const l = e.style, s = hn(e, t, o, i);
  if (!s) return null;
  const c = [];
  for (const f of Ct(l, $t)) {
    const h = s.yOf(f.coeff);
    if (Yt(n, h, s.left, s.right, Ft(l, pt(f, l)))) return { hit: "body" };
    c.push(h);
  }
  const a = l.fibTrendLine ?? Vn;
  if (a.visible) {
    const f = e.kind === "trend-based-fib-extension" ? [[t[0], t[1]], [t[1], t[2]]] : [[t[0], t[1]]];
    for (const [h, x] of f) if (D(n.x, n.y, h, x) <= Ft(l, a.width)) return { hit: "body" };
  }
  return !rt(e) || c.length < 2 ? null : ee(n, s.left, Math.min(...c), s.right, Math.max(...c)) ? Z() : null;
}
function us(e, t, n, o, i) {
  const r = I(t, n);
  if (r) return r;
  const l = e.style, s = l.extendLeft ?? e.kind === "extended-line", c = l.extendRight ?? (e.kind === "ray" || e.kind === "extended-line"), [a, f] = t;
  let h = a, x = f;
  const u = f.x - a.x, d = f.y - a.y, p = Math.hypot(u, d);
  if (p > 1e-6) {
    const y = (o + i) * 2;
    c && (x = { x: f.x + u / p * y, y: f.y + d / p * y }), s && (h = { x: a.x - u / p * y, y: a.y - d / p * y });
  }
  return D(n.x, n.y, h, x) <= yt(l) ? { hit: "body" } : null;
}
function fr(e, t, n = z()) {
  const o = I(e, t);
  return o || (D(t.x, t.y, e[0], e[1]) <= n ? { hit: "body" } : null);
}
function xs(e, t, n, o) {
  if (!e.points[0] || !e.points[1]) return null;
  const i = Kn(e, t, o);
  if (!i) return null;
  const { anchors: r, yStop: l, yTarget: s } = i, [c, a] = t, f = I(r, n);
  if (f) return f;
  const h = Math.min(c.x, a.x), x = Math.max(c.x, a.x), u = yt(e.style);
  for (const d of [c.y, s, l]) if (Yt(n, d, h, x, u)) return { hit: "body" };
  return ee(n, h, s, h + Math.max(8, x - h), l) ? Z() : null;
}
function yn(e, t, n, o, i) {
  const r = t.x - e.x, l = t.y - e.y, s = Math.hypot(r, l) || 1;
  return [
    n ? { x: e.x - r / s * i, y: e.y - l / s * i } : e,
    o ? { x: t.x + r / s * i, y: t.y + l / s * i } : t
  ];
}
function no(e, t, n, o, i, r, l, s) {
  const c = n.x - t.x, a = n.y - t.y, f = c * o.y - a * o.x;
  if (Math.abs(f) < 1e-9) return !1;
  const h = e.x - t.x, x = e.y - t.y, u = (h * o.y - x * o.x) / f, d = (c * x - a * h) / f;
  return (l || u >= 0) && (s || u <= 1) && d >= Math.min(i, r) && d <= Math.max(i, r);
}
function ds(e, t, n, o, i) {
  const r = I(t, n);
  if (r) return r;
  const l = vi(e.kind, t);
  if (!l) return null;
  const s = e.style, c = (d) => fe(d, l.dir, o), a = (o + i) * 2, f = Math.hypot(l.dir.x, l.dir.y) || 1, h = (d) => s.extendLines ? { x: d.x - l.dir.x / f * a, y: d.y - l.dir.y / f * a } : d, x = [
    [h(l.pivot), c(l.pivot)],
    [t[1], t[2]]
  ], u = (s.levels ?? Bt).filter((d) => d.visible);
  for (const d of u)
    for (const p of [1, -1]) {
      const y = { x: l.mid.x + l.half.x * d.coeff * p, y: l.mid.y + l.half.y * d.coeff * p };
      x.push([h(y), c(y)]);
    }
  for (const [d, p] of x)
    if (D(n.x, n.y, d, p) <= z()) return { hit: "body" };
  if (s.fillBackground !== !1 && u.length > 0) {
    const d = Math.max(...u.map((y) => y.coeff)), p = { x: l.mid.x + l.dir.x, y: l.mid.y + l.dir.y };
    if (no(n, l.mid, p, l.half, -d, d, !!s.extendLines, !0)) return Z();
  }
  return null;
}
function ys(e, t, n, o, i) {
  const r = I(t, n);
  if (r) return r;
  const [l, s] = t, c = (o + i) * 2, a = (e.style.levels ?? Fn).filter((f) => f.visible);
  for (const f of a) {
    const h = Mi(l, s, f.coeff), x = Math.hypot(h.x, h.y) || 1, u = { x: l.x + h.x / x * c, y: l.y + h.y / x * c };
    if (D(n.x, n.y, l, u) <= z()) return { hit: "body" };
  }
  return null;
}
function ps(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const r = t[1].x - t[0].x, l = (e.style.levels ?? Gn).filter((s) => s.visible);
  for (const s of l)
    if (Math.abs(n.x - (t[0].x + r * s.coeff)) <= Math.max(o, (s.width ?? 1) / 2 + 2))
      return { hit: "body" };
  return D(n.x, n.y, t[0], t[1]) <= o ? { hit: "body" } : null;
}
function ms(e, t, n) {
  const o = I(t, n);
  if (o) return o;
  const i = e.style, [r, l] = t;
  if (e.fmt !== 2) {
    const y = Math.hypot(l.x - r.x, l.y - r.y), m = Math.hypot(n.x - r.x, n.y - r.y), b = yt(i);
    return wi.some((g) => Math.abs(m - y * g) <= b) ? { hit: "body" } : D(n.x, n.y, r, l) <= z() ? { hit: "body" } : null;
  }
  const s = (r.x + l.x) / 2, c = (r.y + l.y) / 2, a = Math.abs(l.x - r.x) / 2, f = Math.abs(l.y - r.y) / 2, h = n.x - s, x = n.y - c, u = (i.levels ?? qn).filter((y) => y.visible);
  for (const y of u)
    if (cr(h, x, a * y.coeff, f * y.coeff, Ft(i, pt(y, i)))) return { hit: "body" };
  const d = i.fibTrendLine ?? Vn;
  if (d.visible && D(n.x, n.y, r, l) <= Ft(i, d.width)) return { hit: "body" };
  if (!rt(e) || u.length === 0) return null;
  const p = Math.max(...u.map((y) => y.coeff));
  return a * p > 0 && f * p > 0 && (h / (a * p)) ** 2 + (x / (f * p)) ** 2 <= 1 ? Z() : null;
}
function bs(e, t, n, o, i, r) {
  const [l, s, c] = t, a = s.x - l.x === 0 ? 0 : (c.x - l.x) / (s.x - l.x), f = c.y - (l.y + (s.y - l.y) * a), h = { x: l.x, y: l.y + f }, x = { x: s.x, y: s.y + f }, u = { x: (l.x + s.x) / 2, y: (l.y + s.y) / 2 }, d = [l, s, h, x, { x: u.x, y: u.y + f }, u], p = I(d, n);
  if (p) return p;
  const y = e.style, m = (y.levels ?? an).filter((g) => g.visible);
  if (m.length === 0) return null;
  const b = (i + r) * 2;
  for (const g of m) {
    const w = f * g.coeff, [M, v] = yn({ x: l.x, y: l.y + w }, { x: s.x, y: s.y + w }, !!y.extendLeft, !!y.extendRight, b);
    if (D(n.x, n.y, M, v) <= o) return { hit: "body" };
  }
  return y.fillBackground !== !1 && no(n, l, s, { x: 0, y: f }, m[0].coeff, m[m.length - 1].coeff, !!y.extendLeft, !!y.extendRight) ? Z() : null;
}
function gs(e, t, n, o, i, r) {
  const [l, s, c] = t, a = { x: s.x, y: c.y }, f = { x: l.x, y: c.y + (s.y - l.y) }, x = I([l, s, a, f], n);
  if (x) return x;
  const u = e.style, d = (i + r) * 2;
  for (const [p, y] of [[l, s], [f, a]]) {
    const [m, b] = yn(p, y, !!u.extendLeft, !!u.extendRight, d);
    if (D(n.x, n.y, m, b) <= o) return { hit: "body" };
  }
  return null;
}
function ws(e, t, n, o, i, r) {
  const l = I(t, n);
  if (l) return l;
  const [s, c, a] = t, f = e.style, h = (i + r) * 2;
  for (const [x, u] of [[s, c], [{ x: s.x, y: a.y }, { x: c.x, y: a.y }]]) {
    const [d, p] = yn(x, u, !!f.extendLeft, !!f.extendRight, h);
    if (D(n.x, n.y, d, p) <= o) return { hit: "body" };
  }
  return null;
}
function Ms(e, t, n, o, i, r) {
  const l = I(t, n);
  if (l) return l;
  const [s, c, a] = t;
  if (!a) return D(n.x, n.y, s, c) <= o ? { hit: "body" } : null;
  const f = e.style, h = { x: a.x - s.x, y: a.y - s.y }, x = (f.levels ?? $t).filter((d) => d.visible).map((d) => d.coeff);
  if (x.length === 0) return null;
  const u = (i + r) * 2;
  for (const d of x) {
    const [p, y] = yn({ x: s.x + h.x * d, y: s.y + h.y * d }, { x: c.x + h.x * d, y: c.y + h.y * d }, !!f.extendLeft, !!f.extendRight, u);
    if (D(n.x, n.y, p, y) <= o) return { hit: "body" };
  }
  return f.fillBackground === !1 ? null : no(n, s, c, h, Math.min(...x), Math.max(...x), !!f.extendLeft, !!f.extendRight) ? Z() : null;
}
function vs(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const [r, l, s] = t;
  if (!s) return null;
  const c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, f = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), h = Math.atan2(l.y - r.y, l.x - r.x), x = -Math.sin(h), u = Math.cos(h), d = Math.max(1, Math.abs((s.x - c) * x + (s.y - a) * u)), p = n.x - c, y = n.y - a, m = p * Math.cos(-h) - y * Math.sin(-h), b = p * Math.sin(-h) + y * Math.cos(-h);
  return (m / (f + o)) ** 2 + (b / (d + o)) ** 2 > 1 ? null : f > o && d > o && (m / (f - o)) ** 2 + (b / (d - o)) ** 2 < 1 ? rt(e) ? Z() : null : { hit: "body" };
}
function hr(e, t) {
  const [n, o, i, r] = at(e, t);
  return [
    { x: (n.x + o.x) / 2, y: n.y },
    { x: o.x, y: (o.y + i.y) / 2 },
    { x: (r.x + i.x) / 2, y: i.y },
    { x: n.x, y: (n.y + r.y) / 2 }
  ];
}
function ur(e, t, n = !1) {
  const [o, i] = e, r = I(n ? [...at(o, i), ...hr(o, i)] : at(o, i), t);
  if (r) return r;
  const l = Math.min(o.x, i.x), s = Math.max(o.x, i.x), c = Math.min(o.y, i.y), a = Math.max(o.y, i.y);
  return t.x >= l - z() && t.x <= s + z() && t.y >= c - z() && t.y <= a + z() ? { hit: "body" } : null;
}
function ks(e, t, n, o, i) {
  var y;
  const r = ur(t, n, !0);
  if ((r == null ? void 0 : r.hit) === "handle") return r;
  const l = e.style, [s, c] = t, a = l.width ?? 1, f = l.extendLeft ? -a : Math.min(s.x, c.x), h = l.extendRight ? o + a : Math.max(s.x, c.x), x = Math.min(s.y, c.y), u = Math.max(s.y, c.y);
  if (dn(n, [{ x: f, y: x }, { x: h, y: x }, { x: h, y: u }, { x: f, y: u }], i)) return { hit: "body" };
  const p = (y = Li(e, t, o)) == null ? void 0 : y.box;
  return p && At(n, p) ? { hit: "body" } : rt(e) && n.x >= f && n.x <= h && n.y >= x && n.y <= u ? Z() : null;
}
function As(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const [r, l] = t, s = Math.hypot(l.x - r.x, l.y - r.y), c = Math.hypot(n.x - r.x, n.y - r.y);
  return Math.abs(c - s) <= o ? { hit: "body" } : c < s && rt(e) ? Z() : null;
}
function Ls(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const [r, l] = t, s = e.style.extendLeft ? 0 : Math.min(r.x, l.x), c = e.style.extendRight ? o : Math.max(r.x, l.x), a = yt(e.style);
  return Yt(n, r.y, s, c, a) || Yt(n, l.y, s, c, a) ? { hit: "body" } : be(n, Math.round((r.x + l.x) / 2), r.y, l.y, a) ? { hit: "body" } : rt(e) && ee(n, s, r.y, c, l.y) ? Z() : null;
}
function Ts(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const [r, l] = t, s = e.style.extendTop ? 0 : Math.min(r.y, l.y), c = e.style.extendBottom ? o : Math.max(r.y, l.y), a = yt(e.style);
  return be(n, r.x, s, c, a) || be(n, l.x, s, c, a) ? { hit: "body" } : Yt(n, Math.round((r.y + l.y) / 2), r.x, l.x, a) ? { hit: "body" } : rt(e) && ee(n, r.x, s, l.x, c) ? Z() : null;
}
function Cs(e, t, n) {
  const o = I(t, n);
  if (o) return o;
  const i = e.style, [r, l] = t, s = yt(i);
  return Yt(n, Math.round((r.y + l.y) / 2), r.x, l.x, s) || be(n, Math.round((r.x + l.x) / 2), r.y, l.y, s) ? { hit: "body" } : i.drawBorder && dn(n, at(r, l), Ft(i, i.borderWidth ?? 1)) ? { hit: "body" } : rt(e) && ee(n, r.x, r.y, l.x, l.y) ? Z() : null;
}
function Ss(e, t, n, o) {
  const i = e.fmt === 2, r = si(t, i), l = i ? [t[0], t[1], ...r] : t, s = I(l, n);
  return s || (dn(n, r, o) ? { hit: "body" } : rt(e) && he(n.x, n.y, r) ? Z() : null);
}
function Is(e, t, n, o) {
  const i = I(t, n);
  return i || (dn(n, t, o) ? { hit: "body" } : rt(e) && t.length >= 3 && he(n.x, n.y, t) ? Z() : null);
}
function de(e, t, n = z()) {
  for (let o = 1; o < e.length; o++)
    if (D(t.x, t.y, e[o - 1], e[o]) <= n)
      return { hit: "body" };
  return null;
}
function Es(e, t, n, o, i = z()) {
  const r = I(t, n);
  if (r) return r;
  const l = zi(e, t, o);
  if (!l) {
    const [s, c] = t;
    return Math.abs(n.x - s.x) <= i || Math.abs(n.x - c.x) <= i ? { hit: "body" } : D(n.x, n.y, s, c) <= i ? { hit: "body" } : null;
  }
  if (l.lineMode) {
    for (let s = 1; s < l.line.length; s++)
      if (D(n.x, n.y, l.line[s - 1], l.line[s]) <= i) return { hit: "body" };
    return null;
  }
  for (const s of l.bars)
    if (Math.abs(n.x - s.x) <= 1 + i && n.y >= s.top - i && n.y <= s.bottom + i) return { hit: "body" };
  return null;
}
function Bs(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const r = t[0], l = o === "up" ? r.y : r.y - 22;
  if (Zt(n, r.x - 9.75, l, r.x + 9.75, l + 22)) return { hit: "body" };
  const s = Wi(e, r);
  return s && At(n, s) ? { hit: "body" } : null;
}
function $s(e, t, n, o, i) {
  const r = I(t, n);
  if (r) return r;
  const [l, s] = t, c = Oi(e, t, i, Ze), a = Math.max(o, Math.abs(s.y - l.y) + Math.max(l.y, s.y)), f = [...c.h.map((u) => ({ x: s.x, y: u.y })), ...c.v.map((u) => ({ x: u.x, y: s.y }))];
  for (const u of f) {
    const d = Sn(l, u, o, a);
    if (D(n.x, n.y, l, d) <= z()) return { hit: "body" };
  }
  const h = { x: s.x, y: l.y }, x = { x: l.x, y: s.y };
  for (const [u, d] of [[l, h], [h, s], [s, x], [x, l]])
    if (D(n.x, n.y, u, d) <= z()) return { hit: "body" };
  return null;
}
function Ps(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const [r, l, s] = t;
  if (!s) return null;
  const c = { x: (l.x + s.x) / 2, y: (l.y + s.y) / 2 }, a = { x: (s.x - l.x) / 2, y: (s.y - l.y) / 2 }, f = o * 4, h = [c], x = (e.style.levels ?? Bt).filter((u) => u.visible);
  for (const u of x)
    h.push({ x: c.x + a.x * u.coeff, y: c.y + a.y * u.coeff }), h.push({ x: c.x - a.x * u.coeff, y: c.y - a.y * u.coeff });
  for (const u of h) {
    const d = u.x - r.x, p = u.y - r.y, y = Math.hypot(d, p) || 1, m = { x: r.x + d / y * f, y: r.y + p / y * f };
    if (D(n.x, n.y, r, m) <= z()) return { hit: "body" };
  }
  return D(n.x, n.y, l, s) <= z() ? { hit: "body" } : null;
}
function Rs(e, t, n, o, i) {
  const r = I(t, n);
  if (r) return r;
  const [l, s, c] = t;
  if (D(n.x, n.y, l, s) <= o) return { hit: "body" };
  if (c && D(n.x, n.y, s, c) <= o) return { hit: "body" };
  const a = (e.style.levels ?? Yn).filter((f) => f.visible);
  for (const f of ki(e, t, i, a))
    if (Math.abs(n.x - f.x) <= Math.max(o, (f.width ?? 1) / 2 + 2)) return { hit: "body" };
  return null;
}
function Ds(e, t, n) {
  const o = I(t, n);
  if (o) return o;
  const i = di(e, t);
  if (!i) return null;
  const r = e.style;
  for (const u of yi(i, r.gannLevels ?? Ke)) {
    const d = Ft(r, u.width);
    if (be(n, u.x, i.start.y, i.end.y, d) || Yt(n, u.y, i.start.x, i.end.x, d)) return { hit: "body" };
  }
  for (const u of pi(i, r.gannFans ?? Qe))
    if (D(n.x, n.y, u.from, u.to) <= Ft(r, u.width)) return { hit: "body" };
  const l = bi(i), s = i.dx !== 0 ? Math.abs(i.dy / i.dx) : 1, c = n.x - i.start.x, a = n.y - i.start.y, f = mi(i, r.gannArcs ?? Je), h = (u) => n.x >= l.left - u && n.x <= l.right + u && n.y >= l.top - u && n.y <= l.bottom + u;
  for (const u of f) {
    const d = Ft(r, u.width);
    if (h(d) && cr(c, a, u.r, u.r * s, d)) return { hit: "body" };
  }
  if (!rt(e) || f.length === 0 || !h(0)) return null;
  const x = Math.max(...f.map((u) => u.r));
  return x > 0 && x * s > 0 && (c / x) ** 2 + (a / (x * s)) ** 2 <= 1 ? Z() : null;
}
function Os(e, t, n, o) {
  const i = I(at(t[0], t[1]), n);
  if (i) return i;
  const r = e.style, l = gi(e, t, o), s = yt(r);
  if (l.h.some((f) => Yt(n, f.y, l.left, l.right, s))) return { hit: "body" };
  if (l.v.some((f) => be(n, f.x, l.top, l.bottom, s))) return { hit: "body" };
  if (l.fanLines.some(([f, h]) => D(n.x, n.y, f, h) <= s)) return { hit: "body" };
  const c = l.h.map((f) => f.y), a = l.v.map((f) => f.x);
  return r.fillBackground !== !1 && c.length >= 2 && ee(n, l.left, Math.min(...c), l.right, Math.max(...c)) || r.fillVertBackground !== !1 && a.length >= 2 && ee(n, Math.min(...a), l.top, Math.max(...a), l.bottom) ? Z() : null;
}
function zs(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  const [r, l, s] = t;
  if (!s) return D(n.x, n.y, r, l) <= o ? { hit: "body" } : null;
  const c = Math.hypot(l.x - r.x, l.y - r.y);
  if (c < 1e-6) return null;
  const a = Math.atan2(l.y - r.y, l.x - r.x), f = Math.atan2(s.y - r.y, s.x - r.x), h = { x: r.x + Math.cos(f) * c, y: r.y + Math.sin(f) * c };
  if (D(n.x, n.y, r, l) <= o || D(n.x, n.y, r, h) <= o) return { hit: "body" };
  let x = f - a;
  for (; x > Math.PI; ) x -= 2 * Math.PI;
  for (; x < -Math.PI; ) x += 2 * Math.PI;
  const u = Math.hypot(n.x - r.x, n.y - r.y);
  let d = Math.atan2(n.y - r.y, n.x - r.x) - a;
  for (; d > Math.PI; ) d -= 2 * Math.PI;
  for (; d < -Math.PI; ) d += 2 * Math.PI;
  return (x >= 0 ? d >= -0.05 && d <= x + 0.05 : d <= 0.05 && d >= x - 0.05) ? Math.abs(u - c) <= o ? { hit: "body" } : u < c && rt(e) ? Z() : null : null;
}
function Ws(e, t, n) {
  const o = I(t, n);
  if (o) return o;
  const [i, r, l] = t;
  if (!l) return null;
  const s = Math.hypot(r.x - i.x, r.y - i.y);
  if (s < 1e-6) return null;
  const c = Math.atan2(r.y - i.y, r.x - i.x), a = Math.atan2(l.y - i.y, l.x - i.x), f = { x: i.x + Math.cos(a) * s, y: i.y + Math.sin(a) * s };
  if (D(n.x, n.y, i, r) <= z()) return { hit: "body" };
  if (D(n.x, n.y, i, f) <= z()) return { hit: "body" };
  let h = a - c;
  for (; h > Math.PI; ) h -= 2 * Math.PI;
  for (; h < -Math.PI; ) h += 2 * Math.PI;
  const x = Math.hypot(n.x - i.x, n.y - i.y);
  let u = Math.atan2(n.y - i.y, n.x - i.x) - c;
  for (; u > Math.PI; ) u -= 2 * Math.PI;
  for (; u < -Math.PI; ) u += 2 * Math.PI;
  if (h >= 0 ? u >= -0.05 && u <= h + 0.05 : u <= 0.05 && u >= h - 0.05) {
    const p = (e.style.levels ?? Nn).filter((y) => y.visible);
    for (const y of p)
      if (Math.abs(x - s * y.coeff) <= z()) return { hit: "body" };
  }
  return null;
}
function Hs(e, t, n) {
  const o = I(t, n);
  if (o) return o;
  const [i, r] = t, l = Math.hypot(r.x - i.x, r.y - i.y);
  if (l < 1e-6) return null;
  const s = r.y >= i.y ? 1 : -1;
  if ((n.y - i.y) * s < -z()) return null;
  const c = Math.hypot(n.x - i.x, n.y - i.y), a = (e.style.levels ?? jn).filter((f) => f.visible);
  for (const f of a)
    if (Math.abs(c - l * f.coeff) <= z()) return { hit: "body" };
  return null;
}
const Be = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
function xr(e, t, n = !1) {
  const o = t.x - e.x, i = t.y - e.y, r = Math.hypot(o, i);
  if (r < 1e-6) return [];
  const l = Math.atan2(i, o), s = [], c = 50 * (Be.length - 1);
  for (let a = 0; a <= c; a++) {
    const f = a / 50, h = Math.floor(f), x = Math.ceil(f);
    if (x >= Be.length) break;
    const u = Math.pow(f - h, 1.15), d = (Be[h] + (Be[x] - Be[h]) * u) * (r / 5), p = l + (n ? -1 : 1) * a * Math.PI / 100;
    s.push({ x: e.x + Math.cos(p) * d, y: e.y + Math.sin(p) * d });
  }
  return s;
}
function dr(e, t, n) {
  const o = Math.abs(t.x - e.x);
  if (o < 1e-3) return [];
  const i = t.y - e.y, r = Math.max(1, o / 30), l = [];
  for (let s = 0; s <= n + r; s += r)
    l.push({ x: s, y: e.y + i / 2 - Math.cos((s - e.x) * Math.PI / o) * i / 2 });
  return l;
}
function Bn(e, t = !1, n = !1) {
  const [o, i, r] = e, l = t ? -4 : 0, s = n ? 5 : 1, c = Math.ceil(32 * (s - l)), a = [];
  for (let f = 0; f <= c; f++) {
    const h = l + (s - l) * f / c, x = 1 - h;
    a.push({ x: x * x * o.x + 2 * x * h * i.x + h * h * r.x, y: x * x * o.y + 2 * x * h * i.y + h * h * r.y });
  }
  return a;
}
function yr(e, t, n) {
  const o = t.x - e.x, i = t.y - e.y, r = Math.hypot(o, i);
  if (r < 1e-3) return null;
  const l = o / r, s = i / r, c = -s * (n.x - e.x) + l * (n.y - e.y), a = Math.abs(c);
  if (a < 1) return null;
  const f = c < 0 ? -1 : 1, h = 1 - Math.sqrt(3) / 2, x = a / (r * h), u = [];
  for (let d = 0; d <= 48; d++) {
    const p = 2 * Math.PI / 3 - d / 48 * (Math.PI / 3), y = r / 2 + r * Math.cos(p), m = f * x * r * (Math.sin(p) - Math.sqrt(3) / 2);
    u.push({ x: e.x + l * y - s * m, y: e.y + s * y + l * m });
  }
  return u;
}
function $n(e, t = !1, n = !1) {
  const [o, i, r, l] = e, s = t ? -3 : 0, c = n ? 4 : 1, a = Math.ceil(32 * (c - s)), f = [];
  for (let h = 0; h <= a; h++) {
    const x = s + (c - s) * h / a, u = 1 - x;
    f.push({
      x: u * u * u * o.x + 3 * u * u * x * i.x + 3 * u * x * x * r.x + x * x * x * l.x,
      y: u * u * u * o.y + 3 * u * u * x * i.y + 3 * u * x * x * r.y + x * x * x * l.y
    });
  }
  return f;
}
const _s = /* @__PURE__ */ new Set([
  "triangle-pattern"
]);
function Fs(e, t, n) {
  const o = I(t, n);
  if (o) return o;
  const i = yt(e.style);
  for (let r = 1; r < t.length; r++)
    if (D(n.x, n.y, t[r - 1], t[r]) <= i) return { hit: "body" };
  if (e.kind === "xabcd-pattern" || e.kind === "cypher-pattern")
    return rt(e) && (t.length >= 3 && he(n.x, n.y, [t[0], t[1], t[2]]) || t.length >= 5 && he(n.x, n.y, [t[2], t[3], t[4]])) ? Z() : null;
  if (_s.has(e.kind) && rt(e) && t.length >= 3 && he(n.x, n.y, t))
    return Z();
  if (e.kind === "polyline" && e.closed === !0 && rt(e) && t.length >= 2) {
    if (D(n.x, n.y, t[t.length - 1], t[0]) <= i) return { hit: "body" };
    if (t.length >= 3 && he(n.x, n.y, t)) return Z();
  }
  return null;
}
function Ns(e, t, n, o) {
  const i = I(t, n);
  if (i) return i;
  for (const l of li(e, t, o))
    if (Zt(n, l.cx - l.radius, l.cy - l.radius, l.cx + l.radius, l.cy + l.radius)) return { hit: "handle", handleIndex: l.index };
  if (e.style.showWave === !1) return null;
  const r = yt(e.style);
  for (let l = 1; l < t.length; l++)
    if (D(n.x, n.y, t[l - 1], t[l]) <= r) return { hit: "body" };
  return null;
}
function Ys(e, t, n = z()) {
  if (e.length === 0) return null;
  const o = e.length - 1, i = I([e[0], e[o]], t);
  return (i == null ? void 0 : i.hit) === "handle" ? { hit: "handle", handleIndex: i.handleIndex === 0 ? 0 : o } : de(e, t, n);
}
function $e(e, t, n, o = z()) {
  const i = I(t, n);
  return i || de(e, n, o);
}
function Us(e, t, n, o) {
  const i = I(e, t);
  if (i) return i;
  const [r, l] = e, s = l.x - r.x;
  if (Math.abs(s) < 1e-3) return null;
  for (let c = r.x; s > 0 ? c <= n + o : c >= -o; c += s)
    if (Math.abs(t.x - c) <= o) return { hit: "body" };
  return D(t.x, t.y, r, l) <= o ? { hit: "body" } : null;
}
function Vs(e, t, n, o) {
  const i = I(e, t);
  if (i) return i;
  const [r, l] = e, s = Math.abs(l.x - r.x);
  if (s < 1e-3) return null;
  const c = r.y;
  if (t.y - c > o) return null;
  const a = s / 2, f = Math.min(r.x, l.x), h = Math.floor(-f / s) - 1, x = Math.ceil((n - f) / s) + 1;
  for (let u = h; u <= x; u++) {
    const d = f + u * s + a, p = Math.hypot(t.x - d, t.y - c);
    if (Math.abs(p - a) <= o) return { hit: "body" };
  }
  return null;
}
function Gs(e, t, n, o) {
  var s;
  const i = I(t, n);
  if (i) return i;
  if (t[1] && D(n.x, n.y, t[0], t[1]) <= z()) return { hit: "body" };
  const r = (o == null ? void 0 : o.pipSize()) ?? 0.01, l = (s = Ai(e, t, Math.max(0, Math.min(8, Math.round(-Math.log10(r)))), o)) == null ? void 0 : s.box;
  return l && At(n, l) ? { hit: "body" } : null;
}
function Xs(e, t, n, o, i) {
  const r = Ci(e, i, o), l = I(r ? r.anchors : t, n);
  if (l) return l;
  if (!r) return fr(t, n);
  const s = [r.center, r.upper, r.lower];
  for (const c of s)
    if (c && D(n.x, n.y, c[0], c[1]) <= z())
      return { hit: "body" };
  return null;
}
function js(e, t, n, o) {
  if (Math.hypot(t[0].x - n.x, t[0].y - n.y) <= ut())
    return { hit: "handle", handleIndex: 0 };
  const i = Ei(e, o);
  if (i.line.length < 2) return ar(t, n);
  const r = de(i.line, n);
  if (r) return r;
  for (const l of i.bands) {
    if (l.upper.length >= 2 && Cn(e.style, l.index, "upper").visible && de(l.upper, n)) return { hit: "body" };
    if (l.lower.length >= 2 && Cn(e.style, l.index, "lower").visible && de(l.lower, n)) return { hit: "body" };
  }
  return null;
}
function qs(e, t, n = z()) {
  const o = I(e, t);
  return o || de(Bi(e[0], e[1]), t, n);
}
function Zs(e, t) {
  const n = e[0];
  return Math.hypot(n.x - t.x, n.y - t.y) <= ut() ? { hit: "handle", handleIndex: 0 } : t.x >= n.x - z() && t.x <= n.x + 17 + z() && t.y >= n.y - 22 - z() && t.y <= n.y + z() ? { hit: "body" } : null;
}
function Ks(e, t, n, o) {
  if (!e.ghost) return ur(t, n);
  const i = I(t, n);
  if (i) return i;
  let r = z();
  if (o) {
    const l = o.priceToY(e.points[0].price), s = o.priceToY(e.points[0].price + e.ghost.amplitude);
    l != null && s != null && (r = Math.max(r, Math.abs(s - l)));
  }
  for (let l = 1; l < t.length; l++)
    if (D(n.x, n.y, t[l - 1], t[l]) <= r) return { hit: "body" };
  return null;
}
function Qs(e, t, n, o, i, r, l = !1, s) {
  const c = () => ci(r, e, () => Js(e, t, n, o, i, r, l));
  return s == null ? c() : Jr(s, c);
}
function Js(e, t, n, o, i, r, l) {
  const s = yt(e.style);
  switch (e.kind) {
    case "horizontal-line":
      return cs(t, n, o, s);
    case "horizontal-ray":
      return ar(t, n, s);
    case "vertical-line":
      return as(t, n, i, s);
    case "cross-line":
      return fs(t, n, s);
    case "arrow-mark-up":
    case "arrow-mark-down":
      return Bs(e, t, n, e.kind === "arrow-mark-up" ? "up" : "down");
    case "font-icon":
      return sl(t, n);
    case "table": {
      const c = Jn(e, t[0]), a = I(Xi(c), n);
      if (a) return a;
      const f = Yl(c, n, l);
      return f ? "edge" in f ? { hit: "handle", handleIndex: Hl(f.edge) } : { hit: "body", cell: f.cell } : null;
    }
    case "image": {
      const c = Zi(e, t[0]);
      if (!c) return null;
      const a = I(Ki(c), n);
      return a || (Zt(n, c.left, c.top, c.right, c.bottom) ? { hit: "body" } : null);
    }
    case "price-label": {
      const c = I(t, n);
      if (c) return c;
      const a = ir(or(e.points[0].price, r), t[0], e.style.fontSize ?? 14);
      return At(n, { left: a.x, top: a.y, width: a.w, height: a.h }) ? { hit: "body" } : null;
    }
    case "flag-mark":
      return Zs(t, n);
    case "trend-line":
    case "ray":
    case "extended-line":
    case "info-line":
    case "arrow":
    case "trend-angle":
      return us(e, t, n, o, i);
    case "arrow-marker":
      return fr(t, n, s);
    case "position-forecast":
      return qs(t, n, s);
    case "long-position":
    case "short-position":
      return qt(xs(e, t, n, r), l);
    case "bar-pattern":
      return Es(e, t, n, r, s);
    case "ghost-feed":
      return Ks(e, t, n, r);
    case "gann-box":
      return Os(e, t, n, r);
    case "gann-fan":
      return ys(e, t, n, o, i);
    case "fib-time-zone":
      return ps(e, t, n, s);
    case "fib-circles":
      return ms(e, t, n);
    case "fib-speed-resistance-fan":
      return $s(e, t, n, o, r);
    case "pitchfan":
      return Ps(e, t, n, o);
    case "fib-wedge":
      return Ws(e, t, n);
    case "trend-based-fib-time":
      return Rs(e, t, n, s, r);
    case "gann-square-fixed":
    case "gann-square":
      return Ds(e, t, n);
    case "sector":
      return zs(e, t, n, s);
    case "fib-speed-resistance-arcs":
      return Hs(e, t, n);
    case "fib-spiral":
      return $e(xr(t[0], t[1], !!e.style.counterclockwise), t, n, s);
    case "sine-line":
      return $e(dr(t[0], t[1], o), t, n, s);
    case "time-cycles":
      return Vs(t, n, o, s);
    case "cyclic-lines":
      return Us(t, n, o, s);
    case "curve":
      return $e(
        Bn(t, !!e.style.extendLeft, !!e.style.extendRight),
        t,
        n,
        s
      );
    case "arc":
      return $e(
        (t.length === 3 ? yr(t[0], t[1], t[2]) : null) ?? [t[0], t[1]],
        t,
        n,
        s
      );
    case "double-curve":
      return $e(
        $n(t, !!e.style.extendLeft, !!e.style.extendRight),
        t,
        n,
        s
      );
    case "text": {
      const c = tr(e, t[0], r);
      if (l && e.style.wordWrap) {
        const a = I([t[0], { x: c.box.left + c.box.width, y: c.box.top + c.box.height / 2 }], n);
        if (a && a.hit === "handle" && a.handleIndex === 1) return a;
      }
      return At(n, c.box) ? { hit: "body" } : null;
    }
    case "comment": {
      const c = I(t, n);
      return c || (At(n, er(e, t[0], r).l.box) ? { hit: "body" } : null);
    }
    case "pin": {
      const c = I(t, n);
      if (c) return c;
      const a = nr(e, t[0], o, r), f = a.marker;
      return Zt(n, f.left, f.top, f.right, f.bottom) ? { hit: "body" } : l && At(n, { left: a.left, top: a.top, width: a.width, height: a.height }) ? { hit: "body" } : null;
    }
    case "signpost": {
      if (!r) return null;
      const c = eo(e, t[0], r, i);
      return Math.hypot(c.anchor.x - n.x, c.anchor.y - n.y) <= ut() ? { hit: "handle", handleIndex: 0 } : D(n.x, n.y, { x: c.x, y: c.poleStart }, { x: c.x, y: c.poleEnd }) < 3 + pe() ? { hit: "body" } : e.style.showImage && Math.hypot(n.x - c.x, n.y - c.plateY) <= 38 + pe() ? { hit: "body" } : At(n, c.l.box) ? { hit: "body" } : null;
    }
    case "note": {
      const c = I(t, n);
      return c || (t[1] && D(n.x, n.y, t[0], t[1]) <= z() ? { hit: "body" } : t[1] && At(n, Ji(e, e.style, t[0], t[1], r).box) ? { hit: "body" } : null);
    }
    case "price-note":
      return Gs(e, t, n, r);
    case "callout": {
      const c = rr(e, t[1], r);
      return Math.hypot(t[0].x - n.x, t[0].y - n.y) <= ut() ? { hit: "handle", handleIndex: 0 } : l && c.wrap != null && Math.hypot(t[1].x + c.wrap / 2 + 10 - n.x, t[1].y - n.y) <= ut() ? { hit: "handle", handleIndex: 1 } : At(n, { left: c.x, top: c.y, width: c.w, height: c.h }) ? { hit: "body" } : null;
    }
    case "regression-trend":
      return Xs(e, t, n, o, r);
    case "fixed-range-volume-profile": {
      const c = I(t, n);
      if (c) return c;
      const a = Di(e, t, r);
      return a && Zt(n, a.left, a.top, a.right, a.bottom) ? { hit: "body" } : null;
    }
    case "anchored-volume-profile": {
      const c = I([t[0]], n);
      if (c) return c;
      const a = Ri(e, t, r);
      return a && Zt(n, a.left, a.top, a.right, a.bottom) ? { hit: "body" } : null;
    }
    case "anchored-vwap":
      return js(e, t, n, r);
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
      return Ns(e, t, n, l);
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "polyline":
    case "path":
      return Fs(e, t, n);
    case "brush":
    case "highlighter":
      return Ys(t, n, s);
    case "parallel-channel":
      return bs(e, t, n, s, o, i);
    case "disjoint-channel":
      return gs(e, t, n, s, o, i);
    case "flat-top-bottom":
      return ws(e, t, n, s, o, i);
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
      return ds(e, t, n, o, i);
    case "fib-channel":
      return Ms(e, t, n, s, o, i);
    case "rotated-rectangle":
      return Ss(e, t, n, s);
    case "trend-based-fib-extension":
    case "fib-retracement":
      return hs(e, t, n, o, r);
    case "rectangle":
      return qt(ks(e, t, n, (r == null ? void 0 : r.timeAxis().width) || o, s), l);
    case "circle":
      return qt(As(e, t, n, s), l);
    case "ellipse":
      return qt(vs(e, t, n, s), l);
    case "price-range":
      return qt(Ls(e, t, n, o), l);
    case "date-range":
      return qt(Ts(e, t, n, i), l);
    case "date-and-price-range":
      return qt(Cs(e, t, n), l);
    case "triangle":
      return Is(e, t, n, s);
  }
}
function tc(e) {
  const t = e.replace("#", ""), n = t.length === 3 ? t.split("").map((o) => o + o).join("") : t;
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}
function xt(e) {
  if (/^rgba?\(/.test(e)) {
    const t = e.match(/[\d.]+/g);
    if (t && t.length >= 3)
      return { hex: ("#" + t.slice(0, 3).map((o) => Number(o).toString(16).padStart(2, "0")).join("")).toUpperCase(), opacity: t[3] != null ? Math.round(Number(t[3]) * 100) : 100 };
  }
  return { hex: (e || "#000000").toUpperCase(), opacity: 100 };
}
function Pt(e, t) {
  if (t >= 100) return e;
  const [n, o, i] = tc(e);
  return `rgba(${n}, ${o}, ${i}, ${(t / 100).toFixed(2)})`;
}
function ec(e) {
  let t = 0, n = 0, o = 0;
  const i = e.match(/^#([0-9a-f]{6})/i);
  if (i) {
    const r = parseInt(i[1], 16);
    t = r >> 16, n = r >> 8 & 255, o = r & 255;
  } else {
    const r = e.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);
    r && (t = +r[1], n = +r[2], o = +r[3]);
  }
  return 0.199 * t + 0.687 * n + 0.114 * o >= 150 ? "#000000" : "#ffffff";
}
const le = (e, t) => ({ ...e, back: t, color: ec(t) });
function nc(e, t, n) {
  const o = e.style, i = [], r = [];
  if ((e.kind === "vertical-line" || e.kind === "cross-line") && o.showTime && e.points[0] && r.push(le({ time: e.points[0].time }, xt(o.color).hex)), e.kind === "long-position" || e.kind === "short-position") {
    if (o.showPriceLabels !== !1) {
      const l = Kn(e, t, n);
      if (l) {
        const s = e.points[0].price, c = e.kind === "long-position" ? 1 : -1;
        i.push(le({ price: s }, "#787b86"), le({ price: s + c * l.profit }, "#089981"), le({ price: s - c * l.stop }, "#f23645"));
      }
    }
    return { price: i, time: r };
  }
  if (e.kind === "anchored-vwap") {
    if (o.vwapPriceLabel !== !1) {
      const l = El(e, n);
      l != null && i.push(le({ price: l }, xt(o.color).hex));
    }
    return { price: i, time: r };
  }
  if (o.showPriceLabels && e.kind !== "vertical-line")
    for (const l of e.points) i.push(le({ price: l.price }, xt(o.color).hex));
  return { price: i, time: r };
}
let gn = null, nn = null;
function pr() {
  return gn || (gn = document.createElement("canvas").getContext("2d")), gn;
}
function ht(e, t) {
  const n = pr();
  return n ? (nn ?? (nn = getComputedStyle(document.body).fontFamily), n.font = `${t}px ${nn}`, n.measureText(e).width) : e.length * t * 0.6;
}
function oc(e, t) {
  const n = pr();
  return n ? (nn ?? (nn = getComputedStyle(document.body).fontFamily), n.font = `bold ${t}px ${nn}`, n.measureText(e).width) : e.length * t * 0.65;
}
function ge(e, t) {
  return fi(e, t);
}
function oo(e) {
  const t = e < 0;
  let n = Math.abs(Math.round(e));
  const o = Math.floor(n / 86400);
  n -= o * 86400;
  const i = Math.floor(n / 3600);
  n -= i * 3600;
  const r = Math.floor(n / 60);
  n -= r * 60;
  const l = [[o, "d"], [i, "h"], [r, "m"], [n, "s"]].filter(([c]) => c);
  if (hl()) return l.map(([c, a], f) => `${hi(t && f === 0 ? -c : c, 0)}${a}`).join(" ");
  const s = l.map(([c, a]) => `${a === "d" ? c.toLocaleString("en-US") : c}${a}`).join(" ");
  return t ? `-${s}` : s;
}
function ic(e) {
  return ui(e);
}
function We(e) {
  return e.length % 2 === 1 && e[Math.floor(e.length / 2)].trim() !== "";
}
function mr(e, t, n, o, i, r, l, s, c, a, f) {
  const h = Math.max(0, ...n.map((g) => Ut(g, o, a, f))) + 2 * l, x = n.length * i + 2 * r, u = c === "left" ? e.x : c === "right" ? e.x - h : e.x - h / 2, d = s === "bottom" ? e.y - x : s === "top" ? e.y : e.y - x / 2, p = t * Math.PI / 180, y = Math.cos(p), m = Math.sin(p), b = (g, w) => ({ x: (g - e.x) * y - (w - e.y) * m + e.x, y: (g - e.x) * m + (w - e.y) * y + e.y });
  return [b(u, d), b(u + h, d), b(u + h, d + x), b(u, d + x)];
}
function G(e, t, n, o) {
  return {
    t: "group",
    transform: e.rotate,
    inert: !0,
    items: e.lines.map((i, r) => ({
      t: "text",
      x: e.tx,
      y: e.y0 + r * e.lineStep,
      text: i,
      size: e.fs,
      anchor: e.anchor,
      baseline: "central",
      weight: n ? 700 : 400,
      fontStyle: o ? "italic" : "normal",
      fill: t,
      pre: !0
    }))
  };
}
function br(e, t, n, o, i, r) {
  const l = i.text ?? "";
  if (l === "") return null;
  const s = i.vertLabelsAlign ?? "bottom", c = i.horzLabelsAlign ?? "left", a = s === "middle";
  let f, h;
  s === "bottom" ? [f, h] = e.y < n.y ? [e, t] : [n, o] : s === "top" ? [f, h] = e.y > n.y ? [e, t] : [n, o] : [f, h] = [{ x: (e.x + n.x) / 2, y: (e.y + n.y) / 2 }, { x: (t.x + o.x) / 2, y: (t.y + o.y) / 2 }];
  const x = f.x < h.x ? f : h, u = x === f ? h : f, d = c === "left" ? x : c === "right" ? u : { x: (x.x + u.x) / 2, y: (x.y + u.y) / 2 }, p = Math.atan((x.y - u.y) / (x.x - u.x)), y = Number.isNaN(p) ? 0 : p * 180 / Math.PI, m = i.fontSize ?? 14, b = m / 3, g = r ?? (a ? b : 0), w = l.split(`
`), M = Math.ceil(m), v = w.length * M + 2 * b, k = s === "bottom" ? d.y - v : s === "top" ? d.y : d.y - v / 2, A = c === "left" ? d.x + g : c === "right" ? d.x - g : d.x, L = c === "left" ? "start" : c === "right" ? "end" : "middle";
  return { u: d, angle: y, fs: m, lines: w, lineH: M, top: k + b, x: A, anchor: L, vert: s, horz: c, padV: b, padH: g };
}
function pn(e, t, n, o, i, r) {
  const l = br(e, t, n, o, i, r);
  return l ? [
    {
      t: "group",
      transform: `rotate(${l.angle} ${l.u.x} ${l.u.y})`,
      inert: !0,
      items: l.lines.map((s, c) => ({
        t: "text",
        x: l.x,
        y: l.top + c * l.lineH,
        text: s,
        size: l.fs,
        anchor: l.anchor,
        baseline: "hanging",
        weight: i.bold ? 700 : 400,
        fontStyle: i.italic ? "italic" : "normal",
        fill: i.textColor ?? i.color,
        pre: !0
      }))
    }
  ] : [];
}
function gr(e, t, n, o, i, r, l) {
  const s = br(e, t, n, o, i, r);
  return !s || s.vert !== "middle" || !l && !We(s.lines) ? null : mr(s.u, s.angle, s.lines, s.fs, s.lineH, s.padV, s.padH, s.vert, s.horz, !!i.bold, !!i.italic);
}
const oe = {
  rectangle: [4, 5, 6, 7],
  // edge midpoints
  disjointChannel: [2],
  // offset-edge end at p1.x
  parallelChannel: [4, 5],
  // the two middle anchors
  position: [1, 2, 3],
  // close point, stop, target
  single: [0]
  // horizontal line, vertical line, signpost pole
}, rc = 50, lc = {
  price: "M3 2h11v1H3V2Zm5.5 1.8.35.35 2 2 .36.35-.71.7-.35-.35L9 5.71v6.58l1.15-1.14.35-.36.7.71-.35.35-2 2-.35.36-.35-.36-2-2-.36-.35.71-.7.35.35L8 12.29V5.71L6.85 6.85l-.35.36-.7-.71.35-.35 2-2 .35-.36ZM3.5 16H3v-1h11v1H3.5Z",
  bars: "M2 3v2H1v9h1v2h1v-2h1V5H3V3H2Zm6.2 4.5-.35.35L6.71 9h4.58l-1.14-1.15-.36-.35.71-.7.35.35 2 2 .36.35-.36.35-2 2-.35.36-.7-.71.35-.35L11.29 10H6.71l1.14 1.15.36.35-.71.7-.35-.35-2-2-.36-.35.36-.35 2-2 .35-.36.7.71ZM3 6H2v7h1V6Zm12-2.5V3h1v2h1v9h-1v2h-1v-2h-1V5h1V3.5ZM15 6h1v7h-1V6Z",
  angle: "M8.55 2.78 2.7 15H15v-1h-4.01a6.2 6.2 0 0 0-1.36-3.95 7.94 7.94 0 0 0-2.57-1.83l2.4-5-.91-.44ZM6.63 9.12 4.29 14H10a5.18 5.18 0 0 0-1.12-3.3 6.93 6.93 0 0 0-2.24-1.58Z"
};
function wr(e, t, n, o, i, r) {
  const l = e.points[0], s = e.points[1];
  if (!l || !s) return [];
  const c = [], a = (p, y, m) => c.push({ icon: p, text: V(i, { id: "stats-row", text: y, row: c.length, parts: m }) }), f = s.price - l.price, h = (i == null ? void 0 : i.pipSize()) ?? 0.01, x = Math.max(0, Math.min(8, Math.round(-Math.log10(h))));
  if (o.showPriceRange || o.showPercentPriceRange || o.showPipsPriceRange) {
    const p = [], y = l.price !== 0 ? f / Math.abs(l.price) * 100 : null;
    if (o.showPriceRange || o.showPercentPriceRange) {
      const w = [];
      if (o.showPriceRange && w.push(ge(f, x)), o.showPercentPriceRange) {
        const M = y != null ? Me(y, 2) : "";
        M && w.push(o.showPriceRange ? `(${M})` : M);
      }
      p.push(w.join(" "));
    }
    const m = Math.round(f / h);
    o.showPipsPriceRange && p.push(ge(m, 0));
    const b = p.join(", "), g = Tt(i, { id: "price-range", text: b, change: f, percent: y, pips: m, digits: x, price0: l.price, price1: s.price });
    a("price", g.text, [g]);
  }
  const u = r && !!o.showDateTimeRange, d = r && !!o.showDistance;
  if (o.showBarsRange || u || d) {
    const p = [];
    if (o.showBarsRange) {
      const y = i ? i.timeToBarIndex(l.time) : null, m = i ? i.timeToBarIndex(s.time) : null, b = y != null && m != null ? m - y : 0, g = `${nt(b)} bars`;
      p.push({ kind: "bars", part: Tt(i, { id: "bars-range", text: g, bars: b }) });
    }
    if (u) {
      const y = _(l.time), m = _(s.time), b = y != null && m != null ? m - y : null;
      if (b != null) {
        const g = oo(b);
        (g || i != null && i.formatLabel) && p.push({ kind: "span", part: Tt(i, { id: "time-span", text: g, seconds: b }) });
      }
    }
    if (d) {
      const y = Math.round(Math.hypot(n.x - t.x, n.y - t.y)), m = `distance: ${nt(y)} px`;
      p.push({ kind: "dist", part: Tt(i, { id: "distance", text: m, distancePx: y }) });
    }
    if (p.length) {
      const y = p.map((m) => m.part);
      if (p.every((m) => m.part.text === "")) a("bars", "", y);
      else {
        let m = "";
        for (const { kind: b, part: g } of p)
          g.text && (b === "bars" ? m += g.text : b === "span" ? m += p.some((w) => w.kind === "bars") ? ` (${g.text})` : g.text : m += (m ? ", " : "") + g.text);
        m && a("bars", m, y);
      }
    }
  }
  if (r && o.showAngle && Math.hypot(n.x - t.x, n.y - t.y) > 0) {
    const p = Math.atan2(-(n.y - t.y), n.x - t.x) * 180 / Math.PI, y = `${nt(Math.round(p * 100) / 100)}º`, m = Tt(i, { id: "angle", text: y, degrees: p });
    a("angle", m.text, [m]);
  }
  return c;
}
function Mr(e, t, n, o, i, r) {
  const l = t.x - e.x, s = t.y - e.y;
  let c = 0, a = 1;
  const f = (h, x) => {
    if (h === 0) return x >= 0;
    const u = x / h;
    if (h < 0) {
      if (u > a) return !1;
      u > c && (c = u);
    } else {
      if (u < c) return !1;
      u < a && (a = u);
    }
    return !0;
  };
  return f(-l, e.x - n) && f(l, n + i - e.x) && f(-s, e.y - o) && f(s, o + r - e.y) && c <= a;
}
function sc(e, t, n, o) {
  return e.x === t.x && e.y === t.y ? e.x >= 0 && e.x <= n && e.y >= 0 && e.y <= o : Mr(e, t, 0, 0, n, o);
}
function vr(e, t, n, o, i, r, l) {
  if (!i || n.length === 0) return [];
  const s = o === 3;
  if (s && !sc(e, t, r, l)) return [];
  const c = 12, a = 18, f = 8, h = 12, x = n.map((A) => ht(A.text, c));
  let d = (x.length ? Math.max(...x) : 0) + h * 2 + a + h;
  Math.round(d) % 2 !== 0 && (d = Math.round(d) + 1);
  const p = a * n.length + f * (n.length - 1) + h * 2, y = { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 }, m = o === 0 ? e : o === 2 ? t : y, b = t.y < e.y && t.x < e.x || t.y > e.y && t.x > e.x;
  let g = m.x + 12, w = b ? m.y - 12 - p : m.y + 12;
  s && (e.x !== t.x || e.y !== t.y) && (g < 0 ? g = 0 : g + d > r && (g = r - d), w < 0 ? w = 0 : w + p > l && (w = l - p), Mr(e, t, g, w, d, p) && (w = b ? y.y + 12 : y.y - 12 - p, g = Math.min(y.x, r) - d));
  const M = Math.floor(g), v = Math.floor(w), k = [{ t: "rect", x: M, y: v, w: d, h: p, rx: 4, ry: 4, fill: "#464646", fillOpacity: 230 / 255 }];
  return n.forEach((A, L) => {
    const S = v + h + L * (a + f);
    k.push({ t: "path", d: lc[A.icon], transform: `translate(${M + h}, ${S})`, fill: "#F9F9F9", fillRule: "evenodd" }), k.push({ t: "text", x: M + h + a + h, y: S + a / 2, text: A.text, size: c, fill: "#FFFFFF", baseline: "central" });
  }), [{ t: "group", inert: !0, items: k }];
}
function mn(e, t, n) {
  const o = Math.hypot(t.x - e.x, t.y - e.y) || 1, i = (t.x - e.x) / o, r = (t.y - e.y) / o, l = 5 * n, s = t.x - i * l, c = t.y - r * l;
  return `M ${s - r * l} ${c + i * l} L ${t.x} ${t.y} L ${s + r * l} ${c - i * l}`;
}
function Ht(e, t, n) {
  return Math.hypot(t.x - e.x, t.y - e.y) < 1 ? [] : [{
    t: "path",
    d: mn(e, t, n.width),
    fill: "none",
    stroke: n.color,
    strokeWidth: n.width,
    dash: P(n),
    join: "round",
    cap: (n.lineStyle ?? "solid") === "solid" ? "round" : "butt",
    inert: !0
  }];
}
function kr(e) {
  return { ...e, horzLabelsAlign: e.horzLabelsAlign ?? "center", vertLabelsAlign: e.vertLabelsAlign ?? "bottom" };
}
function io(e, t, n) {
  return gr(e, t, e, t, kr(n), (n.fontSize ?? 14) / 3, !1);
}
function ve(e, t) {
  return t && t.length ? { items: [{ t: "clip", name: e, polys: [t] }], clip: e } : { items: [], clip: void 0 };
}
function ro(e, t, n, o, i, r, l, s, c) {
  if (!e.points[0] || !e.points[1]) return [];
  const a = wr(e, t, n, o, l, !0), f = o.statsPosition ?? (e.kind === "info-line" ? 1 : 2), h = s || !!o.showStats, x = [{
    t: "group",
    clip: c,
    items: [...o.leftEnd === 1 ? Ht(n, t, o) : [], ...o.rightEnd === 1 ? Ht(t, n, o) : []]
  }];
  return o.showMiddlePoint && s && x.push({ t: "anchors", pts: [{ x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 }] }), x.push(...pn(t, n, t, n, kr(o), (o.fontSize ?? 14) / 3)), x.push(...vr(t, n, a, f, h, i, r)), x;
}
function cc(e, t, n) {
  if (!n.text) return null;
  const o = n.horzLabelsAlign ?? "center";
  return q({
    x: o === "left" ? 3 : o === "right" ? t : t / 2,
    y: e,
    text: n.text,
    fs: n.fontSize ?? 12,
    bold: n.bold,
    italic: n.italic,
    vert: n.vertLabelsAlign ?? "middle",
    horz: o,
    offsetX: o === "right" ? 3 : 0
  });
}
function ac(e, t, n) {
  if (!n.text) return null;
  const o = n.horzLabelsAlign ?? "center", i = { y: e.y, text: n.text, fs: n.fontSize ?? 12, bold: n.bold, italic: n.italic, vert: n.vertLabelsAlign ?? "top", horz: o };
  if (o === "right") {
    const r = q({ ...i, x: 0 }).box.width;
    return e.x + r + 3 >= t ? q({ ...i, x: e.x + r + 3 }) : q({ ...i, x: t, offsetX: 3 });
  }
  return q({ ...i, x: o === "center" ? (e.x + t) / 2 : e.x });
}
function lo(e, t) {
  return e && t === "middle" && We(e.lines) ? e.poly : null;
}
const Rt = (e, t) => ({ t: "hit", a: e, b: t, width: 12 }), Ar = (e) => (e.lineStyle ?? "solid") === "solid" ? "round" : "butt";
function fc(e, t, n, o) {
  const i = e[0], r = cc(i.y, n, o), l = ve("cut", lo(r, o.vertLabelsAlign ?? "middle"));
  return [
    Rt({ x: 0, y: i.y }, { x: n, y: i.y }),
    ...l.items,
    { t: "line", a: { x: 0, y: i.y }, b: { x: n, y: i.y }, stroke: o.color, strokeWidth: o.width, dash: P(o), clip: l.clip },
    ...r ? [G(r, o.textColor ?? o.color, o.bold, o.italic)] : [],
    // Horizontal line: the anchor sits at 90% of the pane width.
    ...t ? [{ t: "anchors", pts: [{ x: 0.9 * n, y: i.y }], squares: oe.single }] : []
  ];
}
function hc(e, t, n, o) {
  var h;
  const i = e[0], r = o.vertLabelsAlign ?? "middle", l = o.horzLabelsAlign ?? "center", s = o.textOrientation === "horizontal", c = r === "top" ? n : r === "middle" ? n / 2 : 0, a = o.text ? q(s ? {
    x: i.x,
    y: c,
    text: o.text,
    fs: o.fontSize ?? 14,
    bold: o.bold,
    italic: o.italic,
    horz: l === "left" ? "right" : l === "right" ? "left" : "center",
    vert: r === "top" ? "bottom" : r === "bottom" ? "top" : "middle",
    offsetX: 5
  } : {
    x: i.x,
    y: c,
    text: o.text,
    fs: o.fontSize ?? 14,
    bold: o.bold,
    italic: o.italic,
    horz: r === "top" ? "left" : r === "middle" ? "center" : "right",
    vert: l === "left" ? "bottom" : l === "right" ? "top" : "middle",
    angle: -Math.PI / 2
  }) : null, f = ve("cut", s ? a && ((h = o.text) != null && h.trim()) ? a.poly : null : lo(a, r));
  return [
    Rt({ x: i.x, y: 0 }, { x: i.x, y: n }),
    ...f.items,
    { t: "line", a: { x: i.x, y: 0 }, b: { x: i.x, y: n }, stroke: o.color, strokeWidth: o.width, dash: P(o), clip: f.clip },
    ...a ? [G(a, o.textColor ?? o.color, o.bold, o.italic)] : [],
    // Vertical line: the anchor sits at 90% of the pane height.
    ...t ? [{ t: "anchors", pts: [{ x: i.x, y: 0.9 * n }], squares: oe.single }] : []
  ];
}
function uc(e, t, n, o, i) {
  const r = e[0], l = P(i);
  return [
    Rt({ x: 0, y: r.y }, { x: n, y: r.y }),
    Rt({ x: r.x, y: 0 }, { x: r.x, y: o }),
    { t: "line", a: { x: 0, y: r.y }, b: { x: n, y: r.y }, stroke: i.color, strokeWidth: i.width, dash: l },
    { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: o }, stroke: i.color, strokeWidth: i.width, dash: l },
    ...t ? [{ t: "anchors", pts: [r] }] : []
  ];
}
function Do(e, t, n, o, i, r, l, s) {
  const [c, a] = t, f = ve("cut", io(c, a, r));
  return [
    Rt(c, a),
    ...f.items,
    { t: "line", a: c, b: a, stroke: r.color, strokeWidth: r.width, dash: P(r), cap: Ar(r), clip: f.clip },
    ...ro(e, c, a, r, o, i, l, s, f.clip),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function Ve(e, t, n, o, i, r, l, s, c, a) {
  const [f, h] = t, x = h.x - f.x, u = h.y - f.y, d = Math.hypot(x, u) || 1, p = x / d, y = u / d, m = (o + i) * 2, b = l ? { x: f.x - p * m, y: f.y - y * m } : f, g = s ? { x: h.x + p * m, y: h.y + y * m } : h, w = ve("cut", io(f, h, r));
  return [
    Rt(f, h),
    ...w.items,
    { t: "line", a: b, b: g, stroke: r.color, strokeWidth: r.width, dash: P(r), clip: w.clip },
    ...ro(e, f, h, r, o, i, c, a, w.clip),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function xc(e, t, n, o) {
  const i = e[0], r = ac(i, n, o), l = ve("cut", lo(r, o.vertLabelsAlign ?? "top"));
  return [
    Rt(i, { x: n, y: i.y }),
    ...l.items,
    { t: "line", a: i, b: { x: n, y: i.y }, stroke: o.color, strokeWidth: o.width, dash: P(o), clip: l.clip },
    ...r ? [G(r, o.textColor ?? o.color, o.bold, o.italic)] : [],
    ...t ? [{ t: "anchors", pts: [i] }] : []
  ];
}
function dc(e, t, n, o, i, r, l, s) {
  if (e.kind !== "info-line") return [];
  const [c, a] = t, f = ve("cut", io(c, a, r)), h = Math.hypot(a.x - c.x, a.y - c.y) || 1, x = (o + i) * 2, u = (a.x - c.x) / h, d = (a.y - c.y) / h, p = r.extendLeft ? { x: c.x - u * x, y: c.y - d * x } : c, y = r.extendRight ? { x: a.x + u * x, y: a.y + d * x } : a;
  return [
    Rt(c, a),
    ...f.items,
    { t: "line", a: p, b: y, stroke: r.color, strokeWidth: r.width, dash: P(r), cap: "round", clip: f.clip },
    ...ro(e, c, a, r, o, i, l, s, f.clip),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function yc(e, t, n, o, i, r, l, s) {
  const [c, a] = t, f = a.x - c.x, h = a.y - c.y, x = r.angle ?? Math.atan2(-h, f) * 180 / Math.PI, u = x * Math.PI / 180, d = rc, p = { x: c.x + d * Math.cos(u), y: c.y - d * Math.sin(u) }, y = `M ${c.x} ${c.y} L ${c.x + d} ${c.y} A ${d} ${d} 0 ${Math.abs(u) > Math.PI ? 1 : 0} ${u > 0 ? 0 : 1} ${p.x} ${p.y}`, m = r.fontSize ?? 12, b = Math.hypot(f, h) || 1, g = (o + i) * 2, w = r.extendLeft ? { x: c.x - f / b * g, y: c.y - h / b * g } : c, M = r.extendRight ? { x: a.x + f / b * g, y: a.y + h / b * g } : a;
  return [
    Rt(c, a),
    { t: "line", a: w, b: M, stroke: r.color, strokeWidth: r.width, dash: P(r), cap: Ar(r) },
    ...r.showMiddlePoint && s ? [{ t: "anchors", pts: [{ x: (c.x + a.x) / 2, y: (c.y + a.y) / 2 }] }] : [],
    { t: "path", d: y, fill: "none", stroke: r.color, strokeWidth: 1, dash: "1 2", inert: !0 },
    {
      t: "text",
      x: c.x + d + 5 + m / 3,
      y: c.y,
      text: `${nt(Math.round(x * 100) / 100)}º`,
      size: m,
      anchor: "start",
      baseline: "central",
      weight: r.bold ? 700 : 400,
      fontStyle: r.italic ? "italic" : "normal",
      fill: r.color,
      inert: !0
    },
    // Price / bars stats (factory off) at the second point (`statsPosition`
    // 2), on hover / selection / always.
    ...vr(c, a, wr(e, c, a, r, l, !1), r.statsPosition ?? 2, s || !!r.showStats, o, i),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function pc(e) {
  const [t, n, o] = e, i = n.x - t.x === 0 ? 0 : (o.x - t.x) / (n.x - t.x), r = o.y - (t.y + (n.y - t.y) * i), l = { x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 };
  return {
    anchors: [t, n, { x: t.x, y: t.y + r }, { x: n.x, y: n.y + r }, { x: l.x, y: l.y + r }, l],
    dy: r
  };
}
function mc(e) {
  const [t, n, o] = e, i = { x: n.x, y: o.y }, r = { x: t.x, y: o.y + (n.y - t.y) };
  return { anchors: [t, n, i, r], P: i, A: r };
}
function bc(e, t, n, o, i) {
  const r = (i.vertLabelsAlign ?? "bottom") === "middle", l = r ? 0 : o.length > 0 ? o[0].coeff : 0, s = r ? 1 : o.length > 0 ? o[o.length - 1].coeff : 0;
  return { e: { x: e.x, y: e.y + n * l }, t: { x: t.x, y: t.y + n * l }, i: { x: e.x, y: e.y + n * s }, n: { x: t.x, y: t.y + n * s } };
}
function gc(e, t, n, o, i) {
  const [r, l] = e, { anchors: s, dy: c } = pc(e), a = (n.levels ?? an).filter((b) => b.visible), f = (o + i) * 2, h = (b) => en({ x: r.x, y: r.y + c * b }, { x: l.x, y: l.y + c * b }, !!n.extendLeft, !!n.extendRight, f), x = J(n), u = n.backgroundColor ?? n.color, d = bc(r, l, c, a, n), p = gr(d.e, d.t, d.i, d.n, n, void 0, !0), y = p && p.length ? "cut" : void 0, m = [];
  y && m.push({ t: "clip", name: y, polys: [p] }), a.slice(1).forEach((b, g) => {
    const w = h(a[g].coeff), M = h(b.coeff);
    m.push({ t: "polygon", pts: [w.l, w.r, M.r, M.l], fill: u, fillOpacity: x, stroke: "transparent" });
  });
  for (const b of a) {
    const g = h(b.coeff);
    m.push({ t: "hit", a: g.l, b: g.r, width: 12 }), m.push({ t: "line", a: g.l, b: g.r, stroke: b.color, strokeWidth: pt(b, n), dash: St(b, n), clip: y });
  }
  return m.push(...pn(d.e, d.t, d.i, d.n, n)), t && m.push({ t: "anchors", pts: s, squares: oe.parallelChannel }), m;
}
function Oo(e, t, n, o, i) {
  const r = (s, c, a) => q({ x: s.x, y: s.y, text: a, fs: i.priceLabelFontSize ?? 12, bold: i.priceLabelBold, italic: i.priceLabelItalic, vert: "middle", horz: s.x > c.x ? "left" : "right", offsetX: 6, padH: 0, padV: 0 }), l = i.priceLabelTextColor ?? i.color;
  return [
    G(r(e, t, n), l, i.priceLabelBold, i.priceLabelItalic),
    G(r(t, e, o), l, i.priceLabelBold, i.priceLabelItalic)
  ];
}
function Lr(e, t, n, o, i, r, l, s, c, a, f) {
  var g, w;
  const h = (c + a) * 2, x = en(t, n, !!s.extendLeft, !!s.extendRight, h), u = en(o, i, !!s.extendLeft, !!s.extendRight, h), d = P(s), p = (s.lineStyle ?? "solid") === "solid" ? "round" : "butt", y = Math.max(0, Math.min(8, Math.round(-Math.log10((f == null ? void 0 : f.pipSize()) ?? 0.01)))), m = (M) => V(f, { id: "price", text: te(M, y), price: M, digits: y }), b = [];
  return s.fillBackground !== !1 && b.push({ t: "polygon", pts: [x.l, x.r, u.r, u.l], fill: s.backgroundColor ?? s.color, fillOpacity: J(s), stroke: "transparent" }), b.push(
    { t: "hit", a: t, b: n, width: 12 },
    { t: "hit", a: o, b: i, width: 12 },
    { t: "line", a: x.l, b: x.r, stroke: s.color, strokeWidth: s.width, dash: d, cap: p },
    { t: "line", a: u.l, b: u.r, stroke: s.color, strokeWidth: s.width, dash: d, cap: p }
  ), s.leftEnd === 1 && b.push(...Ht(n, t, s), ...Ht(i, o, s)), s.rightEnd === 1 && b.push(...Ht(t, n, s), ...Ht(o, i, s)), s.showPrices && (b.push(...Oo(t, n, m(((g = e.points[0]) == null ? void 0 : g.price) ?? 0), m(((w = e.points[1]) == null ? void 0 : w.price) ?? 0), s)), b.push(...Oo(i, o, m(r), m(l), s))), b;
}
function wc(e, t, n, o, i, r, l) {
  var u, d;
  const [s, c] = t, { anchors: a, P: f, A: h } = mc(t), x = ((u = e.points[2]) == null ? void 0 : u.price) ?? e.points[0].price;
  return [
    ...Lr(e, s, c, h, f, x, x + ((((d = e.points[1]) == null ? void 0 : d.price) ?? 0) - e.points[0].price), o, i, r, l),
    ...pn(s, c, h, f, o),
    ...n ? [{ t: "anchors", pts: a, squares: oe.disjointChannel }] : []
  ];
}
function Mc(e, t, n, o, i, r, l) {
  var u;
  const [s, c, a] = t, f = { x: s.x, y: a.y }, h = { x: c.x, y: a.y }, x = ((u = e.points[2]) == null ? void 0 : u.price) ?? e.points[0].price;
  return [
    ...Lr(e, s, c, f, h, x, x, o, i, r, l),
    ...pn(s, c, f, h, o),
    ...n ? [{ t: "anchors", pts: t }] : []
  ];
}
function so(e, t) {
  return t ? Me(100 * e, 2, !1) : nt(Math.round(e * 1e4) / 1e4);
}
function vc(e, t, n, o, i, r, l, s) {
  let c = "";
  return i && (c += so(e, t)), r && n != null && (c += ` (${te(n, o)})`), c && V(l, {
    id: "fib-level",
    text: c,
    coeff: e,
    price: r ? n : null,
    digits: o
  });
}
function on(e) {
  if (!e.text) return null;
  let t, n;
  return e.horz === "left" ? (t = e.extendLeft ? 0 : e.left, n = e.extendLeft ? "left" : "right") : e.horz === "right" ? (t = e.extendRight ? e.paneW : e.right, n = e.extendRight ? "right" : "left") : (t = ((e.extendLeft ? 0 : e.left) + (e.extendRight ? e.paneW : e.right)) / 2, n = "center"), q({ x: t, y: e.y, text: e.text, fs: e.fs, vert: e.vert, horz: n, offsetX: 4 });
}
function _t(e) {
  const t = e.toFixed(3).replace(/0+$/, "").replace(/\.$/, "") || "0";
  return nt(Number(t), t);
}
const ft = (e, t) => e ? [{ t: "anchors", pts: t }] : [], co = (e) => Math.max(0, Math.min(8, Math.round(-Math.log10((e == null ? void 0 : e.pipSize()) ?? 0.01))));
function ao(e, t) {
  const n = t.filter((o) => !!o && o.length > 0);
  return n.length ? { items: [{ t: "clip", name: e, polys: n }], clip: e } : { items: [], clip: void 0 };
}
function ne(e, t, n, o = !1) {
  const i = n.fibTrendLine ?? (o ? el : Vn);
  return i.visible ? [{ t: "line", a: e, b: t, stroke: i.color, strokeWidth: i.width, dash: P({ ...n, lineStyle: i.style }), cap: i.style === "solid" ? "round" : "butt", inert: !0 }] : [];
}
function Tr(e, t, n, o, i, r, l, s, c, a) {
  const f = { y: n, left: o, right: i, extendLeft: !!s.extendLeft, extendRight: !!s.extendRight, paneW: c, fs: s.labelFontSize ?? 12 }, h = s.showCoeffs !== !1, x = s.showPrices !== !1, u = vc(t.coeff, !!s.fibLevelsAsPercents, r, l, h, x, a), d = on({ ...f, text: u, horz: s.horzLabelsAlign ?? "left", vert: s.vertLabelsAlign ?? "middle" }), p = s.showText !== !1 && t.text ? on({ ...f, text: t.text, horz: s.horzTextAlign ?? "center", vert: s.vertTextAlign ?? "middle" }) : null, y = ao(e, [(d == null ? void 0 : d.poly) ?? null, p == null ? void 0 : p.poly]);
  return [
    { t: "hit", a: { x: o, y: n }, b: { x: i, y: n }, width: 10 },
    ...y.items,
    { t: "line", a: { x: o, y: n }, b: { x: i, y: n }, stroke: t.color, strokeWidth: pt(t, s), dash: St(t, s), clip: y.clip },
    ...d ? [G(d, t.color)] : [],
    ...p ? [G(p, t.color)] : []
  ];
}
function Cr(e, t, n, o, i) {
  return i > 0 ? e.slice(1).map((r, l) => {
    const s = t(e[l].coeff), c = t(r.coeff);
    return { t: "rect", x: n, y: Math.min(s, c), w: Math.max(1, o - n), h: Math.abs(c - s), fill: r.color, fillOpacity: i, stroke: "none", inert: !0 };
  }) : [];
}
function rh(e, t, n, o, i) {
  const r = e.style, l = hn(e, t, o, i);
  if (!l) return null;
  const { left: s, right: c, yOf: a } = l;
  if (n.x < s - 6 || n.x > c + 6) return null;
  const f = r.levels ?? $t;
  let h = null;
  if (f.forEach((y, m) => {
    if (!y.visible) return;
    const b = a(y.coeff), g = Math.abs(n.y - b);
    g <= 6 && (!h || g < h.dist) && (h = { index: m, y: b, dist: g });
  }), !h) return null;
  const { index: x, y: u } = h, d = r.horzTextAlign ?? "center", p = d === "left" ? s : d === "right" ? c : (s + c) / 2;
  return { index: x, y: u, left: s, right: c, textX: p };
}
function kc(e, t, n, o, i, r) {
  if (e.kind !== "fib-retracement") return [];
  const l = hn(e, t, o, r);
  if (!l) return [];
  const [s, c] = t, { left: a, right: f, yOf: h, priceOf: x } = l, u = Ct(i, $t), d = co(r);
  return [
    ...Cr(u, h, a, f, J(i)),
    ...u.flatMap((p, y) => Tr(`l${y}`, p, h(p.coeff), a, f, x(p.coeff), d, i, o, r)),
    // The trend line is drawn after the levels, before the labels.
    ...ne(s, c, i),
    ...ft(n, t)
  ];
}
function Ac(e, t, n, o, i, r) {
  if (e.kind !== "trend-based-fib-extension") return [];
  const l = hn(e, t, o, r);
  if (!l) return [];
  const { left: s, right: c, yOf: a, priceOf: f } = l, h = Ct(i, $t), x = co(r);
  return [
    ...Cr(h, a, s, c, J(i)),
    ...h.flatMap((u, d) => Tr(`l${d}`, u, a(u.coeff), s, c, f(u.coeff), x, i, o, r)),
    // Trend line: the measured move and the projection leg.
    ...ne(t[0], t[1], i),
    ...ne(t[1], t[2], i),
    ...ft(n, t)
  ];
}
function Lc(e, t, n, o, i, r, l) {
  if (e.kind !== "fib-channel") return [];
  const [s, c, a] = t, f = a.x - s.x, h = a.y - s.y, x = (r + l) * 2, u = (M) => ({ l: { x: s.x + f * M, y: s.y + h * M }, r: { x: c.x + f * M, y: c.y + h * M } }), d = (M) => {
    const v = u(M);
    return en(v.l, v.r, !!o.extendLeft, !!o.extendRight, x);
  }, p = Ct(o, $t), y = J(o), m = co(i), b = (M, v) => (i == null ? void 0 : i.yToPrice(v)) ?? e.points[0].price + (e.points[2].price - e.points[0].price) * M, g = (M, v) => {
    const k = o.showCoeffs !== !1, A = o.showPrices !== !1;
    if (!k && !A) return null;
    const L = b(M.coeff, v.l.y), S = o.fibLevelsAsPercents ? Me(100 * M.coeff, 2, !1) : _t(M.coeff);
    let T = "";
    k && (T += S), A && (T += ` (${te(L, m)})`);
    const B = V(i, {
      id: "fib-level",
      text: T,
      coeff: M.coeff,
      price: A ? L : null,
      digits: m
    }), W = o.horzLabelsAlign ?? "left", H = W === "left" ? v.l : W === "right" ? v.r : { x: (v.l.x + v.r.x) / 2, y: (v.l.y + v.r.y) / 2 };
    return q({ x: H.x, y: H.y, text: B, fs: o.labelFontSize ?? 12, vert: o.vertLabelsAlign ?? "middle", horz: W === "left" ? "right" : W === "right" ? "left" : "center", offsetX: 4 });
  }, w = [];
  return y > 0 && p.slice(1).forEach((M, v) => {
    const k = d(p[v].coeff), A = d(M.coeff);
    w.push({ t: "polygon", pts: [k.l, k.r, A.r, A.l], fill: p[v].color, fillOpacity: y, stroke: "none", inert: !0 });
  }), p.forEach((M, v) => {
    const k = u(M.coeff), A = d(M.coeff), L = g(M, k), S = ao(`l${v}`, [L ? L.poly : null]);
    w.push({ t: "hit", a: k.l, b: k.r, width: 12 }, ...S.items), w.push({ t: "line", a: A.l, b: A.r, stroke: M.color, strokeWidth: pt(M, o), dash: St(M, o), clip: S.clip }), L && w.push(G(L, M.color));
  }), w.push(...ft(n, t)), w;
}
function Sr(e, t, n, o, i, r, l) {
  const s = ao(e, [l]);
  return [
    { t: "hit", a: { x: n, y: 0 }, b: { x: n, y: o }, width: 8 },
    ...s.items,
    { t: "line", a: { x: n, y: 0 }, b: { x: n, y: o }, stroke: t.color, strokeWidth: pt(t, i), dash: St(t, i), clip: s.clip },
    ...r ? [G(r, t.color)] : []
  ];
}
function Tc(e, t, n, o, i, r) {
  const [l, s, c] = t, a = i.fibTrendLine ?? Un, f = P({ ...i, lineStyle: a.style, width: a.width }), h = ki(e, t, r, Ct(i, Yn)), x = J(i), u = i.vertLabelsAlign ?? "bottom", d = i.horzLabelsAlign ?? "right", p = d === "left" ? "right" : d === "right" ? "left" : "center", y = (b, g) => i.showLabels === !1 ? null : q({ x: b, y: u === "top" ? 0 : u === "middle" ? 0.5 * o : o, text: nt(g), fs: 12, vert: u, horz: p, offsetX: 2 }), m = [];
  return a.visible && (m.push({ t: "line", a: l, b: s, stroke: a.color, strokeWidth: a.width, dash: f }), c && m.push({ t: "line", a: s, b: c, stroke: a.color, strokeWidth: a.width, dash: f })), x > 0 && h.slice(1).forEach((b, g) => {
    const w = h[g].x;
    m.push({ t: "rect", x: Math.min(w, b.x), y: 0, w: Math.max(1, Math.abs(b.x - w)), h: o, fill: b.color, fillOpacity: x, stroke: "none", inert: !0 });
  }), h.forEach((b, g) => {
    const w = y(b.x, b.coeff);
    m.push(...Sr(`l${g}`, b, b.x, o, i, w, w && d === "center" ? w.poly : null));
  }), m.push(...ft(n, t)), m;
}
function Cc(e, t, n, o) {
  const [i, r] = e, l = o.vertLabelsAlign ?? "bottom", s = o.horzLabelsAlign ?? "right", c = s === "left" ? "right" : s === "right" ? "left" : "center", a = (d, p) => o.showLabels === !1 ? null : q({ x: d, y: l === "top" ? 0 : l === "middle" ? 0.5 * n : n, text: nt(p), fs: 12, vert: l, horz: c, offsetX: 2 }), f = r.x - i.x, h = Ct(o, Gn), x = J(o), u = [{ t: "line", a: i, b: r, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  return x > 0 && h.slice(1).forEach((d, p) => {
    const y = i.x + f * h[p].coeff, m = i.x + f * d.coeff;
    u.push({ t: "rect", x: Math.min(y, m), y: 0, w: Math.max(1, Math.abs(m - y)), h: n, fill: d.color, fillOpacity: x, stroke: "none", inert: !0 });
  }), h.forEach((d, p) => {
    const y = i.x + f * d.coeff, m = a(y, d.coeff);
    u.push(...Sr(`l${p}`, d, y, n, o, m, m && l === "middle" && We(m.lines) ? m.poly : null));
  }), u.push(...ft(t, e)), u;
}
function Sc(e, t, n, o) {
  const [i, r] = t;
  if (e.fmt !== 2) {
    const d = Math.hypot(r.x - i.x, r.y - i.y), p = P(o);
    return [
      ...wi.map((y) => ({ t: "circle", cx: i.x, cy: i.y, r: d * y, fill: "none", stroke: o.color, strokeWidth: o.width, dash: p, strokeOpacity: y === 1 ? 1 : 0.55 })),
      { t: "line", a: i, b: r, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3" },
      ...ft(n, t)
    ];
  }
  const l = (i.x + r.x) / 2, s = (i.y + r.y) / 2, c = Math.abs(r.x - i.x) / 2, a = Math.abs(r.y - i.y) / 2, f = (o.levels ?? qn).filter((d) => d.visible), h = J(o), x = (d) => `M ${l - c * d} ${s} a ${c * d} ${a * d} 0 1 0 ${2 * c * d} 0 a ${c * d} ${a * d} 0 1 0 ${-2 * c * d} 0 Z`, u = [];
  h > 0 && f.forEach((d, p) => u.push({ t: "path", d: x(d.coeff) + (p > 0 ? " " + x(f[p - 1].coeff) : ""), fill: d.color, fillOpacity: h, fillRule: "evenodd", stroke: "none", inert: !0 }));
  for (const d of f) {
    const p = o.showCoeffs !== !1 ? on({ text: so(d.coeff, !!o.fibLevelsAsPercents), y: s + a * d.coeff, left: l, right: l, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 }) : null;
    u.push({ t: "ellipse", cx: l, cy: s, rx: c * d.coeff, ry: a * d.coeff, fill: "none", stroke: d.color, strokeWidth: pt(d, o), dash: St(d, o) }), p && u.push(G(p, d.color));
  }
  return u.push(...ne(i, r, o), ...ft(n, t)), u;
}
function Ic(e, t, n, o, i, r, l) {
  const [s, c] = t, a = Oi(e, t, l, Ze), f = P(r), h = J(r), x = a.h.map((k) => ({ color: k.color, far: Sn(s, { x: c.x, y: k.y }, o, i) })), u = a.v.map((k) => ({ color: k.color, far: Sn(s, { x: k.x, y: c.y }, o, i) })), d = (k) => k.slice(1).map((A, L) => ({ color: A.color, pts: [s, A.far, k[L].far] })), { left: p, top: y, right: m, bottom: b } = a.box, g = r.fanGrid ?? oi, w = P({ ...r, lineStyle: g.style, width: g.width }), M = (k, A, L, S, T, B, W) => q({ x: k, y: A, text: _t(L), fs: 12, vert: S, horz: T, offsetX: B, offsetY: W }), v = [];
  if (h > 0)
    for (const k of [...d(x), ...d(u)]) v.push({ t: "polygon", pts: k.pts, fill: k.color, fillOpacity: h, stroke: "none", inert: !0 });
  for (const k of a.h)
    g.visible && v.push({ t: "line", a: { x: p, y: k.y }, b: { x: m, y: k.y }, stroke: g.color, strokeWidth: g.width, dash: w, inert: !0 }), r.showLeftLabels !== !1 && v.push(G(M(p, k.y, k.coeff, "middle", "right", 5, 0), k.color)), r.showRightLabels !== !1 && v.push(G(M(m, k.y, k.coeff, "middle", "left", 5, 0), k.color));
  for (const k of a.v)
    g.visible && v.push({ t: "line", a: { x: k.x, y }, b: { x: k.x, y: b }, stroke: g.color, strokeWidth: g.width, dash: w, inert: !0 }), r.showTopLabels !== !1 && v.push(G(M(k.x, y, k.coeff, "bottom", "center", 0, 5), k.color)), r.showBottomLabels !== !1 && v.push(G(M(k.x, b, k.coeff, "top", "center", 0, 5), k.color));
  for (const k of [...x, ...u])
    v.push({ t: "hit", a: s, b: k.far, width: 12 }), v.push({ t: "line", a: s, b: k.far, stroke: k.color, strokeWidth: r.width, dash: f, cap: "round" });
  return v.push(...ft(n, t)), v;
}
function Ec(e, t, n) {
  const [o, i] = e, r = Math.hypot(i.x - o.x, i.y - o.y), l = i.y >= o.y ? 1 : -1, s = P(n), c = Ct(n, jn), a = J(n), f = !!n.fullCircles, h = (u) => f ? `M ${o.x - u} ${o.y} A ${u} ${u} 0 1 0 ${o.x + u} ${o.y} A ${u} ${u} 0 1 0 ${o.x - u} ${o.y}` : `M ${o.x - u} ${o.y} A ${u} ${u} 0 0 ${l > 0 ? 0 : 1} ${o.x + u} ${o.y}`, x = [];
  if (r >= 1e-6) {
    a > 0 && c.slice(1).forEach((u, d) => {
      const p = r * c[d].coeff, y = r * u.coeff, m = f ? `${h(y)} Z ${h(p)} Z` : `M ${o.x - y} ${o.y} A ${y} ${y} 0 0 ${l > 0 ? 0 : 1} ${o.x + y} ${o.y} L ${o.x + p} ${o.y} A ${p} ${p} 0 0 ${l > 0 ? 1 : 0} ${o.x - p} ${o.y} Z`;
      x.push({ t: "path", d: m, fill: u.color, fillOpacity: a, fillRule: "evenodd", stroke: "none", inert: !0 });
    });
    for (const u of c) {
      const d = r * u.coeff;
      if (x.push({ t: "hitPath", d: h(d), width: 12 }), x.push({ t: "path", d: h(d), fill: "none", stroke: u.color, strokeWidth: pt(u, n), dash: St(u, n) ?? s }), n.showCoeffs !== !1) {
        const p = on({ text: so(u.coeff, !1), y: o.y + l * d, left: o.x, right: o.x, extendLeft: !1, extendRight: !1, paneW: 0, horz: "left", vert: "middle", fs: 12 });
        p && x.push(G(p, u.color));
      }
    }
    x.push(...ne(o, i, n));
  }
  return x.push(...ft(t, e)), x;
}
function Bc(e, t, n, o, i) {
  const [r, l] = e, s = xr(r, l, !!i.counterclockwise), c = P(i), a = l.x - r.x, f = l.y - r.y, h = Math.hypot(a, f) || 1, x = (n + o) * 2, u = { x: l.x + a / h * x, y: l.y + f / h * x };
  return [
    ...s.length >= 2 ? [
      { t: "line", a: r, b: u, stroke: i.color, strokeWidth: i.width, dash: c },
      { t: "polyline", pts: s, fill: "none", stroke: i.color, strokeWidth: i.width, dash: c, join: "round", cap: "round" }
    ] : [],
    ...ft(t, e)
  ];
}
function $c(e, t, n) {
  const [o, i, r] = e, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (l < 1e-6) return ft(t, e);
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let f = c - s;
  for (; f > Math.PI; ) f -= 2 * Math.PI;
  for (; f < -Math.PI; ) f += 2 * Math.PI;
  const h = P(n), x = Ct(n, Nn), u = J(n), d = 24, p = (m) => {
    const b = [];
    for (let g = 0; g <= d; g++) {
      const w = s + f * g / d;
      b.push({ x: o.x + Math.cos(w) * m, y: o.y + Math.sin(w) * m });
    }
    return b;
  }, y = [
    { t: "hit", a: o, b: i, width: 12 },
    { t: "hit", a: o, b: a, width: 12 }
  ];
  u > 0 && x.slice(1).forEach((m, b) => {
    const g = p(l * m.coeff), w = p(l * x[b].coeff).reverse();
    y.push({ t: "polygon", pts: [...g, ...w], fill: m.color, fillOpacity: u, stroke: "none", inert: !0 });
  }), y.push(...ne(o, i, n, !0), ...ne(o, a, n, !0));
  for (const m of x) {
    const b = l * m.coeff, g = s + f / 2;
    y.push({ t: "polyline", pts: p(b), fill: "none", stroke: m.color, strokeWidth: pt(m, n), dash: St(m, n) ?? h }), n.showCoeffs !== !1 && y.push({ t: "text", x: o.x + Math.cos(g) * (b + 8), y: o.y + Math.sin(g) * (b + 8), text: _t(m.coeff), size: 11, fill: m.color, anchor: "middle", inert: !0 });
  }
  return y.push(...ft(t, e)), y;
}
function Pc(e, t, n, o) {
  const [i, r, l] = e, s = { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, c = { x: (l.x - r.x) / 2, y: (l.y - r.y) / 2 }, a = P(o), f = Ct(o, Bt), h = J(o), x = n * 4, u = (y) => {
    const m = y.x - i.x, b = y.y - i.y, g = Math.hypot(m, b) || 1;
    return { x: i.x + m / g * x, y: i.y + b / g * x };
  }, d = [
    ...f.slice().reverse().map((y) => ({ t: { x: s.x - c.x * y.coeff, y: s.y - c.y * y.coeff }, color: y.color, lvl: y })),
    { t: s, color: o.color },
    ...f.map((y) => ({ t: { x: s.x + c.x * y.coeff, y: s.y + c.y * y.coeff }, color: y.color, lvl: y }))
  ], p = [{ t: "line", a: r, b: l, stroke: o.color, strokeWidth: o.width, dash: a }];
  for (const y of d) p.push({ t: "hit", a: i, b: u(y.t), width: 12 });
  h > 0 && d.slice(1).forEach((y, m) => p.push({ t: "polygon", pts: [i, u(d[m].t), u(y.t)], fill: y.color, fillOpacity: h, stroke: "none", inert: !0 }));
  for (const y of d)
    p.push({ t: "line", a: i, b: u(y.t), stroke: y.color, strokeWidth: y.lvl ? pt(y.lvl, o) : o.width, dash: y.lvl ? St(y.lvl, o) : a });
  return p.push(...ft(t, e)), p;
}
const De = (e, t) => e ? [{ t: "anchors", pts: t }] : [];
function Rc(e, t, n, o, i) {
  var b;
  const r = di(e, t);
  if (!r) return De(n, t);
  const l = o.gannLevels ?? Ke, s = yi(r, l), c = pi(r, o.gannFans ?? Qe), a = mi(r, o.gannArcs ?? Je), f = bi(r), h = o.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)), x = (() => {
    if (e.kind !== "gann-square" || o.showLabels === !1 || !i) return [];
    const [g, w] = e.points, M = i.timeToBarIndex(g.time), v = i.timeToBarIndex(w.time);
    if (M == null || v == null) return [];
    const k = o.reverse ? -1 : 1, A = (w.price - g.price) * k, L = (v - M) * k, S = Math.max(0, Math.min(8, Math.round(-Math.log10(i.pipSize())))), T = o.labelFontSize ?? 12, B = (R, U, X, Mt, Dt, mt) => q({ x: R, y: U, text: X, fs: T, bold: o.bold, italic: o.italic, horz: Mt, vert: Dt, offsetX: 10, offsetY: mt }), W = ge(A, S), H = V(i, { id: "price", text: W, price: A, digits: S }), N = nt(L), $ = V(i, { id: "bars-range", text: N, bars: L }), E = [
      B(r.start.x, r.end.y, H, L > 0 ? "right" : "left", A > 0 ? "bottom" : "top", A > 0 ? 8 : 10),
      B(r.end.x, r.start.y, $, L > 0 ? "left" : "right", A > 0 ? "top" : "bottom", A > 0 ? 10 : 8)
    ];
    if (L !== 0) {
      const R = Math.abs(A / L), U = nt(Number(R.toFixed(7))), X = V(i, { id: "gann-ratio", text: U, ratio: R });
      E.push(B(r.end.x, r.end.y, X, L > 0 ? "left" : "right", A > 0 ? "bottom" : "top", A > 0 ? 8 : 10));
    }
    return E;
  })(), u = ((b = l[l.length - 1]) == null ? void 0 : b.color) ?? "#808080", d = f.right - f.left, p = f.bottom - f.top, y = [
    { t: "clipRect", name: "box", x: f.left, y: f.top, w: d, h: p, idPrefix: "gann-clip-" },
    { t: "rect", x: f.left, y: f.top, w: d, h: p, fill: "transparent" }
  ];
  for (const g of s)
    y.push({ t: "line", a: { x: g.x, y: r.start.y }, b: { x: g.x, y: r.end.y }, stroke: g.color, strokeWidth: g.width, inert: !0 }), y.push({ t: "line", a: { x: r.start.x, y: g.y }, b: { x: r.end.x, y: g.y }, stroke: g.color, strokeWidth: g.width, inert: !0 });
  for (const g of c) y.push({ t: "line", a: g.from, b: g.to, stroke: g.color, strokeWidth: g.width, cap: "round", inert: !0 });
  const m = [];
  for (const g of a) {
    const w = wl(r, g.r, g.prev);
    h > 0 && m.push({ t: "path", d: w.fill, fill: g.color, fillOpacity: h, stroke: "none" }), m.push({ t: "path", d: w.stroke, fill: "none", stroke: g.color, strokeWidth: g.width });
  }
  y.push({ t: "group", clip: "box", inert: !0, items: m });
  for (const g of x) y.push(G(g, u, o.bold, o.italic));
  return y.push(...De(n, t)), y;
}
function Dc(e, t, n, o, i) {
  const [r, l] = e, s = (n + o) * 2, c = l.x - r.x, a = l.y - r.y, f = (i.levels ?? Fn).map((m, b) => ({ ...m, index: b + 1 })).filter((m) => m.visible), h = J(i), x = (m) => m > 1 ? { x: l.x, y: r.y + a / m } : { x: r.x + c * m, y: l.y }, u = (m) => {
    const b = Mi(r, l, m), g = Math.hypot(b.x, b.y) || 1;
    return { x: r.x + b.x / g * s, y: r.y + b.y / g * s };
  }, d = [];
  f.forEach((m, b) => {
    m.index < 4 && b < f.length - 1 ? d.push({ from: m.coeff, to: f[b + 1].coeff, color: m.color }) : m.index > 4 && b > 0 && d.push({ from: m.coeff, to: f[b - 1].coeff, color: m.color });
  });
  const p = 12 / 3, y = [{ t: "hit", a: r, b: l, width: 12 }];
  for (const m of f) y.push({ t: "hit", a: r, b: u(m.coeff), width: 12 });
  if (h > 0) for (const m of d) y.push({ t: "polygon", pts: [r, u(m.from), u(m.to)], fill: m.color, fillOpacity: h, stroke: "none", inert: !0 });
  for (const m of f) {
    const b = u(m.coeff), g = x(m.coeff);
    y.push({ t: "line", a: r, b, stroke: m.color, strokeWidth: pt(m, i), dash: St(m, i) }), i.showLabels !== !1 && y.push({ t: "text", x: g.x + p, y: g.y, text: m.label ?? _t(m.coeff), size: 12, fill: m.color, anchor: "start", baseline: "central", inert: !0 });
  }
  return y.push(...De(t, e)), y;
}
function Oc(e, t, n, o, i) {
  const { left: r, right: l, top: s, bottom: c, h: a, v: f, fanLines: h } = gi(e, t, i), x = at(t[0], t[1]), u = P(o), d = o.fillBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.transparency ?? 80)) / 100)) : 0, p = o.fillVertBackground !== !1 ? Math.max(0, Math.min(1, (100 - (o.vertTransparency ?? 80)) / 100)) : 0, y = o.fans ?? { color: "#9C9C9C" }, m = (g, w, M, v, k, A, L, S) => G(q({ x: g, y: w, text: M, fs: 12, horz: k, vert: A, offsetX: L, offsetY: S }), v), b = [{ t: "rect", x: r, y: s, w: Math.max(1, l - r), h: Math.max(1, c - s), fill: "transparent" }];
  a.forEach((g, w) => {
    w > 0 && d > 0 && b.push({ t: "rect", x: r, y: Math.min(g.y, a[w - 1].y), w: l - r, h: Math.abs(g.y - a[w - 1].y), fill: g.color, fillOpacity: d, inert: !0 }), b.push({ t: "line", a: { x: r, y: g.y }, b: { x: l, y: g.y }, stroke: g.color, strokeWidth: o.width, dash: u }), o.showLeftLabels !== !1 && b.push(m(r, g.y, _t(g.coeff), g.color, "right", "middle", 5, 0)), o.showRightLabels !== !1 && b.push(m(l, g.y, _t(g.coeff), g.color, "left", "middle", 5, 0));
  }), f.forEach((g, w) => {
    w > 0 && p > 0 && b.push({ t: "rect", x: Math.min(g.x, f[w - 1].x), y: s, w: Math.abs(g.x - f[w - 1].x), h: c - s, fill: g.color, fillOpacity: p, inert: !0 }), b.push({ t: "line", a: { x: g.x, y: s }, b: { x: g.x, y: c }, stroke: g.color, strokeWidth: o.width, dash: u }), o.showTopLabels !== !1 && b.push(m(g.x, s, _t(g.coeff), g.color, "center", "bottom", 0, 3)), o.showBottomLabels !== !1 && b.push(m(g.x, c, _t(g.coeff), g.color, "center", "top", 0, 5));
  });
  for (const [g, w] of h) b.push({ t: "line", a: g, b: w, stroke: y.color, strokeWidth: o.width, dash: u, inert: !0 });
  return b.push(...De(n, x)), b;
}
function zc(e, t, n, o, i) {
  const r = vi(e, t);
  if (!r) return [];
  const l = fe(r.pivot, r.dir, o), s = Math.hypot(r.dir.x, r.dir.y) || 1, c = (m) => i.extendLines ? { x: m.x - r.dir.x / s * o * 4, y: m.y - r.dir.y / s * o * 4 } : m, a = P(i), f = Ct(i, Bt), h = J(i), x = (m, b) => ({ x: r.mid.x + r.half.x * m * b, y: r.mid.y + r.half.y * m * b }), u = [];
  let d = 0;
  for (const m of f)
    u.push({ from: d, to: m.coeff, color: m.color }), d = m.coeff;
  const p = [1, -1], y = [{ t: "hit", a: r.pivot, b: l, width: 12 }];
  for (const m of p) for (const b of f) {
    const g = x(b.coeff, m);
    y.push({ t: "hit", a: g, b: fe(g, r.dir, o), width: 12 });
  }
  if (h > 0)
    for (const m of p) for (const b of u) {
      const g = x(b.from, m), w = x(b.to, m);
      y.push({ t: "polygon", pts: [c(g), fe(g, r.dir, o), fe(w, r.dir, o), c(w)], fill: b.color, fillOpacity: h, stroke: "none", inert: !0 });
    }
  y.push({ t: "line", a: t[1], b: t[2], stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" }), y.push({ t: "line", a: c(r.pivot), b: l, stroke: i.color, strokeWidth: i.width, dash: a, cap: "round" });
  for (const m of p) for (const b of f)
    y.push({ t: "line", a: c(x(b.coeff, m)), b: fe(x(b.coeff, m), r.dir, o), stroke: b.color, strokeWidth: pt(b, i), dash: St(b, i), cap: "round" });
  return y.push(...De(n, t)), y;
}
const Wc = 0.06;
function bn(e, t) {
  const n = Oe(e);
  return t && n.fillOpacity > 0 ? { fill: n.fill, fillOpacity: Math.min(1, n.fillOpacity + Wc) } : n;
}
function Ir(e, t, n, o) {
  return e.text ? [{
    t: "text",
    x: t,
    y: n,
    text: e.text,
    size: o.fontSize ?? 14,
    fill: o.textColor ?? o.color,
    anchor: "middle",
    baseline: "middle",
    weight: o.bold ? 700 : 400,
    fontStyle: o.italic ? "italic" : "normal",
    inert: !0
  }] : [];
}
function Hc(e, t) {
  if (e.length < 2) return [];
  const n = [];
  return t.leftEnd === 1 && n.push(...Ht(e[1], e[0], t)), t.rightEnd === 1 && n.push(...Ht(e[e.length - 2], e[e.length - 1], t)), n;
}
const Pn = (e) => e.map((t, n) => `${n === 0 ? "M" : "L"} ${t.x} ${t.y}`).join(" "), dt = (e, t, n) => e ? [n ? { t: "anchors", pts: t, squares: n } : { t: "anchors", pts: t }] : [];
function _c(e, t, n, o, i, r) {
  const [l, s] = t, c = i.extendLeft ? -i.width : Math.min(l.x, s.x), a = i.extendRight ? o + i.width : Math.max(l.x, s.x), f = Math.min(l.y, s.y), h = Math.max(l.y, s.y), x = bn(i, r), u = Li(e, t, o), d = i.rectMiddleLine, p = [{
    t: "rect",
    x: c,
    y: f,
    w: a - c,
    h: h - f,
    fill: x.fill,
    fillOpacity: x.fillOpacity,
    stroke: i.color,
    strokeWidth: i.width,
    dash: P(i)
  }];
  if (d != null && d.visible) {
    const y = u && (i.vertLabelsAlign ?? "middle") === "middle" && We(u.lines) ? u.poly : null, m = y && y.length ? "mid" : void 0;
    m && p.push({ t: "clip", name: m, polys: [y] });
    const b = Math.floor((f + h) / 2);
    p.push({
      t: "line",
      a: { x: c, y: b },
      b: { x: a, y: b },
      stroke: d.color,
      strokeWidth: d.width,
      dash: P({ ...i, lineStyle: d.style, width: d.width }),
      cap: "butt",
      clip: m,
      inert: !0
    });
  }
  return u && p.push(G(u, i.textColor ?? i.color, i.bold, i.italic)), p.push(...dt(n, [...at(l, s), ...hr(l, s)], oe.rectangle)), p;
}
function Fc(e, t, n, o) {
  const i = e.fmt === 2, r = si(t, i), l = Oe(o), s = i ? [t[0], t[1], ...r] : t;
  return [
    { t: "polygon", pts: r, fill: l.fill, fillOpacity: l.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: P(o), join: "round" },
    ...dt(n, s)
  ];
}
function Nc(e, t, n, o, i) {
  const [r, l] = t, s = Math.hypot(l.x - r.x, l.y - r.y), c = bn(o, i);
  return [
    { t: "circle", cx: r.x, cy: r.y, r: Math.max(0, s), fill: c.fill, fillOpacity: c.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: P(o) },
    ...Ir(e, r.x, r.y, o),
    ...dt(n, t)
  ];
}
function Yc(e, t, n, o, i) {
  const [r, l, s] = t, c = (r.x + l.x) / 2, a = (r.y + l.y) / 2, f = Math.max(1, Math.hypot(l.x - r.x, l.y - r.y) / 2), h = Math.atan2(l.y - r.y, l.x - r.x), x = -Math.sin(h), u = Math.cos(h), d = Math.max(1, Math.abs((s.x - c) * x + (s.y - a) * u)), p = h * 180 / Math.PI, y = bn(o, i);
  return [
    {
      t: "group",
      transform: `rotate(${p} ${c} ${a})`,
      items: [
        { t: "ellipse", cx: c, cy: a, rx: f, ry: d, fill: "transparent", stroke: "transparent", strokeWidth: 12 },
        { t: "ellipse", cx: c, cy: a, rx: f, ry: d, fill: y.fill, fillOpacity: y.fillOpacity, stroke: o.color, strokeWidth: o.width, dash: P(o) }
      ]
    },
    ...Ir(e, c, a, o),
    ...dt(n, t)
  ];
}
function Uc(e, t, n, o) {
  const i = bn(n, o);
  return [
    { t: "polygon", pts: e, fill: i.fill, fillOpacity: i.fillOpacity, stroke: n.color, strokeWidth: n.width, dash: P(n), join: "round" },
    ...dt(t, e)
  ];
}
function Vc(e, t, n) {
  const [o, i] = e, r = P(n), l = e.length === 3 ? yr(o, i, e[2]) : null;
  if (!l)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" }, ...dt(t, e)];
  const s = Pn(l), c = Oe(n);
  return [
    // fill closes back to the chord start; only the arc itself is stroked
    { t: "path", d: `${s} Z`, fill: c.fill, fillOpacity: c.fillOpacity, stroke: "none" },
    { t: "path", d: s, fill: "none", stroke: n.color, strokeWidth: n.width, dash: r, cap: "round" },
    ...dt(t, e)
  ];
}
function Er(e, t, n, o, i, r) {
  const l = [];
  if (n.fillBackground) {
    const s = Oe(n);
    l.push({ t: "path", d: Pn(i) + " Z", fill: s.fill, fillOpacity: s.fillOpacity, stroke: "none" });
  }
  if (l.push({ t: "path", d: Pn(o), fill: "none", stroke: n.color, strokeWidth: n.width, dash: P(n), cap: "round" }), l.push(...Hc(i, n)), t) {
    for (const [s, c] of r) l.push({ t: "line", a: s, b: c, stroke: n.color, strokeOpacity: 0.3, dash: "3 3" });
    l.push({ t: "anchors", pts: e });
  }
  return l;
}
function Gc(e, t, n) {
  const o = e.length >= 3 ? e : [e[0], { x: (e[0].x + e[1].x) / 2, y: (e[0].y + e[1].y) / 2 }, e[1]], [i, r, l] = o, s = Bn(o, !!n.extendLeft, !!n.extendRight), c = n.extendLeft || n.extendRight ? Bn(o) : s;
  return Er(e, t, n, s, c, [[i, r], [l, r]]);
}
function Xc(e, t, n) {
  const o = e.length >= 4 ? e : [
    e[0],
    { x: e[0].x + (e[1].x - e[0].x) / 3, y: e[0].y + (e[1].y - e[0].y) / 3 },
    { x: e[0].x + (e[1].x - e[0].x) * 2 / 3, y: e[0].y + (e[1].y - e[0].y) * 2 / 3 },
    e[1]
  ], [i, r, l, s] = o, c = $n(o, !!n.extendLeft, !!n.extendRight), a = n.extendLeft || n.extendRight ? $n(o) : c;
  return Er(e, t, n, c, a, [[i, r], [s, l]]);
}
function jc(e, t, n) {
  const [o, i, r] = e, l = Math.hypot(i.x - o.x, i.y - o.y);
  if (!r || l < 1e-6)
    return [{ t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width }, ...dt(t, e)];
  const s = Math.atan2(i.y - o.y, i.x - o.x), c = Math.atan2(r.y - o.y, r.x - o.x), a = { x: o.x + Math.cos(c) * l, y: o.y + Math.sin(c) * l };
  let f = c - s;
  for (; f > Math.PI; ) f -= 2 * Math.PI;
  for (; f < -Math.PI; ) f += 2 * Math.PI;
  const h = [];
  for (let u = 0; u <= 32; u++) {
    const d = s + f * u / 32;
    h.push({ x: o.x + Math.cos(d) * l, y: o.y + Math.sin(d) * l });
  }
  const x = n.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (n.transparency ?? 80)) / 100));
  return [
    {
      t: "radialGradient",
      name: "sector",
      idPrefix: "sector-grad-",
      cx: o.x,
      cy: o.y,
      r: l,
      stops: [
        { offset: 0, color: n.sectorColor1 ?? "#2962ff", opacity: x },
        { offset: 1, color: n.sectorColor2 ?? "#9c27b0", opacity: x }
      ]
    },
    { t: "polygon", pts: [o, ...h], fillRef: "sector", stroke: "none" },
    { t: "line", a: o, b: i, stroke: n.color, strokeWidth: n.width },
    { t: "line", a: o, b: a, stroke: n.color, strokeWidth: n.width },
    { t: "polyline", pts: h, fill: "none", stroke: n.color, strokeWidth: n.width },
    ...dt(t, e)
  ];
}
function qc(e, t, n, o, i) {
  const [r, l] = e, s = l.x - r.x, c = P(i), a = [{ t: "line", a: r, b: l, stroke: "#808080", strokeWidth: 1, dash: "6 4" }];
  if (Math.abs(s) >= 2)
    for (let f = r.x; s > 0 ? f <= n + 2 : f >= -2; f += s)
      a.push({ t: "line", a: { x: f, y: 0 }, b: { x: f, y: o }, stroke: i.color, strokeWidth: i.width, dash: c });
  return a.push(...dt(t, e)), a;
}
function Zc(e, t, n, o) {
  const i = dr(e[0], e[1], n), r = [];
  return i.length >= 2 && r.push({ t: "polyline", pts: i, fill: "none", stroke: o.color, strokeWidth: o.width, dash: P(o) }), r.push(...dt(t, e)), r;
}
function Kc(e, t, n, o) {
  const [i, r] = e, l = Math.abs(r.x - i.x), s = l / 2, c = P(o), a = Oe(o), f = i.y, h = [];
  if (l >= 2) {
    const x = Math.min(i.x, r.x), u = Math.floor(-x / l) - 1, d = Math.ceil((n - x) / l) + 1;
    for (let p = u; p <= d; p++) {
      const y = x + p * l;
      a.fillOpacity > 0 && h.push({ t: "path", d: `M ${y} ${f} A ${s} ${s} 0 0 1 ${y + l} ${f} Z`, fill: a.fill, fillOpacity: a.fillOpacity, stroke: "none", inert: !0 }), h.push({ t: "path", d: `M ${y} ${f} A ${s} ${s} 0 0 1 ${y + l} ${f}`, fill: "none", stroke: o.color, strokeWidth: o.width, dash: c });
    }
  }
  return h.push(...dt(t, e)), h;
}
const fo = {
  "xabcd-pattern": ["X", "A", "B", "C", "D"],
  "cypher-pattern": ["X", "A", "B", "C", "D"],
  "abcd-pattern": ["A", "B", "C", "D"],
  // 7 points: labels only at the left shoulder / head / right shoulder.
  "head-and-shoulders": ["", "LS", "", "H", "", "RS", ""],
  "triangle-pattern": ["A", "B", "C", "D"],
  "three-drives-pattern": ["1", "2", "3", "4", "5", "6", "7"],
  // Elliott label sets start at "0" (the first click is the wave origin).
  "elliott-impulse": ["0", "1", "2", "3", "4", "5"],
  "elliott-correction": ["0", "A", "B", "C"],
  "elliott-triangle": ["0", "A", "B", "C", "D", "E"],
  "elliott-double-combo": ["0", "W", "X", "Y"],
  "elliott-triple-combo": ["0", "W", "X", "Y", "X", "Z"]
}, Qc = /* @__PURE__ */ new Set([
  "polyline"
]);
function Jc(e, t, n, o) {
  const i = [];
  if (o.showWave !== !1)
    i.push({ t: "polyline", pts: t, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, o.width) }), i.push({ t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: P(o), join: "round", cap: "round" });
  else
    for (const r of t) i.push({ t: "circle", cx: r.x, cy: r.y, r: 12, fill: "transparent", stroke: "none" });
  for (const r of li(e, t, n))
    i.push({ t: "rect", x: r.cx - r.radius, y: r.cy - r.radius, w: 2 * r.radius, h: 2 * r.radius, fill: "transparent", stroke: "none" }), r.deco === "circle" && i.push({ t: "circle", cx: r.cx, cy: r.cy, r: r.radius - 0.5, fill: "none", stroke: o.color, strokeWidth: 1, inert: !0 }), i.push({
      t: "text",
      x: r.cx,
      y: r.cy + 0.05 * r.font,
      text: r.text,
      size: r.font,
      weight: r.bold ? 700 : 400,
      fill: o.color,
      anchor: "middle",
      baseline: "central",
      inert: !0
    });
  return n && i.push({ t: "anchors", pts: t }), i;
}
function Br(e, t) {
  const n = e[t - 1] ?? e[t + 1] ?? e[t], o = e[t + 1] ?? e[t - 1] ?? e[t];
  return e[t].y <= Math.min(n.y, o.y) ? -8 : 16;
}
function rn(e, t, n, o, i) {
  const r = o.length * i.fontSize * 0.62 + 8, l = i.fontSize + 6, s = n < 0 ? t + n - l : n > 0 ? t + n : t - l / 2;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: e - r / 2, y: s, w: r, h: l, rx: 4, fill: i.bg },
      {
        t: "text",
        x: e,
        y: s + l / 2 + 0.5,
        text: o,
        size: i.fontSize,
        weight: i.bold ? 700 : 400,
        fontStyle: i.italic ? "italic" : "normal",
        fill: i.fg,
        anchor: "middle",
        baseline: "middle"
      }
    ]
  };
}
function Lt(e, t, n, o) {
  const i = t - e;
  if (Math.abs(i) < 1e-12) return "∞";
  const r = Math.pow(10, o);
  return nt(Math.round(Math.abs((n - t) / i) * r) / r);
}
function Rn(e, t, n, o) {
  return [
    { t: "hit", a: e, b: t, width: 12 },
    { t: "line", a: e, b: t, stroke: n, strokeWidth: o, dash: "2 3" }
  ];
}
function we(e, t, n, o, i, r) {
  return [
    ...Rn(e[t], e[n], r.bg, o),
    rn((e[t].x + e[n].x) / 2, (e[t].y + e[n].y) / 2, 0, i, r)
  ];
}
const ke = (e) => ({ bg: e.color, fg: e.textColor ?? "#ffffff", fontSize: e.fontSize ?? 12, bold: e.bold, italic: e.italic });
function $r(e, t, n) {
  const o = ke(n), i = [];
  return e.forEach((r, l) => {
    t[l] && i.push(rn(r.x, r.y, Br(e, l) < 0 ? -5 : 5, t[l], o));
  }), i;
}
const He = (e) => ({ t: "polyline", pts: e, fill: "none", stroke: "transparent", strokeWidth: 12 });
function ta(e, t, n, o) {
  const i = ke(o), r = e.points.map((s) => s.price), l = [
    He(t),
    { t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: P(o), join: "round" }
  ];
  return t.length >= 3 && l.push(...we(t, 0, 2, o.width, Lt(r[0], r[1], r[2], 3), i)), t.length >= 4 && l.push(...we(t, 1, 3, o.width, Lt(r[1], r[2], r[3], 3), i)), l.push(...$r(t, fo[e.kind], o)), n && l.push({ t: "anchors", pts: t }), l;
}
function ea(e, t, n, o) {
  const i = e.kind === "cypher-pattern", r = ke(o), l = o.backgroundColor ?? o.color, s = o.fillBackground === !1 ? 0 : J(o), c = e.points.map((f) => f.price), a = [];
  if (s > 0 && t.length >= 3 && a.push({ t: "polygon", pts: [t[0], t[1], t[2]], fill: l, fillOpacity: s, stroke: "none" }), s > 0 && t.length >= 5 && a.push({ t: "polygon", pts: [t[2], t[3], t[4]], fill: l, fillOpacity: s, stroke: "none" }), a.push(He(t), { t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: P(o), join: "round" }), t.length >= 3 && a.push(...we(t, 0, 2, 1, Lt(c[0], c[1], c[2], 3), r)), t.length >= 4 && a.push(...we(t, 1, 3, 1, i ? Lt(c[1], c[0], c[3], 3) : Lt(c[1], c[2], c[3], 3), r)), t.length >= 5) {
    const f = i ? Lt(c[0], c[2], c[4], 3) : Lt(c[0], c[1], c[4], 3);
    a.push(
      ...Rn(t[0], t[4], o.color, 1),
      ...Rn(t[2], t[4], o.color, 1),
      rn((t[2].x + t[4].x) / 2, (t[2].y + t[4].y) / 2, 0, Lt(c[2], c[3], c[4], 3), r),
      rn((t[0].x + t[4].x) / 2, (t[0].y + t[4].y) / 2, 0, f, r)
    );
  }
  return a.push(...$r(t, fo[e.kind], o)), n && a.push({ t: "anchors", pts: t }), a;
}
function na(e, t, n, o) {
  const i = ke(o), r = e.points.map((s) => s.price), l = [
    He(t),
    { t: "polyline", pts: t, fill: "none", stroke: o.color, strokeWidth: o.width, dash: P(o), join: "round" }
  ];
  return t.length >= 4 && l.push(...we(t, 1, 3, o.width, Lt(r[1], r[2], r[3], 2), i)), t.length >= 6 && l.push(...we(t, 3, 5, o.width, Lt(r[3], r[4], r[5], 2), i)), n && l.push({ t: "anchors", pts: t }), l;
}
function Kt(e, t, n, o) {
  const i = o.fontSize / 3, r = Ut(n, o.fontSize, !!o.bold, !!o.italic) + 2 * i, l = o.fontSize + 2 * i, s = t ? e.y - 5 - l : e.y + 5;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: e.x - r / 2, y: s, w: r, h: l, rx: 4, fill: o.bg },
      {
        t: "text",
        x: e.x,
        y: s + l / 2,
        text: n,
        size: o.fontSize,
        weight: o.bold ? 700 : 400,
        fontStyle: o.italic ? "italic" : "normal",
        fill: o.fg,
        anchor: "middle",
        baseline: "central"
      }
    ]
  };
}
function oa(e, t, n) {
  const [o, i, r, l] = e, s = ke(n);
  let c = null;
  if (Math.abs(r.x - o.x) >= 1 && Math.abs(l.x - i.x) >= 1) {
    const f = (r.y - o.y) / (r.x - o.x), h = (l.y - i.y) / (l.x - i.x);
    if (Math.abs(f - h) >= 1e-6) {
      let x = Math.min(o.x, i.x, r.x, l.x), u = { x, y: o.y + (x - o.x) * f }, d = { x, y: i.y + (x - i.x) * h };
      const p = (i.y - o.y + (o.x * f - i.x * h)) / (f - h);
      p < x && (x = Math.max(o.x, i.x, r.x, l.x), u = { x, y: o.y + (x - o.x) * f }, d = { x, y: i.y + (x - i.x) * h }), c = [u, d, { x: p, y: o.y + (p - o.x) * f }];
    }
  }
  const a = [He(e)];
  return c && a.push({
    t: "polygon",
    pts: c,
    fill: n.fillBackground === !1 ? "none" : n.backgroundColor ?? n.color,
    fillOpacity: J({ ...n, transparency: n.transparency ?? 85 }),
    stroke: n.color,
    strokeWidth: n.width,
    dash: P({ ...n, lineStyle: "dotted" }),
    inert: !0
  }), a.push(
    { t: "polyline", pts: e, fill: "none", stroke: n.color, strokeWidth: n.width, join: "round" },
    Kt(o, i.y > o.y, "A", s),
    Kt(i, i.y < o.y, "B", s),
    Kt(r, r.y < i.y, "C", s),
    Kt(l, l.y < r.y, "D", s)
  ), t && a.push({ t: "anchors", pts: e }), a;
}
function zo(e, t, n, o) {
  const i = { x: t.x - e.x, y: t.y - e.y }, r = { x: o.x - n.x, y: o.y - n.y }, l = i.x * r.y - i.y * r.x;
  if (Math.abs(l) < 1e-9) return null;
  const s = ((n.x - e.x) * i.y - (n.y - e.y) * i.x) / l;
  return s < 0 || s > 1 ? null : { x: n.x + r.x * s, y: n.y + r.y * s };
}
function ia(e, t, n, o = null) {
  const i = J({ ...n, transparency: n.transparency ?? 85 }), r = n.backgroundColor ?? n.color, [l, s, c, a, f, h, x] = e, u = zo(c, f, l, s), d = zo(c, f, h, x), p = (g, w) => ({ x: g.x + (w.x - g.x) * 10, y: g.y + (w.y - g.y) * 10 }), y = ke(n), m = (g, w, M) => ({ t: "polygon", pts: [g, w, M], fill: r, fillOpacity: i, stroke: "none", inert: !0 }), b = [He(e)];
  return n.fillBackground !== !1 && (b.push(m(c, a, f)), u && b.push(m(u, s, c)), d && b.push(m(f, h, d))), b.push(
    { t: "line", a: u ?? p(f, c), b: d ?? p(c, f), stroke: n.color, strokeWidth: n.width, dash: P({ ...n, lineStyle: "dotted" }), inert: !0 },
    { t: "polyline", pts: e, fill: "none", stroke: n.color, strokeWidth: n.width, dash: P(n), join: "round" },
    Kt(s, s.y < l.y, V(o, { id: "caption", text: "Left Shoulder" }), y),
    Kt(a, a.y < c.y, V(o, { id: "caption", text: "Head" }), y),
    Kt(h, h.y < f.y, V(o, { id: "caption", text: "Right Shoulder" }), y)
  ), t && b.push({ t: "anchors", pts: e }), b;
}
function ra(e, t = 5) {
  if (e.length < 2) return e;
  const n = Math.max(1, t), o = [e[0]];
  for (let r = 1; r < e.length; r++) {
    const l = e[r].x - e[r - 1].x, s = e[r].y - e[r - 1].y, c = Math.hypot(l, s), a = Math.min(5, Math.floor(c / n));
    for (let f = 0; f < a - 1; f++) o.push({ x: e[r - 1].x + l / a * f, y: e[r - 1].y + s / a * f });
    o.push(e[r]);
  }
  const i = new Array(o.length);
  for (let r = 0; r < o.length; r++) {
    let l = 0, s = 0;
    for (let c = 0; c < n; c++) {
      const a = o[Math.max(r - c, 0)], f = o[Math.min(r + c, o.length - 1)];
      l += a.x + f.x, s += a.y + f.y;
    }
    i[r] = { x: l * 0.5 / n, y: s * 0.5 / n };
  }
  return i.push(o[o.length - 1]), i;
}
function la(e, t, n, o, i = null) {
  if (e.kind === "triangle-pattern" && t.length >= 4) return oa(t, n, o);
  if (e.kind === "head-and-shoulders" && t.length >= 7) return ia(t, n, o, i);
  if (e.kind === "abcd-pattern" && t.length >= 2) return ta(e, t, n, o);
  if ((e.kind === "xabcd-pattern" || e.kind === "cypher-pattern") && t.length >= 2) return ea(e, t, n, o);
  if (e.kind === "three-drives-pattern" && t.length >= 2) return na(e, t, n, o);
  if (e.kind.startsWith("elliott-")) return Jc(e, t, n, o);
  const r = fo[e.kind], l = Qc.has(e.kind) && e.closed === !0, s = e.kind === "highlighter", c = e.kind === "brush" || s, a = o.width, f = c ? ra(t) : t, h = c ? void 0 : P(o), x = c && t.length > 1 ? [t[0], t[t.length - 1]] : t, u = [];
  if (l) {
    const d = o.backgroundColor ?? o.color, p = o.fillBackground !== void 0 ? J(o) : 0.08;
    u.push(
      { t: "polygon", pts: f, fill: d, fillOpacity: p, stroke: "transparent", strokeWidth: 12 },
      { t: "polygon", pts: f, fill: d, fillOpacity: p, stroke: o.color, strokeWidth: o.width, dash: h, join: "round" }
    );
  } else {
    e.kind === "brush" && o.fillBackground === !0 && u.push({ t: "polygon", pts: f, fill: o.backgroundColor ?? o.color, fillOpacity: J(o), stroke: "none", inert: !0 }), u.push(
      { t: "polyline", pts: f, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, a) },
      { t: "polyline", pts: f, fill: "none", stroke: o.color, strokeWidth: a, strokeOpacity: s ? 0.2 : 1, dash: h, join: "round", cap: "round" }
    );
    const d = (y, m) => {
      const b = Math.hypot(m.x - y.x, m.y - y.y), w = (o.lineStyle ?? "solid") === "solid" && b >= 1 ? { x: y.x + (m.x - y.x) * (b + o.width / 2) / b, y: y.y + (m.y - y.y) * (b + o.width / 2) / b } : m;
      return { t: "path", d: mn(y, w, o.width), fill: "none", stroke: o.color, strokeWidth: o.width, dash: h, join: "round", cap: "round", inert: !0 };
    }, p = e.kind === "path" || e.kind === "brush";
    p && f.length > 1 && (o.leftEnd ?? 0) === 1 && u.push(d(f[1], f[0])), p && f.length > 1 && (o.rightEnd ?? (e.kind === "path" ? 1 : 0)) === 1 && u.push(d(f[f.length - 2], f[f.length - 1]));
  }
  return r && t.forEach((d, p) => {
    u.push({ t: "text", x: d.x, y: d.y + Br(t, p), text: r[p] ?? String(p + 1), size: 11, fill: o.color, anchor: "middle" });
  }), n && u.push({ t: "anchors", pts: x }), u;
}
function sa(e) {
  return e < 92 ? 18 : Math.min(Math.max(e * 0.25, 18), 106, e * 0.9);
}
function ca(e, t, n) {
  const [o, i] = e, r = Math.hypot(i.x - o.x, i.y - o.y), l = n.fontSize ?? 16, s = (T, B, W) => n.text ? [{
    t: "text",
    x: T,
    y: B,
    text: n.text,
    anchor: W,
    size: l,
    weight: n.bold !== !1 ? 700 : 400,
    fontStyle: n.italic ? "italic" : "normal",
    fill: n.textColor ?? n.color,
    inert: !0
  }] : [];
  if (r < 1) {
    const T = [{ t: "circle", cx: i.x, cy: i.y, r: 9, fill: n.color }, ...s(i.x + 12, i.y + l * 0.35, "start")];
    return t && T.push({ t: "anchors", pts: [i] }), T;
  }
  let c = o;
  if (r < 22) {
    const T = { x: (i.x - o.x) / r, y: (i.y - o.y) / r };
    c = { x: i.x - T.x * 22, y: i.y - T.y * 22 };
  }
  const a = i.x - c.x, f = i.y - c.y, h = Math.hypot(a, f), x = a / h, u = f / h, d = -u, p = x, y = sa(h), m = h >= 35 ? 0.1 : 0, b = [
    { x: 0, y: 0 },
    { x: h - y + y * m, y: 1.22 * y / 4 },
    { x: h - y, y: 1.22 * y / 2 },
    { x: h, y: 0 }
  ], g = (T, B) => ({ x: c.x + x * T.x + d * T.y * B, y: c.y + u * T.x + p * T.y * B }), w = [
    ...b.map((T) => g(T, 1)),
    ...b.slice(0, b.length - 1).reverse().map((T) => g(T, -1))
  ], M = Math.min(5, Math.max(2, Math.round(0.02 * h))), v = Math.atan2(a, f);
  let k = o.x, A = o.y, L = "middle";
  v > -Math.PI / 4 && v < Math.PI / 4 ? A -= 8 : v > 3 * Math.PI / 4 || v < -3 * Math.PI / 4 ? A += 8 + l : v < 0 ? (k += 10, L = "start", A += l * 0.35) : (k -= 10, L = "end", A += l * 0.35);
  const S = [
    { t: "hit", a: c, b: i, width: Math.max(12, 1.22 * y / 2) },
    { t: "polygon", pts: w, fill: n.color, stroke: n.color, strokeWidth: M, join: "round", cap: "round" },
    ...s(k, A, L)
  ];
  return t && S.push({ t: "anchors", pts: e }), S;
}
function aa(e, t) {
  const n = t === "up" ? 1 : -1, o = n * 12, i = n * 10, r = 19.5 / 2, l = 5;
  return `M ${e.x} ${e.y} L ${e.x + r} ${e.y + o} L ${e.x + l} ${e.y + o} L ${e.x + l} ${e.y + o + i} L ${e.x - l} ${e.y + o + i} L ${e.x - l} ${e.y + o} L ${e.x - r} ${e.y + o} Z`;
}
function Wo(e, t, n, o, i) {
  const r = t[0], l = Wi(e, r), s = o.fontSize ?? 14, c = [{ t: "path", d: aa(r, i), fill: o.color }];
  return l && (c.push({ t: "rect", x: l.left, y: l.top, w: l.width, h: l.height, fill: "transparent" }), l.lines.forEach((a, f) => {
    c.push({
      t: "text",
      x: r.x,
      y: l.top + l.pad + f * l.lineH,
      text: a,
      anchor: "middle",
      baseline: "hanging",
      size: s,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: o.textColor ?? o.color,
      inert: !0,
      pre: !0
    });
  })), n && c.push({ t: "anchors", pts: [r] }), c;
}
const Ho = 22, Ge = 17, wn = 12, fa = 5;
function ha(e, t, n) {
  const o = e[0], i = o.y - Ho, r = o.x, l = [
    { x: r, y: i },
    { x: r + Ge, y: i },
    { x: r + Ge - fa, y: i + wn / 2 },
    { x: r + Ge, y: i + wn },
    { x: r, y: i + wn }
  ], s = [
    // fat transparent hit target over pole + banner
    { t: "rect", x: r - 6, y: i - 6, w: Ge + 12, h: Ho + 12, fill: "transparent" },
    { t: "line", a: { x: r, y: i }, b: { x: r, y: o.y }, stroke: n.color, strokeWidth: Math.max(2, n.width + 1), cap: "round" },
    { t: "polygon", pts: l, fill: n.color, stroke: n.color, strokeWidth: 1, join: "round" }
  ];
  return t && s.push({ t: "anchors", pts: [o] }), s;
}
function ua(e, t, n, o, i) {
  const r = t[0], l = or(e.points[0].price, i), s = o.fontSize ?? 14, c = ir(l, r, s), a = 100 - (o.transparency ?? 0), f = o.borderColor ?? o.color, h = [
    { t: "path", d: rs(c), fill: Pt(xt(o.backgroundColor ?? o.color).hex, a), stroke: f, strokeWidth: 2, join: "round" },
    { t: "text", x: c.x + 10, y: c.y + c.h / 2 + Math.floor(0.35 * s), text: l, size: s, weight: "bold", fill: o.textColor ?? "#ffffff", pre: !0 },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: Pt(xt(f).hex, a), stroke: "#0f0f0f", strokeWidth: 1 }
  ];
  return n && h.push({ t: "anchors", pts: [r] }), h;
}
const xa = 28;
function da(e, t, n) {
  const [o] = t, i = e.style.fontSize ?? xa, r = i / 2, l = [];
  return n && l.push({ t: "rect", x: o.x - r - 2, y: o.y - r - 2, w: i + 4, h: i + 4, fill: "none", stroke: "#2962ff", strokeWidth: 1, dash: "3 3", rx: 3 }), l.push({ t: "glyph", x: o.x - r, y: o.y - r, size: i, glyph: e.glyph ?? "", color: e.style.color }), [{ t: "group", items: l }];
}
const ya = "#089981", pa = "#f23645";
function ma(e, t) {
  const n = [];
  for (const o of e) {
    const i = o.up ? ya : pa, r = Math.min(o.openY, o.closeY), l = Math.max(1, Math.abs(o.closeY - o.openY));
    n.push(
      { t: "line", a: { x: o.x, y: o.highY }, b: { x: o.x, y: o.lowY }, stroke: i, strokeWidth: 1 },
      { t: "rect", x: o.x - t / 2, y: r, w: t, h: l, fill: i }
    );
  }
  return n;
}
function ba(e, t, n, o, i) {
  if (e.kind !== "bar-pattern") return [];
  const [r, l] = t, s = zi(e, t, i), c = n ? [{ t: "anchors", pts: t }] : [];
  if (!s) {
    const h = { stroke: "#808080", strokeWidth: 1, inert: !0 };
    return [
      { t: "line", a: { x: r.x, y: 0 }, b: { x: r.x, y: 99999 }, ...h },
      { t: "line", a: { x: l.x, y: 0 }, b: { x: l.x, y: 99999 }, ...h },
      { t: "line", a: r, b: l, ...h },
      ...c
    ];
  }
  const a = o.color, f = yt(o);
  return s.lineMode ? [
    { t: "polyline", pts: s.line, fill: "none", stroke: "transparent", strokeWidth: f * 2 },
    { t: "polyline", pts: s.line, fill: "none", stroke: a, strokeOpacity: 0.9, strokeWidth: 2, inert: !0 },
    ...c
  ] : [
    ...s.bars.map((h) => ({ t: "rect", x: h.x - 1 - f, y: h.top - f, w: 2 + 2 * f, h: h.bottom - h.top + 2 * f, fill: "transparent" })),
    {
      t: "group",
      inert: !0,
      items: s.bars.map((h) => ({
        t: "rect",
        x: h.x - 1,
        y: h.top,
        w: 2,
        h: Math.max(1, h.bottom - h.top),
        fill: a,
        fillOpacity: 0.9,
        stroke: a,
        strokeWidth: 1
      }))
    },
    ...c
  ];
}
function _o(e) {
  let t = e >>> 0;
  return () => {
    t += 1831565813;
    let n = Math.imul(t ^ t >>> 15, 1 | t);
    return n ^= n + Math.imul(n ^ n >>> 7, 61 | n), ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
const Fo = 14;
function ga(e, t, n, o, i) {
  if (e.kind !== "ghost-feed") return [];
  if (e.ghost && i && e.points.length >= 2) {
    const v = e.ghost.amplitude, k = Math.max(0, Math.min(1, (o.variance ?? 50) / 100)), A = [];
    let L = 8, S = !1;
    for (let T = 0; T < e.points.length - 1; T++) {
      const B = i.timeToBarIndex(e.points[T].time), W = i.timeToBarIndex(e.points[T + 1].time);
      if (B == null || W == null || B === W) continue;
      S = !0;
      const H = t[T].x <= t[T + 1].x, N = i.priceToY(H ? e.points[T].price : e.points[T + 1].price), $ = i.priceToY(H ? e.points[T + 1].price : e.points[T].price);
      if (N == null || $ == null) continue;
      const E = Math.min(B, W), R = Math.abs(W - B) - (T === 0 ? 0 : 1), U = R > 1 ? ($ - N) / (R - 1) : 0;
      for (let X = 0; X < R; X++) {
        const Mt = i.barIndexToTime(E + X), Dt = Mt == null ? null : i.timeToX(Mt);
        if (Dt == null) continue;
        if (X > 0) {
          const Te = i.barIndexToTime(E + X - 1), Ce = Te == null ? null : i.timeToX(Te);
          Ce != null && (L = Math.abs(Dt - Ce) || L);
        }
        const mt = i.yToPrice(N + X * U);
        if (mt == null) continue;
        const ie = _o((e.ghost.seed ^ Math.imul(T, 2654435769) ^ Math.imul(X, 2654435761)) >>> 0), Ae = v * (1 - 2 * ie()) * k, vt = Math.max(1e-9, v * (1 + (0.5 - ie()) * k)), bt = Ae - vt / 2, Gt = bt + ie() * vt, Xt = bt + ie() * vt, Le = i.priceToY(mt + Gt), Ot = i.priceToY(mt + bt + vt), Fe = i.priceToY(mt + bt), Ne = i.priceToY(mt + Xt);
        Le == null || Ot == null || Fe == null || Ne == null || A.push({ x: Dt, openY: Le, highY: Ot, lowY: Fe, closeY: Ne, up: Xt >= Gt });
      }
    }
    if (S) {
      const T = Math.floor(0.3 * L), B = o.ghostCandle ?? ol, W = i.priceToY(e.points[0].price), H = i.priceToY(e.points[0].price + v), N = W != null && H != null ? Math.abs(H - W) : 10, $ = [];
      for (const R of A)
        B.drawWick && $.push({ t: "line", a: { x: R.x, y: R.highY }, b: { x: R.x, y: R.lowY }, stroke: B.wickColor, strokeWidth: 1 }), $.push({
          t: "rect",
          x: Math.round(R.x) - T - 0.5,
          y: Math.min(R.openY, R.closeY),
          w: 2 * T + 1,
          h: Math.max(1, Math.abs(R.closeY - R.openY)),
          fill: R.up ? B.upColor : B.downColor,
          stroke: B.drawBorder ? R.up ? B.borderUpColor : B.borderDownColor : "none",
          strokeWidth: 1
        });
      const E = [
        { t: "polyline", pts: t, fill: "none", stroke: "transparent", strokeWidth: Math.max(12, N * 2) },
        { t: "polyline", pts: t, fill: "none", stroke: "#808080", strokeWidth: 1, inert: !0 },
        { t: "group", inert: !0, opacity: 1 - (o.transparency ?? 50) / 100, items: $ }
      ];
      return n && E.push({ t: "anchors", pts: t }), E;
    }
  }
  const [r, l] = t, s = Math.min(r.x, l.x), c = Math.max(r.x, l.x), a = Math.min(r.y, l.y), f = Math.max(r.y, l.y), h = c - s, x = f - a, u = Math.round((e.points[0].price + e.points[1].price) * 1e3) ^ ((_(e.points[0].time) ?? 0) | 0), d = _o(u), p = h / Fo, y = Math.max(1, p * 0.6), m = x * 0.06, b = x * 0.12;
  let g = a + x / 2;
  const w = [];
  for (let v = 0; v < Fo; v++) {
    const k = g, A = (d() - 0.5) * 2 * b;
    let L = k + A;
    L = Math.max(a + m, Math.min(f - m, L));
    const S = Math.min(k, L) - d() * m, T = Math.max(k, L) + d() * m;
    w.push({ x: s + p * (v + 0.5), openY: k, highY: S, lowY: T, closeY: L, up: L <= k }), g = L;
  }
  const M = [
    { t: "rect", x: s, y: a, w: h, h: x, fill: o.color, fillOpacity: 0.04, stroke: o.color, strokeWidth: o.width, dash: "4 3" },
    // dotted guide line through the walk's midline (matches the icon)
    { t: "line", a: { x: s, y: a + x / 2 }, b: { x: c, y: a + x / 2 }, stroke: o.color, strokeWidth: 1, strokeOpacity: 0.4, dash: "2 3", inert: !0 },
    { t: "group", inert: !0, items: ma(w, y) }
  ];
  if (n)
    for (const v of at(r, l))
      M.push({ t: "circle", cx: v.x, cy: v.y, r: 6, fill: "#fff", stroke: o.color, strokeWidth: 1.5, cursor: "nwse-resize" });
  return M;
}
const wa = "#2e2e2e", Ma = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" };
function va(e, t, n, o) {
  const i = n / 2, r = 10 + i, l = Math.min(e.y, t.y), s = Math.max(e.y, t.y);
  let c;
  if (e.y > t.y) {
    c = l - r;
    const a = i - c;
    if (a > 0) {
      const f = s + r;
      f + i <= o ? c = f : c += a;
    }
  } else {
    c = s + r;
    const a = c + i - o;
    if (a > 0) {
      const f = l - r;
      f - i >= 0 ? c = f : c -= a;
    }
  }
  return c;
}
function ho(e, t, n, o, i) {
  const r = (f) => f !== !1, l = [], s = (f, h) => l.push(V(n, { id: "stats-row", text: f, row: l.length, parts: h })), [c, a] = e.points;
  if (!c || !a) return l;
  if (o) {
    const f = c.price, h = a.price, x = h - f, u = (n == null ? void 0 : n.pipSize()) ?? 0.01, d = Math.max(0, Math.min(8, Math.round(-Math.log10(u)))), p = r(t.showPriceRange), y = r(t.showPercentPriceRange), m = r(t.showPipsPriceRange);
    let b = "";
    const g = f !== 0 ? 100 * x / Math.abs(f) : null;
    if (p && (b += ge(x, d)), y) {
      const M = g ?? 0;
      p && (b += " ("), b += Me(Math.round(M * 100) / 100, 2), p && (b += ")");
    }
    const w = Math.round(x / u);
    if (m && (p ? b += y ? " " : ", " : y && (b += ", "), b += ge(w, 0)), b) {
      const M = Tt(n, { id: "price-range", text: b, change: x, percent: g, pips: w, digits: d, price0: f, price1: h });
      s(M.text, [M]);
    }
  }
  if (i) {
    const f = r(t.showBarsRange), h = r(t.showDateTimeRange), x = r(t.showVolume), u = _(c.time), d = _(a.time), p = (n == null ? void 0 : n.timeToBarIndex(c.time)) ?? null, y = (n == null ? void 0 : n.timeToBarIndex(a.time)) ?? null, m = [];
    if (f && p != null && y != null) {
      const b = y - p, g = `${nt(b)} bars`;
      m.push({ kind: "bars", part: Tt(n, { id: "bars-range", text: g, bars: b }) });
    }
    if (h && u != null && d != null) {
      const b = d - u, g = oo(b);
      m.push({ kind: "span", part: Tt(n, { id: "time-span", text: g, seconds: b }) });
    }
    if (m.length) {
      const b = m.map((g) => g.part);
      if (m.every((g) => g.part.text === "")) s("", b);
      else {
        let g = "";
        for (const w of m)
          w.part.text && (w.kind === "bars" ? g += w.part.text : g += (g ? ", " : "") + w.part.text);
        g && s(g, b);
      }
    }
    if (x && n && u != null && d != null) {
      const b = xn(n.bars(), Math.min(u, d), Math.max(u, d));
      let g = 0, w = !1;
      for (const M of b)
        M.volume != null && (g += M.volume, w = !0);
      if (w) {
        const M = `Vol ${ic(g)}`, v = Tt(n, { id: "volume", text: M, volume: g });
        s(v.text, [v]);
      }
    }
  }
  return l;
}
function ka(e, t, n, o, i, r) {
  if (!i.length) return [];
  const l = r.fontSize ?? 12, s = l * 0.4 + l / 3, c = l * 0.2 + l / 3, a = i.map((d) => ht(d, l)), f = (a.length ? Math.max(...a) : 0) + s * 2, h = l * i.length + 8 * Math.max(0, i.length - 1) + c * 2, x = va(t, n, h, o), u = [];
  return r.fillLabelBackground !== !1 && u.push({ t: "rect", x: e - f / 2, y: x - h / 2, w: f, h, rx: 4, fill: r.labelBackgroundColor ?? wa, shadow: Ma }), i.forEach((d, p) => {
    u.push({ t: "text", x: e, y: x - h / 2 + c + p * (l + 8) + l / 2, text: d, size: l, fill: r.textColor ?? "#ffffff", anchor: "middle", baseline: "central" });
  }), [{ t: "group", inert: !0, items: u }];
}
function Pr(e, t, n) {
  const o = n.text ?? "";
  if (o === "") return null;
  const i = n.customTextSize ?? 12, r = o.split(`
`), l = Math.ceil(i), s = Math.round((e.y + t.y) / 2);
  return { x: (e.x + t.x) / 2, cy: s, top: s - r.length * l / 2, lines: r, lineH: l, fs: i };
}
function Aa(e, t, n) {
  const o = Pr(e, t, n);
  if (!o || !We(o.lines)) return { items: [], clip: void 0 };
  const i = o.fs / 3, r = mr({ x: o.x, y: o.cy }, 0, o.lines, o.fs, o.lineH, i, i, "middle", "center", !!n.customTextBold, !!n.customTextItalic);
  return r.length ? { items: [{ t: "clip", name: "text", polys: [r] }], clip: "text" } : { items: [], clip: void 0 };
}
function La(e, t, n) {
  const o = Pr(e, t, n);
  return o ? o.lines.map((i, r) => ({
    t: "text",
    x: o.x,
    y: o.top + r * o.lineH,
    text: i,
    anchor: "middle",
    baseline: "hanging",
    size: o.fs,
    weight: n.customTextBold ? 700 : 400,
    fontStyle: n.customTextItalic ? "italic" : "normal",
    fill: n.customTextColor ?? "#2962ff",
    inert: !0,
    pre: !0
  })) : [];
}
function Ta(e) {
  return e.fillBackground === !1 ? 0 : Math.max(0, Math.min(1, (100 - (e.transparency ?? 85)) / 100));
}
function uo(e, t, n, o, i) {
  const r = Ta(i);
  return { t: "rect", x: e, y: t, w: n, h: o, fill: r > 0 ? i.backgroundColor ?? i.color : "transparent", fillOpacity: r > 0 ? r : 1 };
}
const Nt = (e, t, n) => ({ t: "line", a: e, b: t, stroke: n.color, strokeWidth: n.width, cap: "round" }), ln = (e, t, n) => ({
  t: "path",
  d: mn(e, t, n.width),
  fill: "none",
  stroke: n.color,
  strokeWidth: n.width,
  cap: "round",
  join: "round"
});
function xo(e, t, n, o, i, r, l, s, c) {
  const a = Aa(n, o, s), f = [
    ...a.items,
    ...e,
    { t: "group", clip: a.clip, items: t },
    ...ka((n.x + o.x) / 2, n, o, l, c, s),
    ...La(i[0], i[1], s)
  ];
  return r && f.push({ t: "anchors", pts: i }), f;
}
function Ca(e, t, n, o, i, r, l) {
  if (e.kind !== "price-range") return [];
  const [s, c] = t, a = r.extendLeft ? 0 : Math.min(s.x, c.x), f = r.extendRight ? o : Math.max(s.x, c.x), h = Math.round((s.x + c.x) / 2), x = ho(e, r, l, !0, !1), u = [Nt({ x: h, y: s.y }, { x: h, y: c.y }, r)];
  Math.abs(c.y - s.y) >= 15 * r.width && u.push(ln({ x: h, y: s.y }, { x: h, y: c.y }, r));
  const d = [
    uo(a, Math.min(s.y, c.y), Math.max(1, f - a), Math.abs(c.y - s.y), r),
    Nt({ x: a, y: s.y }, { x: f, y: s.y }, r),
    Nt({ x: a, y: c.y }, { x: f, y: c.y }, r)
  ];
  return xo(d, u, s, c, t, n, i, r, x);
}
function Sa(e, t, n, o, i, r) {
  if (e.kind !== "date-range") return [];
  const [l, s] = t, c = i.extendTop ? 0 : Math.min(l.y, s.y), a = i.extendBottom ? o : Math.max(l.y, s.y), f = Math.round((l.y + s.y) / 2), h = ho(e, i, r, !1, !0), x = [Nt({ x: l.x, y: f }, { x: s.x, y: f }, i)];
  Math.abs(s.x - l.x) >= 15 * i.width && x.push(ln({ x: l.x, y: f }, { x: s.x, y: f }, i));
  const u = [
    uo(Math.min(l.x, s.x), c, Math.max(1, Math.abs(s.x - l.x)), Math.max(1, a - c), i),
    Nt({ x: l.x, y: c }, { x: l.x, y: a }, i),
    Nt({ x: s.x, y: c }, { x: s.x, y: a }, i)
  ];
  return xo(u, x, l, s, t, n, o, i, h);
}
function Ia(e, t, n, o, i, r) {
  if (e.kind !== "date-and-price-range") return [];
  const [l, s] = t, c = Math.round((l.y + s.y) / 2), a = Math.round((l.x + s.x) / 2), f = ho(e, i, r, !0, !0), h = i.drawBorder ? i.borderWidth ?? 1 : 0, x = h / 2, u = l.x + Math.sign(s.x - l.x) * x, d = s.x + Math.sign(l.x - s.x) * x, p = l.y + Math.sign(s.y - l.y) * x, y = s.y + Math.sign(l.y - s.y) * x, m = [uo(Math.min(l.x, s.x), Math.min(l.y, s.y), Math.max(1, Math.abs(s.x - l.x)), Math.max(1, Math.abs(s.y - l.y)), i)];
  h > 0 && m.push({ t: "rect", x: Math.min(l.x, s.x), y: Math.min(l.y, s.y), w: Math.abs(s.x - l.x), h: Math.abs(s.y - l.y), fill: "none", stroke: i.borderColor ?? i.color, strokeWidth: h });
  const b = [
    Nt({ x: u, y: c }, { x: d, y: c }, i),
    Nt({ x: a, y: p }, { x: a, y }, i)
  ];
  return Math.abs(s.x - l.x) >= 25 * i.width && b.push(ln({ x: u, y: c }, { x: d, y: c }, i)), Math.abs(s.y - l.y) >= 25 * i.width && b.push(ln({ x: a, y: p }, { x: a, y }, i)), xo(m, b, l, s, t, n, o, i, f);
}
function Ea(e, t, n, o, i, r) {
  const l = i.regressionLines ?? ii, s = Ci(e, r, o);
  if (!s) {
    const x = [{ t: "line", a: t[0], b: t[1], stroke: l.base.color, strokeWidth: l.base.width, dash: P({ ...i, lineStyle: l.base.style }), cap: "round" }];
    return n && x.push({ t: "anchors", pts: t }), x;
  }
  const c = [
    { seg: s.lower, st: l.down },
    { seg: s.center, st: l.base },
    { seg: s.upper, st: l.up }
  ].filter((x) => !!x.seg && x.st.visible), a = J(i), f = [];
  a > 0 && c.slice(1).forEach((x, u) => {
    const d = c[u].seg;
    f.push({ t: "polygon", pts: [d[0], d[1], x.seg[1], x.seg[0]], fill: x.st.color, fillOpacity: a, stroke: "none", inert: !0 });
  });
  for (const x of c)
    f.push(
      { t: "hit", a: x.seg[0], b: x.seg[1], width: 12 },
      { t: "line", a: x.seg[0], b: x.seg[1], stroke: x.st.color, strokeWidth: x.st.width, dash: P({ ...i, lineStyle: x.st.style }), cap: "round" }
    );
  const h = s.lower;
  if (i.showPearsons !== !1 && h) {
    const x = V(r, {
      id: "pearson",
      text: nt(s.pearsons),
      r: s.pearsons
    });
    f.push({ t: "text", x: h[0].x, y: h[0].y + 4, text: x, anchor: "middle", baseline: "hanging", size: 12, fill: l.down.color, inert: !0 });
  }
  return n && f.push({ t: "anchors", pts: s.anchors }), f;
}
function Ba(e, t, n, o, i, r) {
  const l = P(i), s = Ei(e, r), c = [{ t: "circle", cx: t[0].x, cy: t[0].y, r: 12, fill: "transparent" }];
  if (n && c.push({ t: "anchors", pts: t }), s.line.length < 2) {
    const h = { x: o, y: t[0].y };
    return [
      { t: "hit", a: t[0], b: h, width: 12 },
      { t: "line", a: t[0], b: h, stroke: i.color, strokeWidth: i.width, dash: l },
      ...c
    ];
  }
  const a = [], f = (h, x, u, d) => [
    { t: "polyline", pts: h, fill: "none", stroke: "transparent", strokeWidth: 12, join: "round" },
    { t: "polyline", pts: h, fill: "none", stroke: x, strokeWidth: u, dash: d, join: "round" }
  ];
  for (const h of s.bands)
    if (!(h.upper.length < 2 || h.lower.length < 2)) {
      i.fillBackground !== !1 && h.index === 0 && a.push({ t: "polygon", pts: [...h.upper, ...h.lower.slice().reverse()], fill: i.backgroundColor ?? "#4caf50", fillOpacity: J({ ...i, transparency: i.transparency ?? 95 }), stroke: "none", inert: !0 });
      for (const [x, u] of [["upper", h.upper], ["lower", h.lower]]) {
        const d = Cn(i, h.index, x);
        d.visible && a.push(...f(u, d.color, d.width));
      }
    }
  return a.push(...f(s.line, i.color, i.width, l), ...c), a;
}
const No = (e) => e === "dashed" ? "6 4" : e === "dotted" ? "2 3" : void 0;
function $a(e) {
  return ui(e, Pa);
}
function Pa(e) {
  const t = Math.abs(e), n = (o, i) => `${(e < 0 ? -o : o).toFixed(o >= 100 ? 0 : o >= 10 ? 1 : 2)}${i}`;
  return t >= 1e9 ? n(t / 1e9, "B") : t >= 1e6 ? n(t / 1e6, "M") : t >= 1e3 ? n(t / 1e3, "K") : String(Math.round(e));
}
function Rr(e, t, n) {
  const o = Zn(n.kind, n.style), { left: i, right: r, top: l, bottom: s, vp: c } = e, a = Math.max(1, r - i), f = Math.max(0, Math.min(100, o.percentWidth)) / 100 * a, h = o.placement === "right", x = (p) => {
    const y = t.priceToY(c.lo + (p + 1) * c.step) ?? l, m = t.priceToY(c.lo + p * c.step) ?? s;
    return { y: Math.min(y, m), h: Math.abs(m - y) };
  }, u = [];
  if (o.visible) {
    const p = o.volume === "delta" ? c.maxDelta : c.maxTotal, y = 11;
    c.rows.forEach((m, b) => {
      const g = x(b), w = b >= c.vaFrom && b <= c.vaTo, M = w ? o.vaUpColor : o.upColor, v = w ? o.vaDownColor : o.downColor, k = Math.max(1, g.h - 1), A = (T) => p > 0 ? T / p * f : 0, L = o.volume === "total" ? [{ w: A(m.up + m.down), color: M }] : o.volume === "delta" ? [{ w: A(Math.abs(m.up - m.down)), color: m.up >= m.down ? M : v }] : [{ w: A(m.up), color: M }, { w: A(m.down), color: v }];
      let S = 0;
      for (const T of L) {
        const B = h ? r - S - T.w : i + S;
        u.push({ t: "rect", x: B, y: g.y, w: T.w, h: k, fill: T.color }), S += T.w;
      }
      if (o.showValues && g.h >= y - 2) {
        const T = o.volume === "delta" ? m.up - m.down : m.up + m.down, B = $a(T), W = V(t, { id: "volume", text: B, volume: T });
        u.push({
          t: "text",
          x: h ? r - S - 4 : i + S + 4,
          y: g.y + g.h / 2,
          text: W,
          size: y,
          fill: o.valuesColor,
          anchor: h ? "end" : "start",
          baseline: "central"
        });
      }
    });
  }
  const d = (p, y) => {
    const m = t.priceToY(p);
    m != null && u.push({ t: "line", a: { x: i, y: m }, b: { x: r, y: m }, stroke: y.color, strokeWidth: y.width, dash: No(y.style) });
  };
  if (o.vah.visible && d(c.lo + (c.vaTo + 1) * c.step, o.vah), o.val.visible && d(c.lo + c.vaFrom * c.step, o.val), o.poc.visible && d(c.lo + (c.poc + 0.5) * c.step, o.poc), c.developing) {
    const p = (y, m) => {
      if (!m.visible) return;
      const b = [];
      for (const g of c.developing) {
        const w = t.timeToX(g.time), M = t.priceToY(y(g));
        w == null || M == null || (b.length && b.push({ x: w, y: b[b.length - 1].y }), b.push({ x: w, y: M }));
      }
      b.length > 1 && u.push({ t: "polyline", pts: b, fill: "none", stroke: m.color, strokeWidth: m.width, dash: No(m.style) });
    };
    p((y) => y.poc, o.developingPoc), p((y) => y.vah, o.developingVah), p((y) => y.val, o.developingVal);
  }
  return [
    { t: "rect", x: i, y: l, w: a, h: Math.max(1, s - l), fill: o.boxColor },
    { t: "group", inert: !0, items: u }
  ];
}
function Ra(e, t, n, o) {
  const i = Di(e, t, o), r = i && o ? Rr(i, o, e) : [];
  return n && r.push({ t: "anchors", pts: t }), r;
}
function Da(e, t, n, o) {
  const i = Ri(e, t, o), r = i && o ? Rr(i, o, e) : [];
  return n && r.push({ t: "anchors", pts: [t[0]] }), r;
}
const Yo = /* @__PURE__ */ new Map();
function Oa(e, t) {
  let n = Yo.get(t);
  n || (n = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }), Yo.set(t, n));
  const o = n.formatToParts(new Date(e * 1e3)), i = (r) => {
    var l;
    return ((l = o.find((s) => s.type === r)) == null ? void 0 : l.value) ?? "";
  };
  return { y: Number(i("year")), m: Number(i("month")), d: Number(i("day")), wd: i("weekday"), hh: i("hour"), mi: i("minute"), ss: i("second") };
}
const Mn = (e, t) => String(e).padStart(t, "0");
function za(e, t) {
  const n = Oa(e, t);
  return { date: `${Mn(n.y, 4)}-${Mn(n.m, 2)}-${Mn(n.d, 2)}`, time: `${n.hh}:${n.mi}` };
}
const je = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABrSURBVAjXZY6hEYNAAAT3qSDiC8C/oAdmMoPE4BH0AzpVxNPGv6YBKsAsgoGInFyxewHASE+i8A07ALZqdjGrLWBUB1BfDmrEyQwXArNTRWLl2sealVRReAPQcLDRUR4XgKMaf8X5Lob/Xyfn/EVVT/SYuwAAAABJRU5ErkJggg==", w: 9, h: 9 }, Wa = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAQAAADI+WwIAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaLpFMk6sAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NDYrMDA6MDDBxyF7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjQ2KzAwOjAwsJqZxwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo0NiswMDowMOePuBgAAABmSURBVAjXbc69DYJgGEXhl1hIgh2dC1iygiVxCJiGhiVYwebrmIEhbCwd4bEgBvm53T05N7kRh8n2SHPgecAWVuC2hldwn0uSnCMUPmh/TsLkYkS3TE8GvPH0/0ymx0u+fRBq5dK/9HY/yav86zUAAAAASUVORK5CYII=", w: 11, h: 10 }, Ha = { href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMDxQaNRspWkcAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMTVUMjA6MjY6NTMrMDA6MDBfVQ5CAAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTE1VDIwOjI2OjUzKzAwOjAwLgi2/gAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0xNVQyMDoyNjo1MyswMDowMHkdlyEAAAA+SURBVAjXbc6xDcAwDANBQqt4RQ1kTXopnCox28c/mNxmaZUkSltJNLZSNvqwjTEH5RUGjErqnv+Lt/znxAO9NkjVcyALswAAAABJRU5ErkJggg==", w: 9, h: 9 };
function vn(e, t, n, o, i, r, l, s) {
  const c = l.fontSize ?? 12, a = 4, f = c / 3, h = Math.max(...i.map((d) => ht(d, c))) + a * 2, x = c * i.length + f * 2, u = n === "bottom" ? t - o - x : n === "top" ? t + o : t - x / 2 + o;
  return {
    t: "group",
    inert: !0,
    items: [
      { t: "rect", x: e - h / 2, y: u, w: h, h: x, rx: 4, fill: r, stroke: s ?? "none", strokeWidth: s ? 1 : 0 },
      ...i.map((d, p) => ({
        t: "text",
        x: e,
        y: u + f + p * c + c / 2,
        text: d,
        anchor: "middle",
        baseline: "central",
        size: c,
        fill: l.textColor ?? "#ffffff"
      }))
    ]
  };
}
function Uo(e, t, n, o, i, r) {
  const l = Kn(e, t, r);
  if (!l) return [];
  const [s, c] = t, a = e.points[0].price, f = Math.min(s.x, c.x), h = Math.max(s.x, c.x), x = Math.max(8, h - f), u = (f + h) / 2, d = xt(i.stopColor ?? "#f23645").hex, p = xt(i.targetColor ?? "#089981").hex, y = i.stopTransparency ?? 80, m = i.targetTransparency ?? 80, b = Pt(p, 100 - m), g = Pt(d, 100 - y), { yStop: w, yTarget: M, stop: v, profit: k } = l, A = i.accountSize ?? 1e3, { qty: L, shown: S } = bl(i, a, v), T = (Se) => parseFloat(Se.toFixed(2)), B = T(A + k * L), W = T(A - v * L), H = v > 0 ? Math.round(100 * k / v) / 100 : 0, N = o === "long" ? 1 : -1, $ = gl(e, o, a - N * v, a + N * k, r), E = $ ? ($.closePrice - a) * N : null, R = (r == null ? void 0 : r.pipSize()) ?? 0.01, U = Math.max(0, Math.min(8, Math.round(-Math.log10(R)))), X = Mo(i, "tp", k, a, R, U, B, k * L, r), Mt = Mo(i, "sl", v, a, R, U, W, -v * L, r), Dt = yl(i, E, !!($ != null && $.closed), S, H, U, r), mt = Dt ? Dt.split(`
`) : [], ie = E != null && E < 0 ? d : E != null && E > 0 ? p : i.color, Ae = (Se) => {
    var mo;
    const po = (mo = ((r == null ? void 0 : r.bars()) ?? [])[Se]) == null ? void 0 : mo.time;
    return po != null && r ? r.timeToX(po) : null;
  }, vt = $ && r ? r.priceToY($.closePrice) : null, bt = ($ == null ? void 0 : $.entryIndex) != null ? Ae($.entryIndex) : c.x, Gt = ($ == null ? void 0 : $.closeIndex) != null ? Ae($.closeIndex) : c.x, Xt = bt != null && Gt != null && vt != null && bt !== Gt ? { x: Math.min(bt, Gt), y: Math.min(s.y, vt), w: Math.abs(Gt - bt), h: Math.abs(vt - s.y) } : null, Le = $ ? Ae($.closed ? $.closeIndex : $.barIndex) : null, Ot = ($ == null ? void 0 : $.entryIndex) != null && bt != null && Le != null && vt != null ? { from: { x: bt, y: s.y }, to: { x: Le, y: vt } } : null, Fe = n || !!i.showStats, Ne = Math.max(
    0,
    ht(X, i.fontSize ?? 12),
    ht(Mt, i.fontSize ?? 12),
    ...mt.map((Se) => ht(Se, i.fontSize ?? 12))
  ) + 8, Te = h - f - Ne - 6 <= 8, Ce = Te ? 14 : 0, Zr = Te ? (M < w ? 1 : -1) * (k > v ? -1 : 1) * (0.5 * ((i.fontSize ?? 12) * 2 + 2 * (i.fontSize ?? 12) / 3) + 6 + 8) : 0, kt = [
    { t: "rect", x: f, y: Math.min(M, w), w: x, h: Math.abs(M - w), fill: "transparent" },
    // profit + stop zones; the P&L zone from the actual entry to the actual
    // close (or the close point) between the entry and close prices, alpha
    // 1 − (transparency / 100)^3
    { t: "rect", x: f, y: Math.min(s.y, w), w: x, h: Math.abs(w - s.y), fill: g }
  ];
  return Xt && E != null && E < 0 && kt.push({ t: "rect", ...Xt, fill: d, fillOpacity: 1 - (y / 100) ** 3 }), kt.push({ t: "rect", x: f, y: Math.min(s.y, M), w: x, h: Math.abs(M - s.y), fill: b }), Xt && E != null && E > 0 && kt.push({ t: "rect", ...Xt, fill: p, fillOpacity: 1 - (m / 100) ** 3 }), Ot && kt.push(
    { t: "line", a: Ot.from, b: Ot.to, stroke: i.color, strokeWidth: 1, dash: "6 4", inert: !0 },
    { t: "path", d: mn(Ot.from, Ot.to, 1), fill: "none", stroke: i.color, strokeWidth: 1, inert: !0 }
  ), kt.push(
    { t: "line", a: { x: f, y: s.y }, b: { x: h, y: s.y }, stroke: i.color, strokeWidth: i.width },
    { t: "line", a: { x: f, y: M }, b: { x: h, y: M }, stroke: b, strokeWidth: i.width },
    { t: "line", a: { x: f, y: w }, b: { x: h, y: w }, stroke: g, strokeWidth: i.width }
  ), Fe && (X && kt.push(vn(u, M, M < s.y ? "bottom" : "top", Ce, [X], p, i)), mt.length > 0 && kt.push(vn(u, s.y, "middle", Zr, mt, ie, i, "#ffffff")), Mt && kt.push(vn(u, w, w > s.y ? "top" : "bottom", Ce, [Mt], d, i))), n && kt.push({ t: "anchors", pts: l.anchors, squares: oe.position }), kt;
}
const _a = "#202020", Vo = je.w;
function Go(e, t, n) {
  const o = _(e);
  if (o == null) return "";
  const i = (n == null ? void 0 : n.timeInfo()) ?? { timeZone: "UTC", intraday: !0 }, { date: r, time: l } = za(o, i.timeZone), s = i.intraday ? `${r}${t}${l}` : r;
  return V(n, {
    id: "forecast-date",
    text: s,
    time: o,
    timeZone: i.timeZone,
    intraday: i.intraday
  });
}
function Xo(e) {
  const t = (x) => ht(x.text, x.size) + (x.clockThen ? Vo + 2 * ht(" ", x.size) + ht(x.clockThen, x.size) : 0), n = Math.max(...e.rows.map(t)) + 12, o = e.height, i = Math.max(20, Math.min(n - 15, e.cx + n - e.paneW + 5)), r = e.cx - i, l = e.below ? e.y + 11 : e.y - 11 - o, s = e.below ? l : l + o, c = e.y + (e.below ? 3 : -3);
  let a = l + 4;
  const f = [
    { t: "rect", x: r, y: l, w: n, h: o, rx: 3, fill: e.bg, fillOpacity: e.opacity, stroke: e.stroke, strokeOpacity: e.opacity, strokeWidth: 2 },
    { t: "path", d: `M ${e.cx - 5} ${s} L ${e.cx} ${c} L ${e.cx + 5} ${s} Z`, fill: e.bg, fillOpacity: e.opacity },
    { t: "circle", cx: e.cx, cy: e.y, r: 3, fill: _a }
  ];
  for (const x of e.rows) {
    const u = x.dy != null ? l + x.dy : a;
    if (a = u + x.size + 4, f.push({ t: "text", x: r + 6, y: u, text: x.text, size: x.size, fill: e.fg, baseline: "hanging" }), x.clockThen) {
      const d = r + 6 + ht(x.text, x.size) + ht(" ", x.size);
      f.push(
        { t: "image", href: je.href, x: d, y: u + 1, w: je.w, h: je.h },
        { t: "text", x: d + Vo + ht(" ", x.size), y: u, text: x.clockThen, size: x.size, fill: e.fg, baseline: "hanging" }
      );
    }
  }
  const h = e.banner;
  if (h) {
    const u = h.above ? l - 18 - 2 : l + o + 2, d = oc(h.text, 14), p = r + Math.round((n - d) / 2), y = h.icon, m = h.above ? u + Math.abs(18 - y.h) / 2 : u + 8 - Math.abs(18 - y.h) / 2;
    f.push(
      { t: "rect", x: r - 1, y: u, w: n + 2, h: 18, rx: 5, fill: h.bg, fillOpacity: e.opacity },
      { t: "text", x: p, y: u + 3, text: h.text, size: 14, weight: "bold", fill: h.fg, baseline: "hanging" },
      { t: "image", href: y.href, x: p - y.w - 4, y: m, w: y.w, h: y.h }
    );
  }
  return { t: "group", inert: !0, items: f };
}
function Fa(e, t, n, o, i, r) {
  if (e.kind !== "position-forecast") return [];
  const [l, s] = t, c = s.y <= l.y, a = Bi(l, s), f = a[a.length - 2] ?? l, h = Math.hypot(s.x - f.x, s.y - f.y) || 1, x = (s.x - f.x) / h, u = (s.y - f.y) / h, d = Math.max(8, 4 * i.width), p = s.x - x * d, y = s.y - u * d, m = [s, { x: p - u * (d / 2), y: y + x * (d / 2) }, { x: p + u * (d / 2), y: y - x * (d / 2) }], b = e.points[1].price - e.points[0].price, g = e.points[0].price !== 0 ? b / Math.abs(e.points[0].price) * 100 : 0, w = _(e.points[0].time), M = _(e.points[1].time), v = w != null && M != null ? M - w : null, k = v != null ? oo(v) : "", A = (r == null ? void 0 : r.pipSize()) ?? 0.01, L = Math.max(0, Math.min(8, Math.round(-Math.log10(A)))), S = $l(e, r), T = e.points[0].price, B = e.points[1].price, W = V(r, {
    id: "forecast",
    text: `${ge(b, L)} (${Me(Math.round(g * 100) / 100, 2)})${k ? ` in ${k}` : ""}`,
    change: b,
    percent: g,
    seconds: v,
    digits: L
  }), H = V(r, {
    id: "price",
    text: te(T, L),
    price: T,
    digits: L
  }), N = V(r, {
    id: "price",
    text: te(B, L),
    price: B,
    digits: L
  }), $ = Math.max(0, Math.min(1, (100 - (i.transparency ?? 10)) / 100)), E = [
    { t: "polyline", pts: a, fill: "none", stroke: "transparent", strokeWidth: 12 },
    { t: "polyline", pts: a, fill: "none", stroke: i.color, strokeWidth: i.width, join: "round" },
    { t: "polygon", pts: m, fill: i.color, stroke: i.color, strokeWidth: 1, join: "round" },
    // source balloon on the direction side; target balloon opposite
    Xo({
      cx: l.x,
      y: l.y,
      below: c,
      paneW: o,
      height: 32,
      rows: [
        { text: H, size: 12, dy: 4 },
        { text: Go(e.points[0].time, " ", r), size: 10, dy: 18 }
      ],
      bg: i.sourceBackColor ?? "#2962FF",
      stroke: i.sourceStrokeColor ?? "#2962FF",
      fg: i.sourceTextColor ?? "#ffffff",
      opacity: $
    }),
    Xo({
      cx: s.x,
      y: s.y,
      below: !c,
      paneW: o,
      height: 38,
      rows: [
        { text: W, size: 14, dy: 5 },
        { text: N, size: 11, dy: 22, clockThen: Go(e.points[1].time, "  ", r) }
      ],
      bg: i.targetBackColor ?? "#2962FF",
      stroke: i.targetStrokeColor ?? "#2962FF",
      fg: i.targetTextColor ?? "#ffffff",
      opacity: $,
      banner: S === "waiting" ? void 0 : {
        text: V(r, { id: "caption", text: S === "success" ? "SUCCESS" : "FAILURE" }),
        icon: S === "success" ? Wa : Ha,
        bg: S === "success" ? i.successBackground ?? "#4caf50" : i.failureBackground ?? "#F23645",
        fg: S === "success" ? i.successTextColor ?? "#ffffff" : i.failureTextColor ?? "#ffffff",
        above: c
      }
    })
  ];
  return n && E.push({ t: "anchors", pts: t }), E;
}
const Dr = { dx: 0, dy: 2, blur: 4, color: "rgba(0,0,0,0.4)" }, Na = { dx: 0, dy: 1, blur: 4, color: "rgba(0,0,0,0.4)" }, _e = (e) => Pt(xt(e).hex, 50);
function Ya(e, t, n, o, i = null) {
  const r = e.style, l = tr(e, t, i), s = It(e).faint, c = Math.max(1, Math.round(Math.max((r.fontSize ?? 14) / 12, 1))), a = n ? "#2962ff" : o ? "rgba(41, 98, 255, 0.4)" : null, f = l.box, h = [
    {
      t: "rect",
      x: f.left,
      y: f.top,
      w: f.width,
      h: f.height,
      fill: r.fillBackground ? Pt(xt(r.backgroundColor ?? r.color).hex, 100 - (r.transparency ?? 75)) : "transparent"
    }
  ];
  if (r.drawBorder && h.push({ t: "rect", x: f.left - c / 2, y: f.top - c / 2, w: f.width + c, h: f.height + c, fill: "none", stroke: r.borderColor ?? "#707070", strokeWidth: c, inert: !0 }), h.push(G(l, s ? _e(r.color) : r.color, r.bold, r.italic)), a) {
    const x = r.drawBorder ? c : 0;
    h.push({
      t: "path",
      d: `M ${f.left - x - 2} ${f.top - x - 2} h ${f.width + 2 * x + 4} v ${f.height + 2 * x + 4} h ${-(f.width + 2 * x + 4)} Z M ${f.left - x} ${f.top - x} v ${f.height + 2 * x} h ${f.width + 2 * x} v ${-(f.height + 2 * x)} Z`,
      fill: a,
      fillRule: "evenodd",
      inert: !0
    });
  }
  return n && r.wordWrap && h.push({ t: "anchors", pts: [{ x: f.left + f.width, y: f.top + f.height / 2 }] }), h;
}
function Ua(e, t, n, o, i = null) {
  const r = e.style, l = [{ t: "path", d: os, transform: `translate(${t.x - 12} ${t.y - 30})`, fill: r.color, fillRule: "evenodd" }];
  if (!n) return l;
  const s = nr(e, t, o, i), c = It(e).faint, a = r.textColor ?? "#dbdbdb", f = [];
  return r.fillBackground !== !1 && f.push({ t: "path", d: $o(s, t.x), fill: Pt(xt(r.backgroundColor ?? "#2e2e2e").hex, 100 - (r.transparency ?? 0)), shadow: Dr }), r.drawBorder && f.push({ t: "path", d: $o(s, t.x), fill: "none", stroke: r.borderColor ?? "#4a4a4a", strokeWidth: 1, inert: !0 }), s.lines.forEach((h, x) => {
    f.push({
      t: "text",
      x: s.left + 12,
      y: s.top + 12 + s.fs / 2 + x * (s.fs + 5),
      text: h,
      baseline: "central",
      size: s.fs,
      weight: r.bold ? 700 : 400,
      fontStyle: r.italic ? "italic" : "normal",
      fill: c ? _e(a) : a,
      pre: !0,
      inert: !0
    });
  }), l.push({ t: "group", items: f }, { t: "anchors", pts: [t] }), l;
}
function Va(e, t, n, o, i = null) {
  const [r, l] = t;
  if (!l) return [];
  const { txt: s, faint: c, fs: a, box: f } = Ji(e, o, r, l, i), h = f.left, x = f.top, u = f.width, d = f.height, p = o.color ?? "#dbdbdb", y = [
    { t: "hit", a: r, b: l, width: 12 },
    { t: "line", a: r, b: l, stroke: p, strokeWidth: 1 },
    { t: "circle", cx: r.x, cy: r.y, r: 2, fill: p },
    { t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#1f1f1f", strokeWidth: 1 },
    {
      t: "rect",
      x: h,
      y: x,
      w: u,
      h: d,
      rx: 4,
      fill: o.fillBackground === !1 ? "transparent" : o.backgroundColor ?? "#2e2e2e",
      stroke: o.drawBorder ? o.borderColor ?? "#4a4a4a" : void 0,
      strokeWidth: o.drawBorder ? 1 : void 0,
      shadow: o.fillBackground === !1 && !o.drawBorder ? void 0 : Dr
    },
    {
      t: "text",
      x: h + 8,
      y: x + d / 2,
      text: s,
      size: a,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: o.textColor ?? "#dbdbdb",
      baseline: "central",
      opacity: c ? 0.6 : 1
    }
  ];
  return n && y.push({ t: "anchors", pts: t }), y;
}
function Ga(e, t, n, o, i = null) {
  const [r] = t, { l, r: s } = er(e, r, i), c = It(e).faint, a = o.textColor ?? "#ffffff", f = l.box, h = [
    {
      t: "path",
      d: ns(f.left, f.top, f.width, f.height, [s, s, s, 2]),
      fill: Pt(xt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 0)),
      stroke: o.borderColor ?? o.color,
      strokeWidth: 2
    },
    G(l, c ? _e(a) : a)
  ];
  return n && h.push({ t: "anchors", pts: t }), h;
}
function Xa(e, t, n, o, i) {
  const r = n ? eo(e, t, n, o) : null;
  if (!r) return [];
  const l = [{ t: "line", a: { x: r.x, y: r.poleStart }, b: { x: r.x, y: r.poleEnd }, stroke: jt.pole, strokeWidth: 1 }];
  r.gap && l.push({ t: "line", a: { x: r.x, y: r.gap[0] }, b: { x: r.x, y: r.gap[1] }, stroke: jt.pole, strokeWidth: 1 }), e.style.showImage && l.push(
    { t: "circle", cx: r.x, cy: r.plateY, r: 35, fill: e.style.plateColor ?? "#2962ff", stroke: jt.plateBorder, strokeWidth: 1, shadow: Na },
    { t: "text", x: r.x, y: r.plateY, text: e.glyph || "🙂", anchor: "middle", baseline: "central", size: 32, inert: !0 }
  );
  const s = r.l.box;
  return l.push(
    { t: "rect", x: s.left, y: s.top, w: s.width, h: s.height, rx: 4, fill: jt.labelBg, stroke: jt.labelBorder, strokeWidth: 1 },
    G(r.l, It(e).faint ? _e(jt.labelText) : jt.labelText, e.style.bold, e.style.italic)
  ), i && l.push({ t: "anchors", pts: [r.anchor], squares: oe.single }), l;
}
function ja(e, t, n, o, i) {
  const [r, l] = t, s = (i == null ? void 0 : i.pipSize()) ?? 0.01, c = Math.max(0, Math.min(8, Math.round(-Math.log10(s)))), a = Ai(e, t, c, i), f = (() => {
    if (!e.text) return null;
    const d = r.x < l.x ? r : l, p = d === r ? l : r, y = o.horzLabelsAlign ?? "center", m = y === "left" ? d : y === "right" ? p : { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 }, b = Math.atan((p.y - d.y) / (p.x - d.x));
    return q({ x: m.x, y: m.y, text: e.text, fs: o.fontSize ?? 14, bold: o.bold, italic: o.italic, vert: o.vertLabelsAlign ?? "bottom", horz: y, angle: Number.isNaN(b) ? 0 : b });
  })(), h = f && (o.vertLabelsAlign ?? "bottom") === "middle" ? f.poly : null, x = h && h.length ? "text" : void 0, u = [{ t: "hit", a: r, b: l, width: 12 }];
  if (f && u.push(G(f, o.textColor ?? "#2962ff", o.bold, o.italic)), u.push({ t: "circle", cx: r.x, cy: r.y, r: 2, fill: o.color }), x && u.push({ t: "clip", name: x, polys: [h] }), u.push({ t: "line", a: r, b: l, stroke: o.color, strokeWidth: 1, cap: "round", clip: x }), a) {
    const d = a.box;
    u.push(
      { t: "rect", x: d.left, y: d.top, w: d.width, h: d.height, rx: 4, fill: o.priceLabelBackgroundColor ?? "#2962ff", stroke: o.priceLabelBorderColor ?? "#2962ff", strokeWidth: 1 },
      G(a, o.priceLabelTextColor ?? "#ffffff", o.priceLabelBold, o.priceLabelItalic)
    );
  }
  return u.push({ t: "circle", cx: r.x, cy: r.y, r: 2.5, fill: "none", stroke: "#0f0f0f", strokeWidth: 1, inert: !0 }), n && u.push({ t: "anchors", pts: t }), u;
}
function qa(e, t, n, o, i = null) {
  const [r, l] = t, s = rr(e, l, i), c = It(e).faint, a = o.textColor ?? "#ffffff", f = [{
    t: "path",
    d: ls(s, r, l),
    fill: Pt(xt(o.backgroundColor ?? o.color).hex, 100 - (o.transparency ?? 50)),
    stroke: o.borderColor ?? o.color,
    strokeWidth: o.width,
    join: "round"
  }];
  return s.lines.forEach((h, x) => {
    f.push({
      t: "text",
      x: s.x + 10,
      y: s.y + 10 + x * s.fs + s.fs / 2,
      text: h,
      baseline: "central",
      size: s.fs,
      weight: o.bold ? 700 : 400,
      fontStyle: o.italic ? "italic" : "normal",
      fill: c ? _e(a) : a,
      pre: !0
    });
  }), n && f.push({ t: "anchors", pts: s.wrap != null ? [r, { x: l.x + s.wrap / 2 + 10, y: l.y }] : [r] }), f;
}
function Za(e, t, n, o) {
  const i = Jn(e, t), r = e.style, l = i.right - i.left, s = i.bottom - i.top;
  let c = "";
  for (const d of i.ys) c += `M${i.left} ${d}h${l}v${gt}h${-l}Z`;
  for (const d of i.xs) c += `M${d} ${i.top}h${gt}v${s}h${-gt}Z`;
  let a = "";
  if (o != null && o.cell && o.cell[0] < i.ys.length - 1 && o.cell[1] < i.xs.length - 1) {
    const [d, p] = o.cell, y = i.xs[p], m = i.xs[p + 1], b = i.ys[d], g = i.ys[d + 1], w = gt, M = Ol;
    a = [
      [y + w, b + w, m - y - w, M],
      [y + w, g - M, m - y - w, M],
      [y + w, b + w, M, g - b - w],
      [m - M, b + w, M, g - b - w]
    ].map(([k, A, L, S]) => `M${k} ${A}h${L}v${S}h${-L}Z`).join("");
  }
  let f = "";
  o != null && o.edge && (o.edge.col != null && i.xs[o.edge.col + 1] != null && (f += `M${i.xs[o.edge.col + 1] - 3} ${i.top}h7v${i.bottom - i.top}h-7Z`), o.edge.row != null && i.ys[o.edge.row + 1] != null && (f += `M${i.left} ${i.ys[o.edge.row + 1] - 3}h${i.right - i.left}v7h${-(i.right - i.left)}Z`));
  const h = r.horzLabelsAlign ?? "left", x = [];
  i.cells.forEach((d, p) => {
    d.forEach((y, m) => {
      var k;
      const b = o != null && o.editing && o.cell && o.cell[0] === p && o.cell[1] === m ? [] : ((k = i.lines[p]) == null ? void 0 : k[m]) ?? [], g = i.xs[m], w = i.xs[m + 1], M = h === "right" ? w - gt - Jt : h === "center" ? g + (w - g) / 2 : g + gt + Jt, v = i.ys[p] + gt + Jt + i.fs / 2 + 0.05 * i.fs;
      b.forEach((A, L) => {
        x.push({
          t: "text",
          x: M,
          y: v + L * i.fs * _i,
          text: A,
          anchor: h === "right" ? "end" : h === "center" ? "middle" : "start",
          baseline: "central",
          size: i.fs,
          fill: r.textColor ?? "#dbdbdb",
          pre: !0
        });
      });
    });
  });
  const u = [
    // hit surface reaching the edge tolerance past the right / bottom edges
    { t: "rect", x: i.left - 3, y: i.top - 3, w: l + 7, h: s + 7, fill: "transparent" },
    { t: "rect", x: i.left, y: i.top, w: l, h: s, fill: r.backgroundColor ?? "#0f0f0f" },
    { t: "path", d: c, fill: r.color, crisp: !0 }
  ];
  return a && u.push({ t: "path", d: a, fill: zl, crisp: !0 }), u.push({ t: "group", inert: !0, items: x }), f && u.push({ t: "path", d: f, fill: Wl, inert: !0 }), n && u.push({ t: "anchors", pts: Xi(i) }), u;
}
function Ka(e, t, n) {
  var r, l;
  const o = Zi(e, t);
  if (!o) return [];
  const i = [{
    t: "image",
    href: ((l = to((r = e.image) == null ? void 0 : r.name)) == null ? void 0 : l.url) ?? "",
    x: o.left,
    y: o.top,
    w: o.right - o.left,
    h: o.bottom - o.top,
    stretch: !0,
    opacity: (100 - (e.style.transparency ?? 0)) / 100
  }];
  return n && i.push({ t: "anchors", pts: Ki(o) }), i;
}
function kn(e, t, n) {
  return ci(n.coords, e, () => Qa(e, t, n));
}
function Qa(e, t, n) {
  const { w: o, h: i, coords: r, selected: l } = n, s = !!n.hovered, c = l || s, a = e.style;
  switch (e.kind) {
    case "horizontal-line":
      return fc(t, l, o, a);
    case "vertical-line":
      return hc(t, l, i, a);
    case "cross-line":
      return uc(t, l, o, i, a);
    case "trend-line":
      return a.extendLeft || a.extendRight ? Ve(e, t, l, o, i, a, !!a.extendLeft, !!a.extendRight, r, c) : Do(e, t, l, o, i, a, r, c);
    case "horizontal-ray":
      return xc(t, l, o, a);
    case "ray":
      return Ve(e, t, l, o, i, a, a.extendLeft ?? !1, a.extendRight ?? !0, r, c);
    case "extended-line":
      return Ve(e, t, l, o, i, a, a.extendLeft ?? !0, a.extendRight ?? !0, r, c);
    case "info-line":
      return dc(e, t, l, o, i, a, r, c);
    case "trend-angle":
      return yc(e, t, l, o, i, a, r, c);
    case "arrow": {
      const f = { ...a, leftEnd: a.leftEnd ?? 0, rightEnd: a.rightEnd ?? 1 };
      return f.extendLeft || f.extendRight ? Ve(e, t, l, o, i, f, !!f.extendLeft, !!f.extendRight, r, c) : Do(e, t, l, o, i, f, r, c);
    }
    case "long-position":
      return Uo(e, t, l, "long", a, r);
    case "short-position":
      return Uo(e, t, l, "short", a, r);
    case "position-forecast":
      return Fa(e, t, l, o, a, r);
    case "parallel-channel":
      return gc(t, l, a, o, i);
    case "disjoint-channel":
      return wc(e, t, l, a, o, i, r);
    case "flat-top-bottom":
      return Mc(e, t, l, a, o, i, r);
    case "fib-retracement":
      return kc(e, t, l, o, a, r);
    case "trend-based-fib-extension":
      return Ac(e, t, l, o, a, r);
    case "fib-channel":
      return Lc(e, t, l, a, r, o, i);
    case "trend-based-fib-time":
      return Tc(e, t, l, i, a, r);
    case "fib-time-zone":
      return Cc(t, l, i, a);
    case "fib-circles":
      return Sc(e, t, l, a);
    case "fib-speed-resistance-fan":
      return Ic(e, t, l, o, i, a, r);
    case "fib-speed-resistance-arcs":
      return Ec(t, l, a);
    case "fib-spiral":
      return Bc(t, l, o, i, a);
    case "fib-wedge":
      return $c(t, l, a);
    case "pitchfan":
      return Pc(t, l, o, a);
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
      return zc(e.kind, t, l, o, a);
    case "gann-fan":
      return Dc(t, l, o, i, a);
    case "gann-box":
      return Oc(e, t, l, a, r);
    case "gann-square-fixed":
    case "gann-square":
      return Rc(e, t, l, a, r);
    case "rectangle":
      return _c(e, t, l, o, a, s);
    case "rotated-rectangle":
      return Fc(e, t, l, a);
    case "circle":
      return Nc(e, t, l, a, s);
    case "ellipse":
      return Yc(e, t, l, a, s);
    case "triangle":
      return Uc(t, l, a, s);
    case "arc":
      return Vc(t, l, a);
    case "curve":
      return Gc(t, l, a);
    case "double-curve":
      return Xc(t, l, a);
    case "sector":
      return jc(t, l, a);
    case "cyclic-lines":
      return qc(t, l, o, i, a);
    case "sine-line":
      return Zc(t, l, o, a);
    case "time-cycles":
      return Kc(t, l, o, a);
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
    case "polyline":
    case "path":
    case "brush":
    case "highlighter":
      return la(e, t, l, a, r);
    case "arrow-marker":
      return ca(t, l, a);
    case "arrow-mark-up":
      return Wo(e, t, l, a, "up");
    case "arrow-mark-down":
      return Wo(e, t, l, a, "down");
    case "flag-mark":
      return ha(t, l, a);
    case "price-label":
      return ua(e, t, l, a, r);
    case "font-icon":
      return da(e, t, l);
    case "bar-pattern":
      return ba(e, t, l, a, r);
    case "ghost-feed":
      return ga(e, t, l, a, r);
    case "price-range":
      return Ca(e, t, l, o, i, a, r);
    case "date-range":
      return Sa(e, t, l, i, a, r);
    case "date-and-price-range":
      return Ia(e, t, l, i, a, r);
    case "regression-trend":
      return Ea(e, t, l, o, a, r);
    case "anchored-vwap":
      return Ba(e, t, l, o, a, r);
    case "fixed-range-volume-profile":
      return Ra(e, t, l, r);
    case "anchored-volume-profile":
      return Da(e, t, l, r);
    case "text":
      return Ya(e, t[0], n.textSelected ?? l, s, r);
    case "pin":
      return Ua(e, t[0], l, o, r);
    case "note":
      return Va(e, t, l, a, r);
    case "comment":
      return Ga(e, t, l, a, r);
    case "price-note":
      return ja(e, t, l, a, r);
    case "signpost":
      return Xa(e, t[0], r, i, l);
    case "callout":
      return qa(e, t, l, a, r);
    case "table":
      return Za(e, t[0], l, n.tableUi ?? null);
    case "image":
      return Ka(e, t[0], l);
  }
  return [];
}
function Ja(e, t) {
  return e.map((n) => ({
    t: "group",
    inert: !0,
    items: [
      { t: "circle", cx: n.x, cy: n.y, r: 9, fill: "#fff", stroke: t, strokeWidth: 1.5 },
      // padlock: shackle arc over a filled body
      { t: "path", d: `M ${n.x - 2} ${n.y - 0.5} v -1.5 a 2 2 0 0 1 4 0 v 1.5`, fill: "none", stroke: t, strokeWidth: 1.2 },
      { t: "rect", x: n.x - 3.2, y: n.y - 0.5, w: 6.4, h: 4.6, rx: 1, fill: t }
    ]
  }));
}
function tf(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    !n || typeof n != "object" || typeof n.id != "string" || typeof n.kind != "string" || !Array.isArray(n.points) || n.points.length === 0 || !n.points.every(
      (i) => i != null && typeof i == "object" && "time" in i && "price" in i && typeof i.price == "number"
    ) || ((!n.style || typeof n.style != "object") && (n.style = { ..._n }), t.push(ef(n)));
  return t;
}
function ef(e) {
  const t = e.points, n = t.length, o = (i) => ({ ...i });
  switch (e.kind) {
    case "polyline":
      return e.closed === void 0 ? { ...e, closed: !0 } : e;
    case "fib-speed-resistance-fan": {
      const i = e.style.levels;
      if (!i) return e;
      const r = (s) => i.some((c) => c.coeff === s);
      if (r(0) && r(1)) return e;
      const l = [
        ...r(0) ? [] : [{ coeff: 0, color: "#808080", visible: !0 }],
        ...i,
        ...r(1) ? [] : [{ coeff: 1, color: "#808080", visible: !0 }]
      ];
      return { ...e, style: { ...e.style, levels: l } };
    }
    case "parallel-channel": {
      if (e.style.levels) return e;
      const i = e.style, { middleLine: r, ...l } = i, s = an.map((c) => ({
        ...c,
        color: i.color,
        ...c.coeff === 0 || c.coeff === 1 ? { width: i.width, style: i.lineStyle ?? "solid" } : {},
        ...c.coeff === 0.5 ? { visible: r !== !1 } : {}
      }));
      return { ...e, style: { ...l, levels: s } };
    }
    case "fib-wedge":
    case "pitchfan":
      if (n === 2) {
        const i = { time: t[1].time, price: 2 * t[0].price - t[1].price };
        return { ...e, points: [t[0], t[1], i] };
      }
      return e;
    case "ellipse":
      if (n === 2) {
        const i = (t[0].price + t[1].price) / 2, r = Number(t[0].time), l = Number(t[1].time), s = Number.isFinite(r) && Number.isFinite(l) ? (r + l) / 2 : Number(t[0].time);
        return {
          ...e,
          points: [
            { time: t[0].time, price: i },
            { time: t[1].time, price: i },
            { time: s, price: t[1].price }
          ]
        };
      }
      return e;
    case "price-note":
      return n === 1 ? { ...e, points: [t[0], o(t[0])] } : e;
    case "head-and-shoulders":
      return n === 5 ? { ...e, points: [o(t[0]), ...t, o(t[4])] } : e;
    case "elliott-impulse":
    case "elliott-triangle":
    case "elliott-triple-combo":
      return n === 5 ? { ...e, points: [o(t[0]), ...t] } : e;
    case "elliott-correction":
    case "elliott-double-combo":
      return n === 3 ? { ...e, points: [o(t[0]), ...t] } : e;
    case "note":
      return n === 1 ? { ...e, kind: "pin", points: [t[0]] } : e;
    case "anchored-volume-profile":
      return n > 1 ? { ...e, points: [t[0]] } : e;
    case "anchored-vwap":
      return e.style.fillBackground === void 0 ? { ...e, style: { ...e.style, fillBackground: !1 } } : e;
    // Point-MEANING migrations (11/07/2026), marked with fmt: 2 since the
    // count doesn't change and would re-migrate on every load otherwise.
    case "circle":
      if (e.fmt !== 2 && n === 2) {
        const i = Number(t[0].time), r = Number(t[1].time), s = { time: Number.isFinite(i) && Number.isFinite(r) ? (i + r) / 2 : t[0].time, price: (t[0].price + t[1].price) / 2 };
        return { ...e, fmt: 2, points: [s, o(t[1])] };
      }
      return e;
    case "arc":
      return e.fmt !== 2 && n === 3 ? { ...e, fmt: 2, points: [t[0], t[2], t[1]] } : e;
    default:
      return e;
  }
}
const jo = 3, Or = 5, nf = 2, of = 10, rf = 240, zr = 50;
function se(e, t, n) {
  return t.anchored ? [{ x: t.anchored.x * n.w, y: t.anchored.y * n.h }] : Wr(e, t.points);
}
function Dn(e, t, n, o, i, r) {
  if (t.anchored && r && r.w > 0 && r.h > 0)
    return { ...t, anchored: { x: (n[0].x + o) / r.w, y: (n[0].y + i) / r.h } };
  const l = [];
  for (const s of n) {
    const c = F(e, { x: s.x + o, y: s.y + i });
    if (!c) return null;
    l.push(c);
  }
  return lf(e, t.points, l) ? Y(t, l.map((s, c) => {
    var a;
    return { time: ((a = t.points[c]) == null ? void 0 : a.time) ?? s.time, price: s.price };
  })) : Y(t, l);
}
function lf(e, t, n) {
  if (t.length !== n.length) return !1;
  for (let o = 0; o < t.length; o++) {
    if (t[o].time === n[o].time) continue;
    const i = e.timeToBarIndex(t[o].time), r = e.timeToBarIndex(n[o].time);
    if (i == null || r == null || i !== r) return !1;
  }
  return !0;
}
function tt(e, t) {
  const n = e.timeToX(t.time), o = e.priceToY(t.price);
  return n == null || o == null ? null : { x: n, y: o };
}
function Wr(e, t) {
  const n = [];
  for (const o of t) {
    const i = tt(e, o);
    if (!i) return null;
    n.push(i);
  }
  return n;
}
function F(e, t) {
  const n = e.xToTime(t.x), o = e.yToPrice(t.y);
  return n == null || o == null ? null : { time: n, price: o };
}
function sf(e, t, n, o, i = !0) {
  const r = t.barAt(e.time);
  if (!r) return null;
  const l = i ? [r.open, r.high, r.low, r.close] : [];
  if (l.length === 0) return null;
  const s = t.priceToY(e.price);
  let c = l[0], a = 1 / 0;
  for (const f of l) {
    const h = t.priceToY(f), x = s != null && h != null ? Math.abs(h - s) : Math.abs(e.price - f);
    x < a && (a = x, c = f);
  }
  return n === "weak" && s != null && a >= zr ? null : { time: e.time, price: c };
}
function cf(e, t, n, o) {
  let i;
  try {
    i = o(e.time);
  } catch {
    return null;
  }
  const r = i == null ? void 0 : i.values.filter(Number.isFinite);
  if (!i || !(r != null && r.length)) return null;
  const l = t.priceToY(e.price);
  let s = r[0], c = 1 / 0;
  for (const a of r) {
    const f = t.priceToY(a), h = l != null && f != null ? Math.abs(f - l) : Math.abs(e.price - a);
    h < c && (c = h, s = a);
  }
  return n === "weak" && l != null && c >= zr ? null : { time: i.time, price: s };
}
function Y(e, t) {
  switch (e.kind) {
    case "horizontal-line":
    case "horizontal-ray":
    case "vertical-line":
    case "cross-line":
    case "arrow-mark-up":
    case "arrow-mark-down":
    case "price-label":
    case "flag-mark":
    case "text":
    case "pin":
    case "comment":
    case "signpost":
    case "font-icon":
    case "table":
    case "image":
    case "anchored-vwap":
      return { ...e, points: [t[0]] };
    case "price-note":
    case "note":
      return { ...e, points: [t[0], t[1]] };
    case "arrow-marker":
    case "trend-line":
    case "ray":
    case "extended-line":
    case "info-line":
    case "trend-angle":
    case "long-position":
    case "short-position":
    case "gann-fan":
    case "gann-box":
    case "gann-square-fixed":
    case "gann-square":
    case "fib-time-zone":
    case "fib-circles":
    case "fib-speed-resistance-fan":
    case "fib-speed-resistance-arcs":
    case "fib-spiral":
    case "cyclic-lines":
    case "sine-line":
    case "time-cycles":
    case "arrow":
    case "rectangle":
    case "circle":
    case "fib-retracement":
    case "price-range":
    case "date-range":
    case "date-and-price-range":
    case "position-forecast":
    case "bar-pattern":
    case "callout":
    case "regression-trend":
    case "fixed-range-volume-profile":
      return { ...e, points: [t[0], t[1]] };
    case "anchored-volume-profile":
      return { ...e, points: [t[0]] };
    case "triangle":
    case "parallel-channel":
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
    case "trend-based-fib-extension":
    case "trend-based-fib-time":
    case "sector":
    case "disjoint-channel":
    case "flat-top-bottom":
    case "fib-channel":
    case "rotated-rectangle":
    case "curve":
    case "fib-wedge":
    case "pitchfan":
    case "ellipse":
    case "arc":
      return { ...e, points: [t[0], t[1], t[2]] };
    case "double-curve":
      return { ...e, points: [t[0], t[1], t[2], t[3]] };
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
    case "polyline":
    case "path":
    case "brush":
    case "highlighter":
    case "ghost-feed":
      return { ...e, points: t };
  }
}
function Hr(e, t) {
  return Math.atan2(-(t.y - e.y), t.x - e.x) * 180 / Math.PI;
}
const af = /* @__PURE__ */ new Set([
  "abcd-pattern",
  "xabcd-pattern",
  "cypher-pattern",
  "head-and-shoulders",
  "triangle-pattern",
  "three-drives-pattern",
  "elliott-impulse",
  "elliott-correction",
  "elliott-triangle",
  "elliott-double-combo",
  "elliott-triple-combo"
]);
function On(e, t) {
  switch (e) {
    case "horizontal-line":
    case "horizontal-ray":
    case "vertical-line":
    case "cross-line":
    case "arrow-mark-up":
    case "arrow-mark-down":
    case "price-label":
    case "flag-mark":
    case "text":
    case "pin":
    case "comment":
    case "signpost":
    case "font-icon":
    case "table":
    case "image":
    case "anchored-vwap":
      return { kind: e, points: [t[0]] };
    case "price-note":
      return { kind: e, points: [t[0], t[1]] };
    case "note":
      return { kind: e, points: [t[0], t[1]] };
    case "long-position":
    case "short-position":
      return { kind: e, points: [t[0], { ...t[0] }] };
    case "parallel-channel": {
      const [n, o, i] = t, r = Number(n.time), l = Number(o.time), s = Number(i.time);
      if (Number.isFinite(r) && Number.isFinite(l) && Number.isFinite(s) && l !== r) {
        const c = (s - r) / (l - r), a = i.price - (n.price + (o.price - n.price) * c);
        return { kind: e, points: [n, o, { time: n.time, price: n.price + a }] };
      }
      return { kind: e, points: [n, o, i] };
    }
    case "arrow-marker":
    case "trend-line":
    case "ray":
    case "extended-line":
    case "info-line":
    case "trend-angle":
    case "gann-fan":
    case "gann-box":
    case "gann-square-fixed":
    case "gann-square":
    case "fib-time-zone":
    case "fib-speed-resistance-fan":
    case "fib-speed-resistance-arcs":
    case "fib-spiral":
    case "cyclic-lines":
    case "sine-line":
    case "time-cycles":
    case "arrow":
    case "rectangle":
    case "fib-retracement":
    case "price-range":
    case "date-range":
    case "date-and-price-range":
    case "position-forecast":
    case "bar-pattern":
    case "callout":
    case "regression-trend":
    case "fixed-range-volume-profile":
      return { kind: e, points: [t[0], t[1]] };
    case "anchored-volume-profile":
      return { kind: e, points: [t[0]] };
    case "circle":
      return { kind: e, points: [t[0], t[1]], fmt: 2 };
    case "arc":
      return { kind: e, points: [t[0], t[1], t[2]], fmt: 2 };
    case "fib-circles":
      return { kind: e, points: [t[0], t[1]], fmt: 2 };
    case "rotated-rectangle":
      return { kind: e, points: [t[0], t[1], t[2]], fmt: 2 };
    case "triangle":
    case "pitchfork":
    case "schiff-pitchfork":
    case "modified-schiff-pitchfork":
    case "inside-pitchfork":
    case "trend-based-fib-extension":
    case "trend-based-fib-time":
    case "sector":
    // Disjoint channel keeps the raw 3rd click (stored as clicked; the mirror
    // geometry reads only its price) — not the parallel-channel re-anchor.
    case "disjoint-channel":
    case "flat-top-bottom":
    case "fib-channel":
    case "fib-wedge":
    case "pitchfan":
    case "ellipse":
      return { kind: e, points: [t[0], t[1], t[2]] };
    case "curve": {
      const n = { time: (Number(t[0].time) + Number(t[1].time)) / 2, price: (t[0].price + t[1].price) / 2 };
      return { kind: e, points: [t[0], n, t[1]] };
    }
    case "double-curve": {
      const n = Number(t[0].time), o = Number(t[1].time), i = { time: n + (o - n) / 3, price: t[0].price + (t[1].price - t[0].price) / 3 }, r = { time: n + (o - n) * 2 / 3, price: t[0].price + (t[1].price - t[0].price) * 2 / 3 };
      return { kind: e, points: [t[0], i, r, t[1]] };
    }
    case "abcd-pattern":
    case "xabcd-pattern":
    case "cypher-pattern":
    case "head-and-shoulders":
    case "triangle-pattern":
    case "three-drives-pattern":
    case "elliott-impulse":
    case "elliott-correction":
    case "elliott-triangle":
    case "elliott-double-combo":
    case "elliott-triple-combo":
    case "polyline":
    case "path":
    case "brush":
    case "highlighter":
    case "ghost-feed":
      return { kind: e, points: t.slice() };
  }
  return null;
}
function ff(e, t, n, o, i) {
  const r = e.points[0], l = n.pipSize(), s = n.yToPrice(0), c = n.yToPrice(Math.max(1, i)), a = s != null && c != null ? Math.abs(s - c) : 0, f = Math.max(l, Math.round((a || l * 500) * 0.2 / l) * l), h = n.bars(), x = n.timeToBarIndex(r.time) ?? h.length, u = n.barIndexToTime(x), d = n.barIndexToTime(x + 1), p = u != null ? n.timeToX(u) : null, y = d != null ? n.timeToX(d) : null, m = p != null && y != null ? Math.abs(y - p) : 0, b = m > 0 ? Math.round(o / m) : 0, g = x + Math.max(3, Math.round(0.15 * b)), w = n.barIndexToTime(g) ?? r.time, M = { ...ue(t), stopLevel: f, profitLevel: f };
  return {
    ...e,
    points: [r, { time: w, price: r.price }],
    style: M
  };
}
function hf(e, t, n) {
  const o = e.points[1];
  if (!o) return e;
  const i = _(e.points[0].time), r = _(o.time);
  if (i == null || r == null) return e;
  const l = xn(t.bars(), Math.min(i, r), Math.max(i, r));
  if (l.length === 0) return e;
  const s = l[0], c = l[l.length - 1], a = t.priceToY(s.high), f = a != null ? t.yToPrice(a - 0.05 * n) ?? s.high : s.high, h = f + (c.low - s.high);
  return {
    ...e,
    points: [
      { time: s.time, price: f },
      { time: c.time, price: h }
    ],
    pattern: {
      base: s.open,
      bars: l.map((x) => [x.open, x.high, x.low, x.close])
    }
  };
}
function uf(e, t) {
  const n = t.bars(), o = t.pipSize(), i = n.length > 0 ? n.reduce((l, s) => l + (s.high - s.low), 0) / n.length : 0, r = i > 0 ? Math.max(1, Math.round(i / o)) * o : Math.abs(e.points[0].price) * 0.01 || 1;
  return {
    ...e,
    ghost: { seed: Math.floor(Math.random() * 2147483647), amplitude: r }
  };
}
function xf(e, t) {
  const n = e.points[0], o = e.points[e.points.length - 1];
  if (!n || !o) return e;
  const i = tt(t, n), r = tt(t, o);
  if (!i || !r) return e;
  const l = r.x - i.x, s = r.y - i.y, c = Math.hypot(l, s) || 1, a = -s / c * c * 0.15, f = l / c * c * 0.15, h = (x) => F(t, { x: i.x + l * x + a, y: i.y + s * x + f });
  if (e.kind === "curve") {
    const x = h(0.5);
    return x ? { ...e, points: [e.points[0], x, e.points[2]] } : e;
  }
  if (e.kind === "double-curve") {
    const x = h(0.3333333333333333), u = h(2 / 3);
    return !x || !u ? e : { ...e, points: [e.points[0], x, u, e.points[3]] };
  }
  return e;
}
function df(e, t) {
  const n = tt(t, e.points[0]), o = e.points[1] ? tt(t, e.points[1]) : null;
  return !n || !o ? e : {
    ...e,
    style: { ...e.style ?? ue("trend-angle"), angle: Hr(n, o) }
  };
}
function _r(e, t) {
  const [n, o] = e.points;
  if (!n || !o || t.isLog()) return e;
  const i = t.timeToBarIndex(n.time), r = t.timeToBarIndex(o.time);
  if (i == null || r == null) return e;
  const l = t.priceToY(n.price), s = t.priceToY(n.price + 1), c = t.barIndexToTime(i), a = t.barIndexToTime(i + 1), f = c != null ? t.timeToX(c) : null, h = a != null ? t.timeToX(a) : null;
  if (l == null || s == null || f == null || h == null || l === s) return e;
  const x = Math.abs(h - f) / Math.abs(s - l), u = o.price - n.price >= 0 ? 1 : -1;
  return { ...e, points: [n, { ...o, price: n.price + u * Math.abs(r - i) * x }] };
}
function qo(e, t, n, o, i = {}) {
  let r = On(e, t);
  return r ? ((e === "long-position" || e === "short-position") && n && (r = ff(r, e, n, o.w, o.h)), (e === "curve" || e === "double-curve") && n && (r = xf(r, n)), e === "gann-square" && n && (r = _r(r, n)), e === "bar-pattern" && n && (r = hf(r, n, Math.max(1, o.h))), e === "trend-angle" && n && (r = df(r, n)), e === "polyline" && i.closed !== void 0 && (r = { ...r, closed: i.closed }), e === "ghost-feed" && n && (r = uf(r, n)), e === "font-icon" && (r = { ...r, glyph: i.glyph }), r) : null;
}
const Fr = /* @__PURE__ */ new Set([
  "trend-line",
  "ray",
  "extended-line",
  "info-line",
  "arrow",
  "trend-angle",
  "arrow-marker",
  "circle",
  "fib-circles",
  "fib-speed-resistance-fan",
  "price-note",
  "note",
  "rotated-rectangle"
]), yf = /* @__PURE__ */ new Set(["parallel-channel", "flat-top-bottom", "disjoint-channel"]);
function qe(e, t) {
  const n = e.barIndexToTime(t), o = n == null ? null : e.timeToX(n);
  return n == null || o == null ? null : { i: t, time: n, x: o };
}
function sn(e, t) {
  const n = e.xToTime(t), o = n == null ? null : e.timeToBarIndex(n);
  return o == null ? null : qe(e, o);
}
function ye(e, t, n) {
  const o = e.timeToX(n.time), i = e.timeToX(t.time), r = e.priceToY(n.price), l = e.priceToY(t.price);
  if (o == null || i == null || r == null || l == null) return t;
  const s = i - o, c = l - r, a = Math.round(Math.atan2(s, c) / Math.PI * 4);
  if (Math.abs(a) === 2) return { time: t.time, price: n.price };
  if (a === 0 || Math.abs(a) === 4) return { time: n.time, price: t.price };
  const f = Math.hypot(s, c), h = s < 0 ? -1 : 1, x = c < 0 ? -1 : 1;
  let u = Math.max(Math.abs(c), Math.abs(s));
  u /= u * Math.SQRT2 / f;
  const d = sn(e, o + u * h);
  if (!d) return t;
  const p = e.yToPrice(r + Math.abs(d.x - o) * x);
  return p == null ? t : { time: d.time, price: p };
}
function Nr(e, t, n) {
  const o = tt(e, t), i = tt(e, n);
  if (!o || !i) return t;
  const r = o.x - i.x, l = o.y - i.y, s = Math.max(Math.abs(r), Math.abs(l)), c = sn(e, i.x + s * (r < 0 ? -1 : 1));
  if (!c) return t;
  const a = e.yToPrice(i.y + Math.abs(c.x - i.x) * (l < 0 ? -1 : 1));
  return a == null ? t : { time: c.time, price: a };
}
const zt = [4.5, 9, 11.25, 18, 22.5, 36, 45], An = (() => {
  const e = [], t = zt.length - 1;
  let n = 1, o = 0, i = 0;
  for (; i < 1e10; )
    i = zt[o] * n, e.push(Math.round(i)), e.push(Math.ceil(-i)), o === t - 1 && (n *= 10), o = (o + 1) % t;
  return e.sort((r, l) => r - l);
})();
function Yr(e, t, n) {
  let o = t.time;
  const i = e.timeToBarIndex(t.time), r = e.timeToBarIndex(n.time);
  if (i != null && r != null) {
    const c = i - r;
    if (c !== 0) {
      let a = An.length - 2;
      for (; a >= 0 && !(An[a] < c); --a) ;
      a += c > 0 ? 1 : 0, o = e.barIndexToTime(r + An[a]) ?? o;
    }
  }
  let l = t.price;
  const s = Math.round(1e6 * (t.price - n.price)) / 1e6;
  if (s !== 0) {
    const c = zt[0], a = zt[zt.length - 1];
    let f = 1;
    const h = Math.abs(s);
    for (; h < c * f || a * f < h; )
      h < c * f ? f *= 0.1 : a * f < h && (f *= 10);
    let x = a * f;
    for (let u = zt.length - 2; u >= 0 && !(zt[u] * f < h); --u) x = zt[u] * f;
    l = n.price + (s >= 0 ? x : -x);
  }
  return { time: o, price: l };
}
function Ur(e, t, n, o) {
  const i = Math.atan2(n.y - t.y, n.x - t.x) + Math.PI / 2, r = o ?? Math.hypot(n.x - t.x, n.y - t.y) / 2;
  return F(e, { x: (t.x + n.x) / 2 + Math.cos(i) * r, y: (t.y + n.y) / 2 + Math.sin(i) * r });
}
function Zo(e, t, n, o) {
  const i = t.length;
  if (i === 0) return { point: n };
  if (Fr.has(e)) return { point: ye(o, n, t[i - 1]) };
  if (yf.has(e)) return { point: i === 1 ? ye(o, n, t[0]) : n };
  if (e === "rectangle") return { point: i === 1 ? Nr(o, n, t[0]) : n };
  if (e === "gann-box") return { point: Yr(o, n, t[0]) };
  if (e === "ellipse" && i === 1) {
    const r = ye(o, n, t[0]), l = tt(o, t[0]), s = tt(o, r), c = l && s ? Ur(o, l, s) : null;
    return c ? { point: r, extra: c } : { point: r };
  }
  return { point: n };
}
function yo(e, t) {
  const n = Math.abs(e), o = Math.abs(t);
  return n < 10 && o < 10 ? { dx: e, dy: t } : n < o ? { dx: 0, dy: t } : { dx: e, dy: 0 };
}
function Ko(e, t, n) {
  return t && tt(e, t) || n;
}
function pf(e, t, n) {
  const o = e.start;
  if (e.mode.hit !== "handle") return { cursor: t };
  const i = e.mode.handleIndex, r = o.points, l = e.startScreen, s = (f) => F(n, f), c = (f, h = ye) => {
    const x = s(t);
    return f ? { cursor: x ? Ko(n, h(n, x, f), t) : t } : { cursor: t };
  }, a = (f, h) => {
    if (!h) return { cursor: t };
    const x = { x: f.x + t.x - e.startCursor.x, y: f.y + t.y - e.startCursor.y }, u = s(x);
    if (!u) return { cursor: t };
    const d = Ko(n, ye(n, u, h), x);
    return { cursor: { x: e.startCursor.x + d.x - f.x, y: e.startCursor.y + d.y - f.y } };
  };
  switch (o.kind) {
    case "circle": {
      if (i === 1) return c(r[0]);
      if (i === 0 && l[0]) {
        const f = yo(t.x - l[0].x, t.y - l[0].y);
        return { cursor: { x: l[0].x + f.dx, y: l[0].y + f.dy } };
      }
      return { cursor: t };
    }
    case "rotated-rectangle":
      return c(i === 0 ? r[1] : r[i === 1 ? 0 : 1]);
    case "parallel-channel": {
      const [f, h, x] = l;
      if (!f || !h || !x) return { cursor: t };
      const u = { x: h.x + x.x - f.x, y: h.y + x.y - f.y }, d = s(u);
      return i === 0 ? a(f, r[1]) : i === 1 ? a(h, r[0]) : i === 2 && d ? a(x, d) : i === 3 ? a(u, r[2]) : { cursor: t };
    }
    case "flat-top-bottom":
    case "disjoint-channel":
      return i === 1 ? c(r[0]) : { cursor: t };
    case "ellipse":
      return { cursor: t, drawing: i <= 1 ? Vr(e, t, n, !0) : void 0 };
    case "rectangle": {
      if (l.length !== 2) return { cursor: t };
      const f = at(l[0], l[1]);
      if (i < 4) {
        const h = s(f[(i + 2) % 4]);
        return h ? c(h, Nr) : { cursor: t };
      }
      return { cursor: t, drawing: bf(e, t, n) };
    }
    case "gann-box": {
      if (l.length !== 2 || i >= 4) return { cursor: t };
      const f = s(at(l[0], l[1])[(i + 2) % 4]);
      return f ? c(f, Yr) : { cursor: t };
    }
    case "gann-square":
      return { cursor: t, drawing: i <= 1 ? mf(e, t, n) : void 0 };
  }
  return Fr.has(o.kind) && i <= 1 && r.length >= 2 ? c(r[i === 0 ? 1 : 0]) : { cursor: t };
}
function Vr(e, t, n, o, i = (r) => r) {
  const r = e.start;
  if (r.kind !== "ellipse" || e.mode.hit !== "handle") return null;
  const l = e.mode.handleIndex, [s, c, a] = e.startScreen;
  if (!s || !c || !a || l > 1) return null;
  const f = F(n, t);
  if (!f) return null;
  const h = r.points[l === 0 ? 1 : 0], x = o ? ye(n, f, h) : i(f), u = [...r.points];
  u[l] = x;
  const d = tt(n, u[0]), p = tt(n, u[1]);
  if (!d || !p) return null;
  const y = c.x - s.x, m = c.y - s.y, b = Math.hypot(y, m) || 1, g = Math.abs(((a.x - s.x) * m - (a.y - s.y) * y) / b), w = Ur(n, d, p, o ? void 0 : g);
  if (!w) return null;
  if (u[2] = w, o && n.timeToBarIndex(u[0].time) === n.timeToBarIndex(u[1].time)) {
    const M = u[l], v = u[l === 0 ? 1 : 0], k = tt(n, M), A = tt(n, v), L = n.timeToX(M.time), S = n.timeToX(w.time);
    if (k && A && L != null && S != null) {
      const T = 2 * Math.abs(L - S) * (v.price > M.price ? 1 : -1), B = n.yToPrice(A.y + T);
      B != null && (u[l] = { time: M.time, price: B });
    }
  }
  return Y(r, u);
}
function mf(e, t, n) {
  const o = e.start;
  if (e.mode.hit !== "handle") return null;
  const i = e.mode.handleIndex, [r, l] = o.points, s = n.timeToBarIndex(r.time), c = n.timeToBarIndex(l.time), a = F(n, t);
  if (!a || s == null || c == null || s === c) return null;
  const f = Math.abs(l.price - r.price) / Math.abs(c - s), h = i === 0 ? l : r, x = n.timeToBarIndex(a.time), u = n.timeToBarIndex(h.time);
  if (x == null || u == null) return null;
  const d = [...o.points];
  return d[i] = { time: a.time, price: h.price + (a.price - h.price > 0 ? 1 : -1) * Math.abs(x - u) * f }, Y(o, d);
}
function bf(e, t, n) {
  const o = e.start;
  if (e.mode.hit !== "handle") return null;
  const [i, , r] = at(e.startScreen[0], e.startScreen[1]);
  let { x: l, y: s } = i, { x: c, y: a } = r;
  const f = e.mode.handleIndex;
  if (f === 5 || f === 7) {
    const u = f === 5 ? t.x - c : l - t.x;
    f === 5 ? c += u : l -= u, s -= u / 2, a += u / 2;
  } else {
    const u = f === 4 ? s - t.y : t.y - a, d = sn(n, l), p = sn(n, c);
    if (!d || !p) return null;
    const y = qe(n, p.i + 1), m = y ? y.x - p.x : 0;
    if (m <= 0) return null;
    const b = Math.round(u / m), g = qe(n, d.i - b), w = qe(n, p.i + b);
    if (!g || !w) return null;
    const M = w.x - p.x;
    l = g.x, c = w.x, f === 4 ? s -= M : a += M;
  }
  const h = F(n, { x: l, y: s }), x = F(n, { x: c, y: a });
  return !h || !x ? null : Y(o, [h, x]);
}
function gf(e, t, n, o) {
  const i = e.start;
  if (i.kind !== "long-position" && i.kind !== "short-position" || e.mode.hit !== "handle") return null;
  const r = e.mode.handleIndex, [l, s] = i.points, c = n.pipSize(), a = i.kind === "long-position" ? 1 : -1, { stop: f, profit: h } = xi(i, c);
  if (r === 0) {
    const u = F(n, t);
    if (!u) return null;
    const d = o(u);
    return Y(i, [d, { time: s.time, price: d.price }]);
  }
  if (r === 1) {
    const u = n.xToTime(t.x);
    return u == null ? null : Y(i, [l, { time: u, price: l.price }]);
  }
  const x = n.yToPrice(t.y);
  if (x == null) return null;
  if (r === 2) {
    const u = Math.max(c, (l.price - x) * a);
    return { ...i, style: { ...i.style, stopLevel: u, profitLevel: h } };
  }
  if (r === 3) {
    const u = Math.max(c, (x - l.price) * a);
    return { ...i, style: { ...i.style, profitLevel: u, stopLevel: f } };
  }
  return null;
}
function wf(e, t, n) {
  const o = e.start;
  if (o.kind !== "parallel-channel" || e.mode.hit !== "handle") return null;
  const [i, r, l] = e.startScreen;
  if (!i || !r || !l) return null;
  const s = e.mode.handleIndex, c = t.x - e.startCursor.x, a = t.y - e.startCursor.y, f = (x) => F(n, x), h = o.points;
  if (s === 0 || s === 2) {
    const x = f({ x: i.x + c, y: i.y + a }), u = f({ x: l.x + c, y: l.y + a });
    return !x || !u ? null : Y(o, [x, h[1], u]);
  }
  if (s === 1 || s === 3) {
    const x = f({ x: r.x + c, y: r.y + a });
    return x ? Y(o, [h[0], x, h[2]]) : null;
  }
  if (s === 4) {
    const x = f({ x: l.x, y: l.y + a });
    return x ? Y(o, [h[0], h[1], x]) : null;
  }
  if (s === 5) {
    const x = f({ x: i.x, y: i.y + a }), u = f({ x: r.x, y: r.y + a }), d = f({ x: l.x, y: l.y + a });
    return !x || !u || !d ? null : Y(o, [x, u, d]);
  }
  return null;
}
function Mf(e, t, n, o) {
  const i = e.start;
  if (i.kind !== "disjoint-channel" || e.mode.hit !== "handle") return null;
  const r = e.mode.handleIndex, l = i.points;
  if (r === 0 || r === 1) {
    const c = F(n, t);
    if (!c) return null;
    const a = l.slice();
    return a[r] = o(c), Y(i, a);
  }
  const s = n.yToPrice(t.y);
  if (s == null) return null;
  if (r === 2)
    return Y(i, [l[0], l[1], { time: l[2].time, price: s }]);
  if (r === 3) {
    const c = l[2].price + l[1].price - s;
    return Y(i, [{ time: l[0].time, price: c }, l[1], l[2]]);
  }
  return null;
}
function vf(e, t, n, o) {
  const i = e.start;
  if (i.kind !== "rotated-rectangle" || e.mode.hit !== "handle") return null;
  const r = e.mode.handleIndex, l = F(n, t);
  if (!l) return null;
  const s = i.points.slice();
  if (r >= 2)
    return s[2] = l, Y(i, s);
  const [c, a, f] = e.startScreen, h = a.x - c.x, x = a.y - c.y, u = Math.hypot(h, x) || 1, d = Math.abs(((f.x - c.x) * x - (f.y - c.y) * h) / u), p = o(l);
  s[r] = p;
  const y = r === 0 ? tt(n, p) : c, m = r === 1 ? tt(n, p) : a;
  if (!y || !m) return null;
  const b = Math.hypot(m.x - y.x, m.y - y.y) || 1, g = F(n, { x: y.x + (m.y - y.y) / b * d, y: y.y - (m.x - y.x) / b * d });
  return g ? (s[2] = g, Y(i, s)) : null;
}
function kf(e, t, n, o, i = !1) {
  return Af(n, e.start, Lf(e, t, n, o, i));
}
function Af(e, t, n) {
  if (!n || n.points.length !== t.points.length) return n;
  let o = !1;
  const i = n.points.map((r, l) => {
    const s = t.points[l];
    if (r.time === s.time) return r;
    const c = e.timeToBarIndex(s.time);
    return c == null || c !== e.timeToBarIndex(r.time) ? r : (o = !0, { time: s.time, price: r.price });
  });
  return o ? { ...n, points: i } : n;
}
function Lf(e, t, n, o, i) {
  var f, h;
  const r = Tn(e.start.kind);
  if (i && e.mode.hit === "handle") {
    const x = pf(e, t, n);
    if (x.drawing !== void 0) return x.drawing;
    t = x.cursor;
  }
  if (i && e.mode.hit === "body") {
    const x = yo(t.x - e.startCursor.x, t.y - e.startCursor.y);
    t = { x: e.startCursor.x + x.dx, y: e.startCursor.y + x.dy };
  }
  if (e.mode.hit === "handle")
    switch (e.start.kind) {
      case "long-position":
      case "short-position":
        return gf(e, t, n, o);
      case "parallel-channel":
        return wf(e, t, n);
      case "table":
        return Tf(e, t, n);
      case "signpost": {
        const x = ((f = e.pane) == null ? void 0 : f.h) ?? 0, u = Po(e.start, n, x, t.y);
        return u == null ? null : { ...e.start, style: { ...e.start.style, signpostPosition: u } };
      }
      // Text: anchor 1 = the wrap width (min 100), from the point.
      case "text": {
        if (e.mode.handleIndex !== 1) break;
        const x = e.start.style.fontSize ?? 14;
        return { ...e.start, style: { ...e.start.style, wordWrapWidth: Math.max(100, t.x - e.startScreen[0].x - Math.floor(x / 6)) } };
      }
      // Callout: anchor 1 = the wrap width (min 100) with the box's left
      // edge kept; the balloon centre follows.
      case "callout": {
        if (e.mode.handleIndex !== 1) break;
        const x = e.start.style, u = x.wordWrapWidth ?? 200, d = e.startScreen[1].x - u / 2 - 10, p = Math.max(100, t.x - d - 10), y = F(n, { x: d + p / 2 + 10, y: e.startScreen[1].y });
        return y ? { ...Y(e.start, [e.start.points[0], y]), style: { ...x, wordWrapWidth: p } } : null;
      }
      case "image":
        return Cf(e, t, n);
      // Anchored pin (Anchor drawing): its one anchor moves the fixed pane
      // position like a body move (a fixed drawing takes no point change;
      // the pin has a single point).
      case "pin":
        if (e.start.anchored) return Dn(n, e.start, e.startScreen, t.x - e.startCursor.x, t.y - e.startCursor.y, e.pane);
        break;
      case "polyline": {
        const x = e.mode.handleIndex, u = e.startScreen.length;
        if (u > 2 && (x === 0 || x === u - 1)) {
          const d = e.startScreen[x === 0 ? u - 1 : 0];
          if (Math.hypot(t.x - d.x, t.y - d.y) < Or) {
            const p = F(n, t);
            if (!p) return null;
            const y = e.start.points.slice();
            return y[x] = o(p), { ...Y(e.start, y), closed: !0 };
          }
        }
        break;
      }
      case "disjoint-channel":
        return Mf(e, t, n, o);
      // Ellipse: moving an end rebuilds the minor-axis point at the radius
      // the ellipse had when the drag started (Shift: see ./shift).
      case "ellipse":
        if (e.mode.handleIndex <= 1) return Vr(e, t, n, !1, o);
        break;
      case "rotated-rectangle":
        if (e.start.fmt === 2) return vf(e, t, n, o);
        break;
      // The h-line anchor is a vertical resize (price only), the v-line
      // anchor a horizontal resize (time only).
      case "horizontal-line": {
        const x = F(n, t);
        return x ? Y(e.start, [{ time: e.start.points[0].time, price: o(x).price }]) : null;
      }
      case "vertical-line": {
        const x = F(n, t);
        return x ? Y(e.start, [{ time: o(x).time, price: e.start.points[0].price }]) : null;
      }
    }
  if (e.mode.hit === "body" && e.start.kind === "signpost") {
    const x = t.x - e.startCursor.x, u = t.y - e.startCursor.y, d = F(n, { x: e.startScreen[0].x + x, y: e.startScreen[0].y }), p = ((h = e.pane) == null ? void 0 : h.h) ?? 0, y = eo(e.start, e.startScreen[0], n, p);
    if (!d) return null;
    const m = Y(e.start, [{ time: d.time, price: e.start.points[0].price }]), b = Po(m, n, p, y.anchor.y + u);
    return b == null ? m : { ...m, style: { ...m.style, signpostPosition: b } };
  }
  if (e.mode.hit === "body")
    return Dn(n, e.start, e.startScreen, t.x - e.startCursor.x, t.y - e.startCursor.y, e.pane);
  if (e.start.kind === "rectangle" && e.mode.handleIndex >= 4 && e.startScreen.length === 2) {
    const [x, , u] = at(e.startScreen[0], e.startScreen[1]);
    let { x: d, y: p } = x, { x: y, y: m } = u;
    switch (e.mode.handleIndex) {
      case 4:
        p = t.y;
        break;
      case 5:
        y = t.x;
        break;
      case 6:
        m = t.y;
        break;
      case 7:
        d = t.x;
        break;
    }
    const b = F(n, { x: d, y: p }), g = F(n, { x: y, y: m });
    return !b || !g ? null : Y(e.start, [b, g]);
  }
  if (r != null && r.isBbox && e.startScreen.length === 2 && e.mode.handleIndex < 4) {
    const u = at(e.startScreen[0], e.startScreen[1])[(e.mode.handleIndex + 2) % 4], d = F(n, t), p = F(n, u);
    return !d || !p ? null : Y(e.start, [o(d), p]);
  }
  const l = F(n, t);
  if (!l) return null;
  const s = e.mode.handleIndex, c = e.start.points.slice();
  if (s < 0 || s >= c.length) return null;
  c[s] = o(l);
  const a = Y(e.start, c);
  if (a.kind === "trend-angle" && e.startScreen.length === 2 && s <= 1) {
    const x = s === 0 ? t : e.startScreen[0], u = s === 1 ? t : e.startScreen[1];
    return { ...a, style: { ...a.style, angle: Hr(x, u) } };
  }
  return a;
}
function Gr(e, t) {
  const n = e.xToTime(t);
  if (n == null) return null;
  const o = e.timeToX(n);
  if (o == null || o <= t + 1e-6) return n;
  const i = e.timeToBarIndex(n);
  return i == null ? n : e.barIndexToTime(i - 1) ?? n;
}
function Tf(e, t, n) {
  if (e.mode.hit !== "handle") return null;
  const o = e.start, i = o.style, r = e.mode.handleIndex, l = e.startScreen[0], s = i.fontSize ?? 14, c = ze(i), { heights: a, mins: f } = Gi(i), h = _l(s), x = c.map(() => h), u = (E) => E.reduce((R, U) => R + U, 0), d = u(c), p = u(a), y = Fi(r);
  if (y) {
    const E = {};
    if (y.col != null) {
      const R = l.x + u(c.slice(0, y.col));
      E.tableColWidths = c.map((U, X) => X === y.col ? Math.max(h, t.x - R) : U);
    }
    if (y.row != null) {
      const R = l.y + u(a.slice(0, y.row));
      E.tableRowHeights = a.map((U, X) => X === y.row ? Math.max(f[X], t.y - R) : U);
    }
    return { ...o, style: { ...i, ...E } };
  }
  if (r > 3) return null;
  const m = r === 0 || r === 1, b = r === 0 || r === 2, g = { x: l.x + (m ? 0 : d), y: l.y + (b ? 0 : p) }, w = { x: g.x + (m ? d : -d), y: g.y + (b ? p : -p) }, M = h * c.length, v = u(f);
  let k = m ? Math.min(t.x, w.x - M) : Math.max(t.x, w.x + M);
  const A = b ? Math.min(t.y, w.y - v) : Math.max(t.y, w.y + v);
  let L = o.points[0].time;
  const S = o.anchored && e.pane && e.pane.w > 0 && e.pane.h > 0 ? e.pane : null;
  if (m && !S) {
    const E = Gr(n, k), R = E == null ? null : n.timeToX(E);
    if (E == null || R == null) return null;
    L = E, k = R;
  }
  let T = o.points[0].price;
  if (b && !S) {
    const E = n.yToPrice(A);
    if (E == null) return null;
    T = E;
  }
  const B = g.x - k, W = g.y - A, H = In(c, x, m ? d + B : d - B);
  m && (H[H.length - 1] += Math.round(l.x + d) - k - u(H));
  const N = In(a, f, b ? p + W : p - W), $ = Ui(s);
  if (S) {
    const E = m ? k : l.x, R = b ? A : l.y;
    return {
      ...o,
      anchored: { x: E / S.w, y: R / S.h },
      style: { ...i, tableColWidths: H.map((U) => Math.max(U, h)), tableRowHeights: N.map((U) => Math.max(U, $)) }
    };
  }
  return {
    ...o,
    points: [{ time: L, price: T }],
    style: { ...i, tableColWidths: H.map((E) => Math.max(E, h)), tableRowHeights: N.map((E) => Math.max(E, $)) }
  };
}
function Cf(e, t, n) {
  const o = e.start, i = o.image, r = to(i == null ? void 0 : i.name);
  if (!i || !r || e.mode.hit !== "handle" || e.mode.handleIndex > 3) return null;
  const [l, s] = Kl[e.mode.handleIndex], c = { x: e.startScreen[0].x + (i.dx ?? 0), y: e.startScreen[0].y }, a = { x: c.x - l * i.cssWidth / 2, y: c.y - s * i.cssHeight / 2 }, f = Math.max(Math.abs(a.x - t.x) / r.width, Math.abs(a.y - t.y) / r.height), h = Math.round(r.width * f), x = Math.round(r.height * f), u = { x: a.x + l * h / 2, y: a.y + s * x / 2 }, d = F(n, u);
  if (!d) return null;
  const p = n.timeToX(d.time);
  return { ...o, points: [d], image: { ...i, cssWidth: h, cssHeight: x, dx: p == null ? 0 : u.x - p } };
}
function Sf(e, t) {
  if (t.length < 2) return "grab";
  let n = 0, o = 0;
  for (const s of t)
    n += s.x, o += s.y;
  n /= t.length, o /= t.length;
  const i = e.x - n, r = e.y - o;
  if (Math.hypot(i, r) < 1) return "grab";
  const l = (Math.atan2(r, i) * 180 / Math.PI + 360) % 180;
  return l < 22.5 || l >= 157.5 ? "ew-resize" : l < 67.5 ? "nwse-resize" : l < 112.5 ? "ns-resize" : "nesw-resize";
}
const If = /* @__PURE__ */ new Set(["text", "pin", "table"]);
function Ef(e) {
  return If.has(e);
}
function Bf(e, t, n) {
  if (!Ef(e.kind) || n.w <= 0 || n.h <= 0) return null;
  if (!e.anchored) {
    const a = tt(t, e.points[0]);
    return a ? { ...e, anchored: { x: a.x / n.w, y: a.y / n.h } } : null;
  }
  const o = e.anchored.x * n.w, i = e.anchored.y * n.h, r = Gr(t, o), l = t.yToPrice(i);
  if (r == null || l == null) return null;
  const { anchored: s, ...c } = e;
  return Y(c, [{ time: r, price: l }]);
}
const $f = 1;
function Pf(e, t, n, o = () => [], i = () => ({ timeZone: "UTC", intraday: !0 }), r = () => null) {
  return {
    priceToY: (l) => t.priceToCoordinate(l),
    yToPrice: (l) => t.coordinateToPrice(l),
    isLog: () => t.priceScale().options().mode === $f,
    // timeToCoordinate / coordinateToTime only map within the loaded data range;
    // off-data x (the empty space to the RIGHT of the last bar — i.e. the
    // future, where drawings should be anchorable too) returns null. We fall
    // back to the logical-index axis, which extends infinitely, and extrapolate
    // a synthetic time off the last bar using the bar interval. Both directions
    // share the same anchor + interval so a future point round-trips (place →
    // project) to the same pixel. With the host's future axis a future time
    // sits on the future bar that holds it and an x gives the open time of its
    // nearest future bar.
    timeToX: (l) => {
      const s = e.timeScale().timeToCoordinate(l);
      if (s != null) return s;
      const c = n();
      if (c.length === 0) return null;
      const a = ot(l);
      if (a == null) return null;
      const f = zn(c, a, r());
      return f == null ? null : Xr(e, f);
    },
    xToTime: (l) => {
      const s = e.timeScale().coordinateToTime(l);
      if (s != null) return s;
      const c = n();
      if (c.length === 0) return null;
      const a = e.timeScale().coordinateToLogical(l), f = ot(c[c.length - 1].time);
      if (a == null || f == null) return null;
      const h = r();
      if (h && a > c.length - 1) {
        const d = Math.round(a - (c.length - 1));
        if (d <= 0) return c[c.length - 1].time;
        const p = h.time(d, f);
        if (p != null) return p;
      }
      const x = ot(c[0].time);
      if (h != null && h.pastTime && x != null && a < 0) {
        const d = Math.round(-a);
        if (d <= 0) return c[0].time;
        const p = h.pastTime(d, x);
        if (p != null) return p;
      }
      const u = cn(c);
      return u <= 0 ? null : a > c.length - 1 ? f + Math.max(1, Math.round(a - (c.length - 1))) * u : Math.round(f + (a - (c.length - 1)) * u);
    },
    barAt: (l) => Df(n(), l),
    timeToBarIndex: (l) => {
      const s = n();
      if (s.length === 0) return null;
      const c = ot(l);
      if (c == null) return null;
      const a = zn(s, c, r());
      return a == null ? null : Math.round(a);
    },
    barIndexToTime: (l) => {
      const s = n();
      if (s.length === 0) return null;
      if (l >= 0 && l < s.length) return s[l].time;
      const c = s.length - 1, a = ot(s[c].time);
      if (a == null) return null;
      const f = r();
      if (f && l > c) {
        const u = f.time(l - c, a);
        if (u != null) return u;
      }
      const h = ot(s[0].time);
      if (f != null && f.pastTime && h != null && l < 0) {
        const u = f.pastTime(-l, h);
        if (u != null) return u;
      }
      const x = cn(s);
      return Math.round(a + (l - c) * x);
    },
    bars: n,
    visibleTimeRange: () => {
      const l = e.timeScale().getVisibleRange();
      if (!l) return null;
      const s = ot(l.from), c = ot(l.to);
      return s == null || c == null ? null : { from: s, to: c };
    },
    indicatorValuesAt: (l) => o(ot(l)),
    pipSize: () => {
      const l = t.options().priceFormat;
      return l && typeof l.minMove == "number" && l.minMove > 0 ? l.minMove : 0.01;
    },
    addPriceLine: (l) => t.createPriceLine(l),
    removePriceLine: (l) => t.removePriceLine(l),
    zoomToScreenRect: (l, s, c, a) => {
      const f = e.timeScale(), h = f.coordinateToLogical(Math.min(l, s)), x = f.coordinateToLogical(Math.max(l, s));
      h != null && x != null && x > h && f.setVisibleLogicalRange({ from: h, to: x });
      const u = t.coordinateToPrice(c), d = t.coordinateToPrice(a);
      if (u != null && d != null) {
        const p = Math.min(u, d), y = Math.max(u, d);
        if (y > p) {
          const m = t.priceScale();
          m.setAutoScale(!1), m.setVisibleRange({ from: p, to: y });
        }
      }
    },
    formatTime: (l) => {
      const s = e.options().localization.timeFormatter;
      if (s) return s(l);
      const c = ot(l);
      if (c == null) return String(l);
      const a = e.options(), f = new Date(c * 1e3), h = new Intl.DateTimeFormat(a.localization.locale, { month: "short", timeZone: "UTC" }).format(f), x = `${f.getUTCDate()} ${h} '${String(f.getUTCFullYear() % 100).padStart(2, "0")}`;
      if (!a.timeScale.timeVisible) return x;
      const u = (p) => String(p).padStart(2, "0"), d = `${u(f.getUTCHours())}:${u(f.getUTCMinutes())}${a.timeScale.secondsVisible ? `:${u(f.getUTCSeconds())}` : ""}`;
      return `${x}   ${d}`;
    },
    timeInfo: () => i(),
    timeAxis: () => {
      const l = e.options().layout;
      return { height: e.timeScale().height(), width: e.timeScale().width(), fontSize: l.fontSize, fontFamily: l.fontFamily };
    }
  };
}
function ot(e) {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isFinite(t) ? t / 1e3 : null;
  }
  return typeof e == "object" && e !== null && "year" in e ? Date.UTC(e.year, e.month - 1, e.day) / 1e3 : null;
}
function cn(e) {
  if (e.length < 2) return 86400;
  const t = [];
  for (let n = Math.max(1, e.length - 50); n < e.length; n++) {
    const o = ot(e[n - 1].time), i = ot(e[n].time);
    o != null && i != null && i > o && t.push(i - o);
  }
  return t.length === 0 ? 86400 : (t.sort((n, o) => n - o), t[Math.floor(t.length / 2)]);
}
function zn(e, t, n) {
  const o = e.length, i = ot(e[0].time), r = ot(e[o - 1].time);
  if (i == null || r == null) return null;
  const l = (n == null ? void 0 : n.timeKey) ?? ((c) => c), s = l(t);
  if (s >= l(r)) {
    if (n) return o - 1 + n.slots(t, r);
    if (t <= r) return o - 1;
    const c = cn(e);
    return c > 0 ? o - 1 + Math.floor((t - r) / c) : null;
  }
  if (s < l(i)) {
    if (n != null && n.pastSlots) return -n.pastSlots(t, i);
    const c = cn(e);
    return c > 0 ? (t - i) / c : null;
  }
  return Rf(e, s, l);
}
function Rf(e, t, n) {
  let o = 0, i = e.length - 1;
  for (; o < i; ) {
    const r = o + i + 1 >> 1, l = ot(e[r].time);
    l != null && n(l) <= t ? o = r : i = r - 1;
  }
  return o;
}
function Xr(e, t) {
  const n = e.timeScale(), o = Math.floor(t), i = n.logicalToCoordinate(o);
  if (i == null) return null;
  const r = t - o;
  if (r === 0) return i;
  const l = n.logicalToCoordinate(o + 1);
  return l == null ? i : i + r * (l - i);
}
function lh(e, t, n, o) {
  if (n.length === 0) return null;
  const i = zn(n, t, o);
  return i == null ? null : Xr(e, i);
}
function Df(e, t) {
  if (e.length === 0) return null;
  const n = ot(t);
  if (n == null) return e[0];
  let o = e[0], i = 1 / 0;
  for (const r of e) {
    const l = ot(r.time);
    if (l == null) continue;
    const s = Math.abs(l - n);
    s < i && (o = r, i = s);
  }
  return o;
}
const Qo = "#1e53e5";
function Of(e, t, n) {
  const o = { clips: /* @__PURE__ */ new Map(), grads: /* @__PURE__ */ new Map() };
  for (const i of t) Wn(e, i, n, o);
}
function Wn(e, t, n, o) {
  switch (t.t) {
    case "clip": {
      const l = t.polys;
      o.clips.set(t.name, (s) => {
        const a = new Path2D();
        a.rect(-1e5, -1e5, 2 * 1e5, 2 * 1e5);
        for (const f of l)
          if (f.length) {
            a.moveTo(f[0].x, f[0].y);
            for (let h = 1; h < f.length; h++) a.lineTo(f[h].x, f[h].y);
            a.closePath();
          }
        s.clip(a, "evenodd");
      });
      return;
    }
    case "clipRect": {
      const { x: l, y: s, w: c, h: a } = t;
      o.clips.set(t.name, (f) => {
        const h = new Path2D();
        h.rect(l, s, c, a), f.clip(h);
      });
      return;
    }
    case "radialGradient": {
      const l = e.createRadialGradient(t.cx, t.cy, 0, t.cx, t.cy, t.r);
      for (const s of t.stops) l.addColorStop(s.offset, qr(s.color, s.opacity));
      o.grads.set(t.name, l);
      return;
    }
    case "hit":
    case "hitPath":
      return;
    case "anchors":
      Yf(e, t.pts, t.squares, n.anchors);
      return;
  }
  const i = "clip" in t && t.clip ? o.clips.get(t.clip) : void 0, r = !!i || t.t === "group" || "transform" in t && !!t.transform;
  switch (r && e.save(), i && i(e), t.t) {
    case "line": {
      const l = new Path2D();
      l.moveTo(t.a.x, t.a.y), l.lineTo(t.b.x, t.b.y), ce(e, l, t, o, !1);
      break;
    }
    case "polyline":
    case "polygon": {
      const l = new Path2D();
      t.pts.forEach((s, c) => c === 0 ? l.moveTo(s.x, s.y) : l.lineTo(s.x, s.y)), t.t === "polygon" && t.pts.length && l.closePath(), ce(e, l, t, o, !0);
      break;
    }
    case "path": {
      t.transform && Ln(e, t.transform), ce(e, new Path2D(t.d), t, o, !0);
      break;
    }
    case "rect": {
      if (t.w < 0 || t.h < 0) break;
      const l = new Path2D(), s = Math.min(t.rx ?? t.ry ?? 0, t.w / 2), c = Math.min(t.ry ?? t.rx ?? 0, t.h / 2);
      s > 0 || c > 0 ? Hn(l, t.x, t.y, t.w, t.h, s, c) : l.rect(t.x, t.y, t.w, t.h), ce(e, l, t, o, !0);
      break;
    }
    case "circle": {
      if (t.r <= 0) break;
      const l = new Path2D();
      l.arc(t.cx, t.cy, t.r, 0, Math.PI * 2), ce(e, l, t, o, !0);
      break;
    }
    case "ellipse": {
      if (t.transform && Ln(e, t.transform), t.rx <= 0 || t.ry <= 0) break;
      const l = new Path2D();
      l.ellipse(t.cx, t.cy, t.rx, t.ry, 0, 0, Math.PI * 2), ce(e, l, t, o, !0);
      break;
    }
    case "text":
      Hf(e, t, n);
      break;
    case "image":
      Ff(e, t, n);
      break;
    case "glyph":
      Nf(e, t, n);
      break;
    case "group": {
      if (t.transform && Ln(e, t.transform), t.opacity != null && t.opacity < 1) {
        const l = zf(e);
        if (l) {
          for (const s of t.items) Wn(l, s, n, o);
          e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha *= t.opacity, e.drawImage(l.canvas, 0, 0), e.restore();
          break;
        }
        e.globalAlpha *= t.opacity;
      }
      for (const l of t.items) Wn(e, l, n, o);
      break;
    }
  }
  r && e.restore();
}
function zf(e) {
  const t = e.canvas.width, n = e.canvas.height;
  if (!t || !n) return null;
  const o = document.createElement("canvas");
  o.width = t, o.height = n;
  const i = o.getContext("2d");
  return i ? (i.setTransform(e.getTransform()), i) : null;
}
function ce(e, t, n, o, i) {
  const r = n.fillRef ? o.grads.get(n.fillRef) ?? null : i ? n.fill ?? "#000000" : null, l = n.stroke, s = n.shadow;
  if (r && r !== "none" && r !== "transparent" && (e.save(), s && Jo(e, s), e.globalAlpha *= n.fillOpacity ?? 1, e.fillStyle = r, e.fill(t, n.fillRule === "evenodd" ? "evenodd" : "nonzero"), e.restore()), l && l !== "none" && l !== "transparent") {
    const c = n.strokeWidth ?? 1;
    if (c <= 0) return;
    e.save(), s && (!r || r === "none" || r === "transparent") && Jo(e, s), e.globalAlpha *= n.strokeOpacity ?? 1, e.strokeStyle = l, e.lineWidth = c, e.lineCap = n.cap ?? "butt", e.lineJoin = n.join ?? "miter", e.setLineDash(Wf(n.dash)), e.stroke(t), e.restore();
  }
}
function Jo(e, t) {
  e.shadowOffsetX = t.dx, e.shadowOffsetY = t.dy, e.shadowBlur = t.blur, e.shadowColor = t.color;
}
function Wf(e) {
  if (!e || e === "none") return [];
  const t = e.split(/[\s,]+/).map(Number).filter((n) => Number.isFinite(n) && n >= 0);
  return !t.length || t.every((n) => n === 0) ? [] : t.length % 2 ? [...t, ...t] : t;
}
function Hn(e, t, n, o, i, r, l) {
  e.moveTo(t + r, n), e.lineTo(t + o - r, n), e.ellipse(t + o - r, n + l, r, l, 0, -Math.PI / 2, 0), e.lineTo(t + o, n + i - l), e.ellipse(t + o - r, n + i - l, r, l, 0, 0, Math.PI / 2), e.lineTo(t + r, n + i), e.ellipse(t + r, n + i - l, r, l, 0, Math.PI / 2, Math.PI), e.lineTo(t, n + l), e.ellipse(t + r, n + l, r, l, 0, Math.PI, 3 * Math.PI / 2), e.closePath();
}
function Ln(e, t) {
  const n = /(rotate|translate|scale|matrix)\s*\(([^)]*)\)/g;
  let o;
  for (; o = n.exec(t); ) {
    const i = o[2].split(/[\s,]+/).filter(Boolean).map(Number);
    switch (o[1]) {
      case "rotate": {
        const r = (i[0] ?? 0) * Math.PI / 180;
        i.length >= 3 ? (e.translate(i[1], i[2]), e.rotate(r), e.translate(-i[1], -i[2])) : e.rotate(r);
        break;
      }
      case "translate":
        e.translate(i[0] ?? 0, i[1] ?? 0);
        break;
      case "scale":
        e.scale(i[0] ?? 1, i[1] ?? i[0] ?? 1);
        break;
      case "matrix":
        e.transform(i[0], i[1], i[2], i[3], i[4], i[5]);
        break;
    }
  }
}
function Hf(e, t, n) {
  const o = t.pre ? t.text : t.text.replace(/\s+/g, " ").trim();
  if (!o) return;
  e.save(), t.opacity != null && (e.globalAlpha *= t.opacity);
  const i = t.weight === "bold" ? 700 : t.weight ?? 400;
  e.font = `${t.fontStyle === "italic" ? "italic " : ""}${i} ${t.size}px ${t.family ?? n.fontFamily}`, e.textAlign = t.anchor === "middle" ? "center" : t.anchor === "end" ? "right" : "left";
  let r = t.y;
  t.baseline === "central" ? (e.textBaseline = "alphabetic", r += _f(e)) : e.textBaseline = t.baseline === "middle" ? "middle" : t.baseline === "hanging" ? "hanging" : "alphabetic", e.fillStyle = t.fill ?? "#000000", e.fillText(o, t.x, r), e.restore();
}
const ti = /* @__PURE__ */ new Map();
function _f(e) {
  let t = ti.get(e.font);
  if (t == null) {
    const n = e.measureText("H");
    t = (n.fontBoundingBoxAscent - n.fontBoundingBoxDescent) / 2, ti.set(e.font, t);
  }
  return t;
}
const ei = /* @__PURE__ */ new Map();
function jr(e, t) {
  let n = ei.get(e);
  return n || (n = new Image(), n.onload = () => {
    var o;
    return (o = t.onAsyncLoad) == null ? void 0 : o.call(t);
  }, n.src = e, ei.set(e, n)), n.complete && n.naturalWidth > 0 ? n : null;
}
function Ff(e, t, n) {
  if (!t.href) return;
  const o = jr(t.href, n);
  if (o) {
    if (e.save(), t.opacity != null && (e.globalAlpha *= t.opacity), t.stretch) e.drawImage(o, t.x, t.y, t.w, t.h);
    else {
      const i = Math.min(t.w / o.naturalWidth, t.h / o.naturalHeight), r = o.naturalWidth * i, l = o.naturalHeight * i;
      e.drawImage(o, t.x + (t.w - r) / 2, t.y + (t.h - l) / 2, r, l);
    }
    e.restore();
  }
}
function Nf(e, t, n) {
  const o = t.glyph.trim();
  if (o) {
    if (o.startsWith("<svg")) {
      let i = o.replace(/currentColor/g, t.color);
      /xmlns=/.test(i) || (i = i.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
      const r = jr(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`, n);
      r && e.drawImage(r, t.x, t.y, t.size, t.size);
      return;
    }
    e.save(), e.font = `${t.size - 4}px ${n.fontFamily}`, e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = t.color, e.fillText(o, t.x + t.size / 2, t.y + t.size / 2), e.restore();
  }
}
function Yf(e, t, n, o) {
  const i = o.selected ? 2 : 1;
  t.forEach((r, l) => {
    const s = !!(n != null && n.includes(l));
    if (e.save(), o.hovered === l) {
      e.strokeStyle = qr(Qo, 0.2), e.lineWidth = 3;
      const a = new Path2D();
      s ? Hn(a, r.x - 6 - 1.5, r.y - 6 - 1.5, 15, 15, 4.5, 4.5) : a.arc(r.x, r.y, 6 + 1.5, 0, Math.PI * 2), e.stroke(a);
    }
    const c = new Path2D();
    if (s) {
      const a = 12 - i;
      Hn(c, r.x - 6 + i / 2, r.y - 6 + i / 2, a, a, 3, 3);
    } else c.arc(r.x, r.y, 6 - i / 2, 0, Math.PI * 2);
    e.fillStyle = o.fillAt(r.y), e.fill(c), e.strokeStyle = Qo, e.lineWidth = i, e.stroke(c), e.restore();
  });
}
function qr(e, t) {
  if (t >= 1) return e;
  const n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);
  if (n) {
    const i = n[1].length === 3 ? n[1].split("").map((l) => l + l).join("") : n[1], r = parseInt(i, 16);
    return `rgba(${r >> 16}, ${r >> 8 & 255}, ${r & 255}, ${t})`;
  }
  const o = /^rgba?\(([^)]*)\)$/i.exec(e);
  if (o) {
    const [i, r, l, s] = o[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return `rgba(${i}, ${r}, ${l}, ${(s ?? 1) * t})`;
  }
  return e;
}
const Et = (e) => e.pointerType === "touch" || e.pointerType === "pen", Uf = () => `dw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
class sh {
  constructor(t, n, o = {}) {
    O(this, "chart");
    O(this, "series");
    O(this, "opts");
    O(this, "coords");
    O(this, "primitive");
    O(this, "el");
    O(this, "listeners", { change: /* @__PURE__ */ new Set(), add: /* @__PURE__ */ new Set(), update: /* @__PURE__ */ new Set(), remove: /* @__PURE__ */ new Set(), selection: /* @__PURE__ */ new Set(), tool: /* @__PURE__ */ new Set(), visibility: /* @__PURE__ */ new Set(), textEdit: /* @__PURE__ */ new Set(), gestureEnd: /* @__PURE__ */ new Set(), tableEdit: /* @__PURE__ */ new Set() });
    O(this, "list", []);
    O(this, "selected", []);
    /** "Hide all drawings": off = nothing is drawn or hit (not saved). */
    O(this, "visible", !0);
    O(this, "hovered", null);
    O(this, "spec", null);
    O(this, "glyph");
    O(this, "pending", []);
    O(this, "cursor", null);
    O(this, "gesture", null);
    /** UI state of the selected table: active cell, open editor, hovered
     *  resize edge. */
    O(this, "tableUi", null);
    /** Cursor over the hovered drawing (pointer, move when selected, resize
     *  cursors on anchors and table edges), null = the chart's own. */
    O(this, "hoverCursor", null);
    /** Modifiers held on the keyboard (used when `keyboard !== false`) and on the latest pointer event (used when `keyboard: false`). */
    O(this, "keyShift", !1);
    O(this, "keyCtrl", !1);
    O(this, "ptrShift", !1);
    O(this, "ptrCtrl", !1);
    O(this, "savedScroll", null);
    /** Removers of the active gesture's window / document listeners (destroy() runs them). */
    O(this, "gestureOff", []);
    /** Remover of the touchmove guard of a touch / pen hold. */
    O(this, "touchGuardOff", null);
    /** Touch / pen pointers down while the chart is held (pointerId): the chart is given back once they have all
     *  lifted (not with secondFingerPinch). */
    O(this, "heldTouches", null);
    O(this, "heldTouchesOff", null);
    /** The gesture asked for the chart back while a finger was still down. */
    O(this, "releaseWanted", !1);
    /** The last press was a touch: the double-click that follows it hits fills. */
    O(this, "lastTouch", !1);
    /** The last press was a touch or a pen: the double-click that follows it is hit with touchHitTolerance. */
    O(this, "lastTouchLike", !1);
    /** Drops the pending tap of a touch press on an unselected drawing (a second finger). */
    O(this, "cancelTap", null);
    O(this, "off", []);
    this.chart = t, this.series = n, this.opts = { magnet: "off", ...o };
    const i = o.bars ?? (() => Gf(n));
    this.coords = Pf(t, n, i, () => [], o.timeInfo), o.formatLabel && (this.coords.formatLabel = o.formatLabel), this.primitive = new jf(this), n.attachPrimitive(this.primitive), this.el = t.chartElement(), this.listen(this.el, "pointerdown", (r) => this.onPointerDown(r), !0), this.listen(this.el, "pointermove", (r) => this.onHover(r)), this.listen(this.el, "pointerleave", () => {
      this.hoverCursor = null, this.setHover(null);
    }), this.listen(this.el, "dblclick", (r) => this.onDoubleClick(r), !0), o.keyboard !== !1 && (this.listen(window, "keydown", (r) => this.onKey(r)), this.listen(window, "keyup", (r) => this.onKey(r))), this.listen(window, "blur", () => {
      this.keyShift = this.keyCtrl = this.ptrShift = this.ptrCtrl = !1;
    }), this.off.push(jl(() => {
      var r;
      for (const l of this.list) l.kind === "image" && Zl((r = l.image) == null ? void 0 : r.name) && this.remove(l.id);
      this.redraw();
    }));
  }
  on(t, n) {
    return this.listeners[t].add(n), () => this.listeners[t].delete(n);
  }
  /** Arm a tool (a DrawingKind of the core specs) or disarm (null). `glyph`:
   *  the font-icon glyph to place. */
  setTool(t, n = {}) {
    const o = t ? Tn(t) ?? null : null;
    o && this.setDrawingsVisible(!0), this.spec = o, this.glyph = n.glyph, this.pending = [], this.cursor = null, this.emit("tool", o ? o.kind : null), this.redraw();
  }
  tool() {
    var t;
    return ((t = this.spec) == null ? void 0 : t.kind) ?? null;
  }
  /** Cancel a half-placed drawing and its preview; the armed tool stays. No-op with nothing pending. */
  cancelPending() {
    this.pending.length && (this.pending = [], this.cursor = null, this.redraw());
  }
  setMagnet(t) {
    this.opts.magnet = t;
  }
  setInterval(t) {
    this.opts.interval = t, this.dropHidden(), this.redraw();
  }
  /** "Hide all drawings": hide / show every drawing without touching
   *  them (the drawings' own `hidden` flag and the saved JSON stay as they
   *  are). Hiding disarms the tool and clears the selection. */
  setDrawingsVisible(t) {
    this.visible !== t && (this.visible = t, t || (this.spec && this.setTool(null), this.dropHidden()), this.emit("visibility", t), this.redraw());
  }
  drawingsVisible() {
    return this.visible;
  }
  setStayInDrawingMode(t) {
    this.opts.stayInDrawingMode = t;
  }
  /** Change the `touchHitTolerance` option; undefined = mouse slop for every pointer. */
  setTouchHitTolerance(t) {
    this.opts.touchHitTolerance = t;
  }
  /** View-only switch (see the `interactive` option). Turning it off clears the selection, the pending points of
   *  a half-placed drawing, the hover and the preview cursor; the armed tool and the drawings are left as they are,
   *  and a drag already in progress finishes on its release. */
  setInteractive(t) {
    this.opts.interactive = t, !t && (this.pending = [], this.hoverCursor = null, this.cursor = null, this.setHover(null), this.selected.length && this.select([]), this.redraw());
  }
  /** Replace the label hook after construction (e.g. a live language switch) and
   *  repaint; `undefined` restores the library defaults. */
  setFormatLabel(t) {
    this.coords.formatLabel = t, this.redraw();
  }
  drawings() {
    return this.list;
  }
  get(t) {
    return this.list.find((n) => n.id === t);
  }
  /** Add a drawing (default style of its kind when none); returns its id. */
  add(t) {
    const n = { id: Uf(), style: ue(t.kind), ...t };
    return this.list = [...this.list, n], this.emit("add", n), this.changed(), n.id;
  }
  update(t) {
    const n = this.get(t.id);
    n && (this.list = this.list.map((o) => o.id === t.id ? t : o), this.dropHidden(), this.emit("update", t, n), this.changed());
  }
  /** Hide / show one drawing (its `hidden` flag, saved with it): a hidden
   *  drawing is not drawn, hit or selected. */
  setHidden(t, n) {
    const o = this.get(t);
    !o || !!o.hidden === n || this.update({ ...o, hidden: n });
  }
  remove(t) {
    const n = this.get(t);
    n && (this.list = this.list.filter((o) => o.id !== t), this.selected.includes(t) && this.select(this.selected.filter((o) => o !== t)), this.emit("remove", n), this.changed());
  }
  clear() {
    this.list = [], this.select([]), this.changed();
  }
  /** Z-order (Visual order): the list order is the draw order. */
  bringToFront(t) {
    this.reorder(t, this.list.length - 1);
  }
  sendToBack(t) {
    this.reorder(t, 0);
  }
  select(t) {
    this.selected = t.filter((n) => this.get(n)), this.tableUi && !this.selected.includes(this.tableUi.id) && (this.tableUi = null), this.emit("selection", this.selected), this.redraw();
  }
  selection() {
    return this.selected;
  }
  /** Image: placed at the pane centre at its initial size (a quarter of
   *  the pane at most) and selected. The file must be known to the core
   *  image cache (cacheImage / setImageReader) under `name`. */
  addImage(t) {
    const { w: n, h: o } = this.paneSize(), i = F(this.coords, { x: n / 2, y: o / 2 });
    if (!i) return null;
    const r = ue("image"), l = this.add({
      kind: "image",
      points: [i],
      image: { name: t.name, ...Ql(t.width, t.height, n, o) },
      style: { ...r, transparency: t.transparency ?? r.transparency }
    });
    return this.select([l]), l;
  }
  /** "Anchor drawing" (text, pin, table): an anchored drawing keeps its
   *  pane position when the chart scrolls; toggling back turns it into a
   *  time / price point again. Returns whether the drawing changed. */
  toggleAnchored(t) {
    const n = this.get(t);
    if (!n) return !1;
    const o = Bf(n, this.coords, this.paneSize());
    return o ? (this.update(o), this.emit("gestureEnd"), !0) : !1;
  }
  /** The table UI state (active cell, editor open, hovered edge) or null. */
  tableState() {
    return this.tableUi;
  }
  setTableCellText(t, n, o) {
    const i = this.get(t);
    (i == null ? void 0 : i.kind) === "table" && this.update({ ...i, style: { ...i.style, ...Xl(i.style, n, o) } });
  }
  /** The cell editor closed (the cell stays active). */
  endTableEdit() {
    this.tableUi && (this.tableUi = { ...this.tableUi, editing: !1 }), this.redraw();
  }
  /** Table context actions on the active cell (insert after it, or at the
   *  end without one; remove its row / column). */
  tableOp(t, n) {
    var r, l;
    const o = this.get(t);
    if ((o == null ? void 0 : o.kind) !== "table") return;
    const i = ((r = this.tableUi) == null ? void 0 : r.id) === t ? this.tableUi.cell : null;
    if (n === "insert-column" || n === "insert-row")
      this.update({ ...o, style: { ...o.style, ...Ul(o.style, n === "insert-row" ? "row" : "column", i) } });
    else {
      const s = n === "remove-row" ? "row" : "column";
      if (!i || !Vl(o.style, s)) return;
      const c = Gl(o.style, s, i);
      this.update({ ...o, style: { ...o.style, ...c.patch } }), this.tableUi = { id: t, cell: c.cell, editing: ((l = this.tableUi) == null ? void 0 : l.editing) ?? !1, edge: null };
    }
    this.emit("gestureEnd");
  }
  /** The drawings as JSON (the core Drawing model). */
  exportJSON() {
    return JSON.stringify(this.list);
  }
  /** Replace the drawings from JSON (string or parsed): entries are checked
   *  and migrated (core parseDrawings); returns how many were loaded. */
  importJSON(t) {
    const n = typeof t == "string" ? JSON.parse(t) : t;
    return this.list = tf(n), this.select([]), this.changed(), this.list.length;
  }
  /** Redraw on the next frame (the chart repaints the primitive). */
  redraw() {
    this.primitive.requestUpdate();
  }
  destroy() {
    this.endGesture(), this.releaseChart(!0);
    for (const t of [...this.gestureOff]) t();
    for (const t of this.off) t();
    this.series.detachPrimitive(this.primitive);
  }
  // ── rendering (called by the primitive) ─────────────────────────────────
  /** Every visible drawing, then the placement preview, as scenes in pane
   *  coordinates, with the anchor state of their drawing (ring stroke 2 when
   *  selected, the hovered anchor's halo). */
  scenes(t, n) {
    var s, c;
    const o = [], i = this.coords, r = { w: t, h: n };
    for (const a of this.list) {
      if (!this.shown(a)) continue;
      const f = se(i, a, r);
      if (!f) continue;
      const h = this.selected.includes(a.id), x = ((s = this.hovered) == null ? void 0 : s.id) === a.id && !a.locked, u = h || x && !this.spec, d = a.kind === "table" && h && ((c = this.tableUi) == null ? void 0 : c.id) === a.id ? this.tableUi : null, p = kn(a, f, { w: t, h: n, coords: i, selected: u && !a.locked, hovered: x, textSelected: h, tableUi: d });
      o.push({ scene: p, selected: h, hoveredAnchor: x ? this.hovered.anchor : -1 }), h && a.locked && o.push({ scene: Ja(f, a.style.color), selected: h, hoveredAnchor: -1 });
    }
    const l = this.previewScene(t, n);
    return l && o.push({ scene: l, selected: !1, hoveredAnchor: -1 }), o;
  }
  /** Axis labels of the visible drawings (core drawingAxisLabels) as
   *  lightweight-charts axis views: prices formatted by the series, times by
   *  the chart's time formatter. */
  axisViews() {
    const t = [], n = [], o = this.coords, i = this.paneSize(), r = this.series.priceFormatter();
    for (const l of this.list) {
      if (!this.shown(l)) continue;
      const s = se(o, l, i);
      if (!s) continue;
      const c = nc(l, s, o);
      for (const a of c.price) {
        const f = o.priceToY(a.price);
        f != null && t.push(ni(f, r.format(a.price), a.back, a.color));
      }
      for (const a of c.time) {
        const f = o.timeToX(a.time);
        f != null && n.push(ni(f, o.formatTime(a.time), a.back, a.color));
      }
    }
    return { price: t, time: n };
  }
  /** The cursor at a pane point, for the primitive hitTest (lightweight-
   *  charts shows it): crosshair while a tool is armed, the hovered
   *  drawing's cursor, else null (the chart's own). */
  hoveredId() {
    var t;
    return ((t = this.hovered) == null ? void 0 : t.id) ?? null;
  }
  cursorAt() {
    var t;
    return this.opts.interactive === !1 ? null : this.spec ? "crosshair" : (t = this.gesture) != null && t.active ? this.gesture.mode.hit === "body" ? "move" : this.hoverCursor : this.hoverCursor;
  }
  fontFamily() {
    return this.opts.fontFamily ?? this.chart.options().layout.fontFamily;
  }
  /** Chart background at a y (the anchor fill). */
  backgroundAt(t, n) {
    const o = this.chart.options().layout.background;
    return o.type === "gradient" && o.topColor && o.bottomColor ? Xf(o.topColor, o.bottomColor, n > 0 ? Math.max(0, Math.min(1, t / n)) : 0) : o.color ?? "#ffffff";
  }
  // ── internals ─────────────────────────────────────────────────────────────
  listen(t, n, o, i = !1) {
    t.addEventListener(n, o, i), this.off.push(() => t.removeEventListener(n, o, i));
  }
  emit(t, ...n) {
    for (const o of this.listeners[t]) o(...n);
  }
  changed() {
    this.emit("change", this.list), this.redraw();
  }
  reorder(t, n) {
    const o = this.list.findIndex((l) => l.id === t);
    if (o < 0) return;
    const i = this.list.slice(), [r] = i.splice(o, 1);
    i.splice(Math.max(0, Math.min(i.length, n)), 0, r), this.list = i, this.changed();
  }
  shown(t) {
    return this.visible && !t.hidden && (this.opts.interval == null || tl(t.visibility, this.opts.interval));
  }
  /** Drawings that are no longer shown leave the selection and the hover:
   *  Delete must not remove a drawing the user cannot see. */
  dropHidden() {
    const t = (n) => {
      const o = this.get(n);
      return !!o && this.shown(o);
    };
    this.hovered && !t(this.hovered.id) && (this.hovered = null, this.hoverCursor = null), this.selected.every(t) || this.select(this.selected.filter(t));
  }
  paneSize() {
    try {
      const t = this.chart.paneSize(this.series.getPane().paneIndex());
      return { w: t.width, h: t.height };
    } catch {
      return { w: 0, h: 0 };
    }
  }
  /** `p` moved onto the pane rect. */
  toPane(t) {
    const { w: n, h: o } = this.paneSize();
    return { x: Math.min(Math.max(t.x, 0), n), y: Math.min(Math.max(t.y, 0), o) };
  }
  /** The next placement point: on the pane edge when clampToPane and a point is pending (the preview and a
   *  dragToPlace release land where a press outside the pane would). */
  placementPoint(t) {
    return this.opts.clampToPane && this.spec && this.pending.length ? this.toPane(t) : t;
  }
  /** Pointer position in pane coordinates. */
  panePoint(t) {
    const o = (this.series.getPane().getHTMLElement() ?? this.el).getBoundingClientRect(), i = this.chart.priceScale("left").width(), r = this.el.getBoundingClientRect().left;
    return { x: t.clientX - r - i, y: t.clientY - o.top };
  }
  magnet() {
    var i;
    const t = this.opts.magnet ?? "off", n = t === "strong" ? "strong" : "weak", o = this.pending.length > 0 || !!((i = this.gesture) != null && i.active) && this.gesture.mode.hit === "handle";
    return this.shift && o ? { enabled: !1, mode: n } : this.ctrl ? { enabled: t === "off", mode: "strong" } : { enabled: t !== "off", mode: n };
  }
  snapFn() {
    const t = this.magnet();
    return t.enabled ? (n) => this.magnetOf(n, t.mode) ?? n : (n) => n;
  }
  /** The magnet snap of a point: the host's `magnetSource` candidates when set, else the bar OHLC. */
  magnetOf(t, n) {
    const o = this.opts.magnetSource;
    return o ? cf(t, this.coords, n, o) : sf(t, this.coords, n);
  }
  dataAt(t) {
    const n = F(this.coords, t);
    return n ? this.snapFn()(n) : null;
  }
  /** The magnet-snapped aim point of the preview (x and y lock onto the
   *  candle when the magnet engages). */
  aimAt(t) {
    const n = this.magnet();
    if (!n.enabled) return t;
    const o = F(this.coords, t), i = o ? this.magnetOf(o, n.mode) : null;
    return i && tt(this.coords, i) || t;
  }
  /** `touch`: a fill counts as the drawing's body; a mouse or pen press on
   *  a fill passes through to the chart.
   *  `touchLike`: a touch / pen pointer, hit with `touchHitTolerance`. */
  hitTopmost(t, n, o) {
    const { w: i, h: r } = this.paneSize();
    if (t.x < 0 || t.x > i || t.y < 0 || t.y > r) return null;
    const l = (f) => (h) => {
      if (!this.shown(h)) return null;
      const x = se(this.coords, h, { w: i, h: r });
      return x ? Qs(h, x, t, i, r, this.coords, this.selected.includes(h.id), f) : null;
    }, s = o ? this.opts.touchHitTolerance : void 0;
    let c = null;
    if (s != null && s > 6) {
      const f = Ro(this.list, l(), { fills: !1 });
      f && (c = { item: f.item, hit: l(s)(f.item) ?? f.hit });
    }
    c ?? (c = Ro(this.list, l(s), { fills: n }));
    const a = c && se(this.coords, c.item, { w: i, h: r });
    return c && a ? { drawing: c.item, mode: c.hit, pts: a } : null;
  }
  setHover(t) {
    var n, o;
    ((n = this.hovered) == null ? void 0 : n.id) === (t == null ? void 0 : t.id) && ((o = this.hovered) == null ? void 0 : o.anchor) === (t == null ? void 0 : t.anchor) || (this.hovered = t, this.redraw());
  }
  /** Take the pointer gesture from the chart: no pan / zoom until release. */
  holdChart(t) {
    if (this.savedScroll) return;
    const n = this.chart.options();
    if (this.savedScroll = { handleScroll: structuredClone(n.handleScroll), handleScale: structuredClone(n.handleScale) }, this.chart.applyOptions({ handleScroll: !1, handleScale: !1 }), Et(t)) {
      const o = (i) => i.preventDefault();
      this.el.addEventListener("touchmove", o, { passive: !1 }), this.touchGuardOff = () => this.el.removeEventListener("touchmove", o), this.opts.secondFingerPinch || this.trackTouches(t.pointerId);
    }
  }
  /** Follow the touch / pen pointers of a hold: a later finger joins (onPointerDown), each lift leaves; the
   *  release the gesture asked for meanwhile happens when the last one is up. */
  trackTouches(t) {
    this.heldTouches = /* @__PURE__ */ new Set([t]);
    const n = (o) => {
      const i = o;
      !Et(i) || !this.heldTouches || (this.heldTouches.delete(i.pointerId), !this.heldTouches.size && this.releaseWanted && this.releaseChart());
    };
    window.addEventListener("pointerup", n, !0), window.addEventListener("pointercancel", n, !0), this.heldTouchesOff = () => {
      window.removeEventListener("pointerup", n, !0), window.removeEventListener("pointercancel", n, !0);
    };
  }
  /** Give the chart its pan / zoom back; deferred while a finger of the hold is still down, unless `force`. */
  releaseChart(t = !1) {
    var n, o, i;
    if (!t && ((n = this.heldTouches) != null && n.size)) {
      this.releaseWanted = !0;
      return;
    }
    this.releaseWanted = !1, (o = this.heldTouchesOff) == null || o.call(this), this.heldTouchesOff = null, this.heldTouches = null, (i = this.touchGuardOff) == null || i.call(this), this.touchGuardOff = null, this.savedScroll && (this.chart.applyOptions(this.savedScroll), this.savedScroll = null);
  }
  /** Listen for a gesture's pointer events; the returned remover also leaves `gestureOff`. */
  gestureListen(t, n, o) {
    t.addEventListener(n, o);
    const i = () => {
      t.removeEventListener(n, o);
      const r = this.gestureOff.indexOf(i);
      r >= 0 && this.gestureOff.splice(r, 1);
    };
    return this.gestureOff.push(i), i;
  }
  /** A held gesture ends on pointerup AND pointercancel (the browser takes a touch gesture away with the
   *  latter): `done` runs once, both listeners are gone by then. */
  onRelease(t, n) {
    const o = (l) => {
      i(), r(), n(l);
    }, i = this.gestureListen(t, "pointerup", o), r = this.gestureListen(t, "pointercancel", o);
  }
  // keyboard on (default): the keys alone, exactly as 0.6.3; keyboard: false: the pointer events.
  get shift() {
    return this.opts.keyboard === !1 ? this.ptrShift : this.keyShift;
  }
  get ctrl() {
    return this.opts.keyboard === !1 ? this.ptrCtrl : this.keyCtrl;
  }
  /** Shift / Ctrl / Cmd of a pointer gesture: read from the event, so they work with `keyboard: false`. */
  pointerMods(t) {
    this.ptrShift = !!t.shiftKey, this.ptrCtrl = !!(t.ctrlKey || t.metaKey);
  }
  onKey(t) {
    const n = t.type === "keydown";
    if (t.key === "Shift" ? this.keyShift = n : (t.key === "Control" || t.key === "Meta") && (this.keyCtrl = n), !n || this.opts.interactive === !1) return;
    const o = t.target;
    if (!(o && (o.tagName === "INPUT" || o.tagName === "TEXTAREA" || o.isContentEditable))) {
      if (t.key === "Escape") {
        if (this.pending.length)
          this.pending = [], this.redraw(), this.emit("gestureEnd");
        else if (this.spec) this.setTool(null);
        else if (this.selected.length) this.select([]);
        else return;
        t.preventDefault();
      } else if ((t.key === "Delete" || t.key === "Backspace") && this.selected.length) {
        const i = this.selected.filter((r) => {
          var l;
          return !((l = this.get(r)) != null && l.locked);
        });
        if (!i.length) return;
        for (const r of i) this.remove(r);
        t.preventDefault();
      }
    }
  }
  onHover(t) {
    var l, s;
    if (this.pointerMods(t), this.opts.interactive === !1 || this.gesture || t.buttons) return;
    const n = this.panePoint(t);
    if (this.spec) {
      this.cursor = this.placementPoint(n), this.redraw();
      return;
    }
    const o = this.hitTopmost(n, t.pointerType === "touch", Et(t));
    this.setHover(o ? { id: o.drawing.id, anchor: o.mode.hit === "handle" ? o.mode.handleIndex : -1 } : null);
    const i = (o == null ? void 0 : o.drawing.kind) === "table" && o.mode.hit === "handle" ? Fi(o.mode.handleIndex) : null, r = this.tableUi;
    (o == null ? void 0 : o.drawing.kind) === "table" && this.selected.includes(o.drawing.id) ? ((((l = r == null ? void 0 : r.edge) == null ? void 0 : l.row) ?? -1) !== ((i == null ? void 0 : i.row) ?? -1) || (((s = r == null ? void 0 : r.edge) == null ? void 0 : s.col) ?? -1) !== ((i == null ? void 0 : i.col) ?? -1) || (r == null ? void 0 : r.id) !== o.drawing.id) && (this.tableUi = r && r.id === o.drawing.id ? { ...r, edge: i } : { id: o.drawing.id, cell: null, editing: !1, edge: i }, this.redraw()) : r != null && r.edge && (this.tableUi = { ...r, edge: null }, this.redraw()), this.hoverCursor = o ? o.drawing.locked ? "default" : i ? i.col != null && i.row != null ? "default" : i.col != null ? "ew-resize" : "ns-resize" : o.mode.hit === "handle" ? Sf(o.pts[o.mode.handleIndex] ?? n, o.pts) : this.selected.includes(o.drawing.id) ? "move" : "pointer" : null;
  }
  onPointerDown(t) {
    var r, l, s;
    if (this.opts.interactive === !1 || t.button !== 0) return;
    if (Et(t) && t.isPrimary === !1) {
      (r = this.heldTouches) == null || r.add(t.pointerId), this.spec && this.cancelPlacement(), (l = this.cancelTap) == null || l.call(this);
      return;
    }
    Et(t) && this.heldTouches && this.releaseChart(!0), this.lastTouch = t.pointerType === "touch", this.lastTouchLike = Et(t), this.pointerMods(t);
    let n = this.panePoint(t);
    const { w: o, h: i } = this.paneSize();
    if (n.x < 0 || n.x > o || n.y < 0 || n.y > i) {
      if (!(this.opts.clampToPane && this.spec && this.pending.length)) return;
      n = this.toPane(n);
    }
    if (this.spec) {
      if (t.stopPropagation(), this.holdChart(t), this.spec.freehand) this.startFreehand(n);
      else if (Et(t) && !(this.pending.length === 0 && (this.spec.variableLength || this.spec.pointCount > 1)))
        this.liftPlace(this.spec, n);
      else {
        const c = this.pending.length === 0;
        this.placementClick(n), this.opts.dragToPlace && c && this.pending.length === 1 && !((s = this.spec) != null && s.variableLength) ? this.dragPlace(this.spec, n) : this.onRelease(window, () => this.releaseChart());
      }
      return;
    }
    this.selectionDown(t, n);
  }
  onDoubleClick(t) {
    var o, i;
    if (this.opts.interactive === !1) return;
    if ((o = this.spec) != null && o.variableLength) {
      t.stopPropagation(), this.finishVariable(!1);
      return;
    }
    if (this.spec) return;
    const n = this.hitTopmost(this.panePoint(t), this.lastTouch, this.lastTouchLike);
    n && ((i = Tn(n.drawing.kind)) != null && i.textEditable) && (t.stopPropagation(), this.emit("textEdit", n.drawing, Vf(n.drawing, n.pts)));
  }
  placementClick(t) {
    const n = this.spec;
    if (n.kind === "image") return;
    const o = t, i = this.pending, r = this.coords;
    if (n.variableLength && i.length >= 1) {
      const u = (d) => {
        const p = tt(r, d);
        return !!p && Math.hypot(p.x - o.x, p.y - o.y) < Or;
      };
      if (u(i[i.length - 1])) {
        i.length >= 2 && this.finishVariable(!1);
        return;
      }
      if (n.kind === "polyline" && i.length >= 2 && u(i[0])) {
        this.finishVariable(!0);
        return;
      }
    }
    const l = this.dataAt(o);
    if (!l) return;
    const s = this.shift ? Zo(n.kind, i, l, r) : { point: l }, c = s.point, a = s.extra ? [...i, c, s.extra] : [...i, c];
    if (n.variableLength || a.length < n.pointCount) {
      this.pending = a, this.cursor = o, this.redraw();
      return;
    }
    const { w: f, h } = this.paneSize();
    let x = qo(n.kind, a, r, { w: f, h }, { glyph: this.glyph });
    x && n.kind === "signpost" && (x = { ...x, style: { ...ue("signpost"), signpostPosition: sr(r, a[0], h) } }), this.pending = [], this.cursor = null, x ? this.placeNew(x, n.textEditable ? o : null) : this.afterPlacement();
  }
  /** dragToPlace: follow the pointer after the press that placed point 1; the release places point 2 when the
   *  pointer moved at least DRAG_THRESHOLD (else it was a click and point 1 stays pending). pointercancel
   *  places nothing. */
  dragPlace(t, n) {
    const o = this.gestureListen(document, "pointermove", (i) => {
      this.pointerMods(i), this.cursor = this.placementPoint(this.panePoint(i)), this.redraw();
    });
    this.onRelease(document, (i) => {
      if (o(), this.releaseChart(), i.type === "pointercancel" || this.spec !== t || this.pending.length !== 1) return;
      this.pointerMods(i);
      const r = this.placementPoint(this.panePoint(i));
      Math.hypot(r.x - n.x, r.y - n.y) >= jo && this.placementClick(r);
    });
  }
  /** Touch / pen placement: the preview follows the finger from the press; the release places the point
   *  (a release outside the pane only with clampToPane). pointercancel places nothing. */
  liftPlace(t, n) {
    this.cursor = this.placementPoint(n), this.redraw();
    const o = this.gestureListen(document, "pointermove", (i) => {
      this.pointerMods(i), this.cursor = this.placementPoint(this.panePoint(i)), this.redraw();
    });
    this.onRelease(window, (i) => {
      if (o(), this.releaseChart(), this.spec !== t) return;
      const r = () => {
        this.pending.length || this.emit("gestureEnd");
      };
      if (i.type === "pointercancel") return r();
      this.pointerMods(i);
      let l = this.panePoint(i);
      const { w: s, h: c } = this.paneSize();
      if (l.x < 0 || l.x > s || l.y < 0 || l.y > c) {
        if (!this.opts.clampToPane) return r();
        l = this.toPane(l);
      }
      this.placementClick(l);
    });
  }
  /** A second finger during a placement: drop the pending points, the brush stroke and the press in progress
   *  (nothing is placed; gestureEnd when something was in progress); the tool stays armed. The chart is given
   *  back once every finger has lifted (at once with secondFingerPinch). */
  cancelPlacement() {
    const t = this.gestureOff.length > 0 || this.pending.length > 0;
    for (const n of [...this.gestureOff]) n();
    this.releaseChart(), this.pending = [], this.cursor = null, this.redraw(), t && this.emit("gestureEnd");
  }
  /** Touch / pen press on an unselected drawing: the chart keeps the gesture, so a swipe pans; a
   *  release within TAP_SLOP and tapMaxDuration of the press (a tap) selects the drawing; a longer hold does not. */
  tapSelect(t, n) {
    const o = performance.now();
    let i = !1;
    const r = (f) => {
      const h = this.panePoint(f);
      return Math.hypot(h.x - n.x, h.y - n.y) >= of;
    }, l = this.gestureListen(document, "pointermove", (f) => {
      r(f) && (i = !0);
    }), s = () => {
      l(), c(), a(), this.cancelTap = null;
    }, c = this.gestureListen(document, "pointerup", (f) => {
      s();
      const h = performance.now() - o > (this.opts.tapMaxDuration ?? rf);
      i || h || r(f) || !this.get(t) || (this.select([t]), this.emit("gestureEnd"));
    }), a = this.gestureListen(document, "pointercancel", s);
    this.cancelTap = s;
  }
  finishVariable(t) {
    const n = this.spec;
    if (!(n != null && n.variableLength) || this.pending.length < 2) return;
    const { w: o, h: i } = this.paneSize(), r = qo(n.kind, this.pending, this.coords, { w: o, h: i }, { closed: t });
    this.pending = [], this.cursor = null, r ? this.placeNew(r, null) : this.afterPlacement();
  }
  /** Every new drawing is selected once placed; text tools ask the host for
   *  their editor. */
  placeNew(t, n) {
    const o = this.add(t);
    this.opts.stayInDrawingMode || this.select([o]);
    const i = this.get(o);
    i && n && this.emit("textEdit", i, n), this.afterPlacement();
  }
  afterPlacement() {
    this.emit("gestureEnd"), this.opts.stayInDrawingMode ? this.redraw() : this.setTool(null);
  }
  /** Brush / highlighter: press, drag (a vertex every FREEHAND_SAMPLE_PX),
   *  release commits (no magnet). */
  startFreehand(t) {
    const n = this.spec, o = F(this.coords, t);
    if (!o) return;
    this.pending = [o], this.cursor = t;
    let i = t;
    const r = (s) => {
      this.pointerMods(s);
      const c = this.panePoint(s);
      if (this.cursor = c, Math.hypot(c.x - i.x, c.y - i.y) < nf) return;
      const a = F(this.coords, c);
      a && (i = c, this.pending = [...this.pending, a], this.redraw());
    }, l = this.gestureListen(document, "pointermove", (s) => r(s));
    this.onRelease(document, (s) => {
      l(), this.releaseChart();
      const c = s.type === "pointercancel" ? [] : this.pending;
      this.pending = [], this.cursor = null;
      const a = c.length >= 2 ? On(n.kind, c) : null;
      a ? this.placeNew(a, null) : this.afterPlacement();
    });
  }
  selectionDown(t, n) {
    const o = this.hitTopmost(n, t.pointerType === "touch", Et(t)), i = t.ctrlKey || t.metaKey;
    if (!o) {
      !i && this.selected.length && this.select([]);
      return;
    }
    if (Et(t) && !this.selected.includes(o.drawing.id)) {
      this.tapSelect(o.drawing.id, n);
      return;
    }
    t.stopPropagation(), this.holdChart(t);
    const r = this.selected, l = r.includes(o.drawing.id), s = l && r.length > 1;
    if (!i && !l && this.select([o.drawing.id]), o.drawing.locked) {
      i ? this.toggle(o.drawing.id) : s && this.select([o.drawing.id]), this.onRelease(window, () => this.releaseChart());
      return;
    }
    const c = this.paneSize(), a = s && o.mode.hit === "body" ? r.map((u) => this.get(u)).filter((u) => !!u && !u.locked && this.shown(u)).map((u) => ({ start: u, startScreen: se(this.coords, u, c) })).filter((u) => !!u.startScreen) : void 0;
    this.gesture = {
      id: o.drawing.id,
      start: o.drawing,
      startCursor: n,
      startScreen: o.pts,
      mode: o.mode,
      active: !1,
      group: a,
      pendingToggle: i,
      pendingCollapse: !i && s,
      pane: c,
      canDrag: o.mode.hit === "handle" || l
    };
    const f = (u) => {
      this.pointerMods(u);
      const d = this.panePoint(u);
      this.dragMove(this.opts.clampToPane ? this.toPane(d) : d);
    }, h = this.gestureListen(document, "pointermove", (u) => f(u)), x = () => {
      var d, p;
      h();
      const u = this.gesture;
      if (u && !u.active && (u.pendingToggle ? this.toggle(u.id) : u.pendingCollapse && this.select([u.id]), u.start.kind === "table" && !i && (u.mode.hit === "body" && u.mode.cell && l ? this.openCell(u.start, u.mode.cell) : u.mode.hit === "handle" && u.mode.handleIndex < 4 && ((d = this.tableUi) == null ? void 0 : d.id) === u.id && (this.tableUi = { ...this.tableUi, cell: null, editing: !1 }, this.redraw()))), u != null && u.active && u.start.kind === "image") {
        const y = this.get(u.id);
        if (((p = y == null ? void 0 : y.image) == null ? void 0 : p.dx) != null) {
          const { dx: m, ...b } = y.image;
          this.update({ ...y, image: b });
        }
      }
      this.endGesture(), this.emit("gestureEnd");
    };
    this.onRelease(document, x);
  }
  dragMove(t) {
    const n = this.gesture;
    if (!n) return;
    if (!n.active) {
      if (!n.canDrag || Math.hypot(t.x - n.startCursor.x, t.y - n.startCursor.y) < jo) return;
      if (n.pendingToggle && n.mode.hit === "body" && !n.group) {
        const { id: i, ...r } = n.start;
        this.add(r), this.select([n.id]);
      }
      n.active = !0, n.pendingToggle = !1, n.pendingCollapse = !1;
    }
    if (n.group) {
      const i = { dx: t.x - n.startCursor.x, dy: t.y - n.startCursor.y }, { dx: r, dy: l } = this.shift ? yo(i.dx, i.dy) : i;
      for (const s of n.group) {
        const c = Dn(this.coords, s.start, s.startScreen, r, l, this.paneSize());
        c && this.update(c);
      }
      return;
    }
    const o = kf(n, t, this.coords, this.snapFn(), this.shift);
    o && this.update(o);
  }
  endGesture() {
    this.gesture = null, this.releaseChart();
  }
  openCell(t, n) {
    this.tableUi = { id: t.id, cell: n, editing: !0, edge: null }, this.redraw();
    const o = se(this.coords, t, this.paneSize());
    if (!o) return;
    const i = Jn(t, o[0]), [r, l] = n;
    this.emit("tableEdit", t, n, { left: i.xs[l], top: i.ys[r], width: i.xs[l + 1] - i.xs[l], height: i.ys[r + 1] - i.ys[r] });
  }
  toggle(t) {
    this.select(this.selected.includes(t) ? this.selected.filter((n) => n !== t) : [...this.selected, t]);
  }
  /** The live placement preview: the real tool with the cursor standing in
   *  for the unplaced points, the real freehand stroke, or the segment rubber
   *  band (patterns, Elliott, variable-length tools). */
  previewScene(t, n) {
    const o = this.spec, i = this.pending, r = this.cursor;
    if (!o || !i.length || !r) return null;
    const l = this.coords, s = i.map((u) => tt(l, u)).filter((u) => !!u);
    if (!s.length) return null;
    const c = ue(o.kind), a = this.aimAt(r), f = s.map((u) => ({ t: "circle", cx: u.x, cy: u.y, r: 3, fill: c.color }));
    if (!o.variableLength && !o.freehand && !af.has(o.kind) && s.length === i.length && s.length < o.pointCount) {
      const u = this.dataAt(a), d = u && this.shift ? Zo(o.kind, i, u, l) : null, p = d ? d.point : u;
      if (p) {
        const y = [...i, p];
        for (d != null && d.extra && y.push(d.extra); y.length < o.pointCount; ) y.push(p);
        const m = On(o.kind, y), b = m && o.kind === "gann-square" ? _r(m, l) : m, g = b ? { ...b, id: "__preview__", style: c } : null, w = g ? Wr(l, g.points) : null;
        if (g && w) return [...kn(g, w, { w: t, h: n, coords: l, selected: !1 }), ...f];
      }
    }
    if (o.freehand && s.length >= 2)
      return kn({ id: "__preview__", kind: o.kind, points: i, style: c }, s, { w: t, h: n, coords: l, selected: !1 });
    const h = s[s.length - 1], x = [];
    return s.length >= 2 && x.push({ t: "polyline", pts: s, fill: "none", stroke: c.color, strokeWidth: c.width, cap: "round" }), x.push({ t: "line", a: h, b: a, stroke: c.color, strokeWidth: c.width, cap: "round" }), [...x, ...f];
  }
}
function Vf(e, t) {
  return (e.kind === "callout" || e.kind === "note") && t[1] ? t[1] : e.kind === "price-note" && t[1] ? { x: (t[0].x + t[1].x) / 2, y: (t[0].y + t[1].y) / 2 } : t[0];
}
function Gf(e) {
  return e.data().map((t) => {
    const n = t, o = n.value ?? n.close ?? 0;
    return { time: n.time, open: n.open ?? o, high: n.high ?? o, low: n.low ?? o, close: n.close ?? o, volume: n.volume };
  });
}
function Xf(e, t, n) {
  const o = /^#([0-9a-f]{6})$/i.exec(e), i = /^#([0-9a-f]{6})$/i.exec(t);
  if (!o || !i) return e;
  const r = parseInt(o[1], 16), l = parseInt(i[1], 16), s = (c) => Math.round((r >> c & 255) + ((l >> c & 255) - (r >> c & 255)) * n);
  return "#" + (s(16) << 16 | s(8) << 8 | s(0)).toString(16).padStart(6, "0");
}
function ni(e, t, n, o) {
  return { coordinate: () => e, text: () => t, backColor: () => n, textColor: () => o, visible: () => !0, tickVisible: () => !0 };
}
class jf {
  constructor(t) {
    O(this, "m");
    O(this, "request", null);
    O(this, "view");
    O(this, "axis", { price: [], time: [] });
    this.m = t;
    const n = { draw: (o) => this.draw(o) };
    this.view = { zOrder: () => "top", renderer: () => n };
  }
  attached(t) {
    this.request = t.requestUpdate;
  }
  detached() {
    this.request = null;
  }
  paneViews() {
    return [this.view];
  }
  updateAllViews() {
    this.axis = this.m.axisViews();
  }
  priceAxisViews() {
    return this.axis.price;
  }
  timeAxisViews() {
    return this.axis.time;
  }
  requestUpdate() {
    var t;
    (t = this.request) == null || t.call(this);
  }
  /** lightweight-charts sets the pane cursor from this (the manager's hover
   *  state, updated on pointer move). */
  hitTest() {
    const t = this.m.cursorAt();
    return t ? { cursorStyle: t, externalId: `lwcd:${this.m.hoveredId() ?? ""}:${t}`, zOrder: "top" } : null;
  }
  draw(t) {
    t.useMediaCoordinateSpace(({ context: n, mediaSize: o }) => {
      const i = o.width, r = o.height;
      n.save(), n.beginPath(), n.rect(0, 0, i, r), n.clip();
      const l = this.m.fontFamily(), s = (a) => this.m.backgroundAt(a, r), c = () => this.requestUpdate();
      for (const a of this.m.scenes(i, r))
        Of(n, a.scene, { fontFamily: l, anchors: { fillAt: s, selected: a.selected, hovered: a.hoveredAnchor }, onAsyncLoad: c });
      n.restore();
    });
  }
}
const ch = "0.12.1";
export {
  If as ANCHORABLE_KINDS,
  Qo as ANCHOR_COLOR,
  _n as DEFAULT_STYLE,
  sh as DrawingManager,
  th as ENGLISH_NUMBER_FORMAT,
  eh as IMAGE_MAX_BYTES,
  Bo as IMAGE_MAX_SIDE,
  nh as IMAGE_TYPES,
  fn as OVERLAY_SPECS,
  ch as VERSION,
  Sf as anchorCursor,
  kf as applyDrag,
  On as buildNewDrawing,
  ih as cacheImage,
  ql as decodeImage,
  ue as defaultStyleFor,
  Of as drawScene,
  nc as drawingAxisLabels,
  Kf as factoryStyleFor,
  rh as fibLevelAt,
  Tn as findOverlaySpec,
  qo as finishPlacement,
  hl as getNumberFormat,
  Qs as hitTestKind,
  Ef as isAnchorable,
  tl as isVisibleOnInterval,
  Pf as makeCoords,
  ef as migrateDrawing,
  jl as onImagesChanged,
  tf as parseDrawings,
  Ro as pickTopmostHit,
  Ja as sceneLockedAnchors,
  kn as sceneOf,
  Qf as setDefaultStyleOverride,
  oh as setImageReader,
  Jf as setNumberFormat,
  lh as timeToXFallback,
  Bf as toggleAnchored,
  il as volumeProfileDefaults,
  Zn as volumeProfileStyle
};
//# sourceMappingURL=lightweight-charts-drawing.es.js.map
