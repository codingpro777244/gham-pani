// ── घाम पानी Service Worker v5 ───────────────────────────────────────────────
// Fixed strategy:
//   - App shell (HTML/CSS/JS) → network-first so Netlify deploys always reach users
//   - Weather API data        → stale-while-revalidate (fast loads, background refresh)
//   - Fonts                   → cache-first (never changes)

const CACHE_NAME   = "gham-pani-v5";
const API_CACHE    = "gham-pani-api-v5";
const FONT_CACHE   = "gham-pani-fonts-v5";

// ── Install: skip waiting immediately so new SW takes over fast ───────────────
self.addEventListener("install", event => {
  self.skipWaiting();
});

// ── Activate: delete ALL old caches, claim all clients ───────────────────────
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== CACHE_NAME && k !== API_CACHE && k !== FONT_CACHE)
          .map(k => {
            console.log("[SW] Deleting old cache:", k);
            return caches.delete(k);
          })
      ))
      .then(() => self.clients.claim())
  );
});

// ── Fetch routing ─────────────────────────────────────────────────────────────
self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET
  if (request.method !== "GET") return;

  // ── Weather, AQI, historical APIs → stale-while-revalidate ─────────────────
  // Serve cached data instantly, refresh in background every 10 minutes
  if (
    url.hostname === "api.open-meteo.com" ||
    url.hostname === "air-quality-api.open-meteo.com" ||
    url.hostname === "archive-api.open-meteo.com"
  ) {
    event.respondWith(staleWhileRevalidate(request, API_CACHE, 10 * 60));
    return;
  }

  // ── Geocoding & news APIs → network-first, short cache ─────────────────────
  if (
    url.hostname === "maps.googleapis.com"         ||
    url.hostname === "nominatim.openstreetmap.org" ||
    url.hostname === "api.rss2json.com"
  ) {
    event.respondWith(networkFirst(request, API_CACHE, 15 * 60));
    return;
  }

  // ── Google Fonts CSS → cache-first (never changes) ─────────────────────────
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(cacheFirst(request, FONT_CACHE));
    return;
  }

  // ── App shell (your own HTML/CSS/JS) → NETWORK-FIRST ───────────────────────
  // This is the critical fix: always try the network first so Netlify deploys
  // reach users immediately. Only fall back to cache if offline.
  if (url.origin === self.location.origin) {
    event.respondWith(networkFirst(request, CACHE_NAME, 24 * 60 * 60));
    return;
  }
});

// ── Strategy helpers ──────────────────────────────────────────────────────────

/**
 * Network-first: try network, cache the response, fall back to cache if offline.
 * Used for app shell — ensures every Netlify deploy reaches users.
 */
async function networkFirst(request, cacheName, maxAgeSeconds) {
  try {
    const response = await fetch(request);
    if (response.ok || response.type === "opaque") {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    // Offline — serve from cache
    const cached = await caches.match(request);
    if (cached) return cached;
    // Last resort offline page
    return offlineFallback(request);
  }
}

/**
 * Stale-while-revalidate: serve cache immediately, refresh in background.
 * Used for weather API — instant display, data always refreshing.
 */
async function staleWhileRevalidate(request, cacheName, maxAgeSeconds) {
  const cache  = await caches.open(cacheName);
  const cached = await cache.match(request);

  // Always kick off a background fetch to keep data fresh
  const fetchPromise = fetch(request).then(response => {
    if (response.ok) {
      cache.put(request, addTimestamp(response.clone()));
    }
    return response;
  }).catch(() => null);

  // If we have a fresh cached response, return it immediately
  if (cached && isRecent(cached, maxAgeSeconds)) return cached;

  // Otherwise wait for fresh data (or fall back to stale cache)
  const fresh = await fetchPromise;
  return fresh || cached || offlineFallback(request);
}

/**
 * Cache-first: return cached response, only hit network if not cached.
 * Used for fonts — they never change so no point hitting the network.
 */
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

/** Offline fallback — return cached index.html for navigation, or a JSON error for API calls */
function offlineFallback(request) {
  const acceptsHTML = request.headers.get("Accept")?.includes("text/html");
  if (request.destination === "document" || acceptsHTML) {
    return caches.match("./index.html");
  }
  return new Response(
    JSON.stringify({ error: "You are offline. Showing cached data.", cached: true }),
    { status: 503, headers: { "Content-Type": "application/json" } }
  );
}

/** Stamp a fetch timestamp on a response so we can check freshness */
function addTimestamp(response) {
  const headers = new Headers(response.headers);
  headers.set("X-SW-Fetched-At", Date.now().toString());
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/** Check if a cached response is younger than maxAgeSeconds */
function isRecent(response, maxAgeSeconds) {
  const fetchedAt = response.headers.get("X-SW-Fetched-At");
  if (!fetchedAt) return false;
  return (Date.now() - parseInt(fetchedAt, 10)) < maxAgeSeconds * 1000;
}
