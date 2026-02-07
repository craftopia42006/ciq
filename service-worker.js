const CACHE_NAME = 'canteeniq-v1';
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/images/egg-puffs.png',
  '/images/veg-puffs.png',
  '/images/chicken-roll.png',
  '/images/coffee.png',
  '/images/tea.png',
  '/images/lemonade.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
