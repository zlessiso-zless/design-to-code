# Raily — Indian Railways Live Tracker, Rail Path & Booking

Flighty-style Indian Railways iOS web prototype blending **Flighty's** satellite route map, amber platform badges, 60-day arrival forecast bars, and live rake GPS with a **scenic Vande Bharat journey hero** and interactive **parallax Window Seat preview modal**.

- **Figma File:** https://www.figma.com/design/arpHdDAa2YJwejqLYPLbEL/Untitled?node-id=0-1
- **Stack:** Standalone HTML5 / CSS3 / Vanilla JS (zero build step)

## Screens & Interactive Flows

1. **My Journeys (`Overview / Live / Tickets`)** — Spring-animated segmented switcher, gliding Vande Bharat / Tejas Rajdhani scenic Indian hero illustration, live platform & boarding status, digital QR ticket modal, and clickable **Scenic Window Seat Preview** (`Coach C7, window seat on the Western Ghats side` with live pointer parallax).
2. **Live Rail Path (Flighty Satellite Map + Sheet)** — Full-bleed India Western Corridor satellite map with glowing blue rail path, animated live train marker along the SVG route, two-tone `NDLS`/`MMCT` station pills, `[PRO] Inbound Rake` pill, amber `↗ PF 16` badge, `Live Share` / `Alerts On` pills, and 2-up PNR & Berth cards.
3. **Arrival Forecast & Where's My Train?** — Flighty-inspired 60-day horizontal delay histogram (`Early`, `On Time`, `15m late`, `30m late`, `45m+ late`, `Canceled`) + vertical live GPS station timeline (`NDLS` → `KOTA` → `BRC` → `MMCT`).
4. **Search & Book (IRCTC Live Fares)** — Flighty-style train results with live `3A / 2A / 1A / SL` class fare & availability chips (`AVL`, `RAC`, `WL`), interactive General/Tatkal quota toggle, route swap (`NDLS ⇄ MMCT`), berth preference pills, and instant PNR + QR e-ticket generation.

## Preview Locally

Open `index.html` directly in any modern browser, or serve with:

```bash
npx serve .
```
