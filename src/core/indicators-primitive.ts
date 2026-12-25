import type { IChartApi, ISeriesApi, ISeriesPrimitive, SeriesAttachedParameter, Time } from "lightweight-charts";
import type { Bar } from "./csv-engine";
import { dayName, getNyParts } from "./ny-dst";

export type IndicatorState = {
  showDailyHodLod: boolean;
  showSessions: boolean;
  showWeeklyHotwLotw: boolean;
  showDayBoxes: boolean;
  showVectors: boolean;
  showThisWeek: boolean;
  showPrevWeek: boolean;
  boxOpacity: number;
  lineWidth: number;
  fontSize: number;
  hodColor: string;
  asiaColor: string;
  londonColor: string;
  nyColor: string;
  hotwColor: string;
  lotwColor: string;
  wopenColor: string;
  dayBoxColor: string;
  bullVecColor: string;
  bearVecColor: string;
};

export const DEFAULT_INDICATORS: IndicatorState = {
  showDailyHodLod: true,
  showSessions: true,
  showWeeklyHotwLotw: true,
  showDayBoxes: false,
  showVectors: false,
  showThisWeek: true,
  showPrevWeek: true,
  boxOpacity: 0.11,
  lineWidth: 1.2,
  fontSize: 10,
  hodColor: "#b0b7c3",
  asiaColor: "#2962ff",
  londonColor: "#f59e0b",
  nyColor: "#089981",
  hotwColor: "#f23645",
  lotwColor: "#089981",
  wopenColor: "#ab47bc",
  dayBoxColor: "#787b86",
  bullVecColor: "#00c896",
  bearVecColor: "#ff416c",
};

/**
 * Single ultra-lightweight GPU canvas primitive rendering all 5 DST-aware
 * indicators directly inside lightweight-charts with collision-free labels.
 */
export class XtradinIndicatorsPrimitive implements ISeriesPrimitive<Time> {
  private chart: IChartApi | null = null;
  private series: ISeriesApi<"Candlestick"> | null = null;
  private bars: Bar[] = [];
  private state: IndicatorState = { ...DEFAULT_INDICATORS };
  private requestUpdate: (() => void) | null = null;

  attached(param: SeriesAttachedParameter<Time>): void {
    this.chart = param.chart;
    this.series = param.series as ISeriesApi<"Candlestick">;
    this.requestUpdate = param.requestUpdate;
  }

  detached(): void {
    this.chart = null;
    this.series = null;
    this.requestUpdate = null;
  }

  setData(bars: Bar[], state: IndicatorState): void {
    this.bars = bars;
    this.state = state;
    this.requestUpdate?.();
  }

  paneViews() {
    return [
      {
        zOrder: () => "bottom" as const,
        renderer: () => ({
          draw: (target: {
            useBitmapCoordinateSpace: (
              cb: (scope: { context: CanvasRenderingContext2D; horizontalPixelRatio: number; verticalPixelRatio: number }) => void,
            ) => void;
          }) => {
            if (!this.chart || !this.series || this.bars.length === 0) return;
            const s = this.state;
            if (!s.showDailyHodLod && !s.showSessions && !s.showWeeklyHotwLotw && !s.showDayBoxes && !s.showVectors) return;

            target.useBitmapCoordinateSpace(({ context: ctx, horizontalPixelRatio: rx, verticalPixelRatio: ry }) => {
              const chart = this.chart!;
              const series = this.series!;
              const ts = chart.timeScale();
              const xOf = (t: number) => {
                const c = ts.timeToCoordinate(t as Time);
                return c === null ? null : c * rx;
              };
              const yOf = (p: number) => {
                const c = series.priceToCoordinate(p);
                return c === null ? null : c * ry;
              };

              const curWeek = getNyParts(this.bars[this.bars.length - 1].time).weekId;
              const showWk = (w: number) => (s.showThisWeek && w === curWeek) || (s.showPrevWeek && w === curWeek - 1);

              const scanFrom = Math.max(0, this.bars.length - 4500);
              type Day = { id: number; w: number; dow: number; tStart: number; tEnd: number; o: number; hod: number; hodT: number; lod: number; lodT: number };
              type Week = { id: number; tStart: number; tEnd: number; o: number; hotw: number; hotwT: number; lotw: number; lotwT: number };
              type Sess = { name: string; w: number; col: string; tStart: number; tEnd: number; hi: number; lo: number };
              type Vec = { w: number; t: number; hi: number; lo: number; bull: boolean; tag: string };

              const days: Day[] = [];
              const weeks: Week[] = [];
              const sessions: Sess[] = [];
              const vectors: Vec[] = [];

              let curD: Day | null = null;
              let curW: Week | null = null;
              let asia: Sess | null = null;
              let lon: Sess | null = null;
              let ny: Sess | null = null;
              const ranges: number[] = [];

              for (let i = scanFrom; i < this.bars.length; i++) {
                const b = this.bars[i];
                const p = getNyParts(b.time);

                if (!curD || curD.id !== p.sessionId) {
                  if (curD) days.push(curD);
                  curD = { id: p.sessionId, w: p.weekId, dow: p.tradingDow, tStart: b.time, tEnd: b.time, o: b.open, hod: b.high, hodT: b.time, lod: b.low, lodT: b.time };
                } else {
                  curD.tEnd = b.time;
                  if (b.high > curD.hod) { curD.hod = b.high; curD.hodT = b.time; }
                  if (b.low < curD.lod) { curD.lod = b.low; curD.lodT = b.time; }
                }

                if (!curW || curW.id !== p.weekId) {
                  if (curW) weeks.push(curW);
                  curW = { id: p.weekId, tStart: b.time, tEnd: b.time, o: b.open, hotw: b.high, hotwT: b.time, lotw: b.low, lotwT: b.time };
                } else {
                  curW.tEnd = b.time;
                  if (b.high > curW.hotw) { curW.hotw = b.high; curW.hotwT = b.time; }
                  if (b.low < curW.lotw) { curW.lotw = b.low; curW.lotwT = b.time; }
                }

                if (s.showSessions && showWk(p.weekId)) {
                  const h = p.hour;
                  if (h >= 20 || h < 0) {
                    if (!asia) asia = { name: "Asia", w: p.weekId, col: s.asiaColor, tStart: b.time, tEnd: b.time, hi: b.high, lo: b.low };
                    asia.tEnd = b.time; asia.hi = Math.max(asia.hi, b.high); asia.lo = Math.min(asia.lo, b.low);
                  } else if (asia) { sessions.push(asia); asia = null; }

                  if (h >= 2 && h < 5) {
                    if (!lon) lon = { name: "London", w: p.weekId, col: s.londonColor, tStart: b.time, tEnd: b.time, hi: b.high, lo: b.low };
                    lon.tEnd = b.time; lon.hi = Math.max(lon.hi, b.high); lon.lo = Math.min(lon.lo, b.low);
                  } else if (lon) { sessions.push(lon); lon = null; }

                  if (h >= 8 && h < 11) {
                    if (!ny) ny = { name: "NY", w: p.weekId, col: s.nyColor, tStart: b.time, tEnd: b.time, hi: b.high, lo: b.low };
                    ny.tEnd = b.time; ny.hi = Math.max(ny.hi, b.high); ny.lo = Math.min(ny.lo, b.low);
                  } else if (ny) { sessions.push(ny); ny = null; }
                }

                const rng = Math.max(0, b.high - b.low);
                if (s.showVectors && showWk(p.weekId) && ranges.length >= 20) {
                  let sum = 0;
                  for (let j = ranges.length - 20; j < ranges.length; j++) sum += ranges[j];
                  const avg = sum / 20;
                  const body = Math.abs(b.close - b.open);
                  const mod = p.minuteOfDay;
                  let tag = "";
                  if (mod >= 19 * 60 && mod < 20 * 60) tag = "PRE-ASIA";
                  else if (mod >= 0 && mod < 60) tag = "POST-ASIA";
                  else if (mod >= 60 && mod < 120) tag = "PRE-LON";
                  else if (mod >= 300 && mod < 360) tag = "POST-LON";
                  else if (mod >= 420 && mod < 480) tag = "PRE-NY";
                  else if (mod >= 660 && mod < 720) tag = "POST-NY";
                  if (tag && avg > 0 && rng >= avg * 1.8 && body / rng >= 0.5) {
                    vectors.push({ w: p.weekId, t: b.time, hi: b.high, lo: b.low, bull: b.close >= b.open, tag });
                  }
                }
                ranges.push(rng);
              }
              if (curD) days.push(curD);
              if (curW) weeks.push(curW);
              if (asia) sessions.push(asia);
              if (lon) sessions.push(lon);
              if (ny) sessions.push(ny);

              // Track placed label rects to avoid overlaps (fixes HOD + HOTW collision!)
              const placed: { x1: number; y1: number; x2: number; y2: number }[] = [];
              const fontPx = Math.round(s.fontSize * ry);

              const drawText = (txt: string, x: number, y: number, col: string, align: CanvasTextAlign = "left") => {
                ctx.save();
                ctx.font = `600 ${fontPx}px system-ui, -apple-system, sans-serif`;
                const w = ctx.measureText(txt).width;
                const h = fontPx * 1.15;
                const x1 = align === "right" ? x - w : align === "center" ? x - w / 2 : x;
                let cy = y;
                // Nudge upward if colliding with an already placed label
                for (let tries = 0; tries < 5; tries++) {
                  const y1 = cy - h;
                  const hits = placed.some((r) => x1 < r.x2 + 4 * rx && x1 + w > r.x1 - 4 * rx && y1 < r.y2 + 2 * ry && cy > r.y1 - 2 * ry);
                  if (!hits) break;
                  cy -= h + 2 * ry;
                }
                placed.push({ x1, y1: cy - h, x2: x1 + w, y2: cy });
                ctx.fillStyle = col;
                ctx.textAlign = align;
                ctx.fillText(txt, x, cy);
                ctx.restore();
              };

              // 1. Day Boxes (Mon-Fri)
              if (s.showDayBoxes) {
                for (const d of days) {
                  if (d.dow > 4 || !showWk(d.w)) continue;
                  const x1 = xOf(d.tStart);
                  const x2 = xOf(d.tEnd);
                  const pad = (d.hod - d.lod) * 0.1;
                  const y1 = yOf(d.hod + pad);
                  const y2 = yOf(d.lod - pad);
                  if (x1 === null || x2 === null || y1 === null || y2 === null) continue;
                  ctx.save();
                  ctx.globalAlpha = s.boxOpacity;
                  ctx.fillStyle = s.dayBoxColor;
                  ctx.fillRect(x1, y1, Math.max(2, x2 - x1), y2 - y1);
                  ctx.globalAlpha = 0.28;
                  ctx.strokeStyle = s.dayBoxColor;
                  ctx.lineWidth = Math.max(1, rx);
                  ctx.strokeRect(x1, y1, Math.max(2, x2 - x1), y2 - y1);
                  ctx.restore();
                  drawText(dayName(d.dow), (x1 + x2) / 2, y1 - 5 * ry, s.dayBoxColor, "center");
                }
              }

              // 2. Session Boxes
              if (s.showSessions) {
                for (const se of sessions) {
                  const x1 = xOf(se.tStart);
                  const x2 = xOf(se.tEnd);
                  const y1 = yOf(se.hi);
                  const y2 = yOf(se.lo);
                  if (x1 === null || x2 === null || y1 === null || y2 === null) continue;
                  ctx.save();
                  ctx.globalAlpha = s.boxOpacity;
                  ctx.fillStyle = se.col;
                  ctx.fillRect(x1, y1, Math.max(2, x2 - x1), y2 - y1);
                  ctx.globalAlpha = Math.min(0.65, s.boxOpacity + 0.3);
                  ctx.strokeStyle = se.col;
                  ctx.lineWidth = Math.max(1, rx);
                  ctx.strokeRect(x1, y1, Math.max(2, x2 - x1), y2 - y1);
                  ctx.restore();
                  drawText(se.name, x1 + 2 * rx, y1 - 4 * ry, se.col);
                }
              }

              // 3. Vector Candles
              if (s.showVectors) {
                for (const v of vectors) {
                  const x = xOf(v.t);
                  const y1 = yOf(v.hi);
                  const y2 = yOf(v.lo);
                  if (x === null || y1 === null || y2 === null) continue;
                  const col = v.bull ? s.bullVecColor : s.bearVecColor;
                  ctx.save();
                  ctx.globalAlpha = 0.22;
                  ctx.fillStyle = col;
                  ctx.fillRect(x - 4 * rx, y1, 8 * rx, Math.max(2, y2 - y1));
                  ctx.globalAlpha = 0.8;
                  ctx.strokeStyle = col;
                  ctx.lineWidth = Math.max(1, rx);
                  ctx.strokeRect(x - 4 * rx, y1, 8 * rx, Math.max(2, y2 - y1));
                  ctx.restore();
                  drawText(v.tag, x, y1 - 4 * ry, col, "center");
                }
              }

              // 4. Daily HOD / LOD / 18:00 Open
              if (s.showDailyHodLod) {
                for (const d of days) {
                  if (!showWk(d.w)) continue;
                  const xEnd = xOf(d.tEnd);
                  if (xEnd === null) continue;
                  const drawLv = (t1: number, price: number, lbl: string) => {
                    const x1 = xOf(t1);
                    const y = yOf(price);
                    if (x1 === null || y === null) return;
                    ctx.save();
                    ctx.strokeStyle = s.hodColor;
                    ctx.globalAlpha = 0.7;
                    ctx.lineWidth = Math.max(1, s.lineWidth * rx);
                    ctx.beginPath();
                    ctx.moveTo(x1, y);
                    ctx.lineTo(xEnd, y);
                    ctx.stroke();
                    ctx.restore();
                    drawText(lbl, xEnd - 2 * rx, y - 4 * ry, s.hodColor, "right");
                  };
                  drawLv(d.hodT, d.hod, "HOD");
                  drawLv(d.tStart, d.o, "18:00");
                  drawLv(d.lodT, d.lod, "LOD");
                }
              }

              // 5. Weekly HOTW / LOTW / W.OPEN
              if (s.showWeeklyHotwLotw) {
                for (const w of weeks) {
                  if (!showWk(w.id)) continue;
                  const xEnd = xOf(w.tEnd);
                  if (xEnd === null) continue;
                  const isCur = w.id === curWeek;
                  const drawWk = (t1: number, price: number, lbl: string, col: string) => {
                    const x1 = xOf(t1);
                    const y = yOf(price);
                    if (x1 === null || y === null) return;
                    ctx.save();
                    ctx.setLineDash(isCur ? [6 * rx, 4 * rx] : [2 * rx, 3 * rx]);
                    ctx.strokeStyle = col;
                    ctx.lineWidth = Math.max(1.1, s.lineWidth * rx);
                    ctx.beginPath();
                    ctx.moveTo(x1, y);
                    ctx.lineTo(xEnd, y);
                    ctx.stroke();
                    ctx.restore();
                    drawText(isCur ? lbl : `P.${lbl}`, xEnd - 2 * rx, y - 4 * ry, col, "right");
                  };
                  drawWk(w.hotwT, w.hotw, "HOTW", s.hotwColor);
                  drawWk(w.lotwT, w.lotw, "LOTW", s.lotwColor);
                  drawWk(w.tStart, w.o, "W.OPEN", s.wopenColor);
                }
              }
            });
          },
        }),
      },
    ];
  }
}
