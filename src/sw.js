// Service worker for Lost and Found PWA
// Caches fonts and icons on install so they load instantly offline.
// API calls and HTML always go to the network.

const CACHE = 'laf-v1';

const PRECACHE = [
  '/fonts/google-sans-flex-latin.woff2',
  '/fonts/google-sans-flex-latin-ext.woff2',
  '/favicon.ico',
  '/favicon-32.png',
  '/favicon-16.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
  '/manifest.webmanifest',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  // Delete old caches
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Never intercept API calls or cross-origin requests
  if (url.pathname.startsWith('/api/') || url.origin !== location.origin) return;

  // Cache-first for static assets (fonts, icons)
  if (
    url.pathname.startsWith('/fonts/') ||
    url.pathname.match(/\.(ico|png|webmanifest)$/)
  ) {
    event.respondWith(
      caches.match(event.request).then(cached => cached || fetch(event.request))
    );
    return;
  }

  // Network-first for the SPA shell so updates land immediately
  event.respondWith(
    fetch(event.request).catch(() => caches.match('/'))
  );
});
