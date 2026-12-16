self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('eduardo-v2').then(cache => {
      return cache.addAll(['./', './manifest.json', './icono-512.png']);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
