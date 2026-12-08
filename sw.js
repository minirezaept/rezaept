// Mini Rezäpt: macht d'App offline verfüegbar und meldet neui Versione.
// Bi jeder neue Version VERSION aapasse (gliichi Nummere wie VERSION in index.html).
// Ab 0.7.1: e neui Version wird abeglade, aber erst aktiviert, wänn d'App fröget ("Jetzt lade")
// oder wänn d'App ganz neu gstartet wird.
const VERSION = "0.8.0";
const CACHE = "rezaept-" + VERSION;
const META = "rezaept-meta";
const DATEIE = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(DATEIE.map(u => new Request(u, { cache: "reload" })));
    // Erschti Version mit Update-Abfrog: die alti App kännt d'Abfrog no nöd, drum diräkt aktiviere.
    const m = await caches.open(META);
    if (!(await m.match("update-abfrog"))) await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k !== CACHE && k !== META).map(k => caches.delete(k)));
    const m = await caches.open(META);
    await m.put("update-abfrog", new Response("1"));
    await self.clients.claim();
  })());
});
self.addEventListener("message", e => {
  const d = e.data || {};
  if (d.typ === "version" && e.ports && e.ports[0]) e.ports[0].postMessage({ version: VERSION });
  if (d.typ === "aktiviere") self.skipWaiting();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true, cacheName: CACHE }).then(r => r || fetch(e.request)));
});
