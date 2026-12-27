// Security: who may call what, strange input, and text that is dangerous in a browser or in a spreadsheet.
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld } from './helpers.js';
import { routeList, toCsv } from '../public/js/core.js';

const C1 = 'dhis2-101';
const world = () => {
  const w = makeWorld(), inst = w.call(w.root, 'POST', '/api/academy/institutions', { name: 'Teaching Hospital', tenant: 'MR', type: 'hospital' }).body.institution, mk = (role, x = {}) => w.mkUser({ tenant: 'AFRICACDC', role, email: role + '@z.org', name: role, ...x });
  return { w, inst, U: { learner: w.users.l1, trainer: w.users.trMR, facility_admin: w.users.faMR, ms_admin: w.users.msMR, super_admin: w.root, academy_admin: mk('academy_admin'), course_manager: mk('course_manager'), designer: mk('designer'), coordinator: mk('coordinator', { tenant: 'MR', institution: inst.id }) } };
};
// open to everybody: the public pages of the academy, the certificate check, and the request form for institutions
const PUBLIC = ['GET /api/health', 'GET /api/curriculum', 'GET /api/verify/:code', 'GET /api/academy', 'GET /api/academy/courses/:id', 'GET /api/academy/pathways', 'GET /api/academy/resources', 'POST /api/academy/institutions/request'];

test('access: every route except the public ones needs a session, and learners cannot call any staff route', () => {
  const { w, U } = world(), staff = /^\/api\/(admin|authoring)\/|^\/api\/academy\/(grading|key|institutions|assign\/|cohort|workforce|report|studio|unlock)|^\/api\/academy\/calendar(\/:id\/delete)?$|^\/api\/academy\/resources/; let n = 0;
  for (const r of routeList()) {
    const name = `${r.method} ${r.pattern}`, path = r.pattern.replace(/:[a-z]+/g, 'x'), anon = w.call(null, r.method, path, {}, {}).status;
    if (PUBLIC.includes(name)) assert.ok([200, 400, 404].includes(anon), `${name}: ${anon}`); else assert.equal(anon, 401, `${name} without a session`);
    if (staff.test(r.pattern) && !PUBLIC.includes(name) && name !== 'GET /api/academy/calendar') { n++; assert.equal(w.call(U.learner, r.method, path, {}, {}).status, 403, `${name} as a learner`); }
  }
  assert.ok(n > 45, `${n} staff routes checked`); for (const p of PUBLIC) assert.ok(routeList().some((r) => `${r.method} ${r.pattern}` === p), p + ' exists');
});

test('access: designers cannot publish alone, coordinators stay in their institution, content roles see no people', () => {
  const { w, U, inst } = world(), other = w.call(w.root, 'POST', '/api/academy/institutions', { name: 'Other College', tenant: 'CF', type: 'university' }).body.institution;
  assert.equal(w.call(U.coordinator, 'GET', '/api/academy/institutions/' + inst.id).status, 200); for (const u of ['coordinator', 'ms_admin']) assert.ok([403, 404].includes(w.call(U[u], 'GET', '/api/academy/institutions/' + other.id).status), u + ' cannot open the institution of another country');
  for (const p of ['/api/admin/users', '/api/academy/workforce', '/api/academy/grading', '/api/academy/institutions']) assert.equal(w.call(U.designer, 'GET', p).status, 403, 'designer ' + p); assert.equal(w.call(U.course_manager, 'GET', '/api/admin/users').status, 403);
  w.call(U.designer, 'PUT', '/api/academy/studio/' + C1, { course: { ...w.starter.academy.courses[C1], title: 'Changed' } }); for (const a of ['approve', 'publish', 'withdraw']) assert.ok(w.call(U.designer, 'POST', `/api/academy/studio/${C1}/${a}`, {}).status >= 400, 'designer cannot ' + a);
});

test('strange input: no request makes the server fail, and nothing changes the built-in objects', () => {
  const { w, U, inst } = world(); w.call(U.learner, 'POST', '/api/academy/enrol', { course: C1 }); const quiz = w.call(U.learner, 'POST', '/api/academy/quiz/start', { course: C1, module: 'm1' }).body, sub = w.call(U.learner, 'POST', '/api/academy/assignment', { course: C1, text: 'The text of the assignment for this test.' }).body.submission;
  let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }, pick = (a) => a[Math.floor(rnd() * a.length)], failed = [], log = console.error; console.error = (e) => failed.push(e && e.stack ? e.stack.split('\n').slice(0, 2).join(' ') : String(e));
  const ids = ['x', C1, 'm1', inst.id, w.users.l1.id, w.f1.id, sub.id, quiz.attemptId, 'approve', 'publish', '__proto__', 'constructor', 'toString', '%00', '../../etc'], odd = [null, undefined, '', 0, -1, 1e308, NaN, true, [], [null], {}, { length: 3 }, 'x'.repeat(5000), '__proto__', 'constructor', C1, inst.id, '2026-01-01', [C1], { en: null }, [{ name: null }], '=1+1', '<script>', 'MR', 'learner'];
  const keys = ['course', 'courses', 'lesson', 'module', 'exam', 'attemptId', 'answers', 'text', 'link', 'files', 'user', 'users', 'emails', 'rows', 'name', 'tenant', 'type', 'title', 'start', 'end', 'due', 'scores', 'feedback', 'status', 'role', 'facility', 'institution', 'sim', 'track', 'items', 'key', 'url', 'checks', 'lab', 'lessons', 'quiz', 'statements', 'events', 'actor', 'verb', 'object', 'password', 'email', 'decision', 'ceu'];
  try { for (const r of routeList()) for (const u of Object.values(U)) for (let i = 0; i < 25; i++) { const body = rnd() < 0.06 ? pick([null, [], 'x', 5, true]) : { ...(rnd() < 0.5 ? { course: C1 } : {}), ...Object.fromEntries(Array.from({ length: 1 + Math.floor(rnd() * 5) }, () => [pick(keys), pick(odd)])) }, query = Object.fromEntries(Array.from({ length: Math.floor(rnd() * 3) }, () => [pick(['tenant', 'status', 'format', 'institution', 'collection', 'role', 'page', 'q']), pick(ids)])), res = w.call(u, r.method, r.pattern.replace(/:[a-z]+/g, () => pick(ids)), body, query); if (!(res && res.status < 500)) failed.push(`${r.method} ${r.pattern} ${JSON.stringify(body)}`); } } finally { console.error = log; }
  assert.deepEqual([...new Set(failed)].slice(0, 5), []); assert.deepEqual(Object.keys(Object.prototype), []); assert.equal({}.a, undefined);
});

test('exports: text that a spreadsheet would run as a formula is made harmless; numbers and telephone numbers stay', () => {
  const t = toCsv([{ name: '=HYPERLINK("http://x.example","open")', b: '@SUM(1)', c: '-2+3+cmd', phone: '+251 911 000 000', score: -5, note: 'a, "b"\nc' }]).split('\n').slice(1).join('\n');
  assert.ok(t.startsWith(`"'=HYPERLINK(""http`), t); assert.ok(t.includes(`,'@SUM(1),'-2+3+cmd,+251 911 000 000,-5,"a, ""b""\nc"`), t);
  const { w, U } = world(); w.call(U.learner, 'PATCH', '/api/me', { name: '=cmd|calc!A1' }); w.call(U.learner, 'POST', '/api/academy/enrol', { course: C1 }); const r = w.call(U.ms_admin, 'GET', '/api/academy/report/learners'); assert.equal(r.status, 200); assert.ok(r.body.text.includes("'=cmd|calc!A1") && !/(^|,)=cmd/m.test(r.body.text));
});
