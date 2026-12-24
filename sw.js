// Keeps the app usable offline: pages are fetched fresh when online, files are cached as they load.
const CACHE = 'studio-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const fresh = fetch(req).then((res) => {
    if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
    return res.clone();
  });
  if (req.mode === 'navigate') e.respondWith(fresh.catch(() => caches.match(req).then((r) => r || caches.match('./'))));
  else e.respondWith(caches.match(req).then((hit) => hit || fresh));
});
