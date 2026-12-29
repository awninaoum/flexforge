/* Flexforge offline cache. Bump VERSION when app files change. */
const VERSION = 'ff-40';
const SHELL = ['./', 'index.html', 'app.js', 'library.js', 'prompts.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ff-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.mp4')) return;
  if (u.pathname.includes('/images/')) {
    // pictures: cache first, then network (cached as they are seen)
    e.respondWith(caches.open(VERSION).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  } else {
    // app files: network first so updates arrive, cache when offline
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then(n => { if (n.ok) caches.open(VERSION).then(c => c.put(e.request, n.clone())); return n; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  }
});
