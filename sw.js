const CACHE = 'hito0-v10';
const ARCHIVOS = [
  './', './index.html', './manifest.webmanifest', './model-viewer.min.js',
  './hito0-92cm.glb', './hito0-231cm.glb', './hito0-462cm.glb', './hito0-925cm.glb',
  './icon-192.png', './icon-512.png', './logo-unli.png', './logo-uss.png'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(ARCHIVOS);
    await self.skipWaiting();
    (await self.clients.matchAll({includeUncontrolled:true})).forEach(cl => cl.postMessage('listo'));
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const hit = await caches.match(e.request, {ignoreSearch:true});
    if (hit) return hit;
    try {
      const res = await fetch(e.request);
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        (await caches.open(CACHE)).put(e.request, res.clone());
      }
      return res;
    } catch (err) { return caches.match('./index.html'); }
  })());
});
