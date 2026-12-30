// Hält nur die Oberfläche vor (für die installierte App). Senderlisten und Streams kommen immer frisch.
const DATEIEN = ["welt.html", "welt.js", "hls.min.js", "welt.webmanifest", "welt-icon.png"];

self.addEventListener("install", (e) => e.waitUntil(caches.open("zeki-welt").then((c) => c.addAll(DATEIEN))));

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !DATEIEN.some((d) => url.pathname.endsWith("/" + d))) return;
  // Erst Netz (neue Version sofort), ohne Netz der Vorrat
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const kopie = r.clone(); caches.open("zeki-welt").then((c) => c.put(e.request, kopie)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
