/* FLOW – function and stability update. */
const CACHE = 'flow-calendar-layout-v11';
const CORE = ['./index.html'];
const OPTIONAL = ['./manifest.webmanifest','./icons/icon-32.png','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    await Promise.allSettled(OPTIONAL.map(path => cache.add(path)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(key => key.startsWith('flow-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request, {cache:'no-cache'});
        if (response.ok) {
          try { await cache.put('./index.html', response.clone()); } catch (_) {}
          return response;
        }
        return (await cache.match('./index.html')) || response;
      } catch (_) { return (await cache.match('./index.html')) || Response.error(); }
    }
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) { try { await cache.put(request,response.clone()); } catch (_) {} }
      return response;
    } catch (_) { return Response.error(); }
  })());
});
