const DASHBOARD_CACHE = 'sakane-dash-cache-v1';
const assetsToCache = [
  './',
  './index.html',
  './dashboard.html',
  './manifest.json',
  './dashboard-manifest.json',
  './sw.js',
  './dashboard-sw.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(DASHBOARD_CACHE)
      .then(cache => {
        console.log('Dashboard Cache Opened');
        return cache.addAll(assetsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [DASHBOARD_CACHE];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
