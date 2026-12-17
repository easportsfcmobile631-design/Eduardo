self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('eduardo-v3').then(cache => {
      return cache.addAll(['./index.html', './manifest.json', './icono-512.png']);
    })
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.filter(k => k !== 'eduardo-v3').map(k => caches.delete(k)));
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
