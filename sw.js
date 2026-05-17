/* ═══════════════════════════════════════════════════════
   FORGE Fitness — Service Worker  v1.0.0
   Cache-first strategy | Offline support
   ═══════════════════════════════════════════════════════ */

var CACHE_NAME = 'forge-v1.0.0';

var PRECACHE = [
  './index.html',
  './style.css',
  './app.js',
  './food.js',
  './workout.js',
  './gamification.js',
  './share.js',
  './manifest.json',
  './icon-192.svg',
  './icon-512.svg'
];

/* ── Install: pre-cache all core assets ── */
self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(PRECACHE);
    }).then(function() {
      return self.skipWaiting();
    })
  );
});

/* ── Activate: delete old caches ── */
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; })
            .map(function(k) { return caches.delete(k); })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

/* ── Fetch: cache-first, fall back to network ── */
self.addEventListener('fetch', function(e) {
  /* Only handle GET requests */
  if (e.request.method !== 'GET') return;

  /* Skip non-http(s) requests (chrome-extension etc.) */
  if (!e.request.url.startsWith('http')) return;

  e.respondWith(
    caches.match(e.request).then(function(cached) {
      if (cached) return cached;

      return fetch(e.request).then(function(response) {
        /* Don't cache bad responses or opaque cross-origin responses for local assets */
        if (!response || response.status !== 200) return response;

        /* Cache a clone for local same-origin requests */
        var url = new URL(e.request.url);
        if (url.origin === self.location.origin) {
          var clone = response.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(e.request, clone);
          });
        }

        return response;
      }).catch(function() {
        /* Offline fallback: return index.html for navigation requests */
        if (e.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
