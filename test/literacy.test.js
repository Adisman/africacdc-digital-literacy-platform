// Digital Literacy Academy and DHIS2 data use: course languages, figures and drawings, spreadsheet labs, French documents.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeWorld, loadStarter } from './helpers.js';
import { figureErrors, isFigure, diagramSvg, figureRows, pictureItems } from '../public/js/diagram.js';
import { SCENES } from '../public/js/pictures.js';
import { expand, moved, newSheet, fillDown, fillTo, checkSheet, evalFormula, display, typed, show, SheetError } from '../public/js/sheet-core.js';
import { SIMS } from '../public/js/sims.js';
import { ASIMS } from '../public/js/asims.js';
import { AVIDEOS } from '../public/js/player.js';

const S = loadStarter(), C = S.academy.courses, LABS = S.academy.labs, st = (r, s, m) => assert.equal(r.status, s, `${m || ''} ${JSON.stringify(r.body).slice(0, 200)}`);
const blocks = (k) => k.modules.flatMap((m) => m.lessons.flatMap((l) => l.blocks.map((b) => ({ ...b, at: `${k.id}/${l.id}` })))), TRANSLATED = Object.values(C).filter((k) => k.translates);
const FRONTLINE = ['dl-101', 'dl-102', 'dl-103', 'dl-104', 'dl-105', 'dl-106'];

test('frontline: six basic courses in English and French, three DHIS2 data use courses, and the pathways that use them', () => {
  for (const id of [...FRONTLINE, 'dhis2-110']) { assert.equal(C[id].status, 'published'); const fr = C[id + '-fr']; assert.ok(fr && fr.language === 'fr' && fr.translates === id && fr.status === 'published', id + ' exists in French'); }
  for (const id of ['dhis2-110', 'dhis2-210', 'dhis2-220']) assert.equal(C[id].academy, 'dhis2'); for (const id of FRONTLINE) assert.equal(C[id].difficulty, 'Beginner');
  const P = Object.fromEntries(S.academy.catalog.pathways.map((p) => [p.id, p.courses])); assert.ok(P['lit-basic'].every((x) => FRONTLINE.includes(x))); assert.ok(P['dhis2-facility-data'].includes('dhis2-110')); assert.ok(P['dhis2-data-use-specialist'].includes('dhis2-210') && P['dhis2-data-use-specialist'].includes('dhis2-220'));
  for (const p of S.academy.catalog.pathways) for (const id of p.courses) assert.ok(C[id] && !C[id].translates, `${p.id}: ${id} is an original course`);
});

test('languages: a French course has exactly the structure of its original: lessons, blocks, questions, right answers, labs, videos', () => {
  assert.ok(TRANSLATED.length >= 7); const shape = (q) => [q.type, (q.ok || []).length, (q.no || []).length, (q.pairs || []).length, q.a];
  for (const f of TRANSLATED) {
    const o = C[f.translates]; assert.ok(o, f.id); assert.equal(f.modules.length, o.modules.length); assert.equal(f.level, o.level); assert.deepEqual(f.professions, o.professions); assert.deepEqual(f.exam.map(shape), o.exam.map(shape), f.id + ' final assessment');
    o.modules.forEach((m, i) => { const n = f.modules[i]; assert.deepEqual(n.quiz.map(shape), m.quiz.map(shape), `${f.id} quiz ${i + 1}`); assert.equal(n.lessons.length, m.lessons.length); m.lessons.forEach((l, j) => { const g = n.lessons[j]; assert.equal(g.minutes, l.minutes); assert.deepEqual(g.blocks.map((b) => [b.t, b.kind, b.id, b.keys]), l.blocks.map((b) => [b.t, b.kind, b.id, b.keys]), `${f.id}/${g.id}`); const ck = (x) => x.blocks.filter((b) => b.qs).map((b) => b.qs.map(shape)); assert.deepEqual(ck(g), ck(l), `${f.id}/${g.id} checks`); }); });
    assert.deepEqual(f.assignment.rubric.map((r) => r.pts), o.assignment.rubric.map((r) => r.pts)); assert.notEqual(f.title, o.title); assert.ok(JSON.stringify(f).includes('\u00a0?'), f.id + ' has the spaces of French typography'); assert.ok(!/[a-zà-ÿ] [?!;](?=[\s"])/.test(blocks(f).map((b) => (b.md || '').replace(/`[^`]*`/g, '')).join('\n')), f.id + ': a question mark never begins a line');
  }
});

test('languages: labs, simulators and videos of French courses speak French', () => {
  const byId = Object.fromEntries(LABS.map((l) => [l.id, l])), sims = Object.fromEntries([...SIMS, ...ASIMS].map((s) => [s.id, s])), vids = Object.fromEntries(AVIDEOS.map((v) => [v.id, v]));
  for (const f of TRANSLATED) for (const b of blocks(f)) {
    if (b.t === 'lab') { const l = byId[b.id]; assert.ok(l.fr && l.fr.title && l.fr.intro && l.fr.debrief, `${b.at}: ${b.id} has a French version`); for (const [k, v] of Object.entries(l.spec)) if (Array.isArray(v) && typeof v[0] === 'object') assert.equal(l.fr.spec[k].length, v.length, `${b.id}.${k}`); if (l.type === 'scenario') assert.deepEqual(Object.keys(l.fr.spec.nodes), Object.keys(l.spec.nodes)); if (l.type === 'sim') assert.ok(sims[l.spec.sim].title.fr); }
    if (b.t === 'sim') assert.ok(sims[b.id].title.fr && sims[b.id].steps.every((s) => s.task.fr && s.say.fr), b.id); if (b.t === 'video' && vids[b.id]) assert.ok(vids[b.id].title.fr, b.id);
  }
});

test('figures and drawings: every one can be drawn, has readable numbers, and has its numbers as text', () => {
  let figs = 0, pics = 0;
  for (const k of Object.values(C)) for (const b of blocks(k).filter((x) => x.t === 'diagram')) {
    const svg = diagramSvg(b.kind, b.spec, b.caption); assert.ok(/^<svg[\s>]/.test(svg), `${b.at} ${b.kind}`); assert.ok(!/NaN|undefined|Infinity/.test(svg), `${b.at}: ${b.caption}`);
    if (b.kind === 'picture') { pics++; assert.deepEqual(figureErrors(b.kind, b.spec), [], b.at); assert.ok(SCENES[/scene:\s*(\w+)/.exec(b.spec)[1]] && pictureItems(b.spec).length >= 4, `${b.at} names its parts`); }
    if (isFigure(b.kind)) { figs++; const vb = /viewBox="0 0 ([\d.]+)/.exec(diagramSvg(b.kind, b.spec, b.caption, { narrow: true })); assert.ok(vb && +vb[1] <= 528, `${b.at}: the drawing for phones is narrow (${vb && vb[1]})`); assert.deepEqual(figureErrors(b.kind, b.spec), [], `${b.at}: ${b.caption}`); const T = figureRows(b.kind, b.spec); assert.ok(JSON.stringify(T).length > 20, `${b.at} has a table with the numbers`); if (k.language === 'fr' && /\d/.test(JSON.stringify(T))) assert.ok(/format:\s*fr/.test(b.spec), `${b.at} writes numbers the French way`); if (/\bmin:/.test(b.spec)) assert.match(b.caption, /85/, `${b.at}: an axis that does not begin at 0 is named in the caption`); }
  }
  assert.ok(figs >= 25 && pics >= 18, `${figs} figures, ${pics} drawings`);
});

test('spreadsheet: formulas in English and French, copying down, percentages and error messages', () => {
  const cells = { A1: 'Kora', B1: 120, C1: 104, B2: 45, C2: 29, B3: '=SUM(B1:B2)' }, f = (x) => evalFormula(x, cells);
  assert.equal(f('=B1+C1*2'), 328); assert.equal(f('=SUM(B1:B2)'), 165); assert.equal(f('=SOMME(B1:B2)'), 165); assert.equal(f('=B3/3'), 55); assert.equal(f('=ROUND(C1/B1,2)'), 0.87); assert.equal(f('=ARRONDI(C1/B1;2)'), 0.87); assert.equal(f('=IF(C2/B2<0.8,"help","ok")'), 'help'); assert.equal(f('=SI(C2/B2<0,8;"aide";"ok")'), 'aide'); assert.equal(f('=NB.SI(B1:B2;">100")'), 1); assert.equal(f('=MOYENNE(B1:B2)'), 82.5); assert.equal(f('=(B1-C1)/B1*100'), (16 / 120) * 100);
  for (const [x, code] of [['=B1/D9', '#DIV/0!'], ['=SUMME(B1:B2)', '#NAME?'], ['=B1+', '#ERROR!'], ['=A1*2', '#VALUE!']]) assert.throws(() => f(x), (e) => e instanceof SheetError && e.code === code, `${x} gives ${code}`);
  assert.throws(() => evalFormula('=A1', { A1: '=B1', B1: '=A1' }), (e) => e.code === '#CIRC!'); assert.equal(moved('=B2/$H$1', 'D2', 'D5'), '=B5/$H$1'); assert.equal(moved('=SUM(B2:B7)', 'B8', 'D8'), '=SUM(D2:D7)');
  const sh = newSheet({ cells: { B2: 1, B3: 2, B4: 3, C2: '=B2*10' } }); assert.equal(fillTo(sh, 'C2'), 4); fillDown(sh, 'C2'); assert.equal(sh.cells.C4, '=B4*10'); assert.equal(display(sh, 'C4').t, '30'); assert.equal(typed('0,5'), 0.5); assert.equal(typed('45 %'), 0.45); assert.equal(show(0.8667, '0%', 'fr'), '87%'); assert.equal(show(18.25, '0.0', 'fr'), '18,3');
});

test('spreadsheet labs: each solution is accepted in both languages; a typed result, a wrong formula and an empty cell are not', () => {
  const L = LABS.filter((l) => l.type === 'sheet'); assert.ok(L.length >= 6);
  for (const l of L) for (const spec of [l.spec, { ...l.spec, ...l.fr.spec }]) {
    const sh = newSheet(spec), where = (i) => `${l.id} task ${i + 1}: ${spec.tasks[i].solution}`;
    spec.tasks.forEach((t, i) => {
      const R = expand(t.cell); R.forEach((r) => delete sh.cells[r]); assert.equal(checkSheet(spec, sh, t).code, 'empty', where(i));
      R.forEach((r) => { sh.cells[r] = moved(t.solution, R[0], r); }); const shown = R.map((r) => display(sh, r)); assert.ok(shown.every((x) => !x.e), `${where(i)} shows ${shown.map((x) => x.t)}`); if (t.format) { sh.fmt[R[0]] = ''; assert.equal(checkSheet(spec, sh, t).code, 'format', where(i)); sh.fmt[R[0]] = '0%'; } assert.deepEqual(checkSheet(spec, sh, t), { ok: true }, where(i));
      const good = { ...sh.cells }; R.forEach((r) => { const v = evalFormula(good[r], good); sh.cells[r] = v; }); assert.equal(checkSheet(spec, sh, t).ok, false, `${where(i)}: a typed result is refused`); sh.cells = { ...good, [R[0]]: `=${typeof evalFormula(good[R[0]], good) === 'number' ? evalFormula(good[R[0]], good) : `"${evalFormula(good[R[0]], good)}"`}` }; assert.equal(checkSheet(spec, sh, t).ok, false, `${where(i)}: a formula without cell names is refused`); sh.cells = good; assert.ok(t.hint && t.good, where(i));
    });
  }
});

test('a course taken in two languages counts once: one CEU entry, one place in a pathway, and the dashboard proposes the French version', () => {
  const w = makeWorld(), u = w.mkUser({ tenant: 'MR', role: 'learner', email: 'fr@x.org', name: 'Agent Francophone', profession: 'chw', lang: 'fr' }), me = () => w.call(u, 'GET', '/api/academy/me').body; st(w.call(u, 'PATCH', '/api/me', { lang: 'fr' }), 200);
  assert.deepEqual(me().recommended.slice(0, 2).map((x) => x.id), ['dl-101-fr', 'dl-102-fr'], 'basic courses first, in the language of the learner');
  st(w.aPass(u, 'dl-101-fr'), 200); st(w.aPass(u, 'dl-101'), 200); assert.equal(w.db.ofUser('ceu', u.id).filter((x) => /^academy:dl-101/.test(x.ref)).length, 1, 'the credit is given once'); assert.ok(!me().recommended.some((x) => /^dl-101/.test(x.id)));
  const step = () => w.call(u, 'GET', '/api/academy/pathways').body.pathways.find((p) => p.id === 'lit-basic').state.steps[0].done; assert.equal(step(), true); assert.equal(C['dl-101-fr'].minutes, C['dl-101'].minutes);
});

test('French documents: the phrase list of the builders is complete enough and has no double rule', () => {
  const R = JSON.parse(readFileSync(new URL('../scripts/docs-fr.json', import.meta.url))); assert.ok(R.length > 250); assert.equal(new Set(R.map((x) => x[0])).size, R.length);
  for (const [a, b] of R) { const re = new RegExp(a, 's'), groups = new RegExp(a + '|').exec('').length - 1; for (const m of b.matchAll(/\$(\d)/g)) assert.ok(+m[1] <= groups, `${a} has group ${m[1]}`); assert.ok(re && !/\b(the|your|with|lesson|answer)\b/i.test(b), b); }
  const tr = (s) => { for (const [a, b] of R) if (new RegExp(a, 's').test(s)) return s.replace(new RegExp(a, 's'), b); return s; };
  for (const s of ['Participant manual', 'After this lesson you can', 'Key points', 'Step by step: X', 'Finish all 9 lessons.', 'Training presentation', 'about 25 minutes', 'Hint.', 'Glossary']) assert.notEqual(tr(s), s, s); assert.equal(tr('Module 2: Voir'), 'Module 2\u00a0: Voir');
});
