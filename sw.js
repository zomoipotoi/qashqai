// Service worker: tiene l'app in cache per usarla anche senza rete.
// Cambiare VERSIONE quando si pubblica una nuova versione dei file.
const VERSIONE = "qashqai-v1";
const FILE = ["./", "./index.html", "./manifest.json", "./apple-touch-icon.png", "./icona-192.png", "./icona-512.png", "./promemoria-km.ics"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSIONE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
// prima la rete (così gli aggiornamenti arrivano), poi la cache se offline
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(VERSIONE).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
