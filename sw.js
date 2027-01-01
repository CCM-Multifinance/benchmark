// Service worker minimal agar aplikasi bisa dipasang. Data selalu diambil online.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {});
