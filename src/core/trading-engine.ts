import type { Bar } from "./csv-engine";
import { sessionNameNy } from "./ny-dst";

export type TradeSide = "long" | "short";
export type OrderType = "market" | "limit";
export type OrderStatus = "pending" | "open" | "closed";

export type Trade = {
  id: string;
  side: TradeSide;
  orderType: OrderType;
  status: OrderStatus;
  qty: number;
  entryPrice: number;
  exitPrice?: number;
  stopLoss: number;
  takeProfit: number;
  placedTime: number;
  entryTime?: number;
  exitTime?: number;
  session: string;
  pnl: number;
  rMultiple: number;
};

export type JournalStats = {
  total: number;
  wins: number;
  losses: number;
  winRate: number;
  netPnl: number;
  expectancy: number;
  profitFactor: number;
  avgWin: number;
  avgLoss: number;
  avgRR: number;
  avgWinSec: number;
  avgLossSec: number;
};

/**
 * Multi-trade pyramiding broker with Exness spread simulation.
 * Every order stays independent — opening a 2nd trade never closes the 1st.
 */
export class TradingEngine {
  trades: Trade[] = [];
  private seq = 0;

  placeOrder(params: {
    side: TradeSide;
    orderType: OrderType;
    qty: number;
    entryPrice: number;
    stopLoss: number;
    takeProfit: number;
    currentTime: number;
    currentMid: number;
    spread: number;
  }): Trade {
    const half = params.spread * 0.5;
    const isMarket = params.orderType === "market";
    const fill = params.side === "long" ? params.currentMid + half : params.currentMid - half;
    const t: Trade = {
      id: `T${++this.seq}`,
      side: params.side,
      orderType: params.orderType,
      status: isMarket ? "open" : "pending",
      qty: params.qty,
      entryPrice: isMarket ? fill : params.entryPrice,
      stopLoss: params.stopLoss,
      takeProfit: params.takeProfit,
      placedTime: params.currentTime,
      entryTime: isMarket ? params.currentTime : undefined,
      session: sessionNameNy(params.currentTime),
      pnl: 0,
      rMultiple: 0,
    };
    this.trades.unshift(t);
    return t;
  }

  onBar(bar: Bar, spread: number): void {
    const half = spread * 0.5;
    for (let i = 0; i < this.trades.length; i++) {
      const t = this.trades[i];
      if (t.status === "pending") {
        const filled = t.side === "long" ? bar.low + half <= t.entryPrice : bar.high - half >= t.entryPrice;
        if (filled) {
          t.status = "open";
          t.entryTime = bar.time;
        }
      }
      if (t.status === "open") {
        const isLong = t.side === "long";
        const hitSl = isLong ? bar.low - half <= t.stopLoss : bar.high + half >= t.stopLoss;
        const hitTp = isLong ? bar.high - half >= t.takeProfit : bar.low + half <= t.takeProfit;
        if (hitSl || hitTp) {
          this.closeTrade(t, hitSl ? t.stopLoss : t.takeProfit, bar.time);
        }
      }
    }
  }

  closeById(id: string, currentMid: number, currentTime: number, spread: number): void {
    const idx = this.trades.findIndex((t) => t.id === id);
    if (idx < 0) return;
    const t = this.trades[idx];
    if (t.status === "pending") {
      this.trades.splice(idx, 1);
      return;
    }
    if (t.status === "open") {
      const half = spread * 0.5;
      this.closeTrade(t, t.side === "long" ? currentMid - half : currentMid + half, currentTime);
    }
  }

  private closeTrade(t: Trade, exitPrice: number, exitTime: number): void {
    const diff = t.side === "long" ? exitPrice - t.entryPrice : t.entryPrice - exitPrice;
    const risk = Math.abs(t.entryPrice - t.stopLoss);
    t.status = "closed";
    t.exitPrice = exitPrice;
    t.exitTime = exitTime;
    t.rMultiple = risk > 0 ? diff / risk : 0;
    t.pnl = diff * t.qty * 100;
  }

  stats(list = this.trades): JournalStats {
    const closed = list.filter((t) => t.status === "closed");
    const wins = closed.filter((t) => t.pnl > 0);
    const losses = closed.filter((t) => t.pnl < 0);
    const gp = wins.reduce((s, t) => s + t.pnl, 0);
    const gl = losses.reduce((s, t) => s + Math.abs(t.pnl), 0);
    const avgWin = wins.length ? gp / wins.length : 0;
    const avgLoss = losses.length ? gl / losses.length : 0;
    const dur = (t: Trade) => Math.max(0, (t.exitTime ?? t.entryTime ?? 0) - (t.entryTime ?? 0));
    return {
      total: closed.length,
      wins: wins.length,
      losses: losses.length,
      winRate: closed.length ? (wins.length / closed.length) * 100 : 0,
      netPnl: gp - gl,
      expectancy: closed.length ? (wins.length / closed.length) * avgWin - (losses.length / closed.length) * avgLoss : 0,
      profitFactor: gl > 0 ? gp / gl : gp > 0 ? Infinity : 0,
      avgWin,
      avgLoss,
      avgRR: closed.length ? closed.reduce((s, t) => s + t.rMultiple, 0) / closed.length : 0,
      avgWinSec: wins.length ? wins.reduce((s, t) => s + dur(t), 0) / wins.length : 0,
      avgLossSec: losses.length ? losses.reduce((s, t) => s + dur(t), 0) / losses.length : 0,
    };
  }
}

export function formatDur(sec: number): string {
  const s = Math.round(sec);
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
