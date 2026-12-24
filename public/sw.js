/* Portoscuso Civic Portal — Lightweight Offline-First Service Worker (zero cookies, zero tracking) */
const CACHE_NAME = 'portoscuso-pwa-v6';
const IS_LOCALHOST =
  self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1';
// Subfolder the site is published in ('' at the root of a domain)
const BASE = new URL('./', self.location.href).pathname.replace(/\/$/, '');
// Pages a visitor may need without a connection, in every language. A test checks that they exist.
const CORE_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/it/',
  '/it/informazioni/',
  '/it/informazioni/come-arrivare/',
  '/it/informazioni/differenziata/',
  '/it/informazioni/guardia-medica/',
  '/it/informazioni/numeri-utili/',
  '/it/informazioni/regole-e-collegamenti/',
  '/en/',
  '/en/information/',
  '/en/information/getting-here/',
  '/en/information/waste-sorting/',
  '/en/information/medical-guard/',
  '/en/information/useful-numbers/',
  '/en/information/rules-and-ferries/',
  '/de/',
  '/de/informationen/',
  '/de/informationen/anreise/',
  '/de/informationen/muelltrennung/',
  '/de/informationen/aerztliche-hilfe/',
  '/de/informationen/notrufnummern/',
  '/de/informationen/strandregeln-und-faehren/',
  '/fr/',
  '/fr/informations/',
  '/fr/informations/comment-venir/',
  '/fr/informations/tri-des-dechets/',
  '/fr/informations/medecin-et-pharmacie/',
  '/fr/informations/numeros-utiles/',
  '/fr/informations/ferry-et-regles-des-plages/',
].map((path) => BASE + path);

/** Stores a page together with its hashed stylesheet, so it is readable offline. */
async function precache(cache, path) {
  const res = await fetch(path);
  if (!res.ok) return;
  const html = path.endsWith('/') ? await res.clone().text() : '';
  await cache.put(path, res);
  const styles = [...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)].map((m) => m[1]);
  await Promise.all(
    styles.map(async (href) => {
      if (!(await cache.match(href))) await cache.add(href);
    }),
  );
}

self.addEventListener('install', (event) => {
  if (IS_LOCALHOST) {
    self.skipWaiting();
    return;
  }
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(CORE_ASSETS.map((path) => precache(cache, path))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => IS_LOCALHOST || k !== CACHE_NAME)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (IS_LOCALHOST) return;

  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith(`${BASE}/admin/`)) return;
  // Videos are read in ranges, which the cache cannot store
  if (url.pathname.startsWith(`${BASE}/video/`)) return;

  // Cache-first ONLY for immutable content-hashed build assets and static app icons
  if (url.pathname.startsWith(`${BASE}/_astro/`) || url.pathname.startsWith(`${BASE}/icons/`)) {
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  // Network-first for HTML pages and all other assets so updates appear immediately, with offline fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.headers.get('accept')?.includes('text/html')) {
            const locale = url.pathname.slice(BASE.length).split('/')[1];
            return caches.match(`${BASE}/${locale}/`).then((home) => home || caches.match(`${BASE}/en/`));
          }
          return undefined;
        }),
      ),
  );
});
