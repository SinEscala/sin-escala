/**
 * Service Worker mínimo para habilitar la instalación PWA de Sin Escala Rent a Car.
 * Deja pasar todas las peticiones directo a la red sin interferir con Google Apps Script.
 */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  event.respondWith(fetch(event.request));
});
