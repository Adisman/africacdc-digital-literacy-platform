// Builds the Digital Health Academy content: content/academy/**/*.md + JSON → public/data/academy/.
// Zero dependencies, so CI and GitHub Pages can run it on a fresh checkout: node scripts/build-academy.js
// Options: --strict (pathway courses must exist), --quiet, --no-docs (development only: do not require the document set).
// A course is only marked "published" when it passes every completeness check AND its document set exists.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCourse, courseChecks } from '../public/js/academy-parse.js';
import { diagramSvg, diagramBoxes, diagramNotes, diagramBody, DIAGRAM_KINDS, isFigure, figureErrors } from '../public/js/diagram.js';
import { summarize, ceuOf } from '../public/js/academy-core.js';
import { PROFESSIONS } from '../public/js/core.js';
import { SIMS } from '../public/js/sims.js';
import { ASIMS } from '../public/js/asims.js';
import { VIDEOS, AVIDEOS } from '../public/js/player.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))), SRC = join(ROOT, 'content/academy'), OUT = join(ROOT, 'public/data/academy'), DOCS = join(ROOT, 'public/downloads/academy');
const REQUIRED_DOCS = ['manual_pdf', 'manual_docx', 'workbook_pdf', 'exercises_pdf', 'slides_pptx', 'assessment_pdf', 'trainer_pdf', 'quickref_pdf'];
const strict = process.argv.includes('--strict'), json = (p) => JSON.parse(readFileSync(join(SRC, p), 'utf8')); const problems = [], warn = [];
const base = json('academies.json'), resources = json('resources.json'), labs = readdirSync(join(SRC, 'labs')).filter((f) => f.endsWith('.json')).sort().flatMap((f) => json('labs/' + f));
// Labs may hold JSON as objects and API answers as a request; both become text for the screens and the printed sheets.
const text = (v) => (v && typeof v === 'object' ? JSON.stringify(v, null, 2) : v), reqText = (r) => [`${r.method || 'GET'} ${r.url}`, ...Object.entries(r.headers || {}).map(([k, v]) => `${k}: ${v}`), ...(r.body ? ['', text(r.body)] : [])].join('\n');
for (const l of labs) for (const t of (l.spec && l.spec.tasks) || []) { if (l.type === 'json') { t.start = text(t.start); t.solution = text(t.solution); } if (l.type === 'api' && t.req) { t.req.body = text(t.req.body); if (!t.solution) t.solution = reqText(t.req); } }
const resKeys = new Set(resources.map((r) => r.key)), labIds = new Set(labs.map((l) => l.id)), simIds = new Set([...SIMS, ...ASIMS].map((x) => x.id)), videoIds = new Set([...VIDEOS, ...AVIDEOS].map((x) => x.id));
if (resKeys.size !== resources.length) problems.push('resources.json: duplicate keys'); if (labIds.size !== labs.length) problems.push('labs: duplicate ids');
for (const r of resources) for (const k of ['key', 'title', 'org', 'url', 'course', 'audience', 'version', 'licence']) if (!r[k]) problems.push(`resource ${r.key || '?'}: missing ${k}`);
rmSync(OUT, { recursive: true, force: true }); mkdirSync(join(OUT, 'courses'), { recursive: true });
const courses = [], ids = new Set();
for (const a of base.academies) {
  const dir = join(SRC, a.id); if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const at = `${a.id}/${f}`; let k; try { k = parseCourse(readFileSync(join(dir, f), 'utf8')); } catch (e) { problems.push(`${at}: ${e.message}`); continue; }
    for (const x of k.professions) if (!PROFESSIONS.includes(x)) problems.push(`${at}: unknown profession "${x}" (known: ${PROFESSIONS.join(', ')})`); if (k.academy !== a.id) problems.push(`${at}: academy "${k.academy}" does not match its folder`); if (ids.has(k.id)) problems.push(`${at}: duplicate course id ${k.id}`); ids.add(k.id); if (k.language && k.language !== 'en') { const d = readdirSync(dir).filter((x) => x.endsWith('.md')).some((x) => new RegExp(`^@course ${k.translates}\\s*$`, 'm').test(readFileSync(join(dir, x), 'utf8'))); if (!d) problems.push(`${at}: language "${k.language}" needs "translates: <id of the English course in the same folder>"`); }
    for (const m of k.modules) for (const l of m.lessons) for (const b of l.blocks) {
      const w = `${at} › ${l.title}`; if (b.t === 'read') b.keys.forEach((x) => { if (!resKeys.has(x)) problems.push(`${w}: unknown resource "${x}"`); });
      if (b.t === 'lab' && !labIds.has(b.id)) problems.push(`${w}: unknown lab "${b.id}"`); if (b.t === 'sim' && !simIds.has(b.id)) problems.push(`${w}: unknown simulator "${b.id}"`); if (b.t === 'video' && !videoIds.has(b.id)) problems.push(`${w}: unknown video "${b.id}"`);
      if (b.t === 'diagram' && (isFigure(b.kind) || b.kind === 'picture')) { const p = figureErrors(b.kind, b.spec); p.forEach((x) => problems.push(`${w}: figure "${b.caption}" ${x}`)); if (p.length) continue; }
      if (b.t === 'diagram' && (!DIAGRAM_KINDS.includes(b.kind) || !diagramSvg(b.kind, b.spec, b.caption))) problems.push(`${w}: diagram "${b.kind}" cannot be drawn`); if (b.t === 'diagram' && DIAGRAM_KINDS.includes(b.kind)) { const box = diagramBoxes(b.kind, b.spec); Object.keys(diagramNotes(b.kind, b.spec)).forEach((n) => { if (!box.some((x) => x === n || x.split(':')[0].trim() === n)) problems.push(`${w}: diagram note "${n}" does not match any box`); }); if (b.kind === 'flow') box.filter((x) => /: /.test(x)).forEach((x) => problems.push(`${w}: the box "${x}" contains a colon, so its text would be read as an arrow label`)); if (b.kind === 'cycle' && box.length < 3) problems.push(`${w}: a cycle needs at least three boxes`); if (b.kind === 'sequence') diagramBody(b.kind, b.spec).slice(1).forEach((x) => { const m = /^(.+?)\s+>\s+(.+?):\s+(.+)$/.exec(x); if (!m) problems.push(`${w}: the sequence line "${x}" needs the form A > B: message`); else [m[1], m[2]].forEach((n) => { if (!box.includes(n.trim())) problems.push(`${w}: "${n.trim()}" is not in the list of actors (separate them with |)`); }); }); } if (b.t === 'diagram' && !b.caption) problems.push(`${w}: diagram without a caption`);
      if (b.t === 'check') b.qs.forEach((q) => { if ((q.type === 'mcq' && (q.ok.length !== 1 || !q.no.length)) || (q.type === 'multi' && !q.no.length)) problems.push(`${w}: check question "${q.q.slice(0, 50)}" needs right and wrong options`); });
      if (b.md && /(^|\n)::/.test(b.md)) problems.push(`${w}: unparsed "::" block`);
    }
    for (const q of [...k.modules.flatMap((m) => m.quiz), ...k.exam]) if (!q.why) warn.push(`${at}: no explanation for "${q.q.slice(0, 60)}"`);
    const mf = join(DOCS, k.id, 'manifest.json'), docs = existsSync(mf) ? JSON.parse(readFileSync(mf, 'utf8')).docs : []; const checks = courseChecks(k), missing = process.argv.includes('--no-docs') ? [] : REQUIRED_DOCS.filter((d) => !docs.some((x) => x.kind === d && existsSync(join(DOCS, k.id, x.file)))); checks.push({ id: 'documents', ok: !missing.length, detail: missing.join(', ') });
    const bad = checks.filter((x) => !x.ok); if (k.status === 'published' && bad.length) { k.status = 'in_development'; warn.push(`${k.id}: held back (in development) — ${bad.map((b) => b.id + (b.detail ? ` [${b.detail}]` : '')).join('; ')}`); }
    writeFileSync(join(OUT, 'courses', k.id + '.json'), JSON.stringify(k)); courses.push({ ...summarize(k), status: k.status, checks: bad.map((x) => ({ id: x.id, detail: x.detail })), docs: docs.map((d) => ({ kind: d.kind, file: `downloads/academy/${k.id}/${d.file}`, size: d.size, pages: d.pages, title: d.title })) });
  }
}
for (const p of base.pathways) { const no = [...new Set([...p.courses, ...(p.practical || [])])].filter((id) => !ids.has(id)); if (no.length) (strict ? problems : warn).push(`pathway ${p.id}: not written yet: ${no.join(', ')}`); }
// Files made by scripts/build-datasets.js and scripts/build-docs.py: datasets, printed lab instructions, compiled guides.
const index = (p, d) => (existsSync(join(DOCS, p)) ? JSON.parse(readFileSync(join(DOCS, p), 'utf8')) : d), datasets = index('datasets/index.json', []).filter((d) => existsSync(join(DOCS, 'datasets', d.file)));
for (const g of index('guides/index.json', [])) { const k = courses.find((c) => c.id === g.course); if (k && existsSync(join(DOCS, g.file))) k.docs.push({ kind: g.kind, file: `downloads/academy/${g.file}`, size: g.size, pages: g.pages, title: g.title }); }
const sheetOf = (n) => (existsSync(join(DOCS, 'labs', n + '.pdf')) ? { sheet: `downloads/academy/labs/${n}.pdf` } : {}), labsOut = labs.map((l) => ({ ...l, ...sheetOf(l.id), ...(l.fr ? { fr: { ...l.fr, ...sheetOf(l.id + '.fr') } } : {}), courses: courses.filter((k) => k.labs.includes(l.id)).map((k) => k.id) })); for (const l of labsOut) if (!l.courses.length) warn.push(`lab ${l.id} is not used in any lesson`);
const catalog = { version: base.version, academies: base.academies.map((a) => ({ ...a, courses: courses.filter((k) => k.academy === a.id).map((k) => k.id) })), courses, pathways: base.pathways, resources, labs: labsOut.map(({ spec, ...l }) => (l.fr ? { ...l, fr: { title: l.fr.title, intro: l.fr.intro } } : l)), datasets };
writeFileSync(join(OUT, 'catalog.json'), JSON.stringify(catalog)); writeFileSync(join(OUT, 'labs.json'), JSON.stringify(labsOut));
const L = courses.reduce((a, k) => a + k.lessons, 0), pub = courses.filter((k) => k.status === 'published').length;
if (warn.length && !process.argv.includes('--quiet')) console.log(warn.map((w) => '  · ' + w).join('\n'));
if (problems.length) { console.error('Academy content problems:\n' + problems.map((p) => '  ✗ ' + p).join('\n')); process.exit(1); }
console.log(`academy: ${courses.length} courses (${pub} published), ${courses.reduce((a, k) => a + k.modules.length, 0)} modules, ${L} lessons, ${courses.reduce((a, k) => a + k.quizItems + k.exam, 0)} assessment questions, ${labs.length} labs, ${resources.length} resources, ${courses.reduce((a, k) => a + ceuOf(k), 0)} h`);
