// Service Worker: modo sin conexión + clic en notificaciones (modo PWA)
const CACHE = 'app2027-v1';
const ARCHIVOS = ['./', './index.html', './manifest.json', "./img/ahorro-emergencia.svg","./img/ahorro-fijo.svg","./img/articulos.svg","./img/beca-ingresos.svg","./img/empty-cursos.svg","./img/evento-hospital.svg","./img/evento-pago.svg","./img/fondo-patron.svg","./img/gastos-vacio.svg","./img/hero-economia.svg","./img/hero-salud.svg","./img/hero-universidad.svg","./img/icon-192.png","./img/icon-512.png","./img/icon.svg","./img/nav-economia.svg","./img/nav-salud.svg","./img/nav-universidad.svg","./img/notificacion.svg","./img/rutina.svg","./img/splash.png","./img/splash.svg"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ('focus' in w) return w.focus();
    return clients.openWindow('./index.html');
  }));
});
