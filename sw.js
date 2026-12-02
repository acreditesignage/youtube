const CACHE = 'acredite-music-v1.1.1';
const ROOT = new URL(self.registration.scope);
const CORE = [
  './', './index.html', './catalog-v11.js', './vendor/fflate-0.8.2.js', './manifest.webmanifest', './icon.svg',
  './icon-192.png', './icon-512.png', './cover-salmos.png', './cover-hinos.png', './cover-adoracao.png', './youtube-louvores.html', './style.css?v=06',
  './player-v06.js', './config.js?v=06', './release-06.html', './stream-07.html',
  './louvores-08.html'
].map(path => new URL(path, ROOT).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key !== CACHE && key.startsWith('acredite-music-'))
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.headers.has('Range') ||
      !url.href.startsWith(ROOT.href)) return;

  url.search = '';
  if (request.mode === 'navigate' && CORE.includes(url.href)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: 'no-cache' });
        if (response.status < 500) return response;
      } catch {
        // The precached release is also available offline.
      }
      const cache = await caches.open(CACHE);
      return await cache.match(url.href) || Response.error();
    })());
    return;
  }

  if (CORE.includes(request.url)) {
    event.respondWith(caches.open(CACHE).then(async cache =>
      await cache.match(request) || fetch(request)
    ));
  }
});
