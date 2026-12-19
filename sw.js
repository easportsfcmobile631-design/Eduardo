from pathlib import Path

out = Path("/mnt/data/Eduardo-archivos-faltantes")
out.mkdir(parents=True, exist_ok=True)

manifest = """{
  "id": "./",
  "name": "Eduardo",
  "short_name": "Eduardo",
  "description": "Productos de belleza y satisfacción para el hombre",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#111111",
  "orientation": "portrait",
  "icons": [
    {
      "src": "./icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
"""

sw = """const CACHE_NAME = "eduardo-pwa-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
"""

(out / "manifest.webmanifest").write_text(manifest, encoding="utf-8")
(out / "sw.js").write_text(sw, encoding="utf-8")

print("Archivos creados:")
for p in sorted(out.iterdir()):
    print(f"{p.name}: {p.stat().st_size} bytes")
    
