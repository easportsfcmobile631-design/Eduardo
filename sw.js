const CACHE='eduardo-v3';
self.addEventListener('install',e=>{
  e.waitUntil(
    caches.open(CACHE)
    .then(c=>c.addAll(['./','./index.html','./manifest.json','./icono-512.png']))
    .then(()=>self.skipWaiting())
  );
});
self.addEventListener('activate',e=>{
  e.waitUntil(clients.claim());
});
self.addEventListener('fetch',e=>{
  e.respondWith(
    caches.match(e.request).then(r=>r||fetch(e.request))
  );
});
