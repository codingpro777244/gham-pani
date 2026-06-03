// ── घाम पानी Service Worker ───────────────────────────────────────────────────
// Cache-first for app shell; network-first for API data; offline fallback.

const CACHE_NAME   = "gham-pani-v4";
const API_CACHE    = "gham-pani-api-v4";

// App shell: files to pre-cache on install
const SHELL_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./Group 1.png",
  "./airasia.gif",
  "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap",
];

// ── Install: pre-cache the app shell ─────────────────────────────────────────
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_FILES))
      .then(() => self.skipWaiting())
      .catch(err => console.warn("[SW] Shell cache failed:", err))
  );
});

// ── Activate: clean up old caches ────────────────────────────────────────────
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE_NAME && k !== API_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: routing strategy ───────────────────────────────────────────────────
self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and cross-origin requests not in our allowlist
  if (request.method !== "GET") return;

  // Weather & AQI API → stale-while-revalidate (serve cache, update in background)
  if (
    url.hostname === "api.open-meteo.com" ||
    url.hostname === "air-quality-api.open-meteo.com" ||
    url.hostname === "archive-api.open-meteo.com"
  ) {
    event.respondWith(staleWhileRevalidate(request, API_CACHE, 10 * 60));
    return;
  }

  // Google Maps Geocoding API → network-first, 1-hour cache
  if (url.hostname === "maps.googleapis.com") {
    event.respondWith(networkFirst(request, API_CACHE, 60 * 60));
    return;
  }

  // Nominatim geocoding → network-first, short cache
  if (url.hostname === "nominatim.openstreetmap.org") {
    event.respondWith(networkFirst(request, API_CACHE, 60 * 60));
    return;
  }

  // rss2json news API → network-first with 15-min cache
  if (url.hostname === "api.rss2json.com") {
    event.respondWith(networkFirst(request, API_CACHE, 15 * 60));
    return;
  }

  // App shell & Google Fonts → cache-first
  if (
    url.origin === self.location.origin ||
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com"
  ) {
    event.respondWith(cacheFirst(request, CACHE_NAME));
    return;
  }
});

// ── Strategy helpers ──────────────────────────────────────────────────────────

/** Cache-first: return cached response, fetch if missing, update cache. */
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return offlineFallback(request);
  }
}

/** Network-first: try network, fall back to cache, then offline page. */
async function networkFirst(request, cacheName, maxAgeSeconds) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, addAgeHeader(response.clone(), maxAgeSeconds));
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || offlineFallback(request);
  }
}

/** Stale-while-revalidate: return cache immediately, refresh in background. */
async function staleWhileRevalidate(request, cacheName, maxAgeSeconds) {
  const cache  = await caches.open(cacheName);
  const cached = await cache.match(request);

  const fetchPromise = fetch(request).then(response => {
    if (response.ok) cache.put(request, addAgeHeader(response.clone(), maxAgeSeconds));
    return response;
  }).catch(() => null);

  if (cached && isFresh(cached, maxAgeSeconds)) return cached;
  const fresh = await fetchPromise;
  return fresh || cached || offlineFallback(request);
}

/** Returns a minimal offline HTML page when everything else fails. */
function offlineFallback(request) {
  if (request.destination === "document" || request.headers.get("Accept")?.includes("text/html")) {
    return caches.match("./index.html");
  }
  return new Response(
    JSON.stringify({ error: "offline", cached: true }),
    { status: 503, headers: { "Content-Type": "application/json" } }
  );
}

/** Stamps a synthetic Age header so we can honour max-age in isFresh(). */
function addAgeHeader(response, maxAgeSeconds) {
  const headers = new Headers(response.headers);
  headers.set("X-SW-Cached-At", Date.now().toString());
  headers.set("X-SW-Max-Age",   maxAgeSeconds.toString());
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

/** Returns true when the cached response is younger than maxAgeSeconds. */
function isFresh(response, maxAgeSeconds) {
  const cachedAt = response.headers.get("X-SW-Cached-At");
  const limit    = response.headers.get("X-SW-Max-Age");
  if (!cachedAt) return false;
  return (Date.now() - parseInt(cachedAt, 10)) < (parseInt(limit || maxAgeSeconds, 10) * 1000);
}
