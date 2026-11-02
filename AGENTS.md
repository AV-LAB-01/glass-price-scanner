# AGENTS.md — glass-price-scanner

## What it is
A Meta Ray-Ban Display (600×600) HUD app: point the camera at a barcode and see an
instant price comparison, a 7-point price-history sparkline and a "cheapest
elsewhere" hint. 10 free scans, then a $2.99/mo paywall. Source: `README.md`/`PRD.md`.

## Stack and layout
Vanilla HTML/CSS/JS PWA, no dependencies, 600×600 fixed HUD, `mrbd-web-app-capable`.
- `index.html` — full app (camera, ZXing barcode, Open Food Facts lookup, HUD).
- `demo.html` — phone-browser demo: canned sample scans, no camera decoding.
- `price-utils.js` — pure logic shared by app/demo/tests (format, sparkline, paywall, base price).
- `scripts/build.mjs` — static-file allowlist copy into `dist/`; `scripts/serve.mjs` — LAN server.
- `locales/` (10 locales incl. RTL Arabic), `store-art/`, `tests/`, `assets/`, `dist/` (generated).
- `v101*`/`v201*`/`v301*` — empty Unreal stub folders, gitignored, not the product.

## Run, build, test
- `npm test` → `node --test tests/*.test.js` (pure Node, no DOM/network).
- `npm run build` → `node scripts/build.mjs` (dist preserved, allowlisted files only).
- `npm run serve` → `node scripts/serve.mjs`, binds 0.0.0.0, port 8080 (`PORT` overrides).
- After build+serve: open `http://<PC-LAN-IP>:8080/demo.html` on a phone.
- Check `D:\MASTER.env` for port conflicts before serving.

## Current state
- `npm test`: 15 passed / 0 failed; `npm run build` succeeds (12 files in `dist/`) — verified 2026-10-28.
- Works: scan → HUD → price detail, list/history in localStorage, paywall gate, i18n, PWA + SW, legal pages, marketing page.
- Stubbed/simulated: prices/history are derived client-side (`derivePrice`/`deriveAltPrice`); Supabase auth and Stripe are placeholder keys that only flip local state; no paid UPC/price API.
- Git repo with origin `git@github.com:AV-LAB-01/glass-price-scanner.git` (private); 2 commits.
- No real-browser or Ray-Ban device test (unverified).

## Next 3 steps
1. Human: run `npm run build && npm run serve`, open `demo.html` on a phone, then on Ray-Ban Display.
2. Replace simulated pricing with a real price API behind a server-side key (needs a paid account).
3. Full WCAG pass on both pages (focus order, contrast, keyboard trap in panels/modals).

## Human-only
GlassApps/store submission and any publishing; paid UPC/price API signup; real
Supabase + Stripe project and live keys; device testing; any spend or price change.

## Rules
Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`.
Hub rules: `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md`.
Secrets (`CREDENTIALS.md`, `.env*`, keys) are gitignored — never commit or print them.
