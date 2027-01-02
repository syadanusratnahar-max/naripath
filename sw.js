/* NariPath service worker: keeps the app usable offline.
   Pages: network first, fall back to the saved copy. Fonts and icons: saved copy first.
   Voice recordings live in their own cache so app updates don't make people download them again;
   bundle file names change whenever their content changes.
   Only same-origin files are handled; NariPath makes no third-party requests. */
const CACHE = "naripath-v34";
const VOICE = "naripath-voice";
const OCR = "naripath-ocr";   // camera reading engine and language packs, kept across app updates
const FONTS = [
  "hind-siliguri-bengali-400-normal", "hind-siliguri-bengali-500-normal", "hind-siliguri-bengali-600-normal", "hind-siliguri-bengali-700-normal",
  "hind-siliguri-latin-400-normal", "hind-siliguri-latin-500-normal", "hind-siliguri-latin-600-normal", "hind-siliguri-latin-700-normal",
  "tiro-bangla-bengali-400-normal", "tiro-bangla-latin-400-normal"
].map(f => "./fonts/" + f + ".woff2");
const HERITAGE = ["hero", "topic-1", "topic-2", "topic-3", "topic-4", "topic-5", "topic-6", "alpana"].map(n => "./assets/heritage/" + n + ".svg");
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"].concat(FONTS, HERITAGE);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // CacheStorage is shared by all applications on the same origin.
  // Delete only obsolete NariPath app caches, leaving other apps' caches alone.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => /^naripath-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes("/ocr/") || url.pathname.includes("/dict/")) {
    e.respondWith(caches.open(OCR).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { c.put(req, res.clone()); }
      return res;
    }))));
    return;
  }
  if (url.pathname.includes("/audio/")) {
    if (url.pathname.endsWith("index.json")) {
      // the index says which bundles are current: network first, then the saved copy
      e.respondWith(fetch(req).then(res => { if (res && res.ok) { const copy = res.clone(); caches.open(VOICE).then(c => c.put(req, copy)); } return res; })
        .catch(() => caches.open(VOICE).then(c => c.match(req))));
      return;
    }
    e.respondWith(caches.open(VOICE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { c.put(req, res.clone()); }
      return res;
    }))));
    return;
  }
  const isPage = req.mode === "navigate" || url.pathname.endsWith(".html");
  if (isPage) {
    e.respondWith(fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put("./index.html", copy)); }
      return res;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
