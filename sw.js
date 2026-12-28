const version="5ad7d33accd0c4110eb7", files=["assets/fraunces-latin-wght-italic-CHKV5XWK.woff2","assets/fraunces-latin-wght-normal-DRXgLVFf.woff2","assets/index-BnWzXMHB.js","assets/index-CanPYoL1.css","assets/noto-naskh-arabic-arabic-500-normal-VZpd8QGj.woff2","assets/nunito-sans-latin-wght-normal-Cm09KY_R.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","makkah.webp","manifest.webmanifest","mark.svg"];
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
