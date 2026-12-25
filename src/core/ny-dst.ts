/**
 * Exact America/New_York DST time helper (zero dependencies).
 * Automatically uses EST (UTC-5) in winter / January and EDT (UTC-4) in summer.
 */
const nyFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  weekday: "short",
  hourCycle: "h23",
});

const WK_MAP: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export type NyParts = {
  year: number;
  month: number; // 0-indexed
  day: number;
  hour: number;
  minute: number;
  dow: number; // 0=Sun..6=Sat
  localEpochSec: number;
  sessionId: number; // resets 18:00 NY
  weekId: number; // resets Sun 18:00 NY
  tradingDow: number; // 0=Mon..6=Sun
  minuteOfDay: number;
};

export function getNyParts(utcSec: number): NyParts {
  const parts = nyFmt.formatToParts(new Date(utcSec * 1000));
  const get = (t: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === t)?.value ?? "0";
  const year = Number(get("year"));
  const month = Number(get("month")) - 1;
  const day = Number(get("day"));
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));
  const dow = WK_MAP[get("weekday")] ?? 0;
  const localEpochSec = Math.floor(Date.UTC(year, month, day, hour, minute, 0) / 1000);
  const sessionId = Math.floor((localEpochSec - 18 * 3600) / 86400);
  const weekId = Math.floor((sessionId + 4) / 7);
  const tradingDow = (((sessionId + 4) % 7) + 7) % 7;
  return {
    year,
    month,
    day,
    hour,
    minute,
    dow,
    localEpochSec,
    sessionId,
    weekId,
    tradingDow,
    minuteOfDay: hour * 60 + minute,
  };
}

/** Convert NY wall-clock date/time to true UTC seconds (accurate across DST transitions). */
export function nyLocalToUtc(year: number, month0: number, day: number, hour: number, minute: number): number {
  const rough = Math.floor(Date.UTC(year, month0, day, hour, minute, 0) / 1000);
  const probe = getNyParts(rough);
  const offset = probe.localEpochSec - rough;
  const refined = rough - offset;
  const probe2 = getNyParts(refined);
  const offset2 = probe2.localEpochSec - refined;
  return rough - offset2;
}

export function sessionNameNy(utcSec: number): string {
  const h = getNyParts(utcSec).hour;
  if (h >= 20 || h < 0) return "Asia";
  if (h >= 2 && h < 5) return "London";
  if (h >= 8 && h < 11) return "NY";
  if (h >= 11 && h < 13) return "NY PM";
  if (h >= 18 && h < 20) return "Daily Open";
  return "Off-session";
}

export function formatNyShort(utcSec: number): string {
  const p = getNyParts(utcSec);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(p.month + 1)}-${pad(p.day)} ${pad(p.hour)}:${pad(p.minute)}`;
}

export function dayName(tradingDow: number, short = true): string {
  const s = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const f = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const i = Math.max(0, Math.min(6, tradingDow));
  return short ? s[i] : f[i];
}

export function nextSessionOpenUtc(curSec: number, kind: "weekly" | "daily" | "asia" | "london" | "ny"): number {
  const p = getNyParts(curSec);
  if (kind === "weekly") {
    const add = (7 - p.dow) % 7;
    let t = nyLocalToUtc(p.year, p.month, p.day + add, 18, 0);
    if (t <= curSec + 60) t = nyLocalToUtc(p.year, p.month, p.day + add + 7, 18, 0);
    return t;
  }
  const hourMap = { daily: 18, asia: 20, london: 2, ny: 8 };
  const h = hourMap[kind];
  let add = 0;
  let t = nyLocalToUtc(p.year, p.month, p.day, h, 0);
  if (t <= curSec + 60) {
    add = 1;
    t = nyLocalToUtc(p.year, p.month, p.day + add, h, 0);
  }
  const tp = getNyParts(t);
  if (tp.dow === 6) t = nyLocalToUtc(tp.year, tp.month, tp.day + 1, h, 0);
  return t;
}
