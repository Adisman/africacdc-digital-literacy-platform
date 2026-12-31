// The start of the web application: only what the first page needs is loaded at once; the rest follows. These tests keep the
// lists complete and make sure that the light start gives the same demonstration as the full data.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, cpSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { loadStarter } from './helpers.js';
import { MemStore } from '../public/js/store.js'; import { makeEnv } from '../public/js/env.js'; import { handle, routeList } from '../public/js/core.js';
import { lightStarter, newDemo } from '../public/js/seed.js'; import { LIGHT } from '../public/js/api.js'; import { makeFolder, tagOf, OWN } from '../server/version-folder.js'; import { getJson } from '../public/js/base.js';

const PUB = new URL('../public/', import.meta.url), js = (f) => readFileSync(new URL('js/' + f, PUB), 'utf8');
const deps = (f) => [...js(f).matchAll(/^\s*(?:import|export)\b[^;'"]*?from\s*'\.\/([\w.-]+\.js)'|^\s*import\s*'\.\/([\w.-]+\.js)'/gm)].map((m) => m[1] || m[2]);
const closure = (f, S = new Set([f])) => { for (const d of deps(f)) if (!S.has(d)) { S.add(d); closure(d, S); } return S; };
const shellOf = (sw) => new Function('self', sw.slice(sw.indexOf('const BASE'), sw.indexOf('/** Loads one file')) + ';return SHELL;')({ location: { href: 'https://x.example/a/sw.js' } });
const full = loadStarter(), light = lightStarter(full.cur, full.academy.catalog), NOW = Date.UTC(2026, 11, 30);
const world = (starter) => { let n = 0; const env = makeEnv({ mode: 'demo' }); env.now = () => NOW; env.uid = (p) => p + String(++n).padStart(10, '0'); env.randHex = (k) => (++n).toString(16).padStart(k * 2, '0').slice(-k * 2); return { db: newDemo(new MemStore(), env, starter), env, starter }; };

test('the first page asks for all its files together, and for none of the large programs', () => {
  const need = [...closure('app.js')].filter((f) => f !== 'app.js').sort(), listed = [...readFileSync(new URL('index.html', PUB), 'utf8').matchAll(/<link rel="modulepreload" href="js\/([\w.-]+)">/g)].map((m) => m[1]).sort();
  assert.deepEqual(listed, need, 'public/index.html must list exactly the files that app.js needs at once');
  for (const f of need) assert.ok(!/^(a?sims|sim|asims|player|explainers|aexplainers|tools|labs|learner|admin|author|academy-staff|diagram|figures|pictures)\b/.test(f), f + ' belongs to a part that is loaded later');
  const kb = [...need, 'app.js'].reduce((a, f) => a + js(f).length, 0) / 1024; assert.ok(kb < 520, `program code of the first page: ${Math.round(kb)} KB`);
});

test('the copy for work without a connection holds every program, style and mark', () => {
  const SHELL = shellOf(readFileSync(new URL('sw.js', PUB), 'utf8'));
  for (const f of SHELL) assert.ok(existsSync(new URL(f === './' ? 'index.html' : f, PUB)) && statSync(new URL(f === './' ? 'index.html' : f, PUB)).size, f + ' exists');
  const want = [...readdirSync(new URL('js/', PUB)).filter((f) => f !== 'render.js').map((f) => 'js/' + f), ...readdirSync(new URL('css/', PUB)).map((f) => 'css/' + f), ...readdirSync(new URL('brand/', PUB), { recursive: true }).filter((f) => /\.\w+$/.test(f)).map((f) => 'brand/' + f.replaceAll('\\', '/')), ...readdirSync(new URL('locales/', PUB)).map((f) => 'locales/' + f)];
  assert.deepEqual(want.filter((f) => !SHELL.includes(f)), []);
});

test('the light start makes exactly the same synthetic people as the full data', () => {
  const a = world(full).db.dump(), b = world(light).db.dump(); assert.ok(a.users.length > 400 && a.enrol.length > 1500 && a.certs.length > 50, 'a real demonstration'); assert.deepEqual(b, a);
});

test('requests that are answered before the lessons arrive give the same answer as with the full data', () => {
  const W = world(full), trap = new Proxy({}, { get() { throw new Error('reads a lesson'); }, ownKeys() { throw new Error('reads the list of lessons'); } });
  const lite = { ...light, modules: trap, pool: trap, academy: { ...light.academy, courses: full.academy.courses } }; // course files of the academy are loaded one by one, see api._courses
  const pick = { id: ['dhis2-101', 'dl-101', (W.db.all('institutions')[0] || {}).id, (W.db.all('cohorts')[0] || {}).id], code: [W.db.all('certs')[0].id, 'ACDC-ZZZZ-ZZZZ-ZZZZ'] };
  const people = [null, ...['learner', 'hmis', 'exam', 'trainer.mr', 'coordinator', 'facility.mr', 'designer', 'course.manager', 'academy', 'admin.mr', 'super'].map((e) => W.db.find('users', (u) => u.email === e + '@demo.africacdc.example'))]; let good = 0, routes = 0;
  assert.ok(people.slice(1).every(Boolean));
  for (const r of routeList().filter((x) => x.method === 'GET')) {
    const P = [r.pattern].flatMap((p) => { const v = /:([a-z]+)/.exec(p); return v ? (pick[v[1]] || pick.id).filter(Boolean).map((x) => p.replace(/:([a-z]+)/, x).replace(/:([a-z]+)/g, 'overview')) : [p]; }); if (!LIGHT.test(P[0])) continue; routes++;
    for (const path of P) for (const user of people) { const ask = (starter) => { const x = handle({ db: W.db, env: W.env, starter, user }, { method: 'GET', path, query: {}, body: {} }); return JSON.parse(JSON.stringify({ status: x.status, body: x.body })); }, a = ask(full), b = ask(lite); assert.notEqual(b.status, 500, path); assert.deepEqual(b, a, `${path} as ${user ? user.email : 'visitor'}`); if (a.status === 200) good++; }
  }
  assert.ok(routes >= 15 && good > 100, `${routes} routes, ${good} answers compared`);
  assert.doesNotMatch(js('academy-core.js'), /starter\.(modules|pool)|getCourse|drawExam/, 'no request of the academy needs a frontline module');
});

test('a visitor sees the same catalogue before and after the synthetic people are there', () => {
  const W = world(full), ask = (db) => handle({ db, env: W.env, starter: light, user: null }, { method: 'GET', path: '/api/academy', query: {}, body: {} }); const a = ask(W.db), b = ask(new MemStore());
  assert.equal(b.status, 200); assert.equal(b.body.courses.length, full.academy.catalog.courses.filter((c) => c.status === 'published').length); assert.deepEqual(b.body, a.body);
});

test('a published version has a folder of its own: the page and the offline copy only name files that exist there', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dlp-')), from = fileURLToPath(PUB); try {
    for (const d of [...OWN, 'icons']) cpSync(join(from, d), join(dir, d), { recursive: true }); for (const f of ['index.html', 'sw.js', 'manifest.webmanifest']) cpSync(join(from, f), join(dir, f));
    const tag = makeFolder(dir, 'ABCDEF0123'); assert.match(tag, /^v\d+\.\d+\.\d+-abcdef0$/);
    const page = readFileSync(join(dir, 'index.html'), 'utf8'), own = [...page.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]); assert.ok(own.length > 30);
    for (const f of own) { assert.ok(existsSync(join(dir, f)), f); assert.ok(f.startsWith(tag + '/') || /^(manifest|icons\/)/.test(f), f + ' belongs into the folder'); }
    for (const f of shellOf(readFileSync(join(dir, 'sw.js'), 'utf8'))) { assert.ok(existsSync(join(dir, f === './' ? 'index.html' : f)), f); assert.ok(f.startsWith(tag + '/') || ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png'].includes(f), f); }
    for (const f of readdirSync(join(dir, tag, 'js'))) assert.doesNotMatch(readFileSync(join(dir, tag, 'js', f), 'utf8'), /fetch\((['"`])(data|locales|brand)\//, f + ' must use asset() or getJson()');
    assert.match(tagOf(dir), /^v\d+\.\d+\.\d+-[0-9a-f]{10}$/, 'without a number the folder is named after the content');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('a weak connection: a file is asked for again, a missing file is not', async () => {
  const old = globalThis.fetch; let n = 0; try {
    globalThis.fetch = async () => { if (++n < 3) throw new TypeError('Failed to fetch'); return new Response('{"a":1}', { status: 200 }); }; assert.deepEqual(await getJson('data/x.json', { pauses: [1, 1, 1] }), { a: 1 }); assert.equal(n, 3);
    n = 0; globalThis.fetch = async () => { n++; return new Response('no', { status: 404 }); }; await assert.rejects(getJson('data/x.json', { pauses: [1, 1, 1] }), (e) => e.status === 404 && e.net === false); assert.equal(n, 1);
    n = 0; globalThis.fetch = async () => { n++; throw new TypeError('Failed to fetch'); }; await assert.rejects(getJson('data/x.json', { pauses: [1, 1, 1] }), (e) => e.net === true); assert.equal(n, 4);
    n = 0; globalThis.fetch = async () => { if (++n < 2) return new Response('{"cut', { status: 200 }); return new Response('[2]', { status: 200 }); }; assert.deepEqual(await getJson('data/x.json', { pauses: [1, 1, 1] }), [2], 'an answer that was cut off');
  } finally { globalThis.fetch = old; }
});
