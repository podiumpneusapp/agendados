// Necessário para o Chrome oferecer "Instalar app".
const CACHE = 'agendados-v1';
const ARQUIVOS = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // o Agendados em si sempre vem do Google, ao vivo
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
