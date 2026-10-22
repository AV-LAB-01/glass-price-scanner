// Glass Price Scanner — pure-logic tests (node --test).
// Run from the app dir: node --test tests/price-utils.test.js
const assert = require('assert');
const test = require('node:test');
const PU = require('../price-utils.js');

test('module exports surface', () => {
  assert.ok(PU);
  assert.strictEqual(typeof PU.formatPrice, 'function');
  assert.strictEqual(typeof PU.sparklinePoints, 'function');
  assert.strictEqual(typeof PU.isPaywalled, 'function');
  assert.strictEqual(typeof PU.basePriceForCategory, 'function');
});

test('formatPrice mirrors inline $ + toFixed(2)', () => {
  assert.strictEqual(PU.formatPrice(12.99), '$12.99');
  assert.strictEqual(PU.formatPrice(5), '$5.00');
  assert.strictEqual(PU.formatPrice(0), '$0.00');
  assert.strictEqual(PU.formatPrice(NaN), '$0.00');
  assert.strictEqual(PU.formatPrice('9.5'), '$9.50');
});

test('sparklinePoints mirrors inline map math (viewBox 0 0 100 34)', () => {
  assert.strictEqual(PU.sparklinePoints([10, 20, 30]), '0,31 50,17 100,3');
  // flat series => range defaults to 1, all y = 34 - 0 - 3 = 31
  assert.strictEqual(PU.sparklinePoints([5, 5, 5]), '0,31 50,31 100,31');
  assert.strictEqual(PU.sparklinePoints([]), '');
  assert.strictEqual(PU.sparklinePoints([42]), '');
  assert.strictEqual(PU.sparklinePoints(null), '');
});

test('isPaywalled mirrors inline scanCount >= maxFreeScans && !subscribed', () => {
  assert.strictEqual(PU.isPaywalled(0, 10, false), false);
  assert.strictEqual(PU.isPaywalled(9, 10, false), false);
  assert.strictEqual(PU.isPaywalled(10, 10, false), true);
  assert.strictEqual(PU.isPaywalled(15, 10, false), true);
  // subscribed users never get gated, even past the free-scan count
  assert.strictEqual(PU.isPaywalled(10, 10, true), false);
  assert.strictEqual(PU.isPaywalled(999, 10, true), false);
});

test('basePriceForCategory mirrors inline derivePrice() keyword table', () => {
  assert.strictEqual(PU.basePriceForCategory('Red Wine'), 14.99);
  assert.strictEqual(PU.basePriceForCategory('Craft Beer'), 14.99);
  assert.strictEqual(PU.basePriceForCategory('Scotch Whisky'), 14.99);
  assert.strictEqual(PU.basePriceForCategory('Dark Chocolate Bar'), 3.49);
  assert.strictEqual(PU.basePriceForCategory('Ground Coffee'), 7.99);
  assert.strictEqual(PU.basePriceForCategory('Cheddar Cheese'), 5.49);
  assert.strictEqual(PU.basePriceForCategory('Organic Honey'), 6.99);
  assert.strictEqual(PU.basePriceForCategory('Sparkling Water'), 1.49);
  assert.strictEqual(PU.basePriceForCategory('Pasta Sauce'), 2.29);
  assert.strictEqual(PU.basePriceForCategory('Olive Oil'), 6.49);
  // unknown / missing name falls back to the default base price
  assert.strictEqual(PU.basePriceForCategory('Granola Bar'), 4.99);
  assert.strictEqual(PU.basePriceForCategory(''), 4.99);
  assert.strictEqual(PU.basePriceForCategory(undefined), 4.99);
  // case-insensitive and first-match-wins (mirrors the original if/else-if chain)
  assert.strictEqual(PU.basePriceForCategory('ORGANIC Red WINE'), 14.99);
});
