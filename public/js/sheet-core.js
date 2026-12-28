// Small spreadsheet for the practice labs: values, formulas, copying down, and checking a formula with other numbers.
// Pure logic (no DOM), tested in Node. Knows the English and the French function names and both separators (, and ;).
// All numbers are synthetic.
const FR = { SOMME: 'SUM', MOYENNE: 'AVERAGE', NB: 'COUNT', NBVAL: 'COUNTA', 'NB.VIDE': 'COUNTBLANK', MEDIANE: 'MEDIAN', ARRONDI: 'ROUND', ENT: 'INT', SI: 'IF', ET: 'AND', OU: 'OR', NON: 'NOT', SIERREUR: 'IFERROR', 'NB.SI': 'COUNTIF', 'SOMME.SI': 'SUMIF', ECARTYPE: 'STDEV', 'ECARTYPE.STANDARD': 'STDEV.S', VRAI: 'TRUE', FAUX: 'FALSE' };
export class SheetError extends Error { constructor(code) { super(code); this.code = code; } }
const bad = (code) => { throw new SheetError(code); };
export const colOf = (ref) => ref.replace(/[^A-Z]/g, '').split('').reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1, rowOf = (ref) => +ref.replace(/\D/g, '');
export const colName = (i) => (i > 25 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') + String.fromCharCode(65 + (i % 26)), refOf = (c, r) => colName(c) + r;
export const expand = (range) => { const [a, b = a] = String(range).toUpperCase().split(':'), out = []; for (let r = Math.min(rowOf(a), rowOf(b)); r <= Math.max(rowOf(a), rowOf(b)); r++) for (let c = Math.min(colOf(a), colOf(b)); c <= Math.max(colOf(a), colOf(b)); c++) out.push(refOf(c, r)); return out; };

function tokens(src) {
  const s = src.slice(1), semi = s.replace(/"[^"]*"/g, '').includes(';'), out = []; let i = 0;
  while (i < s.length) {
    const rest = s.slice(i); let m;
    if (/^\s/.test(rest)) { i++; continue; }
    if ((m = /^"([^"]*)"/.exec(rest))) out.push({ t: 'str', v: m[1] });
    else if ((m = (semi ? /^\d+(?:[.,]\d+)?/ : /^\d+(?:\.\d+)?/).exec(rest))) out.push({ t: 'num', v: Number(m[0].replace(',', '.')) });
    else if ((m = /^(\$?[A-Za-z]{1,2}\$?\d{1,3})(?::(\$?[A-Za-z]{1,2}\$?\d{1,3}))?(?![A-Za-z(])/.exec(rest))) { const c = (x) => x.replace(/\$/g, '').toUpperCase(); out.push(m[2] ? { t: 'range', v: `${c(m[1])}:${c(m[2])}` } : { t: 'ref', v: c(m[1]) }); }
    else if ((m = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ.]*/.exec(rest))) out.push({ t: 'id', v: m[0].toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') });
    else if ((m = /^(<>|<=|>=|[=<>+\-*/^&%(),;:])/.exec(rest))) out.push({ t: 'op', v: m[0] === ';' ? ',' : m[0] });
    else if ((m = /^[×÷−]/.exec(rest))) out.push({ t: 'op', v: { '×': '*', '÷': '/', '−': '-' }[m[0]] }); else bad('#ERROR!');
    i += m[0].length;
  }
  return out;
}
const flat = (a) => a.flatMap((x) => (Array.isArray(x) ? x : [x])), nums = (a) => flat(a).filter((v) => typeof v === 'number'), toN = (v) => (typeof v === 'number' ? v : typeof v === 'boolean' ? +v : v === '' || v == null ? 0 : Number.isFinite(Number(v)) ? Number(v) : bad('#VALUE!'));
const sum = (a) => a.reduce((x, y) => x + y, 0), avg = (a) => (a.length ? sum(a) / a.length : bad('#DIV/0!')), sd = (a) => { if (a.length < 2) bad('#DIV/0!'); const m = avg(a); return Math.sqrt(sum(a.map((v) => (v - m) ** 2)) / (a.length - 1)); };
const cmp = (a, o, b) => { const n = typeof a === 'number' && typeof b === 'number', x = n ? a : String(a ?? '').toLowerCase(), y = n ? b : String(b ?? '').toLowerCase(); return { '=': x === y, '<>': x !== y, '<': x < y, '>': x > y, '<=': x <= y, '>=': x >= y }[o]; };
const crit = (c) => { const m = /^(<>|<=|>=|=|<|>)?(.*)$/.exec(String(c)), v = m[2].trim() !== '' && Number.isFinite(Number(m[2].replace(',', '.'))) ? Number(m[2].replace(',', '.')) : m[2]; return (x) => (typeof v === 'number' && typeof x !== 'number' ? m[1] === '<>' : cmp(x, m[1] || '=', v)); };
const FN = {
  SUM: (...a) => sum(nums(a)), AVERAGE: (...a) => avg(nums(a)), COUNT: (...a) => nums(a).length, COUNTA: (...a) => flat(a).filter((v) => v !== '' && v != null).length, COUNTBLANK: (a) => flat([a]).filter((v) => v === '' || v == null).length, MIN: (...a) => Math.min(...nums(a)), MAX: (...a) => Math.max(...nums(a)),
  MEDIAN: (...a) => { const v = nums(a).sort((x, y) => x - y), n = v.length; return n ? (v[(n - 1) >> 1] + v[n >> 1]) / 2 : bad('#NUM!'); }, ROUND: (a, n = 0) => { const p = 10 ** toN(n); return Math.round((toN(a) + Number.EPSILON) * p) / p; }, INT: (a) => Math.floor(toN(a)), ABS: (a) => Math.abs(toN(a)), STDEV: (...a) => sd(nums(a)), 'STDEV.S': (...a) => sd(nums(a)),
  AND: (...a) => flat(a).every(Boolean), OR: (...a) => flat(a).some(Boolean), NOT: (a) => !a, COUNTIF: (r, c) => flat([r]).filter(crit(c)).length, SUMIF: (r, c, s = r) => { const t = crit(c), S = flat([s]); return sum(flat([r]).map((v, i) => (t(v) && typeof S[i] === 'number' ? S[i] : 0))); },
};
/** Value of a cell. cells = { A1: 'text' | number | '=formula' }. Throws SheetError with a code such as #DIV/0!. */
export function valueOf(cells, ref, seen = new Set(), memo = new Map()) {
  if (memo.has(ref)) return memo.get(ref); const raw = cells[ref]; if (raw === undefined || raw === null || raw === '') return ''; if (typeof raw === 'number') return raw; if (raw[0] !== '=') return raw;
  if (seen.has(ref)) bad('#CIRC!'); seen.add(ref); const v = evalFormula(raw, cells, seen, memo); seen.delete(ref); memo.set(ref, v); return v;
}
export function evalFormula(src, cells, seen = new Set(), memo = new Map()) {
  const T = tokens(src); let p = 0; if (!T.length) bad('#ERROR!'); const peek = () => T[p], is = (v) => T[p] && T[p].t === 'op' && T[p].v === v, eat = (v) => (is(v) ? p++ : bad('#ERROR!')), cell = (r) => valueOf(cells, r, seen, memo);
  const chain = (next, ops) => () => { let a = next(); while (peek() && peek().t === 'op' && ops[peek().v]) { const o = T[p++].v; a = ops[o](a, next()); } return a; };
  const prim = () => {
    const t = T[p++]; if (!t) bad('#ERROR!'); let v;
    if (t.t === 'num' || t.t === 'str') v = t.v; else if (t.t === 'ref') v = cell(t.v); else if (t.t === 'range') v = expand(t.v).map(cell);
    else if (t.t === 'id') {
      const n = FR[t.v] || t.v; if (n === 'TRUE' || n === 'FALSE') v = n === 'TRUE'; else { if (!is('(')) bad('#NAME?'); p++;
        if (n === 'IF' || n === 'IFERROR') { // only the branch that is needed is calculated
          const parts = []; let depth = 0, from = p; for (; p < T.length; p++) { if (is('(')) depth++; else if (is(')')) { if (!depth) break; depth--; } else if (is(',') && !depth) { parts.push([from, p]); from = p + 1; } } if (p >= T.length) bad('#ERROR!'); parts.push([from, p]); const end = p + 1, run = (k) => { if (!parts[k]) return n === 'IF' ? false : ''; p = parts[k][0]; const r = expr(); if (p !== parts[k][1]) bad('#ERROR!'); return r; };
          if (n === 'IF') { if (parts.length < 2) bad('#N/A'); const c = run(0); v = c && c !== '' ? run(1) : run(2); } else { try { v = run(0); } catch (e) { if (!(e instanceof SheetError)) throw e; v = run(1); } } p = end;
        } else { const f = FN[n]; if (!f) bad('#NAME?'); const a = []; if (!is(')')) { a.push(expr()); while (is(',')) { p++; a.push(expr()); } } eat(')'); v = f(...a); if (typeof v === 'number' && !Number.isFinite(v)) bad('#NUM!'); } }
    } else if (t.v === '(') { v = expr(); eat(')'); } else if (t.v === '-') return -toN(pow()); else if (t.v === '+') return toN(pow()); else bad('#ERROR!');
    while (is('%')) { p++; v = toN(v) / 100; } return v;
  };
  const one = (v) => (Array.isArray(v) ? bad('#VALUE!') : v), N = (v) => toN(one(v)), pow = chain(prim, { '^': (a, b) => N(a) ** N(b) }), mul = chain(pow, { '*': (a, b) => N(a) * N(b), '/': (a, b) => (N(b) === 0 ? bad('#DIV/0!') : N(a) / N(b)) }), add = chain(mul, { '+': (a, b) => N(a) + N(b), '-': (a, b) => N(a) - N(b) }), join = chain(add, { '&': (a, b) => String(one(a)) + String(one(b)) });
  const rel = chain(join, Object.fromEntries(['=', '<>', '<', '>', '<=', '>='].map((o) => [o, (a, b) => cmp(one(a), o, one(b))]))); function expr() { return rel(); }
  const v = expr(); if (p < T.length) bad('#ERROR!'); return one(v);
}
/** What a person typed becomes a value: 12, 0,5 and 45% are numbers, =… is a formula, the rest is text. */
export function typed(s) { const v = String(s).trim(); if (v === '' || v[0] === '=') return v; const m = /^(-?\d+(?:[.,]\d+)?)\s*(%)?$/.exec(v.replace(/(\d)\s(?=\d{3}\b)/g, '$1')); return m ? Number(m[1].replace(',', '.')) / (m[2] ? 100 : 1) : v; }
/** Copies a formula to another cell: references move along, references with $ stay. */
export function moved(f, from, to) { if (typeof f !== 'string' || f[0] !== '=') return f; const dc = colOf(to) - colOf(from), dr = rowOf(to) - rowOf(from); return f.replace(/"[^"]*"|(\$?)([A-Za-z]{1,2})(\$?)(\d{1,3})(?![\d(A-Za-z])/g, (m, a, c, b, r) => (c === undefined ? m : `${a}${a ? c.toUpperCase() : colName(Math.max(0, colOf(c.toUpperCase()) + dc))}${b}${b ? r : Math.max(1, +r + dr)}`)); }
export const newSheet = (spec) => ({ cells: { ...spec.cells }, fmt: { ...Object.fromEntries(Object.entries(spec.fmt || {}).flatMap(([k, f]) => expand(k).map((r) => [r, f]))) }, sel: null, draft: null });
/** Last row to fill: as far as the column to the left has values. */
export function fillTo(sh, ref) { const c = colOf(ref); let r = rowOf(ref); if (!c) return r; while (sh.cells[refOf(c - 1, r + 1)] !== undefined && sh.cells[refOf(c - 1, r + 1)] !== '') r++; return r; }
export function fillDown(sh, ref, to = fillTo(sh, ref)) { for (let r = rowOf(ref) + 1; r <= to; r++) { const t = refOf(colOf(ref), r); sh.cells[t] = moved(sh.cells[ref], ref, t); if (sh.fmt[ref]) sh.fmt[t] = sh.fmt[ref]; } return to; }
const same = (a, b) => (typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= Math.max(1e-6, Math.abs(b) * 1e-4) : typeof a === 'boolean' || typeof b === 'boolean' ? a === b : String(a).trim().toLowerCase() === String(b).trim().toLowerCase());
const get = (cells, r) => { try { return { v: valueOf(cells, r) }; } catch (e) { if (e instanceof SheetError) return { e: e.code }; throw e; } };
/** Checks a task. The answer is compared with the solution, first with the numbers on the screen, then with other numbers:
 *  so a typed result or a formula without references is noticed. Returns { ok, code, at }. */
export function checkSheet(spec, sh, task) {
  const R = expand(task.cell), first = R[0], keys = Object.keys(spec.cells).filter((k) => typeof spec.cells[k] === 'number' && !R.includes(k));
  for (const r of R) if (sh.cells[r] === undefined || sh.cells[r] === '') return { ok: false, code: 'empty', at: r };
  if (task.type === 'value') { for (const r of R) if (!same(typed(sh.cells[r]), typed(task.solution))) return { ok: false, code: 'value', at: r }; return { ok: true }; }
  const want = { ...sh.cells }; R.forEach((r) => { want[r] = moved(task.solution, first, r); });
  for (const r of R) { const a = get(sh.cells, r), b = get(want, r); if (a.e) return { ok: false, code: 'error', at: r, error: a.e }; if (!same(a.v, b.v)) return { ok: false, code: String(sh.cells[r])[0] === '=' ? 'wrong' : 'typed_wrong', at: r }; if (String(sh.cells[r])[0] !== '=') return { ok: false, code: 'typed', at: r }; }
  for (const other of [(v, i) => v + 3 + (i % 5), (v, i) => v + 11 + (i % 5), (v, i) => Math.round(v * [1.9, 0.6, 1.3][i % 3]) + 1, (v, i) => Math.round(v * [0.6, 1.3, 1.9][i % 3]) + 1]) { const A = { ...sh.cells }, B = { ...want }; keys.forEach((k, i) => { const v = other(spec.cells[k], i); A[k] = v; B[k] = v; }); for (const r of R) { const a = get(A, r), b = get(B, r); if ((a.e || '') !== (b.e || '') || (!a.e && !same(a.v, b.v))) return { ok: false, code: 'fixed', at: r }; } }
  if (task.format && !(sh.fmt[first] || '').includes(task.format)) return { ok: false, code: 'format', at: first };
  return { ok: true };
}
/** Text of a value on the screen. fmt: '0%', '0.0%', '0', '0.0', '0.00'. */
export function show(v, fmt, lang = 'en') { if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE'; if (typeof v !== 'number') return String(v ?? ''); const pct = /%$/.test(fmt || ''), d = fmt ? (/\.(0+)/.exec(fmt) || ['', ''])[1].length : null, n = pct ? v * 100 : v, s = d == null ? String(Math.round(n * 100) / 100) : n.toFixed(d); return (lang === 'fr' || lang === 'pt' ? s.replace('.', ',') : s) + (pct ? '%' : ''); }
/** What a cell shows: { t: text, e: error code or null }. */
export function display(sh, ref, lang) { try { return { t: show(valueOf(sh.cells, ref), sh.fmt[ref], lang), e: null }; } catch (e) { if (e instanceof SheetError) return { t: e.code, e: e.code }; throw e; } }
