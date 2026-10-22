# Glass Price Scanner — Build/Improve Loop Notes

## Round 1 — 2026-10-21

Starting state: Tier A, V3-labeled app. Core HUD (barcode scan, price card, sparkline,
shopping list, history, paywall, i18n, PWA) was already built and working in
`index.html` with a tested `price-utils.js` module. What was missing was project
packaging, a phone-testable demo, and a formal PRD/promo doc set.

Added this round:
- `PRD.md` — problem/users/MVP scope written from `SOUL.md`, `BRAND.md`, `ISSUES.md`,
  and the existing code (no PRD existed before).
- `package.json` (new, zero dependencies) with `test`, `build`, `serve` scripts.
- `scripts/build.mjs` — copies the runnable static app into `dist/`, excluding
  internal `.md` docs, `tests/`, `scripts/`, `node_modules/`, `dist/` itself, and
  the Unreal stub folders (`v101*`/`v201*`/`v301*`). Verified output folder listing.
- `scripts/serve.mjs` — static file server for `dist/`, binds `0.0.0.0`, `PORT` env
  overrides default 8080. Verified `/`, `/demo.html`, `/price-utils.js`,
  `/manifest.json`, `/sw.js` return 200 and an unknown path returns 404.
- `demo.html` — phone-browser demo: the same 600x600 HUD canvas CSS-scaled to fit a
  phone width, with on-screen buttons simulating barcode scan, voice command,
  gesture, and temple-tap inputs (4 canned sample products, reuses `price-utils.js`
  for price formatting/sparkline math so the demo and the real app can't drift).
  An optional "Try real camera" button calls `getUserMedia` and falls back to a
  clear message if it's unavailable (plain-http LAN access, no HTTPS). Linked from
  `index.html`'s top promo bar ("Try phone demo").
- `README.md`, `STORE-LISTING-FULL.md` (fuller draft alongside the existing,
  untouched `store-listing.md`), `PROMO-ASSETS.md`.
- `ISSUES.md` updated — ticked the new packaging/demo/docs items, added a note
  about the `node --test tests/` directory-arg quirk on this machine's Node build.

Verified working: `npm test` (3/3 pass), `npm run build` (dist/ contents checked),
`npm run serve` (manual HTTP checks on 5 routes, all correct status codes).

Not touched: `index.html` app logic (beyond the one-line demo link in the promo
bar), `price-utils.js`, existing locales, `marketing.html`, `store-listing.md`,
privacy/terms pages, or the `v101*`/`v201*`/`v301*` Unreal stub folders.

## Carried forward to round 2 (if it happens)
- Real UPC/price-comparison API is still a paid-key gap — flagged, not blocking.
- No on-device Meta Ray-Ban testing yet (human-only).
- Accessibility (ARIA) audit and real voice/gesture hardware mapping still open.

## Round 2 — 2026-10-21

Starting state: Tier A, round-1 output verified clean (npm test 3/3, npm run build
exit 0, dist/index.html + dist/demo.html present). Picked up the two open MEDIUM/LOW
items that were actually actionable without a paid API key or glasses hardware:
core-logic hardening and a basic accessibility pass.

Added this round:
- `price-utils.js` — two more pieces of HUD business logic extracted out of
  `index.html` and made unit-testable: `isPaywalled(scanCount, maxFreeScans,
  subscribed)` (the free-scan paywall gate) and `basePriceForCategory(name)` (the
  deterministic keyword->base-price lookup from `derivePrice`; per-scan random
  jitter stays inline, since that part isn't meaningfully testable). `index.html`'s
  `onBarcode()` and `derivePrice()` now call into `PU.*` instead of duplicating the
  logic, closing the drift risk the round-1 notes called out for the first two
  helpers.
- `tests/price-utils.test.js` — 2 new test blocks (14 new assertions) covering the
  paywall boundary (exactly at `maxFreeScans`, past it, and the subscribed bypass)
  and the category table (every keyword branch, case-insensitivity, first-match-
  wins order, and the default-price fallback for unknown/empty names). 5/5 tests
  passing (`npm test`).
- `index.html` — basic accessibility pass: `aria-label` added to every icon-only
  button that previously relied on an emoji/glyph alone (`btn-menu`, `btn-auth`,
  `btn-clear-history`, the three panel-close `×` buttons, the auth-modal close-x),
  `role="img"`+`aria-label` on the sparkline `<svg>`, `role="status"`+`aria-live`
  on `#toast`, and `role="status"`+`aria-label` on the scan-count badge. Buttons
  that already had visible text labels (Subscribe, Sign In, Add to List, etc.)
  were left as-is — they already have an accessible name.
- `demo.html` reviewed for the same gap — its on-screen simulated-input buttons
  (`btn-scan`, `btn-voice-add`, `btn-gesture-dismiss`, `btn-temple-menu`) already
  carry visible text alongside the emoji, and the viewport meta tag is present, so
  no changes were needed there.
- `ISSUES.md` — ticked the accessibility line (partial: basic ARIA pass done, full
  WCAG/keyboard-trap audit still open and re-flagged for round 3 or a human pass).

Verified working: `node --check` on `price-utils.js`/`scripts/build.mjs`/
`scripts/serve.mjs` (syntax OK), `npm test` (5/5 pass), `npm run build` (dist/
rebuilt, confirmed `PU.isPaywalled`/`PU.basePriceForCategory` calls present in
`dist/index.html`).

Not touched: `demo.html` logic, `marketing.html`, `store-listing.md`, privacy/terms
pages, locales, `scripts/build.mjs`, `scripts/serve.mjs`, or the `v101*`/`v201*`/
`v301*` Unreal stub folders.

## Carried forward to round 3 (if it happens)
- Full accessibility/WCAG pass (focus order, contrast ratios, keyboard-trap testing
  in panels/modals) — only a basic ARIA-label pass was done this round.
- Real UPC/price-comparison API still a paid-key gap.
- No on-device Meta Ray-Ban testing yet (human-only).
- Voice command integration and Neural Band gesture mapping still unimplemented
  (demo.html simulates these with on-screen buttons only).

## Round 3 — 2026-10-21 (this round, final — max 3 rounds)

Starting state: Tier A, round-2 output verified clean (npm test 5/5, npm run build
exit 0, dist/index.html + dist/demo.html present). By this round the app was
already functionally complete against `PRD.md` from rounds 1-2, so this pass was
a verification + polish-the-remaining-gaps round rather than new features.

Checked and confirmed, no changes needed:
- Core logic in `price-utils.js` and its call sites in `index.html` match PRD.md
  feature list; no bugs found on review.
- The 10-free-scans-then-paywall flow only ever triggers after the user has
  already used the core scan feature 10 times, never before first use — this
  satisfies the hub-wide "onboarding before paywall" rule in
  `D:\AV-HUB\HUB-DASHBOARD\AGENTS.md` without any change needed.

Added this round:
- `demo.html` — brought its ARIA coverage up to the same level as `index.html`
  (which got its pass in round 2): `aria-hidden="true"` on the two decorative
  top-bar glyphs (hamburger, profile icon — neither is interactive), `role="status"`
  + `aria-label` on `#scan-badge`, `role="status"` + `aria-live="polite"` on
  `#toast`, `role="img"` + `aria-label` on the sparkline `<svg>`.
- `ISSUES.md` — reclassified "Voice command integration" and "Neural Band gesture
  mapping" from open to done-at-the-demo-level (both are simulated in `demo.html`
  via buttons wired to the real app handlers; true hardware integration needs the
  physical device/band, same as the existing hardware-gated row). Expanded the
  accessibility LOW item to record the `demo.html` parity work and restate what's
  still open (full WCAG pass, human-only).

Verified working: `npm test` (5/5 pass), `npm run build` (exit 0, dist/ rebuilt),
`node --check` clean on `price-utils.js`, `scripts/build.mjs`, `scripts/serve.mjs`.

Not touched: `index.html` app logic, `price-utils.js` logic, `marketing.html`,
`store-listing.md`, privacy/terms pages, locales, `scripts/build.mjs`,
`scripts/serve.mjs`, or the `v101*`/`v201*`/`v301*` Unreal stub folders.

## Remaining open items (none of these block shipping the V3 web/PWA build)
- Real UPC/price-comparison API — needs a paid key, explicitly out of scope.
- On-device Meta Ray-Ban hardware testing — human-only, needs physical device.
- Full WCAG pass (focus order, contrast ratios, keyboard-trap testing) — flagged
  for a human accessibility review rather than further inline code changes.
- This was round 3 of the max-3 build/improve loop; no further automated rounds
  are expected after this one.
