// Keeps the Family Pad hub working offline after the first visit. Network first, so an update shows
// up the next time the tablet is online; the saved copy is used when it is not. Bump CACHE on every change.
// The apps behind the tiles live on their own pages and keep their own offline copies.
var CACHE = 'family-pad-v14';
var FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './pet/', './pet/index.html', './pet/core.js',
  './letters/', './letters/index.html', './letters/sounds.js',
  './magic/', './magic/index.html', './magic/tricks.js',
  './pet/art/baby_dirty.png',
  './pet/art/baby_droopy.png',
  './pet/art/baby_happy.png',
  './pet/art/baby_hungry.png',
  './pet/art/baby_sleeping.png',
  './pet/art/baby_sleepy.png',
  './pet/art/bg_home.png',
  './pet/art/bubble.png',
  './pet/art/egg.png',
  './pet/art/grown_dirty.png',
  './pet/art/grown_droopy.png',
  './pet/art/grown_happy.png',
  './pet/art/grown_hungry.png',
  './pet/art/grown_sleeping.png',
  './pet/art/grown_sleepy.png',
  './pet/art/icon_bath.png',
  './pet/art/icon_eat.png',
  './pet/art/icon_select.png',
  './pet/art/icon_sleep.png',
  './pet/art/icon_swim.png',
  './pet/art/kid_dirty.png',
  './pet/art/kid_droopy.png',
  './pet/art/kid_happy.png',
  './pet/art/kid_hungry.png',
  './pet/art/kid_sleeping.png',
  './pet/art/kid_sleepy.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('family-pad-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r;
  }).catch(function () { return caches.match(e.request, {ignoreSearch: true}).then(function (m) { return m || caches.match('./index.html'); }); }));
});
