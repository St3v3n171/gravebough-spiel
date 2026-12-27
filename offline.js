// Legt das Spiel auf dem Gerät ab. Mit Internet kommt immer die neueste Fassung.
const LAGER = 'gravebough-f91e7cd93bc1', DATEIEN = ["./","AlegreyaSans-500.woff2","AlegreyaSans-700.woff2","AlegreyaSans-800.woff2","app.webmanifest","GrenzeGotisch.woff2","schrift.css","symbol.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(n => Promise.all(n.filter(k => k.startsWith('gravebough-') && k !== LAGER).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode !== 'navigate') return e.respondWith(caches.match(r).then(a => a || fetch(r)));
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(a => { if (!a.ok) throw Error(a.status); return a; }).catch(() => caches.match('./').then(a => a || Response.error())));
});
