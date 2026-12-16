self.addEventListener('install', e => {
  e.waitUntil(caches.open('eduardo-v1').then(c => c.addAll(['./', './index.html', './manifest.json', './icono-512.png'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
