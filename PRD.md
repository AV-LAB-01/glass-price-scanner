# PRD — Glass Price Scanner

## Problem
Shoppers standing in a store aisle can't quickly tell if a product is a good deal or
where it's cheaper elsewhere without pulling out a phone, opening an app, and typing
a search. Smart glasses (Meta Ray-Ban Display class) can show this hands-free, but
need a HUD interface that works inside a tight 600x600 viewport with simple inputs
(swipe, pinch/EMG, voice, touchpad) instead of a keyboard.

## Users
- Budget-conscious grocery/retail shoppers who want instant price-check while browsing.
- Early adopters of smart-glasses hardware (Meta Ray-Ban Display) looking for useful
  everyday utility apps, not just notifications.

## Core features (implemented)
1. Camera + barcode scan (ZXing) → product lookup (Open Food Facts API).
2. HUD overlay: reticle, scan pulse, bottom sheet with product name/brand/image.
3. Price display + "cheaper elsewhere" comparison + 7-point price-history sparkline.
4. Add to shopping list / scan history, both persisted in localStorage.
5. 10 free scans, then a paywall modal (Stripe.js placeholder) at $2.99/mo.
6. Auth placeholder (Supabase) — optional login, not required to use core scan feature.
7. Settings panel: language switch across 10 locales (incl. RTL Arabic).
8. PWA: manifest + service worker offline caching; GDPR cookie banner gating GA4.

## MVP scope
Everything in "Core features" above is the MVP and is already built and functional
in `index.html`. This round adds: a phone-browser demo (no glasses hardware needed),
Node-testable business-logic modules, a build/serve pipeline producing a static
`dist/`, and draft store/promo copy.

## Non-goals (this round)
- Real paid UPC/price-comparison API integration (flagged in ISSUES.md, needs a paid
  key — out of scope for a free/local build pass).
- Real Stripe/Supabase backend wiring — CDN SDKs are loaded but keys are placeholders;
  "Subscribe" and "Sign in" just flip local state for demo purposes.
- On-device testing on actual Meta Ray-Ban hardware (human-only, requires device).
- Publishing, store submission, or posting anything (human-only, explicit-yes only).

## Known constraints
- 600x600 fixed HUD viewport, must stay legible on tiny glasses display.
- Large touch targets (EMG/Neural Band gestures are imprecise, not pixel-accurate).
- No heavy animation (battery drain on glasses hardware).
- Every action needs a non-visual (voice) fallback per BRAND.md tone rules.
