# Glass Price Scanner — Full Store Listing (DRAFT — not published)

## App name
Glass Price Scanner

## Subtitle
Instant price checks, hands-free

## Short description (80 chars max)
Scan a barcode, see the price and a cheaper option — hands-free. (67 chars)

## Full description
Glass Price Scanner turns your smart glasses into a hands-free deal checker. Point
the camera at any product barcode and a compact HUD card appears with the product
name, current price, a 7-day price-history sparkline, and the cheapest nearby
alternative — all without pulling out your phone.

Built for quick reads while you're walking the aisle: large touch targets, a
voice fallback for every action, and a minimal high-contrast overlay that stays
out of your way. Save items to a shopping list or review your scan history later.
Works offline after the first load (PWA), and is available in 10 languages
including right-to-left Arabic support.

The first 10 scans are free. After that, unlimited scanning is $2.99/month.

Price and "cheapest alternative" figures are general shopping estimates to help you
compare, not a guarantee of in-store pricing — always confirm the shelf price at
checkout. This app is for shopping/budgeting convenience only; it makes no
health, nutrition, or medical claims.

## Keywords
price scanner, barcode scanner, price comparison, smart glasses, shopping assistant,
deal finder, HUD, price history, shopping list, AR shopping

## Category
Shopping

## Screenshot captions (5)
1. "Point and scan — the HUD reads the barcode instantly."
2. "See the price, a 7-day trend, and a cheaper option nearby."
3. "Add to your shopping list without touching your phone."
4. "Review your full scan history anytime."
5. "Available in 10 languages, including right-to-left layouts."

## Privacy / data-use summary
- Scan history and shopping list are stored locally on-device (localStorage); not
  uploaded to any server by this app.
- Barcode lookups call the public Open Food Facts database to fetch product name/
  image; no personal data is sent with that request beyond the scanned code.
- Camera access is used only for barcode scanning and is never recorded or stored.
- Optional account sign-in (email/password) is used only to sync subscription
  status; no data is sold or shared with third parties.
- A cookie-consent banner gates analytics (Google Analytics) — analytics only load
  after explicit accept.

## Support notes
- No real purchase is required to try the app — first 10 scans are free.
- If a product doesn't scan, lighting and barcode glare are the most common causes;
  try tilting the glasses slightly or moving to better light.
- Reported issues: no real paid price-comparison API yet (prices are estimated),
  and on-device hardware testing is pending — see `ISSUES.md`.
