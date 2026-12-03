const CACHE_NAME = 'parla-subito-cache-v20';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './js/app.js?v=20',
  './js/data.js',
  './js/state.js',
  './js/gamification.js',
  './js/quiz.js',
  './js/weeks/s1.js',
  './js/weeks/s2.js',
  './js/weeks/s3.js',
  './js/weeks/s4.js',
  './js/weeks/s5.js',
  './js/weeks/s6.js',
  './js/weeks/s7.js',
  './js/weeks/s8.js',
  './js/weeks/s9.js',
  './js/weeks/s10.js',
  './icons/icon-180.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});