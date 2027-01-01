/* Sanatana Panchanga — offline service worker (cache-first, no network calls with user data) */
const VERSION = "v16.1.1";
const CACHE = "sanatana-panchanga-" + VERSION;
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./privacy.html",
  "./LICENSE",
  "./THIRD_PARTY_NOTICES.md",
  "./licenses/qrcode-generator-MIT.txt",
  "./licenses/jsQR-Apache-2.0.txt",
  "./css/styles.css",
  "./css/features.css",
  "./css/theme.css",
  "./css/widget.css",
  "./css/v16.css",
  "./widget.html",
  "./manifest-widget.webmanifest",
  "./js/panlib.js",
  "./js/hourly.js",
  "./js/health.js",
  "./js/icons.js",
  "./js/pu-data.js",
  "./js/purushartha.js",
  "./js/home-settings.js",
  "./js/widget.js",
  "./js/vendor/qrcode-generator.js",
  "./js/vendor/jsqr.js",
  "./js/engine.js",
  "./js/names.js",
  "./js/strings.js",
  "./js/core.js",
  "./js/charts.js",
  "./js/jyotisha.js",
  "./js/profiles.js",
  "./js/today.js",
  "./js/matching.js",
  "./js/shell.js",
  "./js/extras.js",
  "./js/match-rules.js",
  "./js/learn.js",
  "./js/ui-extras.js",
  "./js/privacy.js",
  "./js/predictions.js",
  "./js/default-profile.js",
  "./js/qr-match.js",
  "./js/safety.js",
  "./js/init.js",
  "./icons/icon-96.png",
  "./icons/icon-144.png",
  "./icons/icon-192.png",
  "./icons/icon-256.png",
  "./icons/icon-384.png",
  "./icons/icon-1024.png",
  "./icons/maskable-1024.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.svg"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("sanatana-panchanga-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
