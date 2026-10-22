# Glass Price Scanner

A smart-glasses HUD app (Meta Ray-Ban Display class). Point the camera at a product
barcode and get an instant price comparison, price-history sparkline, and "cheapest
elsewhere" suggestion, inside a fixed 600x600 HUD overlay. 10 free scans, then a
$2.99/mo paywall. See `PRD.md` for the full product spec.

## Run it

```bash
npm test          # node --test over tests/*.test.js — pure logic, no DOM/network
npm run build      # copies the runnable static app into dist/
npm run serve      # serves dist/ on 0.0.0.0, port 8080 by default (PORT env overrides)
```

After `npm run build && npm run serve`, open `http://<this-PC's-LAN-IP>:8080/demo.html`
on a phone on the same Wi-Fi to try the **phone demo** — no glasses hardware needed.
`index.html` is the full app (also phone/LAN-viewable, but it assumes the 600x600
glasses viewport and a live camera).

## What's in `dist/`

`npm run build` copies the runnable static site — `index.html`, `demo.html`,
`price-utils.js`, `sw.js`, `manifest.json`, `locales/`, icons, and other static
assets — into `dist/`. It excludes internal docs (`*.md`), `tests/`, `scripts/`,
`node_modules/`, the Unreal stub folders (`v101*`/`v201*`/`v301*`), and `dist/`
itself. Deploy `dist/` as-is to any static host or LAN server.

## Known limitations

- Price data is simulated/derived client-side (see `derivePrice`/`deriveAltPrice` in
  `index.html`); there is no real paid UPC/price-comparison API wired in yet
  (tracked in `ISSUES.md`).
- Supabase auth and Stripe billing use placeholder keys — "Sign in" and "Subscribe"
  just flip local demo state, they don't hit real backends.
- Barcode scanning (ZXing) and the Open Food Facts product lookup need a live camera
  and network access, so they only work in `index.html` over HTTPS or localhost, not
  in the phone `demo.html` (which simulates scans with canned sample data instead).
- `demo.html`'s "Try real camera" button is a preview only — it does not run barcode
  decoding; use "Scan next sample item" to see the HUD react.
- Not yet tested on actual Meta Ray-Ban hardware (human-only, needs the device).
