export type Bar = {
  time: number; // UNIX seconds (UTC)
  open: number;
  high: number;
  low: number;
  close: number;
};

export type TimeframeId = "1m" | "2m" | "3m" | "5m" | "15m" | "30m" | "1H" | "4H" | "1D" | "1W";

export const TIMEFRAMES: { id: TimeframeId; sec: number; label: string }[] = [
  { id: "1m", sec: 60, label: "1m" },
  { id: "2m", sec: 120, label: "2m" },
  { id: "3m", sec: 180, label: "3m" },
  { id: "5m", sec: 300, label: "5m" },
  { id: "15m", sec: 900, label: "15m" },
  { id: "30m", sec: 1800, label: "30m" },
  { id: "1H", sec: 3600, label: "1h" },
  { id: "4H", sec: 14400, label: "4h" },
  { id: "1D", sec: 86400, label: "1D" },
  { id: "1W", sec: 604800, label: "1W" },
];

const DB_NAME = "xtradin_lwc_bars";
const STORE = "series";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Save bars as compact Float64Array in IndexedDB (instant reload, handles huge months). */
export async function saveBarsToIdb(bars: Bar[]): Promise<void> {
  try {
    const buf = new Float64Array(bars.length * 5);
    for (let i = 0; i < bars.length; i++) {
      const o = i * 5;
      const b = bars[i];
      buf[o] = b.time;
      buf[o + 1] = b.open;
      buf[o + 2] = b.high;
      buf[o + 3] = b.low;
      buf[o + 4] = b.close;
    }
    const db = await openDb();
    await new Promise<void>((res, rej) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(buf, "XAUUSDm");
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  } catch {
    /* ignore */
  }
}

export async function loadBarsFromIdb(): Promise<Bar[]> {
  try {
    const db = await openDb();
    const buf = await new Promise<Float64Array | undefined>((res, rej) => {
      const tx = db.transaction(STORE, "readonly");
      const req = tx.objectStore(STORE).get("XAUUSDm");
      req.onsuccess = () => res(req.result as Float64Array | undefined);
      req.onerror = () => rej(req.error);
    });
    if (!buf || buf.length === 0) return [];
    const n = Math.floor(buf.length / 5);
    const out: Bar[] = new Array(n);
    for (let i = 0; i < n; i++) {
      const o = i * 5;
      out[i] = { time: buf[o], open: buf[o + 1], high: buf[o + 2], low: buf[o + 3], close: buf[o + 4] };
    }
    return out;
  } catch {
    return [];
  }
}

function splitCsv(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') inQ = !inQ;
    else if (ch === "," && !inQ) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  out.push(cur.trim());
  return out;
}

/** Handles Exness `"2026-01-01 23:00:00.123Z"`, ISO-8601, and UNIX sec/ms. */
function parseStamp(raw: string): number | null {
  const s = raw.trim().replace(/"/g, "");
  if (!s) return null;
  const num = Number(s);
  if (Number.isFinite(num) && /^\d+(\.\d+)?$/.test(s)) {
    return Math.floor(num > 1e11 ? num / 1000 : num);
  }
  const iso = s.includes(" ") && !s.includes("T") ? s.replace(" ", "T") : s;
  const ms = Date.parse(iso.endsWith("Z") ? iso : `${iso}Z`);
  if (!Number.isFinite(ms)) return null;
  return Math.floor(ms / 1000);
}

/** Stream-parse a large Exness tick CSV or OHLC bar CSV without freezing WebView RAM. */
export async function parseCsvFile(file: File, onProgress?: (pct: number) => void): Promise<Bar[]> {
  const text = await file.text();
  const lines = text.split(/\r?\n/);
  if (lines.length === 0) return [];
  const header = lines[0].toLowerCase();
  const isTick = header.includes("bid") && (header.includes("timestamp") || header.includes("time"));

  if (isTick) {
    const hCols = splitCsv(header);
    const tsIdx = hCols.findIndex((c) => c.includes("timestamp") || c.includes("time"));
    const bidIdx = hCols.findIndex((c) => c.includes("bid"));
    const askIdx = hCols.findIndex((c) => c.includes("ask"));
    if (tsIdx < 0 || bidIdx < 0) return [];

    const buckets = new Map<number, Bar>();
    for (let i = 1; i < lines.length; i++) {
      if (i % 50000 === 0 && onProgress) {
        onProgress(Math.round((i / lines.length) * 100));
        await new Promise((r) => setTimeout(r, 0));
      }
      const line = lines[i].trim();
      if (!line) continue;
      const cols = splitCsv(line);
      const sec = parseStamp(cols[tsIdx] ?? "");
      if (sec === null) continue;
      const bid = Number(cols[bidIdx]);
      if (!Number.isFinite(bid) || bid <= 0) continue;
      const ask = askIdx >= 0 ? Number(cols[askIdx]) : NaN;
      const price = Number.isFinite(ask) && ask > 0 ? (bid + ask) * 0.5 : bid;
      const bucket = Math.floor(sec / 60) * 60;
      const existing = buckets.get(bucket);
      if (!existing) {
        buckets.set(bucket, { time: bucket, open: price, high: price, low: price, close: price });
      } else {
        if (price > existing.high) existing.high = price;
        if (price < existing.low) existing.low = price;
        existing.close = price;
      }
    }
    return [...buckets.values()].sort((a, b) => a.time - b.time);
  }

  // OHLC CSV
  const out: Bar[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (i === 0 && (line.toLowerCase().includes("open") || line.toLowerCase().includes("time"))) continue;
    const cols = splitCsv(line);
    if (cols.length < 5) continue;
    const sec = parseStamp(cols[0]);
    const o = Number(cols[1]);
    const h = Number(cols[2]);
    const l = Number(cols[3]);
    const c = Number(cols[4]);
    if (sec === null || ![o, h, l, c].every(Number.isFinite)) continue;
    out.push({ time: sec, open: o, high: h, low: l, close: c });
  }
  out.sort((a, b) => a.time - b.time);
  return out;
}

export function mergeBars(existing: Bar[], incoming: Bar[]): Bar[] {
  const map = new Map<number, Bar>();
  for (const b of existing) map.set(b.time, b);
  for (const b of incoming) map.set(b.time, b);
  return [...map.values()].sort((a, b) => a.time - b.time);
}

export function resampleBars(base: Bar[], tfId: TimeframeId): Bar[] {
  const sec = TIMEFRAMES.find((t) => t.id === tfId)?.sec ?? 300;
  if (sec <= 60 || base.length === 0) return base;
  const out: Bar[] = [];
  let cur: Bar | null = null;
  for (const b of base) {
    const bucket = Math.floor(b.time / sec) * sec;
    if (!cur || cur.time !== bucket) {
      if (cur) out.push(cur);
      cur = { time: bucket, open: b.open, high: b.high, low: b.low, close: b.close };
    } else {
      if (b.high > cur.high) cur.high = b.high;
      if (b.low < cur.low) cur.low = b.low;
      cur.close = b.close;
    }
  }
  if (cur) out.push(cur);
  return out;
}

export function generateSampleXauusd(): Bar[] {
  const out: Bar[] = [];
  const start = Math.floor(Date.UTC(2026, 0, 4, 23, 0, 0) / 1000);
  let p = 2642.5;
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 14 * 24 * 12; i++) {
    const t = start + i * 300;
    const d = new Date(t * 1000);
    if (d.getUTCDay() === 6) continue;
    const h = d.getUTCHours();
    const vol = h >= 7 && h <= 16 ? 1.8 : 0.7;
    const drift = Math.sin(i * 0.04) * 0.35 + (rand() - 0.5) * vol * 1.5;
    const o = p;
    const c = o + drift;
    const high = Math.max(o, c) + rand() * vol;
    const low = Math.min(o, c) - rand() * vol;
    out.push({ time: t, open: o, high, low, close: c });
    p = c;
  }
  return out;
}
