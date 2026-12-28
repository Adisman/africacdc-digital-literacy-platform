// Academy content format: plain Markdown with a few @sections and ::blocks, so instructional designers can write and
// update courses without touching source code. The same parser is used by the build (scripts/build-academy.js), the
// in-app editor (live preview) and the document generator. The format is documented in docs/ACADEMY_AUTHORING.md.
import { sha256hex } from './sha256.js';

const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 56) || 'x';
export const qid = (s) => 'q' + sha256hex(String(s)).slice(0, 9);
const list = (lines) => { const out = []; for (const l of lines) { if (/^- /.test(l)) out.push(l.slice(2).trim()); else if (l.trim() && out.length) out[out.length - 1] += ' ' + l.trim(); } return out; };
const trimLines = (a) => { const b = a.slice(); while (b.length && !b[0].trim()) b.shift(); while (b.length && !b[b.length - 1].trim()) b.pop(); return b; };
const text = (a) => trimLines(a).join('\n');

// ───────── questions ─────────
// ? Question   * correct   - wrong   = true|false   left == right   # accepted | accepted   > explanation
export function parseQuestions(lines) {
  const out = []; let q = null;
  const push = () => {
    if (!q) return; const it = { id: qid(q.q), q: q.q, why: q.why.join(' ').trim() };
    if (q.tf != null) { it.type = 'tf'; it.a = q.tf; }
    else if (q.pairs.length) { it.type = 'match'; it.pairs = q.pairs; }
    else if (q.short) { it.type = 'short'; it.accept = q.short; }
    else { it.type = q.ok.length > 1 ? 'multi' : 'mcq'; it.ok = q.ok; it.no = q.no; }
    out.push(it); q = null;
  };
  let last = null;
  for (const l of lines) {
    let m;
    if ((m = /^\? (.+)/.exec(l))) { push(); q = { q: m[1].trim(), ok: [], no: [], pairs: [], why: [], tf: null, short: null }; last = 'q'; }
    else if (!q) continue;
    else if ((m = /^\* (.+)/.exec(l))) { q.ok.push(m[1].trim()); last = 'ok'; }
    else if ((m = /^- (.+)/.exec(l))) { q.no.push(m[1].trim()); last = 'no'; }
    else if ((m = /^= (true|false)\s*$/i.exec(l))) { q.tf = m[1].toLowerCase() === 'true'; last = null; }
    else if ((m = /^# (.+)/.exec(l))) { q.short = m[1].split('|').map((x) => x.trim()).filter(Boolean); last = null; }
    else if ((m = /^> (.+)/.exec(l))) { q.why.push(m[1].trim()); last = 'why'; }
    else if ((m = /^(.+?) == (.+)$/.exec(l))) { q.pairs.push([m[1].trim(), m[2].trim()]); last = null; }
    else if (l.trim() && last) { const t = ' ' + l.trim(); if (last === 'q') q.q += t; else if (last === 'why') q.why.push(l.trim()); else q[last][q[last].length - 1] += t; }
  }
  push(); return out;
}
const questionsToText = (qs) => (qs || []).map((q) => [`? ${q.q}`, ...(q.type === 'tf' ? [`= ${q.a}`] : q.type === 'match' ? q.pairs.map(([a, b]) => `${a} == ${b}`) : q.type === 'short' ? ['# ' + q.accept.join(' | ')] : [...q.ok.map((x) => '* ' + x), ...q.no.map((x) => '- ' + x)]), ...(q.why ? ['> ' + q.why] : [])].join('\n')).join('\n\n');

// ───────── lesson body: markdown + ::blocks ─────────
const INLINE = new Set(['read', 'lab', 'sim', 'video', 'note', 'tip', 'warning', 'version']);
export function parseBlocks(lines) {
  const blocks = []; let buf = [], fence = false;
  const flush = () => { const s = text(buf); if (s) blocks.push({ t: 'md', md: s }); buf = []; };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]; if (/^```/.test(l)) fence = !fence;
    const m = !fence && /^::([a-z]+)\s*(.*)$/.exec(l); if (!m) { buf.push(l); continue; }
    flush(); const [, name, arg] = m;
    if (INLINE.has(name)) {
      if (name === 'read') blocks.push({ t: 'read', keys: arg.split(',').map((x) => x.trim()).filter(Boolean) });
      else if (['lab', 'sim', 'video'].includes(name)) blocks.push({ t: name, id: arg.trim() });
      else blocks.push({ t: 'callout', kind: name, md: arg.trim() });
      continue;
    }
    const body = []; let f2 = false; i++;
    for (; i < lines.length; i++) { if (/^```/.test(lines[i])) f2 = !f2; if (!f2 && /^::\s*$/.test(lines[i])) break; if (!f2 && name === 'exercise' && /^::answer\s*$/.test(lines[i])) { body.push('\u0000answer'); continue; } body.push(lines[i]); }
    if (name === 'steps') blocks.push({ t: 'steps', title: arg.trim(), md: text(body) });
    else if (name === 'example' || name === 'more') blocks.push({ t: name, title: arg.trim(), md: text(body) });
    else if (name === 'exercise') { const k = body.indexOf('\u0000answer'); blocks.push({ t: 'exercise', title: arg.trim(), md: text(k < 0 ? body : body.slice(0, k)), answer: k < 0 ? '' : text(body.slice(k + 1)) }); }
    else if (name === 'check') blocks.push({ t: 'check', qs: parseQuestions(body) });
    else if (name === 'summary') blocks.push({ t: 'summary', items: list(body) });
    else if (name === 'diagram') { const [kind, ...cap] = arg.split('|'); blocks.push({ t: 'diagram', kind: kind.trim(), caption: cap.join('|').trim(), spec: text(body) }); }
    else blocks.push({ t: 'md', md: text(body) });
  }
  flush(); return blocks;
}
/** Parse one lesson written as text (used by the editor). First lines may be objectives ("obj:" list). */
export function parseLessonText(src) {
  const lines = String(src || '').replace(/\r/g, '').split('\n'); let obj = [], rest = lines; const i = lines.findIndex((l) => l.trim());
  if (i >= 0 && /^obj:\s*$/.test(lines[i])) { let j = i + 1; const o = []; while (j < lines.length && (/^- /.test(lines[j]) || (lines[j].trim() && o.length && !/^::|^#/.test(lines[j]) && /^\s{2,}/.test(lines[j])))) o.push(lines[j++]); obj = list(o); rest = lines.slice(j); }
  return { obj, blocks: parseBlocks(rest) };
}
export function lessonToText(l) {
  const b = (l.blocks || []).map((x) => {
    switch (x.t) {
      case 'md': return x.md;
      case 'steps': case 'example': case 'more': return `::${x.t} ${x.title}\n${x.md}\n::`;
      case 'exercise': return `::exercise ${x.title}\n${x.md}${x.answer ? '\n::answer\n' + x.answer : ''}\n::`;
      case 'check': return `::check\n${questionsToText(x.qs)}\n::`;
      case 'summary': return `::summary\n${x.items.map((i) => '- ' + i).join('\n')}\n::`;
      case 'read': return `::read ${x.keys.join(', ')}`;
      case 'lab': case 'sim': case 'video': return `::${x.t} ${x.id}`;
      case 'callout': return `::${x.kind} ${x.md}`;
      case 'diagram': return `::diagram ${x.kind} | ${x.caption}\n${x.spec}\n::`;
      default: return '';
    }
  });
  return `obj:\n${(l.obj || []).map((o) => '- ' + o).join('\n')}\n\n${b.join('\n\n')}\n`;
}
export { questionsToText };

// ───────── whole course file ─────────
const HEAD = ['academy', 'code', 'level', 'levelname', 'title', 'difficulty', 'version', 'reviewed', 'tags', 'professions', 'summary', 'description', 'audience', 'prereq', 'status', 'icon', 'language', 'translates'];
export function parseCourse(src) {
  const lines = String(src).replace(/\r/g, '').split('\n'); const c = { modules: [], outcomes: [], competencies: [], exam: [], glossary: [], checklists: [], config: '', trainer: '', assignment: null };
  const secs = []; let cur = null, fence = false;
  for (const l of lines) { if (/^```/.test(l)) fence = !fence; const m = !fence && /^@([a-z]+)\s*(.*)$/.exec(l); if (m) { cur = { name: m[1], arg: m[2].trim(), lines: [] }; secs.push(cur); } else if (cur) cur.lines.push(l); }
  let mod = null; const seen = new Set();
  const uniq = (base) => { let s = base, n = 2; while (seen.has(s)) s = `${base}-${n++}`; seen.add(s); return s; };
  for (const s of secs) {
    switch (s.name) {
      case 'course': c.id = s.arg; { let k = null; for (const l of s.lines) { const m = /^([a-z]+):\s*(.*)$/.exec(l); if (m && HEAD.includes(m[1])) { k = m[1]; c[k] = m[2].trim(); } else if (k && l.trim()) c[k] += ' ' + l.trim(); } } break;
      case 'intro': c.intro = text(s.lines); break;
      case 'outcomes': c.outcomes = list(s.lines); break;
      case 'competencies': c.competencies = list(s.lines); break;
      case 'module': mod = { id: 'm' + (c.modules.length + 1), title: s.arg, intro: text(s.lines), lessons: [], quiz: [] }; c.modules.push(mod); break;
      case 'lesson': { const [title, min, topics] = s.arg.split('|').map((x) => x.trim()); mod.lessons.push({ id: uniq(slug(title)), title, minutes: parseInt(min, 10) || 25, topics: (topics || '').split(';').map((x) => x.trim()).filter(Boolean), ...parseLessonText(s.lines.join('\n')) }); break; }
      case 'quiz': mod.quiz = parseQuestions(s.lines); break;
      case 'exam': c.exam = parseQuestions(s.lines); break;
      case 'assignment': { const [title, points, hours] = s.arg.split('|').map((x) => x.trim()); c.assignment = { id: 'capstone', title, points: +points || 100, hours: +hours || 4, md: text(s.lines), rubric: [] }; break; }
      case 'rubric': c.assignment.rubric = list(s.lines).map((r) => { const [crit, pts, ...d] = r.split('|').map((x) => x.trim()); return { crit, pts: +pts || 0, desc: d.join(' | ') }; }); break;
      case 'checklist': c.checklists.push({ title: s.arg, items: list(s.lines) }); break;
      case 'config': c.config = text(s.lines); c.configTitle = s.arg; break;
      case 'trainer': c.trainer = text(s.lines); break;
      case 'glossary': c.glossary = list(s.lines).map((g) => { const k = g.indexOf(':'); return [g.slice(0, k).trim(), g.slice(k + 1).trim()]; }); break;
      default: throw new Error('Unknown section @' + s.name);
    }
  }
  c.level = +c.level || 1; c.tags = (c.tags || '').split(',').map((x) => x.trim()).filter(Boolean); c.professions = (c.professions || '').split(',').map((x) => x.trim()).filter(Boolean); c.prereq = (c.prereq || '').split(';').map((x) => x.trim()).filter(Boolean);
  c.status = c.status || 'published'; c.minutes = courseMinutes(c); return c;
}
/** Whole course → text, so a designer can download a course, edit it in any text editor and import it again. */
export function courseToText(c) {
  const li = (a) => (a || []).map((x) => '- ' + x).join('\n'); const out = [`@course ${c.id}`];
  for (const k of HEAD) { const v = c[k]; if (v == null || v === '' || (Array.isArray(v) && !v.length)) continue; out.push(`${k}: ${Array.isArray(v) ? v.join(k === 'prereq' ? '; ' : ', ') : v}`); }
  out.push('', '@intro', c.intro || '', '', '@outcomes', li(c.outcomes), '', '@competencies', li(c.competencies));
  for (const m of c.modules) { out.push('', `@module ${m.title}`, m.intro || ''); for (const l of m.lessons) out.push('', `@lesson ${l.title} | ${l.minutes}${(l.topics || []).length ? ' | ' + l.topics.join('; ') : ''}`, lessonToText(l)); if ((m.quiz || []).length) out.push('', '@quiz', questionsToText(m.quiz)); }
  if ((c.exam || []).length) out.push('', '@exam', questionsToText(c.exam));
  if (c.assignment) out.push('', `@assignment ${c.assignment.title} | ${c.assignment.points} | ${c.assignment.hours}`, c.assignment.md, '', '@rubric', li(c.assignment.rubric.map((r) => `${r.crit} | ${r.pts} | ${r.desc}`)));
  for (const k of c.checklists || []) out.push('', `@checklist ${k.title}`, li(k.items)); if (c.config) out.push('', `@config ${c.configTitle || ''}`, c.config); if (c.trainer) out.push('', '@trainer', c.trainer); if ((c.glossary || []).length) out.push('', '@glossary', li(c.glossary.map(([a, b]) => `${a}: ${b}`)));
  return out.join('\n') + '\n';
}
export const courseMinutes = (c) => c.modules.reduce((a, m) => a + m.lessons.reduce((b, l) => b + (l.minutes || 0), 0) + (m.quiz.length ? 15 : 0), 0) + 40 + (c.assignment ? c.assignment.hours * 60 : 0);

// ───────── completeness: the publication gate and the content dashboard use the same rules ─────────
const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
export const lessonWords = (l) => (l.blocks || []).reduce((a, b) => a + words(b.md) + words(b.answer) + (b.items ? b.items.reduce((x, y) => x + words(y), 0) : 0), 0) + (l.obj || []).reduce((a, o) => a + words(o), 0);
export const LESSON_MIN_WORDS = 320;
export function lessonGaps(l) {
  const g = [], has = (t) => (l.blocks || []).some((b) => b.t === t);
  if ((l.obj || []).length < 2) g.push('objectives'); if (lessonWords(l) < LESSON_MIN_WORDS) g.push('explanation'); if (!has('steps')) g.push('steps'); if (!has('example')) g.push('example');
  if (!(l.blocks || []).some((b) => (b.t === 'exercise' && b.answer) || b.t === 'lab' || b.t === 'sim')) g.push('exercise'); if (!(l.blocks || []).some((b) => b.t === 'check' && b.qs.length)) g.push('check'); if (!has('summary')) g.push('summary'); if (!has('read')) g.push('reading');
  return g;
}
const qBad = (q) => (q.type === 'mcq' || q.type === 'multi') ? (!q.ok.length || q.no.length < 2 || new Set([...q.ok, ...q.no]).size !== q.ok.length + q.no.length) : q.type === 'match' ? q.pairs.length < 3 : q.type === 'short' ? !q.accept.length : false;
export function courseChecks(c) {
  const L = c.modules.flatMap((m) => m.lessons), gaps = L.map((l) => [l, lessonGaps(l)]).filter(([, g]) => g.length); const pool = c.modules.flatMap((m) => m.quiz).concat(c.exam || []);
  const add = (id, ok, detail = '') => ({ id, ok: !!ok, detail });
  return [
    add('intro', words(c.intro) >= 60), add('description', words(c.description) >= 30), add('audience', words(c.audience) >= 5), add('prereq', (c.prereq || []).length >= 1), add('outcomes', (c.outcomes || []).length >= 4), add('competencies', (c.competencies || []).length >= 3),
    add('duration', c.minutes >= 120, String(c.minutes)), add('difficulty', c.difficulty), add('modules', c.modules.length >= 2, String(c.modules.length)), add('lessons', L.length >= 5 && !gaps.length, gaps.slice(0, 6).map(([l, g]) => `${l.title}: ${g.join(', ')}`).join('; ')),
    add('quizzes', c.modules.every((m) => m.quiz.length >= 5 && !m.quiz.some(qBad)), c.modules.filter((m) => m.quiz.length < 5 || m.quiz.some(qBad)).map((m) => m.title).join('; ')), add('exam', pool.length >= 25 && (c.exam || []).length >= 6 && !(c.exam || []).some(qBad), `${pool.length} questions`),
    add('assignment', c.assignment && words(c.assignment.md) >= 60 && c.assignment.rubric.length >= 4 && c.assignment.rubric.reduce((a, r) => a + r.pts, 0) === c.assignment.points), add('trainer', words(c.trainer) >= 80), add('checklist', (c.checklists || []).length >= 1 && c.checklists[0].items.length >= 6), add('glossary', (c.glossary || []).length >= 8),
    add('unique', new Set(pool.map((q) => q.id)).size === pool.length),
  ];
}
export const isComplete = (c) => courseChecks(c).every((x) => x.ok);

// ───────── markdown → HTML (escaped first; https and in-app links only) ─────────
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);
const inline = (s) => {
  const codes = []; let x = String(s).replace(/`([^`]+)`/g, (_, c) => { codes.push(`<code>${esc(c)}</code>`); return `\u0001${codes.length - 1}\u0001`; });
  x = esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s("&;>])\*([^\s*][^*\n]*?)\*(?=[\s).,;:!?"&<]|$)/g, '$1<i>$2</i>').replace(/(^|[\s(])_([^_\n]+?)_(?=[\s).,;:!?]|$)/g, '$1<i>$2</i>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|#\/[^)\s]*)\)/g, (_, t, u) => (u[0] === '#' ? `<a href="${u}">${t}</a>` : `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`));
  return x.replace(/\u0001(\d+)\u0001/g, (_, i) => codes[+i]);
};
export function mdToHtml(src) {
  const out = [], lines = String(src || '').split('\n'); let i = 0; const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  while (i < lines.length) {
    const l = lines[i]; let m;
    if (!l.trim()) { i++; continue; }
    if ((m = /^```(\w*)/.exec(l))) { const b = []; i++; while (i < lines.length && !/^```/.test(lines[i])) b.push(lines[i++]); i++; out.push(`<pre class="code" data-lang="${esc(m[1])}"><code>${esc(b.join('\n'))}</code></pre>`); continue; }
    if ((m = /^(#{3,4}) (.+)/.exec(l))) { out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++; continue; }
    if (/^\|/.test(l) && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1] || '')) { const h = cells(l); i += 2; const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(cells(lines[i++])); out.push(`<div class="tw"><table class="md"><thead><tr>${h.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${h.map((_, k) => `<td>${inline(r[k] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue; }
    if (/^> /.test(l)) { const b = []; while (i < lines.length && /^> ?/.test(lines[i])) b.push(lines[i++].replace(/^> ?/, '')); out.push(`<blockquote>${mdToHtml(b.join('\n'))}</blockquote>`); continue; }
    if (/^(- |\d+\. )/.test(l)) {
      const ol = /^\d/.test(l), items = []; const start = ol ? parseInt(l, 10) : 1;
      while (i < lines.length) {
        const x = lines[i];
        if ((ol ? /^\d+\. / : /^- /).test(x)) { items.push({ s: x.replace(ol ? /^\d+\. / : /^- /, ''), sub: [] }); i++; }
        else if (/^ {2,}(\S.*)/.test(x) && items.length) { items[items.length - 1].sub.push(x.replace(/^ {2,4}/, '')); i++; }
        else if (!x.trim() && /^ {2,}\S/.test(lines[i + 1] || '') && items.length) { items[items.length - 1].sub.push(''); i++; }
        else break;
      }
      const li = (it) => { const cont = []; while (it.sub.length && it.sub[0].trim() && !/^(- |\d+\. |```|\||> )/.test(it.sub[0])) cont.push(it.sub.shift()); return `<li>${inline([it.s, ...cont].join(' '))}${it.sub.length ? mdToHtml(it.sub.join('\n')) : ''}</li>`; };
      out.push(ol ? `<ol${start > 1 ? ` start="${start}"` : ''}>${items.map(li).join('')}</ol>` : `<ul>${items.map(li).join('')}</ul>`); continue;
    }
    const p = []; while (i < lines.length && lines[i].trim() && !/^(```|#{3,4} |- |\d+\. |> |\|)/.test(lines[i])) p.push(lines[i++]); if (!p.length) p.push(lines[i++]); out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return out.join('');
}
export const mdInline = inline;
