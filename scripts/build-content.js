// Validates the curriculum and writes public/data/*.json. Run: node scripts/build-content.js
// Core curriculum (21 modules, 4 levels, final exam) and training tracks (basic → advanced) are validated separately:
// track modules are published as courses but never enter the core exam pool, level certificates or the 30-CEU total.
import { mkdirSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { MODULES, LEVELS, EXAM, POLICY, TRACKS, TRACK_MODULES, PATHS, PROGRAMME, READINESS, PRACTICAL, MEDIA } from '../content/index.js';

const out = new URL('../public/data/', import.meta.url);
mkdirSync(new URL('modules/', out), { recursive: true });
const errs = [];
const chk = (v, p) => {
  if (v && typeof v === 'object' && 'en' in v && 'fr' in v) {
    for (const l of ['en', 'fr']) if (typeof v[l] !== 'string' || !v[l].trim()) errs.push(`${p}.${l} empty`);
  } else if (Array.isArray(v)) v.forEach((x, i) => chk(x, `${p}[${i}]`));
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) chk(v[k], `${p}.${k}`);
};
const checkModule = (m) => {
  chk(m, m.id);
  if (m.lessons.length < 3) errs.push(`${m.id} needs >=3 lessons`);
  if (m.quiz.length < 7) errs.push(`${m.id} needs >=7 quiz items`);
  m.quiz.forEach((q, j) => { if (new Set([q.c.en, ...q.w.map((w) => w.en)]).size !== 3) errs.push(`${m.id}.q${j} duplicate options`); });
  if (m.lab) checkLab(m);
};
const OPS = ['<=', '>=', '<', '>', '==', '!='];
function checkLab(m) {
  const lb = m.lab, ids = new Set();
  if (!lb.title || !lb.scenario || !(lb.fields || []).length || !lb.debrief) errs.push(`${m.id}.lab incomplete`);
  for (const f of lb.fields || []) {
    if (ids.has(f.id)) errs.push(`${m.id}.lab duplicate field ${f.id}`); ids.add(f.id);
    if (!['number', 'select'].includes(f.type)) errs.push(`${m.id}.lab.${f.id} bad type`);
    if (f.type === 'select' && !(Number.isInteger(f.answer) && f.options && f.answer >= 0 && f.answer < f.options.length)) errs.push(`${m.id}.lab.${f.id} answer out of range`);
    if (f.type === 'number' && typeof f.answer !== 'number') errs.push(`${m.id}.lab.${f.id} numeric answer required`);
  }
  for (const r of lb.rules || []) {
    if (!ids.has(r.a) || !OPS.includes(r.op) || !(typeof r.b === 'number' || ids.has(r.b))) errs.push(`${m.id}.lab rule ${r.a}${r.op}${r.b} invalid`);
    // a correct answer set must pass every rule
    const val = (k) => (typeof k === 'number' ? k : lb.fields.find((f) => f.id === k).answer), a = val(r.a), b = val(r.b);
    const okRule = { '<=': a <= b, '>=': a >= b, '<': a < b, '>': a > b, '==': a === b, '!=': a !== b }[r.op];
    if (!okRule) errs.push(`${m.id}.lab rule ${r.a}${r.op}${r.b} fails on the answer key`);
  }
  if (lb.table) lb.table.rows.forEach((row, i) => { if (row.length !== lb.table.head.length) errs.push(`${m.id}.lab.table row ${i} width`); });
}

// ── core curriculum ──
const LV_EXPECT = { 1: 6.75, 2: 4.25, 3: 8.5, 4: 7.0 };
const lv = { 1: 0, 2: 0, 3: 0, 4: 0 };
let total = 0, nq = 0;
MODULES.forEach((m, i) => {
  if (m.n !== i + 1) errs.push(`${m.id} out of order`);
  if (m.track) errs.push(`${m.id} core module must not have a track`);
  checkModule(m); nq += m.quiz.length; lv[m.level] += m.ceu; total += m.ceu;
});
for (const k in LV_EXPECT) if (Math.abs(lv[k] - LV_EXPECT[k]) > 1e-9) errs.push(`level ${k} CEU ${lv[k]} != ${LV_EXPECT[k]}`);
const grand = total + EXAM.ceu;
if (Math.abs(grand - 30) > 1e-9) errs.push(`total CEU ${grand} != 30`);

// ── training tracks ──
const coreIds = new Set(MODULES.map((m) => m.id)), byId = Object.fromEntries(TRACK_MODULES.map((m) => [m.id, m]));
const TIERS = ['basic', 'intermediate', 'advanced'];
let tq = 0, tceu = 0, labs = 0, lessons = 0;
for (const m of TRACK_MODULES) {
  if (coreIds.has(m.id)) errs.push(`${m.id} collides with a core module id`);
  if (m.level) errs.push(`${m.id} track modules use tier, not level`);
  if (!TIERS.includes(m.tier)) errs.push(`${m.id} bad tier ${m.tier}`);
  if (!TRACKS.some((tr) => tr.id === m.track && tr.modules.includes(m.id))) errs.push(`${m.id} not listed in track ${m.track}`);
  checkModule(m); tq += m.quiz.length; tceu += m.ceu; lessons += m.lessons.length; if (m.lab) labs++;
}
for (const tr of TRACKS) {
  chk(tr, 'track:' + tr.id);
  tr.modules.forEach((id, i) => { const m = byId[id]; if (!m) return errs.push(`track ${tr.id}: unknown module ${id}`); if (m.n !== i + 1) errs.push(`track ${tr.id}: ${id} should be n=${i + 1}`); if (i && TIERS.indexOf(m.tier) < TIERS.indexOf(byId[tr.modules[i - 1]].tier)) errs.push(`track ${tr.id}: tiers must go basic → advanced`); });
  for (const r of tr.resources) if (!/^https:\/\//.test(r.url)) errs.push(`track ${tr.id}: resource must be https: ${r.url}`);
  if (tr.agenda.length !== 5) errs.push(`track ${tr.id}: agenda must have 5 days`);
}
for (const p of PATHS) { chk(p, 'path:' + p.id); for (const id of p.modules) if (!coreIds.has(id) && !byId[id]) errs.push(`path ${p.id}: unknown module ${id}`); }
chk(PROGRAMME, 'programme');
for (const c of PROGRAMME.countries) for (const f of c.focus) if (!TRACKS.some((tr) => tr.id === f)) errs.push(`programme ${c.code}: unknown track ${f}`);

// ── job readiness: media per module, supervisor practical checklists, critical frontline tasks (E/D/P/A/V) ──
for (const [mid, md] of Object.entries(MEDIA)) { if (!byId[mid]) errs.push(`media: unknown track module ${mid}`); if (!Array.isArray(md.videos) || !Array.isArray(md.sims)) errs.push(`media ${mid}: videos and sims must be arrays`); }
const pracIds = new Map();
for (const [tid, items] of Object.entries(PRACTICAL)) { if (!TRACKS.some((tr) => tr.id === tid)) errs.push(`practical: unknown track ${tid}`); chk(items, 'practical:' + tid); for (const it of items) { if (pracIds.has(it.id)) errs.push(`practical: duplicate id ${it.id}`); pracIds.set(it.id, tid); } }
for (const tr of TRACKS) if (!(PRACTICAL[tr.id] || []).length) errs.push(`track ${tr.id}: no practical sign-off checklist`);
const taskIds = new Set();
for (const r of READINESS) {
  chk(r.task, 'readiness:' + r.id); if (taskIds.has(r.id)) errs.push(`readiness: duplicate ${r.id}`); taskIds.add(r.id);
  if (!TRACKS.some((tr) => tr.id === r.tool)) errs.push(`readiness ${r.id}: unknown tool ${r.tool}`);
  for (const k of ['modules', 'videos', 'sims', 'practical']) if (!r[k].length) errs.push(`readiness ${r.id}: no ${k} (coverage gap)`);
  for (const m of r.modules) if (!byId[m]) errs.push(`readiness ${r.id}: unknown module ${m}`);
  for (const p of r.practical) if (!pracIds.has(p)) errs.push(`readiness ${r.id}: unknown practical item ${p}`);
  // every simulator and video a task relies on must be attached to one of the track modules (so learners meet it)
  const attached = (kind, id) => Object.values(MEDIA).some((md) => md[kind].includes(id));
  for (const v of r.videos) if (!attached('videos', v)) errs.push(`readiness ${r.id}: video ${v} not attached to any module`);
  for (const sm of r.sims) if (!attached('sims', sm)) errs.push(`readiness ${r.id}: simulator ${sm} not attached to any module`);
}
for (const [tid, items] of Object.entries(PRACTICAL)) for (const it of items) if (!READINESS.some((r) => r.practical.includes(it.id))) errs.push(`practical ${it.id} (${tid}) is not linked to any critical task`);

if (errs.length) { console.error('CONTENT ERRORS:\n' + errs.join('\n')); process.exit(1); }

// ── write ──
const withMedia = (m) => (MEDIA[m.id] ? { ...m, videos: MEDIA[m.id].videos, sims: MEDIA[m.id].sims } : m);
const metaOf = ({ id, n, level, tier, track, minutes, ceu, title, summary, outcomes, lessons, lab, videos, sims }) => ({ id, n, ...(level ? { level } : {}), ...(tier ? { tier, track } : {}), minutes, ceu, title, summary, outcomes, lessonCount: lessons.length, ...(lab ? { lab: true } : {}), ...(videos && videos.length ? { videos } : {}), ...(sims && sims.length ? { sims } : {}) });
const tracks = TRACKS.map((tr) => ({ ...tr, minutes: tr.modules.reduce((a, id) => a + byId[id].minutes, 0), ceu: Math.round(tr.modules.reduce((a, id) => a + byId[id].ceu, 0) * 100) / 100, practical: PRACTICAL[tr.id], skills: [...new Set(tr.modules.flatMap((id) => (MEDIA[id] || { sims: [] }).sims))] }));
writeFileSync(new URL('curriculum.json', out), JSON.stringify({ levels: LEVELS, modules: MODULES.map(metaOf), exam: EXAM, policy: POLICY, totalCeu: grand, tracks, trackModules: TRACK_MODULES.map(withMedia).map(metaOf), paths: PATHS, programme: PROGRAMME, readiness: READINESS }));
const keep = new Set([...MODULES, ...TRACK_MODULES].map((m) => `${m.id}.json`));
for (const f of readdirSync(new URL('modules/', out))) if (!keep.has(f)) unlinkSync(new URL(`modules/${f}`, out));
for (const m of [...MODULES, ...TRACK_MODULES.map(withMedia)]) writeFileSync(new URL(`modules/${m.id}.json`, out), JSON.stringify(m));
// Exam pool = every CORE module quiz item, tagged with module id (server draws a balanced paper). Track quizzes stay with their modules.
writeFileSync(new URL('exam-pool.json', out), JSON.stringify(MODULES.flatMap((m) => m.quiz.map((q, j) => ({ id: `${m.id}.${j}`, m: m.id, ...q })))));
console.log(`OK core: ${MODULES.length} modules, ${nq} quiz items, ${grand} CEUs (levels ${JSON.stringify(lv)} + exam ${EXAM.ceu})`);
console.log(`OK readiness: ${READINESS.length} critical frontline tasks, each explained, demonstrated, practised, assessed and verified; ${pracIds.size} practical sign-off items; ${new Set(Object.values(MEDIA).flatMap((m) => m.videos)).size} videos and ${new Set(Object.values(MEDIA).flatMap((m) => m.sims)).size} simulators attached to modules`);
console.log(`OK tracks: ${TRACKS.length} tracks, ${TRACK_MODULES.length} modules, ${lessons} lessons, ${tq} quiz items, ${labs} practice labs, ${Math.round(tceu * 100) / 100} CEUs; ${PATHS.length} role paths; ${PROGRAMME.countries.length} cohort countries`);
