// API facade. Server mode → fetch (cookie session + CSRF header + offline outbox).
// Demo mode (GitHub Pages / no server) → runs the SAME core.js in the browser on a local store.
import { MemStore } from './store.js';
import { makeEnv } from './env.js';
import { seedBase, seedDemo, seedAcademy } from './seed.js';
import { handle } from './core.js';
import { migrate } from './academy-core.js';
import { zip } from './zip.js';

const json = async (p) => { const r = await fetch(p, { cache: 'no-cache' }); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); };
const IDB = 'dlp-demo', KEY = 'snapshot-v6', OLD = 'snapshot-v5'; // OLD: demo data of version 1, taken over once
const idb = () => new Promise((ok, bad) => { const r = indexedDB.open(IDB, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); });
const idbGet = async (k) => { try { const d = await idb(); return await new Promise((ok) => { const q = d.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); }); } catch { return null; } };
const idbPut = async (k, v) => { try { const d = await idb(); d.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch {} };
const idbDel = async (k) => { try { const d = await idb(); d.transaction('kv', 'readwrite').objectStore('kv').delete(k); } catch {} };
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export const api = {
  mode: 'demo', starter: null, forcedOffline: false, listeners: new Set(),
  get offline() { return this.forcedOffline || (this.mode === 'server' && navigator.onLine === false); },
  on(fn) { this.listeners.add(fn); }, emit() { this.listeners.forEach((f) => f()); },

  async init() {
    try { const r = await fetch('api/health', { cache: 'no-cache', signal: AbortSignal.timeout(2500) }); const j = await r.json(); if (r.ok && j.ok && j.mode === 'server') this.mode = 'server'; } catch {}
    if (this.mode === 'server') { this.starter = null; window.addEventListener('online', () => this.flush()); return this.mode; }
    const [cur, pool, catalog, labs] = await Promise.all([json('data/curriculum.json'), json('data/exam-pool.json'), json('data/academy/catalog.json'), json('data/academy/labs.json')]);
    const modules = Object.fromEntries((await Promise.all([...cur.modules, ...(cur.trackModules || [])].map((m) => json(`data/modules/${m.id}.json`)))).map((m) => [m.id, m]));
    this.starter = { cur, modules, pool, academy: { catalog, labs, courses: {} } }; this.env = makeEnv({ secret: 'DEMO-ONLY-NOT-A-SECRET', mode: 'demo' });
    const snap = await idbGet(KEY), old = snap ? null : await idbGet(OLD);
    const open = (data) => { // data: what this browser has stored; without it a new demonstration is made
      const db = this.db = new MemStore(data && data === snap ? () => this._dirty() : null);
      if (data) db.load(data); else { seedBase(db, this.env); seedDemo(db, this.env, this.starter); }
      migrate(db, this.env); seedAcademy(db, this.env, catalog);
      if (!db.onChange) { db.onChange = () => this._dirty(); this._save(); }
    };
    try { open(snap || old); } catch (e) { console.warn('The stored demonstration data could not be used, a new demonstration starts.', e.message); open(null); }
    return this.mode;
  },
  /** Demo only: full course files are fetched the first time a request needs them (the server loads them all at start). */
  async _courses(p, body, user) {
    if (!p.startsWith('/api/academy') && p !== '/api/sync') return; const a = this.starter.academy, all = a.catalog.courses.map((c) => c.id), mine = user ? this.db.all('aenrol').filter((e) => e.user === user.id).map((e) => e.course) : []; let ids = [];
    if (p === '/api/sync') ids = ((body && body.events) || []).filter((e) => e.type === 'academy_progress').map((e) => e.payload.course);
    else if (/^\/api\/academy\/(workforce|institutions|cohort|report|studio|grading|assign\/)/.test(p)) ids = all;
    else { const m = /^\/api\/academy\/(?:courses|key)\/([^/]+)/.exec(p); if (m) ids.push(m[1]); if (body && body.course) ids.push(body.course); if (body && body.attemptId) { const x = this.db.get('aattempt', body.attemptId); if (x) ids.push(x.course); } if (/^\/api\/academy(\/(me|history|pathways|calendar).*)?$/.test(p)) ids.push(...mine); }
    await Promise.all([...new Set(ids)].filter((id) => !a.courses[id] && all.includes(id)).map(async (id) => { a.courses[id] = await json(`data/academy/courses/${id}.json`); }));
  },
  _dirty() { clearTimeout(this._t); this._t = setTimeout(() => this._save(), 600); },
  _save() { idbPut(KEY, this.db.dump()); },
  async resetDemo() { await idbDel(KEY); await idbDel(OLD); sessionStorage.removeItem('dlp-demo-user'); lsSet('dlp-outbox', []); location.reload(); },

  // ── session ──
  demoUser() { const id = sessionStorage.getItem('dlp-demo-user'); const u = id && this.db.get('users', id); return u && !u.disabled ? u : null; },
  demoPersonas() { const by = (e) => this.db.all('users').find((u) => u.email === e + '@demo.africacdc.example'); return ['learner', 'exam', 'trainer.mr', 'coordinator', 'facility.mr', 'designer', 'course.manager', 'academy', 'admin.mr', 'admin.cf', 'super'].map(by).filter(Boolean); },
  demoLogin(id) { sessionStorage.setItem('dlp-demo-user', id); },
  demoLogout() { sessionStorage.removeItem('dlp-demo-user'); },

  // ── calls ──
  async call(method, path, body, opts = {}) {
    const [p, qs] = path.split('?'); const query = qs ? Object.fromEntries(new URLSearchParams(qs)) : {};
    const queueable = method === 'POST' && (p === '/api/progress' || p === '/api/quiz/submit' || (p === '/api/academy/progress' && !(body && body.lab)));
    if (this.offline && !opts.local) { if (queueable) return this.enqueue(p, body); return { status: 0, body: { error: 'offline' } }; }
    if (this.mode === 'demo') {
      const user = this.demoUser(); try { await this._courses(p, body, user); } catch { return { status: 0, body: { error: 'network' } }; } const r = handle({ db: this.db, env: this.env, starter: this.starter, user }, { method, path: p, query, body: body || {} });
      if (r.body && r.body.kind === 'zip' && !opts.raw) { r.body = { ...r.body, blob: new Blob([zip(r.body.files)], { type: 'application/zip' }) }; delete r.body.files; }
      if (r.body && r.body.kind === 'file' && r.body.b64) { const s = atob(r.body.b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); r.body = { ...r.body, blob: new Blob([u], { type: r.body.contentType }) }; }
      return r;
    }
    try {
      const r = await fetch(path, { method, headers: { 'X-Requested-With': 'acdc-dlp', ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) }, body: body !== undefined ? JSON.stringify(body) : undefined, credentials: 'same-origin' });
      const ct = r.headers.get('content-type') || '';
      if (ct.includes('zip') || ct.startsWith('text/csv') || /attachment/.test(r.headers.get('content-disposition') || '')) return { status: r.status, body: { kind: 'file', blob: await r.blob(), filename: (/filename="([^"]+)"/.exec(r.headers.get('content-disposition') || '') || [])[1] || 'download' } };
      return { status: r.status, body: await r.json() };
    } catch (e) { if (queueable) return this.enqueue(p, body); return { status: 0, body: { error: 'network' } }; }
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
