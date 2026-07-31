// Jaz-Typing Offline PWA Service Worker (Safe for Next.js 16 Turbopack & HMR)

const CACHE_NAME = "jaz-typing-offline-v3";

const STATIC_ASSETS = [
  "/manifest.json",
  "/window.svg",
  "/file.svg",
  "/globe.svg"
];

// Install Event: Cache only minimal icons/manifest initially
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn("SW: Partial cache install warning", err);
      });
    })
  );
});

// Activate Event: Cleanup obsolete caches immediately and claim clients
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Safe Network-First strategy
// CRITICAL: NEVER intercept any Next.js, Turbopack, or HMR requests!
self.addEventListener("fetch", (event) => {
  const url = event.request.url;

  // Ignore non-GET requests and ALL Next.js internal / Turbopack / HMR / API requests
  if (
    event.request.method !== "GET" ||
    url.includes("/api/") ||
    url.includes("/_next/") ||
    url.includes("turbopack") ||
    url.includes("hmr") ||
    url.includes(".hot-update") ||
    url.includes("__next") ||
    url.startsWith("chrome-extension://") ||
    url.startsWith("devtools://")
  ) {
    return;
  }

  // Network-First: Always fetch live from server -> fallback to cache if offline
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Cache valid responses for offline use
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        // Offline Fallback: Serve from cache
        const cachedResponse = await caches.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }
        // If navigation request offline and not cached, try returning cached root "/"
        if (event.request.mode === "navigate") {
          return caches.match("/");
        }
        return null;
      })
  );
});
