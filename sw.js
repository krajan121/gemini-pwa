// Service worker PWA launcher Gemini.
// Hanya meng-cache app shell lokal (layar pembuka, manifest, ikon) agar
// pintasan tetap bisa dibuka saat offline. Halaman Gemini sendiri TIDAK
// di-cache: chat Gemini selalu butuh koneksi dan login akun Google.

const CACHE = "gemini-launcher-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Hanya tangani permintaan ke origin sendiri; gemini.google.com dan
  // domain lain dibiarkan lewat jaringan seperti biasa.
  if (url.origin !== self.location.origin || event.request.method !== "GET") {
    return;
  }

  // Navigasi: coba jaringan dulu, jatuh ke layar pembuka dari cache
  // bila offline.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() =>
        caches.match("./index.html", { ignoreSearch: true })
      )
    );
    return;
  }

  // Aset app shell: cache dulu, lalu jaringan (dan perbarui cache).
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
