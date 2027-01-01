const CACHE = 'tma-panel-shell-v1';
const ROOT = new URL('./', self.location.href);
const FILES = [
  './', './index.html', './styles.css', './app.js', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'
];
const SHELL = FILES.map(file => new URL(file, ROOT).href);
const ALLOWED = new Set(SHELL);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('tma-panel-shell-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  url.search = '';
  url.hash = '';
  if (!ALLOWED.has(url.href)) return;

  const update = (async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request,{cache:'no-cache'});
      if (response.ok && response.type === 'basic') await cache.put(url.href,response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(url.href);
      if (cached) return cached;
      throw error;
    }
  })();
  event.respondWith(update);
});
