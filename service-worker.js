/* THE PIRATE'S VAULT: solo guarda imágenes fijas de la app.
   Nunca guarda la página, datos de la biblioteca, sesiones ni peticiones a Supabase. */
const PREFIX = 'pirates-vault-';
const CACHE = PREFIX + 'v1'; // súbelo a v2 si cambias los iconos o la portada
const FILES = ['./icon-192.png', './icon-512.png', './vault-cover.jpg'];
const URLS = FILES.map(f => new URL(f, self.location).href);

const OFFLINE = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Sin conexión</title>
<body style="margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;padding:24px;background:#0d0b0a;color:#e8e0d3;font-family:Georgia,serif">
<h1 style="color:#b59b62;font-weight:400">Sin conexión</h1><p>Conéctate a internet para abrir la bóveda.</p>
<p><a href="./" style="color:#b59b62">Reintentar</a></p>`;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // La página siempre viene de la red; sin conexión se muestra un aviso
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() =>
      new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
    return;
  }

  // Solo las imágenes fijas salen de la caché; todo lo demás va directo a la red
  if (URLS.includes(req.url)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
});
