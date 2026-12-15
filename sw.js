/* Ss Kitchen Manager service worker v9
   Network-only compatibility worker. It intentionally does not cache HTML,
   Firebase data, recipes, stock, or other application records. */
const CACHE_NAME = "ss-static-v9";

self.addEventListener("install", event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith("recipe-app-") || name.startsWith("ss-static-"))
      .filter(name => name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Always let the browser fetch the latest page and all app/API data.
  event.respondWith(fetch(req));
});
