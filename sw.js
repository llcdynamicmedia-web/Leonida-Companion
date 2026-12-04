/* Leonida Companion service worker: offline after first load.
   Bump VERSION whenever you change any file so phones fetch the update. */
var VERSION = "lc-v1.8.3";
var SHELL = ["./", "index.html", "css/app.css", "js/data.js", "js/media.js", "js/webpics.js", "js/app.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "fonts/bsd-800.woff2", "fonts/bsd-900.woff2", "fonts/ah-400.woff2", "fonts/ah-700.woff2",
  "images/chapters/chapter-1.webp", "images/chapters/chapter-2.webp", "images/chapters/chapter-3.webp",
  "images/chapters/chapter-4.webp", "images/chapters/chapter-5.webp"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Network first for same-origin files (fresh data when online), cache fallback when offline. */
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || (req.mode === "navigate" ? caches.match("index.html") : undefined);
    });
  }));
});

