# XTRADIN LWC Mobile (Option B)

Lean, mobile-first offline **XAUUSD** backtester built on the real **TradingView `lightweight-charts` v5.4** + **`lightweight-charts-drawing` v0.12.1**, styled with **OpenMarket's minimalist dark mobile chrome**.

## Why it avoids the earlier OpenTrader APK issues
- **Instant boot (< 200ms):** Zero desktop shell, zero `tauri-plugin-store`, zero Monaco Editor, zero live WebSocket brokers, zero 11 MB indicators chunk.
- **Real TradingView drawings on touch:** Uses `DrawingManager({ touchHitTolerance: 18, magnet: "weak" })` with real hit-testing, body drag, anchor resize, undo/redo, and Long/Short position tools.
- **One continuous session:** Exness tick CSVs (`"2026-01-01 23:00:00.123Z"`) and OHLC CSVs merge seamlessly into IndexedDB while preserving your exact replay candle.
- **Exact `America/New_York` DST:** Automatic EST (`UTC-5` in January/winter) and EDT (`UTC-4` in summer).
- **All 5 GPU-rendered indicators included** (`Show This Week` / `Show Previous Week` on every single one):
  - `Daily HOD / LOD / 18:00`
  - `Sessions (Asia / London / NY)`
  - `Weekly HOTW / LOTW / W.OPEN`
  - `Day Boxes (Mon–Fri)`
  - `Vector Candles (Pre/Post Sessions)`

## Build APK automatically on GitHub
1. Create a new GitHub repo and push this folder to `main`.
2. Open **Actions** → **Build Android APK** → download **`XTRADIN-LWC-Mobile-APK`**.

## Local dev
```bash
npm install
npm run dev
```
