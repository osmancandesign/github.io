// QR Kod Oluştur ve Oku – sürüm 1.4.1
// İnternet varsa her zaman en yeni dosyayı alır (önbelleği atlayarak), yoksa saklanan kopyayı açar.
const CACHE = "qr-kod-v7";
const FILES = ["./", "./index.html", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png", "./zxing_reader.wasm"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, {cache: "reload"}).then(r => r.ok && c.put(f, r)).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("qr-kod-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const same = new URL(r.url).origin === location.origin;
  const net = same ? fetch(r, {cache: "no-cache"}) : fetch(r);
  e.respondWith(net.then(res => { if (res.ok || res.type === "opaque") { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match("./index.html"))));
});
