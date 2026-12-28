// The academy on the real server: answers stay private, files are protected, old databases are migrated with a backup.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp, loadConfig } from '../server/index.js';

const C1 = 'dhis2-101', PW = 'Demo#2026'; let app, base, dir, restricted; const jar = {};
async function req(method, path, body, who = 'x') {
  const h = { 'X-Requested-With': 'acdc-dlp' }; if (body !== undefined) h['Content-Type'] = 'application/json'; if (jar[who]) h.Cookie = jar[who]; const r = await fetch(base + path, { method, headers: h, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: 'manual' });
  const sc = r.headers.get('set-cookie'); if (sc) jar[who] = sc.split(';')[0]; const buf = Buffer.from(await r.arrayBuffer()); let j; try { j = JSON.parse(buf); } catch { j = buf.toString('latin1'); } return { status: r.status, body: j, headers: r.headers, size: buf.length };
}
const login = async (who) => { const r = await req('POST', '/api/login', { email: `${who}@demo.africacdc.example`, password: PW }, who); assert.equal(r.status, 200, who); assert.ok(jar[who], who + ' has a session'); };
const start = async (extra = {}) => { app = createApp(loadConfig({ DATA_DIR: dir, QUIET: '1', DEMO_DATA: '1', PORT: '0', ALLOW_LOCAL_KEYS: '1', MFA_REQUIRED_ROLES: '', RESTRICTED_DIR: restricted, ...extra })); await new Promise((r) => app.server.listen(0, '127.0.0.1', r)); base = 'http://127.0.0.1:' + app.server.address().port; };
test.before(async () => { dir = mkdtempSync(join(tmpdir(), 'aca-')); restricted = mkdtempSync(join(tmpdir(), 'key-')); mkdirSync(join(restricted, C1)); writeFileSync(join(restricted, C1, 'answer-key.pdf'), '%PDF-1.4 test'); await start(); });
test.after(async () => { await app.close(); rmSync(dir, { recursive: true, force: true }); rmSync(restricted, { recursive: true, force: true }); });

test('files with answers are not served, not even with a disguised path; the catalogue and the manuals are', async () => {
  for (const p of [`/data/academy/courses/${C1}.json`, '/data/exam-pool.json', '/data/modules/m1.json', `/data/academy//courses/${C1}.json`, `/DATA/academy/courses/${C1}.json`, `/data/./academy/courses/${C1}.json`, `/data/academy/x/../courses/${C1}.json`, `/data/%61cademy/courses/${C1}.json`]) { const r = await req('GET', p); assert.ok(!/"exam"|"accept"|"ok":\[/.test(JSON.stringify(r.body)), p); }
  const c = await req('GET', '/data/academy/catalog.json'); assert.equal(c.status, 200); assert.equal(c.body.pathways.length, 30); const m = await req('GET', `/downloads/academy/${C1}/${C1}-participant-manual.pdf`); assert.equal(m.status, 200); assert.equal(m.headers.get('content-type'), 'application/pdf'); assert.ok(m.size > 100000);
  const w = await req('GET', '/vendor/sqljs/sql-wasm.wasm'); assert.equal(w.headers.get('content-type'), 'application/wasm'); const i = await req('GET', '/'); assert.match(i.headers.get('content-security-policy'), /wasm-unsafe-eval/); assert.ok(!/ 'unsafe-eval'/.test(i.headers.get('content-security-policy')));
});

test('visitors read the catalogue, learners enrol and submit a file, only people in charge can open it', async () => {
  assert.equal((await req('GET', '/api/academy')).status, 200); assert.equal((await req('GET', '/api/academy/me')).status, 401); await login('learner'); const co = await req('GET', '/api/academy/courses/' + C1, undefined, 'learner'); assert.equal(co.status, 200); assert.equal(typeof co.body.course.exam, 'number');
  await req('POST', '/api/academy/enrol', { course: C1 }, 'learner'); const had = app.db.all('asub').filter((s) => s.user === app.db.all('users').find((u) => u.role === 'learner' && /^learner@/.test(u.email)).id && s.course === C1); for (const s of had) app.db.del('asub', s.id);
  const b64 = Buffer.alloc(3 * 1024 * 1024, 'a').toString('base64'), s = await req('POST', '/api/academy/assignment', { course: C1, text: 'My work is in the file that I attach here.', files: [{ name: 'work.txt', b64 }] }, 'learner'); assert.equal(s.status, 201, JSON.stringify(s.body).slice(0, 200)); const f = s.body.submission.files[0].id; const g = await req('GET', '/api/academy/files/' + f, undefined, 'learner'); assert.equal(g.status, 200); assert.match(g.headers.get('content-disposition'), /attachment/); assert.equal(g.size, 3 * 1024 * 1024); assert.equal(g.headers.get('x-content-type-options'), 'nosniff');
  await login('admin.cf'); assert.equal((await req('GET', '/api/academy/files/' + f, undefined, 'admin.cf')).status, 403); assert.equal((await req('GET', '/api/academy/files/' + f)).status, 401); const big = await req('POST', '/api/academy/progress', { course: C1, pad: 'x'.repeat(3 * 1024 * 1024) }, 'learner').catch(() => ({ status: 413 })); assert.equal(big.status, 413);
});

test('answer key: trainers download the PDF, learners do not', async () => {
  assert.ok([401, 404].includes((await req('GET', '/api/academy/keyfile/' + C1)).status)); assert.equal((await req('GET', '/api/academy/keyfile/' + C1, undefined, 'learner')).status, 403); await login('trainer.mr'); const k = await req('GET', '/api/academy/keyfile/' + C1, undefined, 'trainer.mr'); assert.equal(k.status, 200); assert.equal(k.headers.get('cache-control'), 'no-store'); assert.equal((await req('GET', '/api/academy/keyfile/none', undefined, 'trainer.mr')).status, 404); assert.ok([400, 404].includes((await req('GET', '/api/academy/keyfile/..%2f..%2fpackage.json', undefined, 'trainer.mr')).status));
});

test('assignment text, notes and institution contacts are encrypted in the database file', async () => {
  await req('POST', '/api/academy/notes', { course: C1, lesson: (await req('GET', '/api/academy/courses/' + C1, undefined, 'learner')).body.course.modules[0].lessons[0].id, text: 'SECRETNOTE for me' }, 'learner'); await req('POST', '/api/academy/institutions/request', { name: 'Test College', tenant: 'MR', type: 'university', contact: 'Dean Secretname', email: 'dean@college.example' }); const f = join(dir, 'copy.sqlite'); app.db.backup(f); const raw = readFileSync(f).toString('latin1'); for (const x of ['SECRETNOTE', 'Dean Secretname', 'dean@college.example', 'My work is in the file']) assert.ok(!raw.includes(x), x + ' is not readable');
});

test('backup and restore: the copy opens in a new place with the same key, with people, progress and uploaded files; another key is refused', async () => {
  const { SqliteStore } = await import('../server/store-sqlite.js'), { execFileSync } = await import('node:child_process'), { fileURLToPath } = await import('node:url'), copy = join(dir, 'drill.sqlite'); execFileSync(process.execPath, ['--disable-warning=ExperimentalWarning', fileURLToPath(new URL('../scripts/backup.js', import.meta.url)), copy], { env: { ...process.env, DATA_DIR: dir } });
  const place = mkdtempSync(join(tmpdir(), 'restore-')); try {
    writeFileSync(join(place, 'dlp.sqlite'), readFileSync(copy)); const key = Buffer.from(app.cfg.encKey, 'hex'), r = new SqliteStore(join(place, 'dlp.sqlite'), { key }); for (const c of ['users', 'aenrol', 'asub', 'certs', 'audit', 'blobs']) assert.equal(r.count(c), app.db.count(c), c);
    const f = app.db.all('asub').flatMap((x) => x.files || [])[0]; assert.ok(f, 'there is an uploaded file'); assert.equal(r.get('blobs', f.id).b64, app.db.get('blobs', f.id).b64); assert.ok(!('blobs' in r.c) || !r.c.blobs.size, 'files stay on disk and not in memory'); r.close(); assert.throws(() => new SqliteStore(join(place, 'dlp.sqlite'), { key: Buffer.alloc(32, 7) }));
  } finally { rmSync(place, { recursive: true, force: true }); }
});

test('a version 1 database is backed up and migrated; the data is still there', async () => {
  const users = app.db.count('users'); await app.close(); const file = readdirSync(dir).find((f) => f === 'dlp.sqlite'); const d = new DatabaseSync(join(dir, file)); const t = d.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((x) => x.name); assert.ok(t.length); d.close();
  await start({ DEMO_DATA: '' }); app.db.put('meta', { id: 'schema', version: 1 }); const u = app.db.all('users').find((x) => x.role === 'learner'); delete u.institution; app.db.put('users', u); await app.close(); await start({ DEMO_DATA: '' }); assert.ok(readdirSync(dir).some((f) => /^pre-migration-v1-\d+\.sqlite$/.test(f)), 'a backup was written first'); assert.equal(app.db.get('meta', 'schema').version, 2); assert.equal(app.db.count('users'), users); assert.equal(app.db.get('users', u.id).institution, null); assert.equal((await req('GET', '/api/health')).body.ok, true);
});
