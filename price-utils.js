/**
 * Glass Price Scanner — pure helpers (V3+).
 *
 * Mirrors the V3 inline price formatting and sparkline point math, extracted
 * into a unit-testable UMD module (window.PriceUtils in browser, module.exports
 * in Node). No DOM, no camera, no network. 600x600 portrait HUD.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PriceUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Mirrors inline `'$' + p.price.toFixed(2)`.
  function formatPrice(price) {
    var n = Number(price);
    return '$' + (Number.isFinite(n) ? n : 0).toFixed(2);
  }

  // Mirrors the V3 inline sparkline point math (viewBox 0 0 100 34).
  // Returns the polyline `points` string (pure; SVG plumbing stays in the HUD).
  function sparklinePoints(data) {
    if (!data || data.length < 2) return '';
    var min = Math.min.apply(null, data);
    var max = Math.max.apply(null, data);
    var range = max - min || 1;
    var pts = [];
    for (var i = 0; i < data.length; i++) {
      var x = (i / (data.length - 1)) * 100;
      var y = 34 - ((data[i] - min) / range) * 28 - 3;
      pts.push(x + ',' + y);
    }
    return pts.join(' ');
  }

  // Mirrors the V3 inline paywall gate: `scanCount >= maxFreeScans && !subscribed`.
  function isPaywalled(scanCount, maxFreeScans, subscribed) {
    return Number(scanCount) >= Number(maxFreeScans) && !subscribed;
  }

  // Mirrors the V3 inline derivePrice() keyword->base-price table (deterministic
  // part only; the per-scan random jitter stays in the HUD's derivePrice()).
  function basePriceForCategory(name) {
    var n = (name || '').toLowerCase();
    if (n.indexOf('wine') !== -1 || n.indexOf('whisky') !== -1 || n.indexOf('beer') !== -1) return 14.99;
    if (n.indexOf('chocolate') !== -1) return 3.49;
    if (n.indexOf('coffee') !== -1) return 7.99;
    if (n.indexOf('cheese') !== -1) return 5.49;
    if (n.indexOf('organic') !== -1) return 6.99;
    if (n.indexOf('water') !== -1) return 1.49;
    if (n.indexOf('pasta') !== -1) return 2.29;
    if (n.indexOf('oil') !== -1) return 6.49;
    return 4.99;
  }

  return {
    formatPrice: formatPrice,
    sparklinePoints: sparklinePoints,
    isPaywalled: isPaywalled,
    basePriceForCategory: basePriceForCategory
  };
});
