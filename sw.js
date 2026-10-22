const CACHE = 'glass-price-scanner-v4-' + self.registration.scope;
const ASSETS = [
  './',
  './index.html',
  './demo.html',
  './price-utils.js',
  './icon-192.png',
  './icon-512.png',
  './manifest.json',
  './privacy-policy.html',
  './terms.html',
  './marketing.html',
  './locales/en.json',
  './locales/es.json',
  './locales/fr.json',
  './locales/de.json',
  './locales/ja.json',
  './locales/ko.json',
  './locales/zh.json',
  './locales/pt.json',
  './locales/it.json',
  './locales/ar.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => k.startsWith('glass-price-scanner-') && k !== CACHE && (!k.includes('://') || k.endsWith(self.registration.scope)) ? caches.delete(k) : undefined))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then(r => {
      if (r) return r;
      return fetch(e.request).then(resp => {
        if (resp.ok && e.request.method === 'GET') {
          const clone = resp.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return resp;
      }).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error());
    })
  );
});
