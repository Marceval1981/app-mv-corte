// Service worker: guarda todo para que la app funcione sin internet.
const CACHE = 'mv-slots-89263961b7';
const ARCHIVOS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "img/fondo.jpg",
  "img/h0.jpg",
  "img/h1.jpg",
  "img/h2.jpg",
  "img/h3.jpg",
  "img/h4.jpg",
  "img/h5.jpg",
  "img/h6.jpg",
  "img/h7.jpg",
  "img/h8.jpg",
  "img/h9.jpg",
  "img/s0.jpg",
  "img/s1.jpg",
  "img/s2.jpg",
  "img/s3.jpg",
  "img/s4.jpg",
  "img/s5.jpg",
  "img/s6.jpg",
  "img/s7.jpg",
  "img/s8.jpg",
  "img/s9.jpg",
  "img/tabla.jpg",
  "audio/click.mp3",
  "audio/freno.mp3",
  "audio/giro.mp3",
  "audio/grande.mp3",
  "audio/musica.mp3",
  "audio/premio.mp3",
  "audio/wild.mp3",
  "fonts/anton.ttf",
  "fonts/roboto.ttf",
  "icons/apple-touch-icon.png",
  "icons/favicon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((resp) => {
    const copia = resp.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copia)).catch(() => {});
    return resp;
  }).catch(() => caches.match('index.html'))));
});
