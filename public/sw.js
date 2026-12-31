// Service worker: keeps a complete copy of this version, so that the platform opens at once on a weak connection, and pages, courses,
// practice labs and videos also work without a connection (MP4 files are not stored in advance: they are large).
// API calls are never stored here (the app keeps its own offline outbox and downloaded course packages).
// Manuals, slides and MP4 files are left to the browser's own downloads: storing them would fill a small phone.
const BASE = ''; // folder of this version, set when it is published (server/version-folder.js); empty in the source code
const V = 'dlp-' + (BASE.replace('/', '') || 'dev-13');
const OWN = ['css/app.css', 'css/academy.css', 'css/site.css', 'css/sims.css', 'css/print.css', 'data/curriculum.json', 'data/academy/catalog.json', 'data/academy/labs.json',
  ...['index', 'en', 'fr', 'pt', 'ar', 'am'].map((l) => `locales/${l}.json`), 'brand/seal.svg', 'brand/tex-green.webp', 'brand/tex-gold.webp', ...['dhis2.svg', 'openmrs.webp', 'bahmni.webp', 'opensrp.webp', 'commcare.webp', 'openclinic.webp'].map((f) => 'brand/tools/' + f), ...['en', 'fr', 'pt', 'ar'].flatMap((l) => ['logo', 'tagline', 'signoff'].map((n) => `brand/${n}-${l}.svg`)),
  ...['base', 'opening', 'app', 'admin', 'author', 'learner', 'api', 'charts', 'core', 'countries', 'env', 'i18n', 'qr', 'seed', 'sha256', 'state', 'store', 'ui', 'hosts', 'practice', 'seed-worker', 'icons', 'icon-set', 'brand', 'marks', 'landing', 'zip', 'tools', 'sim', 'sim-kit', 'sims', 'sims-lit', 'sims-dhis2', 'sims-emr', 'sims-echis', 'sims-opensrp', 'player', 'explainers', 'aexplainers', 'figures', 'pictures', 'sheet-core', 'asims', 'asims-literacy', 'asims-literacy2', 'asims-dhis2', 'asims-openmrs', 'asims-commcare', 'asims-openclinic', 'asims-openclinic2', 'asims-oc-frame', 'academy', 'academy-core', 'academy-parse', 'academy-staff', 'diagram', 'labs', 'labs-core', 'labs-api'].map((n) => `js/${n}.js`)];
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', ...OWN.map((f) => BASE + f)];
const HERE = new URL('./', self.location.href).pathname, pause = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Loads one file and stores it. A weak connection gets five chances. */
async function store(c, u) { for (let k = 0; ; k++) try { const r = await fetch(u, { cache: BASE && u.startsWith(BASE) ? 'force-cache' : 'no-cache' }); if (!r.ok) throw new Error(u + ' ' + r.status); return await c.put(u, r); } catch (e) { if (k > 3) throw e; await pause(1000 * 2 ** k); } }
self.addEventListener('install', (e) => { e.waitUntil((async () => { const c = await caches.open(V), list = [...SHELL], work = async () => { while (list.length) await store(c, list.shift()); }; await Promise.all([work(), work(), work(), work()]); await self.skipWaiting(); })()); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('dlp-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/') || u.pathname.endsWith('/healthz') || /\.(mp4|pdf|docx|pptx|zip)$/.test(u.pathname)) return;
  const save = (key) => (r) => { if (r.status === 200) { const copy = r.clone(); e.waitUntil(caches.open(V).then((c) => c.put(key, copy))); } return r; };
  // files of a version never change: the stored copy is always right
  if (BASE && u.pathname.startsWith(HERE + BASE)) return e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request).then(save(e.request))));
  // the page itself: always the newest one, but if the connection needs more than four seconds, the stored one opens
  if (e.request.mode === 'navigate' && [HERE, HERE + 'index.html'].includes(u.pathname)) { const net = fetch(u.href, { cache: 'no-cache' }).then(save('index.html')); net.catch(() => {}); return e.respondWith(Promise.race([net, pause(4000).then(() => caches.match('index.html')).then((m) => m || net)]).catch(() => caches.match('index.html').then((m) => m || Response.error()))); }
  // everything else: from the network, and the stored copy without a connection
  e.respondWith(fetch(e.request).then(save(e.request)).catch(() => caches.match(e.request).then((m) => m || Response.error())));
});
