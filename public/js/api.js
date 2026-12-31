// API facade. Server mode → fetch (cookie session + CSRF header + offline outbox).
// Demo mode (GitHub Pages / no server) → runs the SAME core.js in the browser on a local store.
import { MemStore } from './store.js';
import { makeEnv } from './env.js';
import { lightStarter, newDemo, addAcademy } from './seed.js';
import { handle } from './core.js';
import { zip } from './zip.js';
import { getJson as json, asset, FIXED, STORE } from './base.js';

const IDB = 'dlp-demo', KEY = 'snapshot-v6', OLD = 'snapshot-v5'; // OLD: demo data of version 1, taken over once
const idb = () => new Promise((ok, bad) => { const r = indexedDB.open(IDB, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); });
const idbGet = async (k) => { try { const d = await idb(); return await new Promise((ok) => { const q = d.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); }); } catch { return null; } };
const idbPut = async (k, v) => { try { const d = await idb(); d.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch {} };
const idbDel = async (k) => { try { const d = await idb(); d.transaction('kv', 'readwrite').objectStore('kv').delete(k); } catch {} };
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/** Requests that need no lesson of the frontline modules (see test/start.test.js). */
export const LIGHT = /^\/api\/(health|curriculum|me|verify\/[^/]+|academy(\/.*)?)$/;
const ENV = { secret: 'DEMO-ONLY-NOT-A-SECRET', mode: 'demo' };
/** New synthetic people, made in a second thread. */
const inWorker = (cur, catalog) => new Promise((ok, bad) => { const w = new Worker(new URL('./seed-worker.js', import.meta.url), { type: 'module' }), end = (f, x) => { w.terminate(); f(x); }; w.onmessage = (e) => (e.data.data ? end(ok, e.data.data) : end(bad, new Error(e.data.error))); w.onerror = () => end(bad, new Error('no worker')); w.postMessage({ cur, catalog, env: ENV }); });

export const api = {
  /** people: a promise while the synthetic people of a first visit are being made, otherwise null. */
  mode: 'demo', starter: null, people: null, trouble: 0, forcedOffline: false, listeners: new Set(),
  get offline() { return this.forcedOffline || (this.mode === 'server' && navigator.onLine === false); },
  on(fn) { this.listeners.add(fn); }, emit() { this.listeners.forEach((f) => f()); },

  async init() {
    // GitHub Pages can hold no server, so the question is asked everywhere else
    if (!/\.github\.io$/.test(location.hostname)) try { const r = await fetch('api/health', { cache: 'no-cache', signal: AbortSignal.timeout(2500) }); const j = await r.json(); if (r.ok && j.ok && j.mode === 'server') this.mode = 'server'; } catch {}
    if (this.mode === 'server') { this.starter = null; window.addEventListener('online', () => this.flush()); return this.mode; }
    const [cur, catalog] = await Promise.all([json('data/curriculum.json'), json('data/academy/catalog.json')]);
    this.starter = lightStarter(cur, catalog); this.env = makeEnv(ENV);
    const snap = await idbGet(KEY), old = snap ? null : await idbGet(OLD);
    const use = (db) => { this.db = db; if (!db.onChange) { db.onChange = () => this._dirty(); this._save(); } };
    if (snap || old) try { const db = new MemStore(snap ? () => this._dirty() : null); db.load(snap || old); use(addAcademy(db, this.env, catalog)); return this.mode; } catch (e) { console.warn('The stored demonstration data could not be used, a new demonstration starts.', e.message); }
    // first visit: the page for visitors needs no people, so it can be drawn while they are made
    this.db = new MemStore(); this.people = inWorker(cur, catalog).then((d) => { const db = new MemStore(); db.load(d); use(db); }, () => use(newDemo(new MemStore(), this.env, lightStarter(cur, catalog)))).then(() => { this.people = null; });
    return this.mode;
  },
  /** Demo only: lessons, activities and questions of the frontline modules. They are fetched in the background after the first page,
   *  or by the first request that needs them. */
  frontline() {
    if (this.mode !== 'demo' || !this.starter) return Promise.resolve(); const st = this.starter;
    return this._front || (this._front = Promise.all([json('data/exam-pool.json'), ...Object.keys(st.modules).map((id) => json(`data/modules/${id}.json`))]).then(([pool, ...M]) => { st.pool = pool; st.modules = Object.fromEntries(M.map((m) => [m.id, m])); }).catch((e) => { this._front = null; throw e; }));
  },
  /** Demo only: full course files are fetched the first time a request needs them (the server loads them all at start). */
  async _courses(p, body, user) {
    if (!p.startsWith('/api/academy') && p !== '/api/sync') return; const a = this.starter.academy, all = a.catalog.courses.map((c) => c.id), mine = user ? this.db.all('aenrol').filter((e) => e.user === user.id).map((e) => e.course) : []; let ids = [];
    if (p === '/api/sync') ids = ((body && body.events) || []).filter((e) => e.type === 'academy_progress').map((e) => e.payload.course);
    else if (/^\/api\/academy\/(workforce|institutions(?!\/request)|cohort|report|studio|grading|assign\/)/.test(p)) ids = all;
    else { const m = /^\/api\/academy\/(?:courses|key)\/([^/]+)/.exec(p); if (m) ids.push(m[1]); if (body && body.course) ids.push(body.course); if (body && body.attemptId) { const x = this.db.get('aattempt', body.attemptId); if (x) ids.push(x.course); } if (/^\/api\/academy(\/(me|history|pathways|calendar).*)?$/.test(p)) ids.push(...mine); }
    await Promise.all([...new Set(ids)].map((id) => this.fetchCourse(id)));
  },
  /** Demo only: one course file. It is asked for once, also if the page and the background want it at the same time. */
  fetchCourse(id, opt) {
    const a = this.starter && this.starter.academy, L = this._loading || (this._loading = {}); if (this.mode !== 'demo' || !a || a.courses[id] || !a.catalog.courses.some((c) => c.id === id)) return Promise.resolve();
    return L[id] || (L[id] = json(`data/academy/courses/${id}.json`, opt).then((k) => { a.courses[id] = k; }).finally(() => { delete L[id]; }));
  },
  /** Demo only, in the background: all courses, two at a time, so that they open at once and also without a connection. */
  async fetchAll() { if (this.mode !== 'demo') return; const ids = this.starter.academy.catalog.courses.map((c) => c.id), work = async () => { while (ids.length) await this.fetchCourse(ids.shift(), { low: true }).catch(() => {}); }; await Promise.all([work(), work()]); },
  /** Demo only: puts the courses and modules into the store for work without a connection. The browser has just loaded them, so nothing is loaded twice. */
  async keepAll() { if (this.mode !== 'demo' || !FIXED || !window.caches) return; const c = await caches.open(STORE), st = this.starter, F = ['data/exam-pool.json', ...Object.keys(st.modules).map((id) => `data/modules/${id}.json`), ...Object.keys(st.academy.courses).map((id) => `data/academy/courses/${id}.json`)]; for (const f of F.map(asset)) if (!(await c.match(f))) await c.add(new Request(f, { cache: 'force-cache' })).catch(() => {}); },
  _dirty() { clearTimeout(this._t); this._t = setTimeout(() => this._save(), 600); },
  _save() { idbPut(KEY, this.db.dump()); },
  async resetDemo() { await idbDel(KEY); await idbDel(OLD); sessionStorage.removeItem('dlp-demo-user'); lsSet('dlp-outbox', []); location.reload(); },

  // ── session ──
  demoUser() { const id = sessionStorage.getItem('dlp-demo-user'); const u = id && this.db.get('users', id); return u && !u.disabled ? u : null; },
  demoPersonas() { const by = (e) => this.db.all('users').find((u) => u.email === e + '@demo.africacdc.example'); return ['learner', 'hmis', 'exam', 'trainer.mr', 'coordinator', 'facility.mr', 'designer', 'course.manager', 'academy', 'admin.mr', 'admin.cf', 'super'].map(by).filter(Boolean); },
  demoLogin(id) { sessionStorage.setItem('dlp-demo-user', id); },
  demoLogout() { sessionStorage.removeItem('dlp-demo-user'); },

  // ── calls ──
  async call(method, path, body, opts = {}) {
    const [p, qs] = path.split('?'); const query = qs ? Object.fromEntries(new URLSearchParams(qs)) : {};
    const queueable = method === 'POST' && (p === '/api/progress' || p === '/api/quiz/submit' || (p === '/api/academy/progress' && !(body && body.lab)));
    if (this.offline && !opts.local) { if (queueable) return this.enqueue(p, body); return { status: 0, body: { error: 'offline' } }; }
    if (this.mode === 'demo') {
      if (this.people && p !== '/api/academy') await this.people; const user = this.demoUser(); try { if (!LIGHT.test(p)) await this.frontline(); await this._courses(p, body, user); } catch { this.trouble = performance.now(); return { status: 0, body: { error: 'network' } }; } const r = handle({ db: this.db, env: this.env, starter: this.starter, user }, { method, path: p, query, body: body || {} });
      if (r.body && r.body.kind === 'zip' && !opts.raw) { r.body = { ...r.body, blob: new Blob([zip(r.body.files)], { type: 'application/zip' }) }; delete r.body.files; }
      if (r.body && r.body.kind === 'file' && r.body.b64) { const s = atob(r.body.b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); r.body = { ...r.body, blob: new Blob([u], { type: r.body.contentType }) }; }
      return r;
    }
    try {
      const r = await fetch(path, { method, headers: { 'X-Requested-With': 'acdc-dlp', ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) }, body: body !== undefined ? JSON.stringify(body) : undefined, credentials: 'same-origin' });
      const ct = r.headers.get('content-type') || '';
      if (ct.includes('zip') || ct.startsWith('text/csv') || /attachment/.test(r.headers.get('content-disposition') || '')) return { status: r.status, body: { kind: 'file', blob: await r.blob(), filename: (/filename="([^"]+)"/.exec(r.headers.get('content-disposition') || '') || [])[1] || 'download' } };
      return { status: r.status, body: await r.json() };
    } catch (e) { if (queueable) return this.enqueue(p, body); this.trouble = performance.now(); return { status: 0, body: { error: 'network' } }; }
  },

  // ── offline outbox (idempotent; replayed through POST /api/sync) ──
  outbox() { return lsGet('dlp-outbox', []); },
  enqueue(p, body) { const ob = this.outbox(); ob.push({ id: 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), type: p === '/api/progress' ? 'progress' : p === '/api/academy/progress' ? 'academy_progress' : 'quiz_submit', payload: body, ts: Date.now() }); lsSet('dlp-outbox', ob); this.emit(); return { status: 202, body: { queued: true } }; },
  async flush() {
    const ob = this.outbox(); if (!ob.length || this.offline) return null; const r = await this.call('POST', '/api/sync', { events: ob }); if (r.status !== 200) return null;
    const done = new Set(r.body.results.filter((x) => x.status !== 'error' || true).map((x) => x.id)); lsSet('dlp-outbox', ob.filter((e) => !done.has(e.id))); this.emit(); return r.body.results;
  },
  // offline course packages (lessons + prepared quiz attempts) kept on the device
  packages() { return lsGet('dlp-offline-pkgs', {}); },
  async downloadPackages(ids) { const r = await this.call('POST', '/api/offline/package', { courses: ids }, { local: true }); if (r.status !== 200) return r; const all = this.packages(); r.body.packages.forEach((p) => { all[p.course.id] = { ...p, savedAt: Date.now() }; }); lsSet('dlp-offline-pkgs', all); return r; },
  removePackage(id) { const all = this.packages(); delete all[id]; lsSet('dlp-offline-pkgs', all); },
};
