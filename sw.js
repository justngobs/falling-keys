// Works offline: answer from the saved copy at once, refresh it in the background.
importScripts('games.js');   // SHARED: every file of every game
const CACHE = 'falling-keys-5';
const FILES = SHARED;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('falling-keys-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const plain = e.request.url.split(/[?#]/)[0];   // play/?maze-mouse is the same page as play/
    const saved = await c.match(plain);
    const fresh = fetch(e.request).then((r) => { if (r.ok && r.status === 200) c.put(plain, r.clone()); return r; });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return saved;
  }));
});
