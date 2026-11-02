
## 2026-10-21 — Review/fix/test round 3

- Initial verification: npm test passed 5/5; npm run build passed. The existing build removed and recreated dist on that first run before inspection. Replaced that behaviour with an explicit static-file allowlist that preserves existing output and excludes internal files. No later build deletes files.
- Made manifest URLs and service-worker precache/fallback URLs relative; included demo, utility and icon assets; isolated the new cache by registration scope and avoided cross-origin interception.
- Fixed malformed stored arrays/items/counts, unavailable storage writes, account settings target, rejected scanner promises, duplicate pending barcode callbacks, external image attribute escaping, and non-finite formatted prices.
- Fixed demo badge toggling despite browser colour normalisation. Demo remains usable without camera/microphone; phone viewport and HUD width scaling checked in source.
- Added static-server path containment to prevent access outside dist.
- Added 10 regression tests (15 total); final npm test and npm run build passed. All six eligible JS/MJS files passed node --check; inline scripts compiled; both built pages and every static local src/href target checked.
- Demo verification uses Node VM with a DOM stub, not a rendered phone/browser or glasses device. No network requests or service integrations tested. Existing retailer prices/history are simulated; auth/payments remain placeholders.

## 2026-11-02 — re-verify (claude, light pass)
- Verified: `npm test` (node --test) -> 15/15 pass. Nothing failing; no code changes.
- Committed hub-generated AGENTS.md / AUTOPILOT-HANDOFF.md / source-of-truth.htm / style-sheets/ that were untracked. Not pushed.
