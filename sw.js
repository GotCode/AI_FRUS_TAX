const PREFIX = "fr-tax-";
const CACHE = PREFIX + "2026-v1.26.0-r2"; // change this on every release
const ASSETS = ["./", "./index.html", "./manifest.json"];
self.addEventListener("install", e => {
  // "reload" skips the browser's HTTP cache, so old files are not stored again
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // Delete only this app's old caches: other pages on the same host share the storage
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
});
