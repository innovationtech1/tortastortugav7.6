// Versión anterior: borra lo guardado en el aparato y se quita sola, para que abra la app actual.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await caches.delete('tortuga-v1'); // solo lo de esta versión: el dominio lo comparte la app actual
  await self.clients.claim();
  for (const c of await self.clients.matchAll({ type: 'window' })) { try { await c.navigate(c.url); } catch (x) {} }
  await self.registration.unregister();
})()));
