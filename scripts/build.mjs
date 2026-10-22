// Copies only static app files; existing output is preserved.
import { cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
mkdirSync(dist, { recursive: true });
const files = ['index.html', 'demo.html', 'marketing.html', 'privacy-policy.html', 'terms.html', 'filter-test.html', 'price-utils.js', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png', 'og-image.png', 'locales', 'assets', 'store-art'];
for (const file of files) cpSync(new URL(file, root), new URL(file, dist), { recursive: true, dereference: false });
console.log('Built static app into ' + fileURLToPath(dist));
