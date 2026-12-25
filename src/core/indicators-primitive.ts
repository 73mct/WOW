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
};

/**
 * Single ultra-lightweight GPU canvas primitive rendering all 5 DST-aware
 * indicators directly inside lightweight-charts (zero DOM overhead, 60-120fps).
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
          draw: (target: { useBitmapCoordinateSpace: (cb: (scope: { context: CanvasRenderingContext2D; horizontalPixelRatio: number; verticalPixelRatio: number }) => void) => void }) => {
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
                    if (!asia) asia = { name: "Asia", w: p.weekId, col: "#2962ff", tStart: b.time, tEnd: b.time, hi: b.high, lo: b.low };
                    asia.tEnd = b.time; asia.hi = Math.max(asia.hi, b.high); asia.lo = Math.min(asia.lo, b.low);
                  } else if (asia) { sessions.push(asia); asia = null; }

                  if (h >= 2 && h < 5) {
                    if (!lon) lon = { name: "London", w: p.weekId, col: "#f59e0b", tStart: b.time, tEnd: b.time, hi: b.high, lo: b.low };
                    lon.tEnd = b.time; lon.hi = Math.max(lon.hi, b.high); lon.lo = Math.min(lon.lo, b.low);
                  } else if (lon) { sessions.push(lon); lon = null; }

                  if (h >= 8 && h < 11) {
                    if (!ny) ny = { name: "NY", w: p.weekId, col: "#089981", tStart: b.time, tEnd: b.time, hi: b.high, lo: b.low };
                    ny.tEnd = b.time; ny.hi = Math.max(ny.hi, b.high); ny.lo = Math.min(ny.lo, b.low);
                  } else if (ny) { sessions.push(ny); ny = null; }
                }

                // Vector candles before/after sessions (60m window, 1.8x range, >=50% body)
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

              const drawText = (txt: string, x: number, y: number, col: string, align: CanvasTextAlign = "left") => {
                ctx.save();
                ctx.font = `600 ${Math.round(10 * ry)}px system-ui, -apple-system, sans-serif`;
                ctx.fillStyle = col;
                ctx.textAlign = align;
                ctx.fillText(txt, x, y);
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
                  ctx.fillStyle = `rgba(140,150,168,${s.boxOpacity})`;
                  ctx.strokeStyle = "rgba(140,150,168,0.28)";
                  ctx.lineWidth = Math.max(1, rx);
                  ctx.fillRect(x1, y1, Math.max(2, x2 - x1), y2 - y1);
                  ctx.strokeRect(x1, y1, Math.max(2, x2 - x1), y2 - y1);
                  drawText(dayName(d.dow), (x1 + x2) / 2, y1 - 5 * ry, "#9ba3b4", "center");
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
                  ctx.globalAlpha = Math.min(0.6, s.boxOpacity + 0.3);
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
                  const col = v.bull ? "#00c896" : "#ff416c";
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
                    ctx.strokeStyle = "rgba(176,183,195,0.65)";
                    ctx.lineWidth = Math.max(1, rx);
                    ctx.beginPath();
                    ctx.moveTo(x1, y);
                    ctx.lineTo(xEnd, y);
                    ctx.stroke();
                    drawText(lbl, xEnd - 2 * rx, y - 4 * ry, "#c5cbd6", "right");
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
                    ctx.lineWidth = Math.max(1.2, 1.2 * rx);
                    ctx.beginPath();
                    ctx.moveTo(x1, y);
                    ctx.lineTo(xEnd, y);
                    ctx.stroke();
                    ctx.restore();
                    drawText(isCur ? lbl : `P.${lbl}`, xEnd - 2 * rx, y - 4 * ry, col, "right");
                  };
                  drawWk(w.hotwT, w.hotw, "HOTW", "#f23645");
                  drawWk(w.lotwT, w.lotw, "LOTW", "#089981");
                  drawWk(w.tStart, w.o, "W.OPEN", "#ab47bc");
                }
              }
            });
          },
        }),
      },
    ];
  }
}
