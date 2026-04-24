const CACHE_NAME = "warung-app-v1";

const urlsToCache = [
  "./",
  "./index.html",
  "./style.css",
  "./index.js",
  "./produk.js",
  "./cart.js",
  "./menu.jpg",
  "./icon-192.png",
  "./icon-512.png"
];

// install
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// fetch (offline mode)
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

// update cache (optional clean old)
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if(key !== CACHE_NAME){
            return caches.delete(key);
          }
        })
      );
    })
  );
});