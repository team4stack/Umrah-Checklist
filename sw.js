const version="c1d895b50bd60ec65143", files=["assets/index-Ctv1dPpU.js","assets/index-Dx7BU_31.css","assets/noto-naskh-arabic-arabic-500-normal-VZpd8QGj.woff2","assets/nunito-sans-latin-wght-normal-Cm09KY_R.woff2","haram.svg","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","mark.svg"];
// cache.js prepends the revision and the exact files in this build.
const scope = self.registration.scope;
const prefix = "umrah-checklist-" + scope + "-";
const cacheName = prefix + version;
const urls = new Set(files.map((file) => new URL(file, scope).href));
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(
          [...urls].map((url) => new Request(url, { cache: "reload" })),
        ),
      ),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== cacheName)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  url.search = "";
  url.hash = "";
  const target = url.href === scope ? scope + "index.html" : url.href;
  if (!urls.has(target)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      return (await cache.match(target)) || fetch(request);
    })(),
  );
});
