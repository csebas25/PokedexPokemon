// Service worker de Mi Pokédex Switch.
// Sube VERSION cada vez que cambie la lista de archivos de APP para limpiar cachés viejas.
const VERSION = 'v4';
const APP = `pdx-app-${VERSION}`;
const FONTS = 'pdx-fonts';

const ASSETS = [
  './',
  'index.html',
  'css/app.css',
  'js/app.js',
  'js/sw-register.js',
  'js/data/data.js',
  'js/data/loc_bdsp.js',
  'js/data/loc_frlg.js',
  'js/data/loc_pla.js',
  'js/data/loc_za.js',
  'js/data/loc_swsh.js',
  'js/data/loc_sv.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('pdx-app-') && k !== APP).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: caché primero (los archivos de fuente no cambian).
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(cacheFirst(req, FONTS));
    return;
  }
  if (url.origin !== location.origin) return;

  // Progreso sincronizado: siempre de la red, nunca de la caché.
  if (url.pathname.includes('/progreso/')) return;

  // Páginas: red primero para recibir actualizaciones, caché si no hay conexión.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { put(APP, req, res.clone()); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
    );
    return;
  }

  // Resto (JS, íconos): responde desde caché y actualiza en segundo plano.
  e.respondWith(
    caches.match(req).then(cached => {
      const net = fetch(req).then(res => { put(APP, req, res.clone()); return res; }).catch(() => cached);
      return cached || net;
    })
  );
});

function put(name, req, res) {
  if (res && (res.ok || res.type === 'opaque')) caches.open(name).then(c => c.put(req, res));
}

function cacheFirst(req, name) {
  return caches.match(req).then(cached => cached || fetch(req).then(res => { put(name, req, res.clone()); return res; }));
}
