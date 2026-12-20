self.addEventListener('install',e=>{e.waitUntil(caches.open('eduardo').then(c=>c.addAll(['index.html','manifest.json','icono-515.png'])))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
