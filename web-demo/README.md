# Vpulz Share Card Web Pilot

A lightweight, no-build HTML page to try share-card generation in the browser.

## Run it
- Open `web-demo/index.html` directly in your browser (no server required).
- Click **Generate trial workout** to create an artificial session.
- Use **Download PNG** to export at high DPI (pixelRatio 3).
- Use **Share** to invoke the Web Share API (falls back to download if unsupported).

## What it shows
- Auto-generated workout summary (duration, PRs, intensity, volume by exercise).
- Cyber-style card layout sized for 9:16 social export.
- Quick bars for per-exercise volume and a top-movers list.

## Notes
- The Web Share API with files is supported on most mobile browsers; desktop support varies.
- The HTML uses `html-to-image` from a CDN; no bundling is needed.
