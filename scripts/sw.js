/* Etno Macedonia offline support. scripts/prerender.mjs fills in VERSION and PRECACHE and writes
   this file to dist/sw.js.
   - On install: saves the prayer book, church calendar, recipes and the site's code, so these open
     with no signal after one visit.
   - Pages: network first, saved copy when offline. Any other page opens from a saved page,
     because the site's code can draw every page by itself.
   - Code (/static, hashed) and fonts: saved once. Photos: saved as they are seen, the newest 150 kept.
   - /api and /admin are never saved. */
const VERSION = '__VERSION__';
const PRECACHE = __PRECACHE__;
const CORE = 'em-core-' + VERSION;
const PAGES = 'em-pages';
const MEDIA = 'em-media';
const MEDIA_MAX = 150;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CORE)
      .then((c) => Promise.all(PRECACHE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      // Pages saved by an older version point at code that is gone, so they go too.
      .then((keys) => Promise.all(keys.filter((k) => (k.startsWith('em-core-') && k !== CORE) || k === PAGES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

async function page(req) {
  const url = new URL(req.url);
  try {
    const res = await fetch(req);
    if (res.ok) (await caches.open(PAGES)).put(url.pathname, res.clone());
    return res;
  } catch {
    const hit = (await caches.match(url.pathname)) || (await caches.match(url.pathname.replace(/\/$/, '') || '/'));
    if (hit) return hit;
    // Not saved: any saved page will do, the site's code draws the right one from the address.
    const en = url.pathname === '/en' || url.pathname.startsWith('/en/');
    return (await caches.match(en ? '/en' : '/')) || (await caches.match('/')) || Response.error();
  }
}

async function cacheFirst(req, name, max) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') {
    (await caches.open(name)).put(req, res.clone());
    if (max) trim(name, max);
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (same && /^\/(api|admin|s)(\/|$)/.test(url.pathname)) return;
  if (req.mode === 'navigate' && same) return e.respondWith(page(req));
  if (same && url.pathname.startsWith('/static/')) return e.respondWith(cacheFirst(req, CORE));
  if (same && /^\/(data|dict)\//.test(url.pathname))
    return e.respondWith(
      fetch(req)
        .then((r) => {
          if (r.ok) {
            const copy = r.clone();
            caches.open(PAGES).then((c) => c.put(req, copy));
          }
          return r;
        })
        .catch(() => caches.match(req)),
    );
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return e.respondWith(cacheFirst(req, 'em-fonts'));
  if (same && /^\/(assets|img|icons|og)\//.test(url.pathname))
    return e.respondWith(cacheFirst(req, MEDIA, MEDIA_MAX).catch(() => caches.match(req)));
});
