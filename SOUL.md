# glass-price-scanner

## One-Liner
Point at products to see price comparisons from Amazon, Walmart, eBay

## Hub
WEARABLES (D:\APPS\WEARABLES)

## Stage
V3

## Tech
- HTML/CSS/JS (600x600 HUD viewport)
- ZXing-js barcode scanning from CDN
- Open Food Facts API for product lookup
- Supabase auth (CDN placeholder)
- Stripe.js paywall (CDN placeholder)
- localStorage for offline scan history + shopping list
- i18n: 10 locales in locales/ JSON files
- PWA: manifest.json + sw.js with offline caching
- Vanilla JS only — no npm, no framework

## Deploy Targets
- Meta Ray-Ban Display (web app via URL)
- aeternusvita.io/wearables/glass-price-scanner (demo/marketing page)

## Price
2.99/mo

## ROI Score
8/10

## Status
ACTIVE

## Notes
- 10 free scans then paywall
- 600x600px viewport constraint
- Inputs: swipe, pinch (Neural Band EMG), voice, touchpad
- First movers advantage — almost no competition
- GDPR cookie banner + conditional GA4 loading
- marketing.html responsive landing page included

## V3+ (agent)
- Added price-utils.js (formatPrice + sparklinePoints mirror the V3 inline math), tests/price-utils.test.js 3/3, wired into index.html; generated PWA icon-192/512 + og-image.png (teal #00D4AA on #000000).
