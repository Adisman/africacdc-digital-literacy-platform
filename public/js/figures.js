// Data figures for lessons, manuals and slides: line, bar, score (score card) and map (schematic map of a training country).
// Written as text like the diagrams (see diagram.js). The colours are checked for colour-blind readers, every series is
// named, reference lines carry their name and number, and the lesson player shows the numbers as a table as well.
//
//   line / bar      x: Jan | Feb | Mar            categories
//                   Penta 1: 52 | 48 | -          one line per series, "-" = no value
//                   line Target: 50               dashed reference line (one number, or one number per category)
//                   note Feb: Stock-out           remark above a category
//                   unit: doses    percent: yes    max: 100    min: 80 (only to show the effect of a cut axis)    stack: yes    horizontal: yes    tight: yes    highlight: Feb
//                   format: fr                    numbers in French: 18,5 and 25 %
//   score           cols: Coverage | Drop-out      then   Kora: 92% + | 6% + | 71% ! | 18% -   (+ good, ! watch, - act)
//   map             title: Penta 3 coverage (%)   classes: 0-49 | 50-79 | 80-100   then   Kora: 91      bubble: yes
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const SERIES = ['#1B7A3D', '#C98500', '#2B6CB0', '#B32050']; // validated: lightness, chroma, colour-blind distance, contrast 3:1
const INK = '#1A1A1A', INK2 = '#4A5550', GRID = '#E1E7E3', AXIS = '#9AA8A0', REST = '#B9C7BE', RAMP = ['#DCEFE0', '#9CCBA8', '#4C9A66', '#14602F'];
const SCORE = { good: ['#DDF0E1', '✔'], watch: ['#FFF0C7', '▲'], act: ['#F9DAE2', '✖'], none: ['#F4F6F5', ''] };
const OPT = /^(x|unit|percent|max|min|stack|horizontal|tight|highlight|labels|cols|title|classes|bubble|format)\s*:\s*(.*)$/i;
const list = (s) => String(s).split('|').map((v) => v.trim());
const num = (s) => { const v = String(s).replace(/[\s%]/g, '').replace(',', '.'); return v === '' || v === '-' ? null : Number(v); };
/** Numbers on the figure: 18.5 and 25%, or with "format: fr" 18,5 and 25 %. */
const show = (d) => { const fr = /^fr/i.test(d.o.format || ''), u = d.yes('percent') ? (fr ? '\u00a0%' : '%') : ''; return (v, unit = true) => `${fr ? String(v).replace('.', ',') : v}${unit ? u : ''}`; };
const f1 = (n) => +n.toFixed(1), W = (s, size = 12) => String(s).length * size * 0.54;
const text = (x, y, s, { size = 12, fill = INK, anchor = 'start', weight = 400, halo } = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight !== 400 ? ` font-weight="${weight}"` : ''}${halo ? ' paint-order="stroke" stroke="#fff" stroke-width="4"' : ''}>${esc(s)}</text>`;
const wrap = (s, max) => { const out = []; let l = ''; for (const w of String(s).split(/[ \t\r\n]+/).flatMap((x) => (x.length > max ? x.split(/\s+/) : [x]))) { if ((l + ' ' + w).trim().length > max && l) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); } if (l) out.push(l); return out; };

/** The text of a figure as data: options, categories, series, reference lines and remarks. */
export function parseFigure(kind, body) {
  const o = {}, series = [], refs = [], notes = {}; let x = [];
  for (const l of body) {
    const m = OPT.exec(l.trim()); if (m) { const k = m[1].toLowerCase(); if (k === 'x') x = list(m[2]); else o[k] = m[2].trim(); continue; }
    const i = l.indexOf(':'); if (i < 0) continue; const name = l.slice(0, i).trim(), v = l.slice(i + 1); let r;
    if ((r = /^line\s+(.+)$/i.exec(name))) refs.push({ name: r[1], v: list(v).map(num) }); else if ((r = /^note\s+(.+)$/i.exec(name))) notes[r[1].trim()] = v.trim(); else series.push({ name, cells: list(v), v: kind === 'score' ? [] : list(v).map(num) });
  }
  return { o, x: kind === 'score' ? list(o.cols || '') : x, series, refs, notes, yes: (k) => /^(yes|true|1)$/i.test(o[k] || '') };
}
/** What is wrong with the text of a figure? Used by the content check. */
export function figureProblems(kind, body) {
  const d = parseFigure(kind, body), p = []; if (!d.series.length) return ['has no data'];
  if (kind === 'map') { d.series.forEach((s) => { if (!AREAS[s.name]) p.push(`"${s.name}" is not an area of the training country (${Object.keys(AREAS).join(', ')})`); }); if (!d.o.classes && !d.yes('bubble')) p.push('needs "classes:"'); return p; }
  if (!d.x.length || !d.x[0]) p.push(kind === 'score' ? 'needs "cols:"' : 'needs "x:"'); if (kind !== 'score' && d.series.length > SERIES.length) p.push(`has more than ${SERIES.length} series`);
  for (const s of d.series) { if (s.cells.length !== d.x.length) p.push(`"${s.name}" has ${s.cells.length} values for ${d.x.length} columns`); if (kind !== 'score' && s.v.some((v) => Number.isNaN(v))) p.push(`"${s.name}" has a value that is not a number`); }
  for (const r of d.refs) if (r.v.length !== 1 && r.v.length !== d.x.length) p.push(`the line "${r.name}" needs one number or one for each column`); for (const n of Object.keys(d.notes)) if (!d.x.includes(n)) p.push(`the note "${n}" belongs to no column`);
  if (d.o.highlight && !d.x.includes(d.o.highlight)) p.push(`"highlight: ${d.o.highlight}" is no column`); return p;
}
/** The numbers behind a figure as rows, for the table under the figure. */
export function figureTable(kind, body) {
  const d = parseFigure(kind, body); if (kind === 'map') return { head: ['', d.o.title || ''], rows: d.series.map((s) => [s.name, s.cells[0] === '-' ? '–' : s.cells[0]]) };
  const word = (c) => c.replace(/\s*[+!-]$/, (m) => (c.trim() === '-' ? m : ` ${SCORE[{ '+': 'good', '!': 'watch', '-': 'act' }[m.trim()]][1]}`));
  if (kind === 'score') return { head: ['', ...d.x], rows: d.series.map((s) => [s.name, ...s.cells.map(word)]) };
  const N = show(d); return { head: ['', ...d.series.map((s) => s.name), ...d.refs.map((r) => r.name)], rows: d.x.map((c, i) => [c, ...[...d.series, ...d.refs].map((s) => { const v = s.v.length === 1 && d.x.length > 1 ? s.v[0] : s.v[i]; return v == null ? '–' : N(v); })]) };
}
const nice = (max) => { const p = 10 ** Math.floor(Math.log10(max || 1)); for (const m of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (max <= m * p + 1e-9) return m * p; return 10 * p; };
const round = (v) => { const m = v / 10 ** Math.floor(Math.log10(v)); return [1, 2, 2.5, 5].some((q) => Math.abs(m - q) < 1e-6); };
const ticks = (max) => { const n = [5, 4, 6, 3, 7, 8].find((k) => round(max / k) && (max < 10 || Number.isInteger(max / k))) || [5, 4, 6, 3].find((k) => Number.isInteger(max / k)) || 4; return Array.from({ length: n + 1 }, (_, i) => Math.round((max / n) * i * 100) / 100); };

function xy(kind, d) {
  const N = show(d), stack = d.yes('stack') && kind === 'bar', n = d.x.length, S = d.series, one = S.length === 1, WD = d.W || 740, L = d.W ? 50 : 58, top = 14;
  const all = [...(stack ? d.x.map((_, i) => S.reduce((a, s) => a + (s.v[i] || 0), 0)) : S.flatMap((s) => s.v)), ...d.refs.flatMap((r) => r.v)].filter((v) => v != null);
  const max = d.o.max ? +d.o.max : nice(Math.max(...all) * (kind === 'bar' ? 1.04 : 1.02)); let s = '', y0 = top;
  // legend: only for two or more series
  if (!one) { let x = L, y = y0 + 10; S.forEach((q, i) => { const w = 24 + W(q.name) + 18; if (x + w > WD - 10) { x = L; y += 20; } s += kind === 'line' ? `<path d="M${f1(x)} ${y - 4}h18" stroke="${SERIES[i]}" stroke-width="2.5"/><circle cx="${f1(x + 9)}" cy="${y - 4}" r="4" fill="${SERIES[i]}"/>` : `<rect x="${f1(x)}" y="${y - 11}" width="13" height="13" rx="3" fill="${SERIES[i]}"/>`; s += text(x + 24, y, q.name); x += w; }); y0 = y + 14; }
  if (d.o.unit) { s += text(d.W ? 4 : L - 48, y0 + 8, d.o.unit, { size: 11, fill: INK2 }); y0 += 14; }
  const hasNote = Object.keys(d.notes).length; if (hasNote) y0 += 32; const refs = d.refs.filter((r) => r.v.length === 1), endPad = kind === 'line' ? Math.max(28, ...d.refs.filter((r) => r.v.length > 1).map((r) => W(r.name, 11) + 14)) : 12;
  const xl = d.x.map((c) => wrap(c, Math.max(7, Math.floor((WD - L - 20) / n / 6.4)))), T = y0 + 8, H = 214, B = T + H, R = WD - Math.min(150, endPad), lo = d.o.min ? +d.o.min : 0, Y = (v) => B - ((Math.max(lo, v) - lo) / (max - lo)) * H, bw = (R - L) / n, X = (i) => (kind === 'line' && n > 1 ? L + 14 + (i * (R - L - 28)) / (n - 1) : L + bw * (i + 0.5));
  ticks(max - lo).map((v) => v + lo).forEach((v) => { s += `<path d="M${L} ${f1(Y(v))}H${f1(R)}" stroke="${v > lo ? GRID : AXIS}" stroke-width="1"/>` + text(L - 8, Y(v) + 4, N(v.toLocaleString('en-US').replace(/,/g, '\u00a0')), { size: 11, fill: INK2, anchor: 'end' }); });
  xl.forEach((ls, i) => ls.forEach((t, k) => { s += text(X(i), B + 17 + k * 13, t, { size: 11.5, fill: INK2, anchor: 'middle' }); }));
  Object.entries(d.notes).forEach(([c, t]) => { const i = d.x.indexOf(c); if (i < 0) return; const ls = wrap(t, 22), w = Math.max(...ls.map((q) => W(q, 11))), cx = Math.min(Math.max(X(i), L + w / 2), R - w / 2); s += `<path d="M${f1(X(i))} ${T - 6}V${B}" stroke="${AXIS}" stroke-width="1"/>`; ls.forEach((q, k) => { s += text(cx, T - 12 - (ls.length - 1 - k) * 13, q, { size: 11, anchor: 'middle', weight: 700 }); }); });
  const yAt = (q, x) => { for (let i = 1; i < n; i++) if (x <= X(i) && q.v[i] != null && q.v[i - 1] != null) return Y(q.v[i - 1]) + ((x - X(i - 1)) / (X(i) - X(i - 1))) * (Y(q.v[i]) - Y(q.v[i - 1])); return null; };
  const blocks = []; const spot = (y, w) => { if (kind !== 'line') { for (let x = R - 2; x - w > L; x -= 8) if (!blocks.some(([p, q, t]) => t < y + 2 && q > x - w - 4 && p < x + 4)) return x; return R - 2; } let best = [1e9, R - 2]; for (let x = R - 4; x - w > L; x -= 16) { let c = (R - x) / 400; for (let z = x - w; z <= x; z += 8) S.forEach((q) => { const v = yAt(q, Math.max(X(0), Math.min(X(n - 1), z))); if (v != null && v > y - 22 && v < y + 3) c += 1; }); if (c < best[0]) best = [c, x]; } return best[1]; }; // the place on the line where the name covers no data
  const spotSlim = (y, w) => { let best = [1e9, R - 2, -6]; for (const dy of [-6, 14]) for (let x = R - 2; x - w > L; x -= 8) { let c = (R - x) / 400 + (dy > 0 ? 0.2 : 0); for (let z = x - w; z <= x; z += 6) S.forEach((q) => { const v = yAt(q, Math.max(X(0), Math.min(X(n - 1), z))); if (v != null && v > y + dy - 15 && v < y + dy + 6) c += 1; }); if (c < best[0]) best = [c, x, dy]; } return [best[1], best[2]]; }; // on a phone there is less room: the name may also stand under the line
  const drawRef = (r) => { if (r.v.length === 1) { const y = Y(r.v[0]), label = `${r.name}${/^fr/i.test(d.o.format || '') ? '\u00a0' : ''}: ${N(r.v[0])}`, [lx, dy] = d.W && kind === 'line' ? spotSlim(y, W(label, 11)) : [spot(y, W(label, 11)), -6]; s += `<path d="M${L} ${f1(y)}H${f1(R)}" stroke="${INK2}" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${f1(lx)}" y="${f1(y + dy)}" font-size="11" fill="${INK2}" text-anchor="end" paint-order="stroke" stroke="#fff" stroke-width="4">${esc(label)}</text>`; } else { const P = r.v.map((v, i) => (v == null ? null : `${f1(X(i))} ${f1(Y(v))}`)).filter(Boolean); s += `<path d="M${P.join(' L')}" fill="none" stroke="${INK2}" stroke-width="1.5" stroke-dasharray="6 4"/>` + text(X(n - 1) + 9, Y(r.v[n - 1]) + 4, r.name, { size: 11, fill: INK2 }); } };
  const tip = (q, i, v) => `<title>${esc(`${q.name}, ${d.x[i]}: ${N(v)}`)}</title>`;
  if (kind === 'line') {
    d.refs.forEach(drawRef); const last = [];
    S.forEach((q, k) => {
      let seg = '', on = false; q.v.forEach((v, i) => { if (v == null) { on = false; return; } seg += `${on ? 'L' : 'M'}${f1(X(i))} ${f1(Y(v))} `; on = true; }); s += `<path d="${seg}" fill="none" stroke="${SERIES[k]}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
      q.v.forEach((v, i) => { if (v == null) return; s += `<g>${tip(q, i, v)}<circle cx="${f1(X(i))}" cy="${f1(Y(v))}" r="12" fill="transparent"/><circle cx="${f1(X(i))}" cy="${f1(Y(v))}" r="4.4" fill="${SERIES[k]}" stroke="#fff" stroke-width="2"/></g>`; });
      const e = q.v.length - 1; if (q.v[e] != null) last.push([Y(q.v[e]), N(q.v[e])]);
    });
    if (!d.refs.some((r) => r.v.length > 1)) { last.sort((a, b) => a[0] - b[0]); let y = -99; if (last.every((q, i) => !i || q[0] - last[i - 1][0] >= 13)) last.forEach(([yy, v]) => { y = yy; s += text(X(n - 1) + 9, y + 4, v, { size: 11.5, weight: 700 }); }); }
  } else {
    const gap = 2, tight = d.yes('tight'), cols = stack ? 1 : S.length, w = Math.min(tight ? bw - gap : 26, (bw * (tight ? 1 : 0.76) - (cols - 1) * gap) / cols), tot = cols * w + (cols - 1) * gap, label = d.o.labels ? d.yes('labels') : n * cols <= 16 && (!d.W || Math.max(...S.flatMap((q) => q.v.map((v) => (v == null ? 0 : W(N(v), 11))))) < bw / cols);
    const bar = (x, v0, v1, c, round) => { const a = Y(v1), h = Math.max(0, Y(Math.max(lo, v0)) - a), r = round ? Math.min(4, h, w / 2) : 0; return h <= 0 ? '' : `<path d="M${f1(x)} ${f1(a + h)}V${f1(a + r)}Q${f1(x)} ${f1(a)} ${f1(x + r)} ${f1(a)}H${f1(x + w - r)}Q${f1(x + w)} ${f1(a)} ${f1(x + w)} ${f1(a + r)}V${f1(a + h)}Z" fill="${c}"/>`; };
    let nums = ''; d.x.forEach((c, i) => { let base = 0; S.forEach((q, k) => { const v = q.v[i]; if (v == null) return; const x = X(i) - tot / 2 + (stack ? 0 : k * (w + gap)); blocks.push([x, x + w, Y(base + v) - 14]); const col = d.o.highlight && one ? (d.o.highlight === c ? SERIES[3] : REST) : SERIES[k]; s += `<g>${tip(q, i, v)}${bar(x, base, base + v, col, !stack || k === S.length - 1)}${stack && k ? `<path d="M${f1(x)} ${f1(Y(base))}h${f1(w)}" stroke="#fff" stroke-width="2"/>` : ''}</g>`; if (label && !stack) nums += text(x + w / 2, Y(v) - 5, N(v, w > 20), { size: 11, anchor: 'middle', weight: d.o.highlight === c ? 700 : 400, halo: d.refs.length > 0 }); if (stack) base += v; }); if (stack && label) s += text(X(i), Y(base) - 5, N(base), { size: 11, anchor: 'middle', weight: 700 }); });
    d.refs.forEach(drawRef); s += nums;
  }
  return [WD, B + 14 + Math.max(...xl.map((l) => l.length)) * 13 + 4, s];
}
function hbar(d) { // ranking: one series, long names (on a phone they run over several lines, and the row grows with them)
  const N = show(d), q = d.series[0], WD = d.W || 740, names = d.x.map((c) => (d.W ? wrap(c, 19) : [c])), L = Math.min(250, Math.max(...names.flat().map((c) => W(c, 12.5))) + 22), R = WD - 62, max = d.o.max ? +d.o.max : nice(Math.max(...q.v.filter((v) => v != null), ...d.refs.flatMap((r) => r.v))), top = d.refs.length ? 34 : 12, X = (v) => L + (v / max) * (R - L); let s = '', val = '', y = top;
  d.x.forEach((c, i) => { const v = q.v[i], hi = d.o.highlight, h = 18, x1 = X(v || 0), r = Math.min(4, x1 - L), rh = Math.max(30, names[i].length * 14 + 12), y0 = y + (rh - 30) / 2; names[i].forEach((t, k) => { s += text(L - 10, y0 + 14 + (k - (names[i].length - 1) / 2) * 14, t, { size: 12.5, anchor: 'end', weight: hi === c ? 700 : 400 }); }); if (v != null) s += `<g><title>${esc(`${c}: ${N(v)}`)}</title><path d="M${L} ${y0}H${f1(x1 - r)}Q${f1(x1)} ${y0} ${f1(x1)} ${f1(y0 + r)}V${f1(y0 + h - r)}Q${f1(x1)} ${y0 + h} ${f1(x1 - r)} ${y0 + h}H${L}Z" fill="${hi ? (hi === c ? SERIES[3] : REST) : SERIES[0]}"/></g>`; val += `<rect x="${f1(x1 + 5)}" y="${y0 + 2}" width="${f1(W(N(v), 12) + 6)}" height="15" fill="#fff"/>` + text(x1 + 8, y0 + 14, v == null ? '–' : N(v), { size: 12, weight: 700 }); y += rh; });
  const B = y; s = `<path d="M${L} ${top - 6}V${B - 6}" stroke="${AXIS}" stroke-width="1"/>` + s; d.refs.forEach((r) => { const x = X(r.v[0]), t = `${r.name}${/^fr/i.test(d.o.format || '') ? '\u00a0' : ''}: ${N(r.v[0])}`; s += `<path d="M${f1(x)} ${top - 8}V${B - 6}" stroke="${INK2}" stroke-width="1.5" stroke-dasharray="6 4"/>` + text(d.W ? Math.min(x + W(t, 11) / 2, WD - 6) : x, top - 14, t, { size: 11, fill: INK2, anchor: d.W || x > WD - 90 ? 'end' : 'middle' }); }); return [WD, B + 2, s + val]; // values stay readable next to the reference line
}
function score(d) {
  if (d.W && d.x.length > 3 && d.series.length <= 4) d = { ...d, x: d.series.map((q) => q.name), series: d.x.map((name, i) => ({ name, cells: d.series.map((q) => q.cells[i] ?? '-') })) }; // on a phone rows and columns change places
  const C = d.x.length, slim = d.W && C <= 4, WD = slim ? d.W : 740, L = slim ? Math.min(128, Math.max(...d.series.map((q) => W(q.name, 12.5) + 18))) : Math.min(230, Math.max(110, ...d.series.map((q) => W(q.name, 12.5) + 20))), cw = (WD - L - 10) / C, heads = d.x.map((h) => wrap(h, Math.floor(cw / 6.6))), hh = Math.max(...heads.map((h) => h.length)) * 14 + 12, rh = 32; let s = '';
  heads.forEach((h, i) => h.forEach((t, k) => { s += text(L + cw * (i + 0.5), hh - 8 - (h.length - 1 - k) * 14, t, { size: 11.5, anchor: 'middle', weight: 700, fill: '#0F4D26' }); }));
  let y = hh; d.series.forEach((q) => { // long remarks run over several lines, and the row grows with them
    const C2 = q.cells.map((c) => { const none = c.trim() === '-', m = /^(.*?)\s*([+!-])?$/.exec(c), k = none ? 'none' : { '+': 'good', '!': 'watch', '-': 'act' }[m[2]] || 'none', [bg, ic] = SCORE[k]; const l = wrap(none ? '–' : m[1], Math.floor((cw - 10) / 6.5) - 1); if (ic) l[l.length ? l.length - 1 : 0] = `${l[l.length - 1] || ''} ${ic}`.trim(); return { bg, l }; }), nm = slim ? wrap(q.name, Math.floor((L - 14) / 7)) : [q.name], h = Math.max(rh, Math.max(nm.length, ...C2.map((c) => c.l.length)) * 15 + 14), mid = y + h / 2 + 4;
    nm.forEach((t, k) => { s += text(8, mid - ((nm.length - 1) * 15) / 2 + k * 15, t, { size: 12.5, weight: 700 }); }); C2.forEach((c, i) => { s += `<rect x="${f1(L + cw * i + 1)}" y="${f1(y + 1)}" width="${f1(cw - 2)}" height="${f1(h - 2)}" rx="4" fill="${c.bg}"/>`; c.l.forEach((t, n) => { s += text(L + cw * (i + 0.5), mid - ((c.l.length - 1) * 15) / 2 + n * 15, t, { size: 12.5, anchor: 'middle' }); }); }); y += h; });
  return [WD, y + 4, s];
}
// the training country: four districts with invented borders
export const AREAS = { Kora: ['40,62 150,30 252,52 264,122 232,172 120,182 50,150', 150, 108], Lako: ['252,52 382,26 484,70 472,150 382,176 232,172 264,122', 368, 104], Wote: ['50,150 120,182 232,172 242,242 200,302 90,292 34,222', 142, 232], Tamba: ['232,172 382,176 472,150 494,232 420,302 300,312 200,302 242,242', 352, 236] };
function map(d) {
  const cls = d.o.classes ? list(d.o.classes).map((c) => { const [a, b] = c.split(/\s*[-–]\s*/).map(Number); return { a, b, t: c.replace(/\s*-\s*/, '–') }; }) : [], ramp = { 2: [RAMP[1], RAMP[3]], 3: [RAMP[0], RAMP[2], RAMP[3]] }[cls.length] || RAMP, bub = d.yes('bubble'), mx = Math.max(...d.series.map((q) => q.v[0] || 0)); const nd = 'nd' + [...((d.o.title || '') + JSON.stringify(d.series))].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36) + (d.W ? 'n' : ''); /* one name for each map: a page can show two */ let s = `<defs><pattern id="${nd}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#F1F3F2"/><path d="M0 0V8" stroke="#AEB9B2" stroke-width="2"/></pattern></defs>`, no = false;
  const by = Object.fromEntries(d.series.map((q) => [q.name, q.v[0]]));
  for (const [n, [p, x, y]] of Object.entries(AREAS)) {
    const v = by[n], k = v == null ? -1 : cls.findIndex((c) => v >= c.a && v <= c.b), fill = bub ? '#E9EFEA' : v == null ? `url(#${nd})` : ramp[Math.max(0, k)], dark = !bub && v != null && ['#4C9A66', '#14602F'].includes(fill); if (v == null) no = true;
    s += `<g><title>${esc(`${n}: ${v == null ? '–' : v}`)}</title><polygon points="${p}" fill="${fill}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${bub && v != null ? `<circle cx="${x}" cy="${y + 8}" r="${f1(8 + 30 * Math.sqrt(v / mx))}" fill="${SERIES[2]}" fill-opacity=".78" stroke="#fff" stroke-width="2"/>` : ''}</g>` + (bub ? text(x, y - 40, n, { size: 13, anchor: 'middle', weight: 700 }) + (v == null ? '' : text(x, y + 12, String(v), { size: 12.5, anchor: 'middle', weight: 700, fill: '#fff' })) : (v == null ? `<rect x="${x - 34}" y="${y - 15}" width="68" height="22" rx="4" fill="#fff" fill-opacity=".85"/>` : '') + text(x, y, n, { size: 13.5, anchor: 'middle', weight: 700, fill: dark ? '#fff' : INK }) + (v == null ? '' : text(x, y + 18, String(v), { size: 13.5, anchor: 'middle', fill: dark ? '#fff' : INK })));
  }
  const under = !!d.W, x = under ? 44 : 530; let y = under ? 340 : 60; wrap(d.o.title || '', under ? 60 : 26).forEach((t) => { s += text(x, y, t, { size: 12.5, weight: 700 }); y += 16; }); y += 6; if (!bub) cls.forEach((c, i) => { s += `<rect x="${x}" y="${y - 12}" width="20" height="16" rx="3" fill="${ramp[i]}"/>` + text(x + 28, y, c.t); y += 24; }); if (no) s += `<rect x="${x}" y="${y - 12}" width="20" height="16" rx="3" fill="url(#${nd})"/>` + text(x + 28, y, d.o.labels || 'No data'); return under ? [528, y + (no ? 14 : -8), s] : [740, 326, s];
}
export const FIGURES = { line: (d) => xy('line', d), bar: (d) => (d.yes('horizontal') ? hbar(d) : xy('bar', d)), score, map };
/** narrow: the same figure for a phone, 440 instead of 740 units wide, so that the text stays readable without sideways scrolling. */
export const drawFigure = (kind, body, { narrow = false } = {}) => { const d = parseFigure(kind, body); if (narrow) d.W = 440; return FIGURES[kind](d); };
