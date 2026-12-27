// Practice laboratory: the engines, and proof that every published lab can be solved with its own solution.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { checkJson, checkExpr, evalExpr, fhirIssues, runCheck, getPath, newTerm, termRun, newScenario, choose, scenarioPassed, sheetState } from '../public/js/labs-core.js';
import { sendApi, newApi, apiHost } from '../public/js/labs-api.js';
import { SIMS } from '../public/js/sims.js';
import { ASIMS } from '../public/js/asims.js';

const LABS = JSON.parse(readFileSync(new URL('../public/data/academy/labs.json', import.meta.url))), of = (t) => LABS.filter((l) => l.type === t);
const DB = {}; const db = (n) => { if (!DB[n]) { DB[n] = new DatabaseSync(':memory:'); DB[n].exec(readFileSync(new URL(`../public/downloads/academy/datasets/${n}.sql`, import.meta.url), 'utf8')); } return DB[n]; };

test('labs: complete metadata, a debrief, a printable sheet and a course that uses them', () => {
  for (const l of LABS) { for (const f of ['id', 'academy', 'title', 'type', 'minutes', 'intro', 'debrief', 'spec']) assert.ok(l[f], `${l.id}.${f}`); assert.ok(l.courses.length, l.id + ' is used in a course'); assert.ok(l.intro.split(/\s+/).length >= 25, l.id + ' introduction explains the task'); if (l.type !== 'local' && l.type !== 'sim' && l.type !== 'scenario' && l.type !== 'worksheet') assert.ok(l.spec.tasks.length >= 3, l.id + ' has at least three tasks'); if (l.sheet) assert.ok(existsSync(new URL('../public/' + l.sheet, import.meta.url)), l.id + ' sheet'); if (!['sim', 'local'].includes(l.type)) assert.ok(existsSync(new URL(`../content/academy/media/labs/${l.id}.jpg`, import.meta.url)), l.id + ' has a picture for the manuals'); }
});

test('SQL labs: every solution runs on the synthetic database and returns rows', () => {
  for (const l of of('sql')) l.spec.tasks.forEach((t, i) => { let rows; try { rows = db(l.spec.dataset).prepare(t.solution).all(); } catch (e) { assert.fail(`${l.id} task ${i + 1}: ${e.message}`); } assert.ok(rows.length > 0, `${l.id} task ${i + 1} returns rows`); assert.ok(rows.length <= 60, `${l.id} task ${i + 1} returns a readable number of rows (${rows.length})`); assert.ok(t.hint, `${l.id} task ${i + 1} hint`); });
});

test('JSON and FHIR labs: the start is not accepted, the solution is', () => {
  for (const l of of('json')) l.spec.tasks.forEach((t, i) => { const at = `${l.id} task ${i + 1}`, s = checkJson(t.solution, t); assert.ok(s.ok, `${at}: ${JSON.stringify([s.error, s.issues, (s.results || []).filter((r) => !r.ok)])}`); assert.ok(!checkJson(t.start || '', t).ok, at + ' start must not pass'); assert.ok(t.checks.every((c) => c.msg), at + ' messages'); });
});

test('API labs: the described request gives the expected answer from the mock server', () => {
  for (const l of of('api')) { const st = newApi(); l.spec.tasks.forEach((t, i) => { const at = `${l.id} task ${i + 1}`, e = t.expect || {}; assert.ok(t.req, at + ' has a machine-readable request'); const r = sendApi(l.spec.server, st, t.req), u = decodeURIComponent(t.req.url.replace(/^https?:\/\/[^/]+/, '')); assert.ok(!e.method || e.method === (t.req.method || 'GET'), at + ' method'); assert.ok(!e.path || new RegExp(e.path).test(u), `${at} path ${u}`); (e.also || []).forEach((p) => assert.ok(new RegExp(p).test(u), `${at} ${p} in ${u}`)); if (e.status) assert.equal(r.status, e.status, `${at}: ${JSON.stringify(r.body).slice(0, 200)}`); (e.checks || []).forEach((c) => assert.ok(runCheck(r.body, c), `${at}: ${JSON.stringify(c)} in ${JSON.stringify(r.body).slice(0, 400)}`)); assert.ok(t.req.url.startsWith('/') || t.req.url.startsWith(apiHost(l.spec.server)), at + ' stays on the training host'); }); }
});

test('terminal labs: the solutions finish the lab, dangerous commands are stopped', () => {
  for (const l of of('terminal')) { const st = newTerm(l); assert.equal(termRun(l, st, 'rm -rf /').kind, 'bad'); l.spec.tasks.forEach((t, i) => { assert.ok(t.solution && t.hint, `${l.id} task ${i + 1}`); assert.equal(termRun(l, st, 'nonsense-command').kind, 'bad'); const r = termRun(l, st, t.solution); assert.equal(r.kind, 'ok', `${l.id} task ${i + 1}: ${t.solution}`); }); assert.equal(st.i, l.spec.tasks.length); }
});

test('expression labs: the solution passes all cases, the cases cover both results', () => {
  for (const l of of('expr')) l.spec.tasks.forEach((t, i) => { const r = checkExpr(t.solution, t); assert.ok(r.ok, `${l.id} task ${i + 1}: ${JSON.stringify(r.results.filter((x) => !x.ok))}`); assert.ok(t.cases.length >= 3, `${l.id} task ${i + 1} has three cases`); assert.ok(new Set(t.cases.map((c) => JSON.stringify(c.out))).size > 1, `${l.id} task ${i + 1} needs different results`); assert.ok(!checkExpr(typeof t.cases[0].out === 'boolean' ? (t.dialect === 'xpath' ? 'true()' : 'true') : '0', t).ok); });
});

test('scenario labs: good decisions lead to a good end, every option has feedback, no dead ends', () => {
  for (const l of of('scenario')) { const N = l.spec.nodes, seen = new Set(), walk = (id) => { if (seen.has(id)) return; seen.add(id); const n = N[id]; assert.ok(n, `${l.id}: node ${id}`); if (n.end) return; assert.ok(n.options.length >= 2, `${l.id}: ${id} offers a choice`); n.options.forEach((o) => { assert.ok(o.fb && o.fb.length > 20, `${l.id}: feedback at ${id}`); walk(o.to || id); }); }; walk(l.spec.start); assert.equal(seen.size, Object.keys(N).length, `${l.id}: every node can be reached`); const st = newScenario(l); for (let i = 0; i < 40 && !st.end; i++) { const k = N[st.at].options.findIndex((o) => o.ok !== false && o.to && o.to !== st.at); assert.ok(k >= 0, `${l.id}: a good way on from ${st.at}`); choose(l, st, k); } assert.ok(scenarioPassed(st), l.id + ' passes with good decisions'); }
});

test('worksheet labs: sections with a clear task and an example, and a self-review list', () => {
  for (const l of of('worksheet')) { assert.ok(l.spec.sections.length >= 5, l.id); for (const s of l.spec.sections) assert.ok(s.id && s.title && s.prompt && s.example, `${l.id}.${s.id}`); assert.ok(l.spec.checklist.length >= 4, l.id); assert.equal(sheetState(l, { v: {}, c: {} }).done, false); assert.equal(sheetState(l, { v: Object.fromEntries(l.spec.sections.map((s) => [s.id, 'word '.repeat(s.min || 15)])), c: l.spec.checklist.map(() => true) }).done, true); }
});

test('simulator labs point to an existing simulator', () => { const ids = new Set([...SIMS, ...ASIMS].map((s) => s.id)); for (const l of of('sim')) assert.ok(ids.has(l.spec.sim), `${l.id}: ${l.spec.sim}`); });

test('every academy simulator can be solved without an error, and its harmful actions are caught', async () => {
  const { newRun, act, resultOf } = await import('../public/js/sim.js'), { str } = await import('../public/js/ui.js');
  for (const d of ASIMS) {
    const r = newRun(d, 'check'); str(d.view(r.s, {})); assert.ok(d.steps.length >= 4 && d.title.fr && d.intro.fr && d.debrief.fr, d.id);
    for (const st of d.steps) { const i0 = r.i; for (const [k, v] of st.demo) { const x = act(r, k, v); str(d.view(r.s, { mode: 'check' })); assert.ok(!x.err && !x.harm && !x.ignored, `${d.id}.${st.id}: ${k} ${JSON.stringify(x)}`); } assert.ok(r.i > i0 || r.done, `${d.id}.${st.id} finishes`); assert.ok(st.task.fr && st.hint.fr && st.say.fr, `${d.id}.${st.id} French`); }
    assert.ok(resultOf(r).passed, d.id);
    for (const t of d.traps || []) { const q = newRun(d, 'check'); for (const st of d.steps) { if (st.id === t.before) break; for (const [k, v] of st.demo) act(q, k, v); } assert.ok(t.do.map(([k, v]) => act(q, k, v)).some((x) => x.harm), `${d.id}: trap before ${t.before}`); }
  }
});

test('engines: JSON paths, FHIR rules, expressions and API security behave as documented', () => {
  const o = { a: { b: [{ c: 1 }, { c: 2 }] } }; assert.deepEqual(getPath(o, 'a.b[*].c'), [1, 2]); assert.deepEqual(getPath({ '@x/y.z': { q: [5] } }, '["@x/y.z"].q[0]'), [5]); assert.ok(runCheck(o, { p: 'a.b', min: 2 }) && runCheck(o, { p: 'a.x', absent: true }) && !runCheck(o, { p: 'a.b[0].c', is: 2 }));
  assert.equal(checkJson('{"a": 1,}', { checks: [] }).ok, false); assert.equal(checkJson('{"a": 1,}', { checks: [] }).error.line, 1); assert.equal(fhirIssues({ resourceType: 'Patient', gender: 'F' }).length, 1); assert.equal(fhirIssues({ resourceType: 'Observation', status: 'final', code: { text: 'x' }, subject: { reference: 'wrong' } }).length, 1); assert.equal(fhirIssues({}).length, 1);
  assert.equal(evalExpr("#form/age < 5 and selected(#form/signs, 'fever')", { age: 3, signs: 'cough fever' }, 'xpath'), true); assert.equal(evalExpr('#{muac} < 11.5', { muac: 11 }, 'dhis2'), true); assert.equal(evalExpr("sex === 'F' ? 1 : 0", { sex: 'M' }, 'js'), 0); assert.throws(() => evalExpr('#form/a && 1', { a: 1 }, 'xpath'), /and/); assert.throws(() => evalExpr('process.exit()', {}, 'js')); assert.throws(() => evalExpr('unknown > 2', {}, 'js'), /Unknown/);
  const st = newApi(); assert.equal(sendApi('dhis2', st, { url: '/api/me' }).status, 401); assert.equal(sendApi('fhir', st, { url: 'https://real-server.example/fhir/Patient' }).status, 0, 'requests never leave the training host'); assert.equal(sendApi('gateway', st, { url: '/fhir/Patient' }).status, 401); assert.equal(sendApi('openmrs', st, { url: '/openmrs/ws/rest/v1/patient?q=ma' }).status, 401); assert.equal(sendApi('commcare', st, { url: '/a/training-chw/api/case/v2/' }).status, 401);
});

test('user interface: no event handler is defined twice (a second one would silently replace the first)', () => {
  const seen = new Map(); for (const f of ['app', 'admin', 'author', 'learner', 'sim', 'player', 'labs', 'academy', 'academy-staff', 'ui', 'state']) { const s = readFileSync(new URL(`../public/js/${f}.js`, import.meta.url), 'utf8'); const w = [...s.matchAll(/^wire\('(\w+)'/gm)].flatMap((m) => ['pick', 'next', 'prev', 'submit'].map((x) => ['', 'ACT', `${m[1]}-${x}`])); for (const m of [...s.matchAll(/\b(ACT|CHG|INPUT|FORM)(?:\[['"]|\.)([\w:-]+)(?:['"]\])?\s*=(?!=)/g), ...w]) { const k = `${m[1]}:${m[2]}`; assert.ok(!seen.has(k), `${k} is in ${seen.get(k)}.js and ${f}.js`); seen.set(k, f); } }
  // every action named in a template has a handler
  const names = new Set([...seen.keys()].map((k) => k.split(':').slice(1).join(':'))); assert.ok(names.size > 100); for (const f of ['academy', 'academy-staff', 'labs']) { const s = readFileSync(new URL(`../public/js/${f}.js`, import.meta.url), 'utf8'); for (const m of s.matchAll(/data-(?:act|chg|in|form)="([\w-]+)"/g)) assert.ok(names.has(m[1]), `${f}.js uses "${m[1]}" but nothing handles it`); }
});

test('offline: the service worker stores every script that the app loads', async () => {
  const { readdirSync } = await import('node:fs'); const sw = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8'), list = [...sw.matchAll(/'([\w-]+)'(?=[,\]])/g)].map((m) => m[1]);
  for (const f of readdirSync(new URL('../public/js/', import.meta.url))) if (f !== 'render.js') assert.ok(list.includes(f.replace(/\.js$/, '')), `${f} is missing in the file list of public/sw.js`);
});
