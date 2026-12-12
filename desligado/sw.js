// Service worker de desligamento: substitui o do app antigo (2.x, v3 e V4) nos aparelhos que tinham a PWA instalada.
// Apaga o cache, se desregistra e recarrega as abas abertas — que passam a abrir a página que leva ao PMO novo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
