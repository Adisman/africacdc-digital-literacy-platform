// Service worker: caches the app shell, curriculum, locales, simulators and the animated video player so the platform
// opens, course content, practice and videos work offline (MP4 downloads are not pre-cached: they are large).
// API calls are never cached here (the app keeps its own offline outbox and downloaded course packages).
// Manuals, slides and MP4 files are left to the browser's own downloads: caching them would fill a small phone.
const V = 'dlp-v11';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'css/academy.css', 'css/site.css', 'css/sims.css', 'css/print.css', 'locales/index.json', 'locales/en.json', 'locales/fr.json', 'locales/pt.json', 'locales/ar.json', 'locales/am.json', 'icons/icon-192.png', 'data/curriculum.json', 'data/academy/catalog.json', 'brand/seal.svg', 'brand/tex-green.webp', 'brand/tex-gold.webp', ...['en', 'fr', 'pt', 'ar'].flatMap((l) => ['logo', 'tagline', 'signoff'].map((n) => `brand/${n}-${l}.svg`)),
  ...['app', 'admin', 'author', 'learner', 'api', 'charts', 'core', 'countries', 'env', 'i18n', 'qr', 'seed', 'sha256', 'state', 'store', 'ui', 'hosts', 'practice', 'seed-worker', 'icons', 'icon-set', 'brand', 'covers', 'landing', 'zip', 'tools', 'sim', 'sim-kit', 'sims', 'sims-lit', 'sims-dhis2', 'sims-emr', 'sims-echis', 'sims-opensrp', 'player', 'explainers', 'aexplainers', 'figures', 'pictures', 'sheet-core', 'asims', 'asims-literacy', 'asims-literacy2', 'asims-dhis2', 'asims-openmrs', 'asims-commcare', 'asims-openclinic', 'asims-openclinic2', 'asims-oc-frame', 'academy', 'academy-core', 'academy-parse', 'academy-staff', 'diagram', 'labs', 'labs-core', 'labs-api'].map((n) => `js/${n}.js`)];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/') || u.pathname.endsWith('/healthz') || /\.(mp4|pdf|docx|pptx|zip)$/.test(u.pathname)) return;
  // network-first so updates arrive; fall back to cache offline. Successful responses refresh the cache.
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(V).then((c) => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then((m) => m || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
