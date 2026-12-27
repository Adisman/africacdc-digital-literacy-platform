// Document assets (development tool): draws every lesson diagram as SVG + PNG and takes labelled screenshots of the
// simulators used in the courses. Needs sharp and playwright (global install is fine):
//   NODE_PATH=$(npm root -g) node scripts/doc-assets.mjs <outDir> [courseId ...] [--labshots=<folder>]
// The pictures of the other labs come from the lab test, which solves each lab in a real browser:
//   node test/ui/labs-flows.mjs http://127.0.0.1:8099/ <folder>   and then   … doc-assets.mjs <outDir> --labshots=<folder>
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { diagramSvg } from '../public/js/diagram.js';
import { mdToHtml, mdInline } from '../public/js/academy-parse.js';
import { SIMS, ASIMS } from '../public/js/sims.js';
import { VIDEOS, AVIDEOS } from '../public/js/player.js';
// The PDF engine ignores paint-order and would draw the white halo over the label: draw the halo as its own text first.
const halo = (svg) => svg.replace(/<text ([^>]*?) paint-order="stroke" stroke="#fff" stroke-width="(\d+)"([^>]*)>([^<]*)<\/text>/g, (_, a, w, b, t) => `<text ${a}${b} stroke="#fff" stroke-width="${w}">${t}</text><text ${a}${b}>${t}</text>`);
const req = createRequire((process.env.NODE_PATH || '/usr/lib/node_modules') + '/'), sharp = req('sharp'); const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const args = process.argv.slice(2), labshots = (args.find((a) => a.startsWith('--labshots=')) || '').slice(11), [out, ...only] = args.filter((a) => !a.startsWith('--')); if (!out) { console.error('usage: doc-assets.mjs <outDir> [courseId...]'); process.exit(1); }
const dir = join(ROOT, 'public/data/academy/courses'), sims = new Set(); let n = 0;
const labs = JSON.parse(readFileSync(join(ROOT, 'public/data/academy/labs.json')));
for (const f of readdirSync(dir)) {
  const c = JSON.parse(readFileSync(join(dir, f))); if (only.length && !only.includes(c.id)) continue; const o = join(out, c.id); mkdirSync(o, { recursive: true });
  for (const m of c.modules) for (const l of m.lessons) for (const [i, b] of l.blocks.entries()) {
    if (b.t === 'sim') sims.add(b.id); if (b.t === 'lab') { const L = labs.find((x) => x.id === b.id); if (L && L.type === 'sim') sims.add(L.spec.sim); }
    if (b.t === 'diagram') { const svg = halo(diagramSvg(b.kind, b.spec, b.caption, { statik: true })), base = join(o, `${l.id}-${i}`); writeFileSync(base + '.svg', svg); await sharp(Buffer.from(svg), { density: 190 }).flatten({ background: '#ffffff' }).png({ palette: true, colours: 64 }).toFile(base + '.png'); n++; }
  }
  // the same course with every Markdown field rendered to HTML, so the document builder uses the platform's own renderer
  const H = mdToHtml, q = (x) => ({ ...x, qh: mdInline(x.q), okh: (x.ok || []).map(mdInline), noh: (x.no || []).map(mdInline), whyh: mdInline(x.why || '') });
  const r = { ...c, introH: H(c.intro), descriptionH: H(c.description), configH: H(c.config), trainerH: H(c.trainer), exam: c.exam.map(q), assignment: c.assignment && { ...c.assignment, html: H(c.assignment.md) }, modules: c.modules.map((m) => ({ ...m, introH: H(m.intro), quiz: m.quiz.map(q), lessons: m.lessons.map((l) => ({ ...l, objH: l.obj.map(mdInline), blocks: l.blocks.map((b, i) => ({ ...b, html: b.md ? (b.t === 'callout' ? mdInline(b.md) : H(b.md)) : '', answerH: b.answer ? H(b.answer) : '', itemsH: (b.items || []).map(mdInline), qs: b.qs ? b.qs.map(q) : undefined, img: b.t === 'diagram' ? `${l.id}-${i}` : undefined })) })) })) };
  writeFileSync(join(o, 'course.json'), JSON.stringify(r));
}
writeFileSync(join(out, 'labs.json'), JSON.stringify(labs.map((l) => ({ ...l, introH: mdToHtml(l.intro), debriefH: mdToHtml(l.debrief || ''), tasksH: ((l.spec && l.spec.tasks) || []).map((x) => ({ task: mdToHtml(x.task), hint: mdToHtml(x.hint || ''), solution: x.solution === undefined ? '' : typeof x.solution === 'string' ? x.solution : JSON.stringify(x.solution, null, 2) })), sectionsH: ((l.spec && l.spec.sections) || []).map((x) => ({ title: x.title, prompt: mdToHtml(x.prompt), example: mdToHtml(x.example || ''), min: x.min })), localH: mdToHtml((l.spec && l.spec.md) || '') }))));
mkdirSync(join(ROOT, 'content/academy/media/sims'), { recursive: true }); writeFileSync(join(ROOT, 'content/academy/media/sims.json'), JSON.stringify(Object.fromEntries([...SIMS, ...ASIMS].map((x) => [x.id, x.title.en])), null, 1));
writeFileSync(join(ROOT, 'content/academy/media/videos.json'), JSON.stringify(Object.fromEntries([...VIDEOS, ...AVIDEOS].map((x) => [x.id, x.title.en])), null, 1));
if (labshots) { // pictures of the working area of every lab, saved by test/ui/labs-flows.mjs
  const to = join(ROOT, 'content/academy/media/labs'), kind = Object.fromEntries(labs.map((l) => [l.id, l.type])); mkdirSync(to, { recursive: true }); let k = 0;
  for (const f of readdirSync(labshots).filter((f) => f.endsWith('.png') && !['sim', 'local', undefined].includes(kind[f.slice(0, -4)]))) { await sharp(join(labshots, f)).flatten({ background: '#fff' }).resize({ width: 1200, withoutEnlargement: true }).jpeg({ quality: 80 }).toFile(join(to, f.slice(0, -4) + '.jpg')); k++; }
  console.log(`assets: ${k} lab pictures`);
}
const media = join(ROOT, 'content/academy/media/sims'), todo = [...sims].filter((s) => !existsSync(join(media, s + '-3.jpg'))); let shots = 0;
if (todo.length) {
  const { chromium } = req('playwright'); const PUB = join(ROOT, 'public'), T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.png': 'image/png' };
  const srv = createServer((q, r) => { try { const p = new URL(q.url, 'http://x').pathname; const b = p === '/blank' ? Buffer.from('<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/css/app.css"><link rel="stylesheet" href="/css/academy.css"><body style="background:#fff;margin:0"><div id="x" style="width:920px;padding:10px"></div>') : readFileSync(join(PUB, p)); r.writeHead(200, { 'content-type': T[(/\.\w+$/.exec(p) || ['.html'])[0]] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }); await new Promise((k) => srv.listen(0, '127.0.0.1', k)); const url = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 980, height: 1200 }, deviceScaleFactor: 1.4 }); await p.goto(url + '/blank');
  for (const id of todo) for (const k of [1, 2, 3]) {
    await p.evaluate(async ({ id, k }) => { const { simById } = await import('/js/sims.js'), { newRun, act } = await import('/js/sim.js'), { initI18n } = await import('/js/i18n.js'), { str, html } = await import('/js/ui.js'); if (!window.__i) { await initI18n('en').catch(() => {}); window.__i = 1; } const d = simById(id), r = newRun(d, 'demo'), S = d.steps, upto = Math.max(1, Math.round((S.length * k) / 3)); S.slice(0, upto).forEach((s, i) => { const D = s.demo || []; D.forEach(([a, v], j) => { if (i === upto - 1 && k < 3 && j === D.length - 1 && D.length > 1) return; act(r, a, v); }); }); document.getElementById('x').innerHTML = str(html`<div class="sim-wrap ${d.device}"><div class="sim-dev">${d.view(r.s, { mode: 'demo' })}</div></div>`); }, { id, k });
    const el = await p.$('#x .sim-dev > *'); const buf = await el.screenshot({ type: 'png' }); await sharp(buf).flatten({ background: '#fff' }).resize({ width: 1100, withoutEnlargement: true }).jpeg({ quality: 78 }).toFile(join(media, `${id}-${k}.jpg`)); shots++;
  }
  await b.close(); srv.close();
}
console.log(`assets: ${n} diagrams, ${shots} new simulator screenshots`);
