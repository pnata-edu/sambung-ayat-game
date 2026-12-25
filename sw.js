// Service worker sederhana: simpan berkas gim agar bisa dibuka tanpa internet.
// Naikkan VERSION setiap kali berkas gim diubah.
const VERSION = "sambung-ayat-v5-judul";
const FILES = [
  "assets/img/bg-home.webp", "assets/img/bg-soal.webp", "assets/img/level1.webp", "assets/img/level2.webp", "assets/img/level3.webp", "assets/img/level4.webp",
  "./", "index.html", "assets/style.css", "assets/data.js", "assets/app.js",
  "assets/img/pnata-icon.png",
  "assets/fonts/fredoka-latin-500-normal.woff2", "assets/fonts/fredoka-latin-600-normal.woff2", "assets/fonts/fredoka-latin-700-normal.woff2",
  "assets/fonts/fredoka-latin-ext-500-normal.woff2", "assets/fonts/fredoka-latin-ext-600-normal.woff2", "assets/fonts/fredoka-latin-ext-700-normal.woff2",
  "assets/fonts/scheherazade-new-arabic-600-normal.woff2", "assets/fonts/scheherazade-new-arabic-700-normal.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(FILES.map(f => c.add(f)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // audio ayat tetap dari internet
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
