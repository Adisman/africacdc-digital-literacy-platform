// Practice laboratory — pure logic (no DOM), so every lab can be tested end to end in Node.
// Lab types: sim (tool simulator), sql, json (JSON / FHIR / configuration editor), api (mock servers), terminal,
// expr (expressions checked against test cases), scenario (branching decisions), worksheet (plan) and local (own computer).
// Everything here is SIMULATED with synthetic data: no real server, credential or patient is involved.

// ───────── JSON editor with checks ─────────
export function getPath(o, path) { // a.b[0].c  ·  [*] = every element  ·  ["a key/with.dots"] → returns a list of values
  let cur = [o]; for (const part of String(path).match(/\["[^"]+"\]|[^.[\]]+|\[(?:\d+|\*)\]/g) || []) { const nx = []; for (const c of cur) { if (c == null) continue; if (part === '[*]') { if (Array.isArray(c)) nx.push(...c); } else if (part.startsWith('["')) nx.push(c[part.slice(2, -2)]); else if (part[0] === '[') nx.push(c[+part.slice(1, -1)]); else if (typeof c === 'object') nx.push(c[part]); } cur = nx; } return cur.filter((x) => x !== undefined);
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function runCheck(obj, c) {
  const v = getPath(obj, c.p || ''), some = (f) => v.some(f);
  if ('is' in c) return some((x) => eq(x, c.is)); if (c.in) return some((x) => c.in.some((y) => eq(x, y))); if (c.re) return some((x) => new RegExp(c.re, c.flags || '').test(typeof x === 'string' ? x : JSON.stringify(x)));
  if ('min' in c) return some((x) => (typeof x === 'number' ? x : x && x.length) >= c.min); if (c.type) return some((x) => (c.type === 'array' ? Array.isArray(x) : c.type === 'object' ? x && typeof x === 'object' && !Array.isArray(x) : typeof x === c.type)); if ('not' in c) return !some((x) => eq(x, c.not)); if (c.absent) return !v.length; return v.length > 0 && some((x) => x !== null && x !== '');
}
export function parseJson(text) {
  try { return { value: JSON.parse(text) }; } catch (e) {
    let pos = +(/position (\d+)/.exec(e.message) || [])[1]; if (!Number.isFinite(pos)) pos = /end of JSON/i.test(e.message) ? text.length : 0; const before = text.slice(0, pos).split('\n'); return { error: { line: before.length, col: before[before.length - 1].length + 1, msg: String(e.message).replace(/ in JSON at position \d+.*$/, '').replace(/^JSON\.parse: /, '') } };
  }
}
export function checkJson(text, task) {
  const r = parseJson(text); if (r.error) return { ok: false, error: r.error, issues: [], results: [] }; const issues = task.fhir ? fhirIssues(r.value) : []; const results = (task.checks || []).map((c) => ({ ok: runCheck(r.value, c), msg: c.msg })); return { ok: !issues.length && results.every((x) => x.ok), issues, results, value: r.value };
}

// ───────── simplified FHIR R4 validator (required elements, codes, dates, references) ─────────
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/, DT = /^\d{4}(-\d{2}(-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?)?)?$/, REF = /^([A-Z][A-Za-z]+\/[A-Za-z0-9.-]{1,64}|urn:uuid:[0-9a-f-]{36}|#[\w-]+|https?:\/\/.+)$/;
const codeable = (x) => x && typeof x === 'object' && !Array.isArray(x) && ((Array.isArray(x.coding) && x.coding.length && x.coding.every((c) => c.code || c.display)) || x.text);
const RULES = {
  Patient: (r, e) => { if (r.gender !== undefined && !['male', 'female', 'other', 'unknown'].includes(r.gender)) e('gender', 'must be male, female, other or unknown'); if (r.birthDate !== undefined && !DATE.test(r.birthDate)) e('birthDate', 'must be a date such as 1994-05-21'); if (r.name !== undefined && !Array.isArray(r.name)) e('name', 'must be a list [ ]'); if (r.identifier !== undefined && !Array.isArray(r.identifier)) e('identifier', 'must be a list [ ]'); (Array.isArray(r.name) ? r.name : []).forEach((n, i) => { if (n.given !== undefined && !Array.isArray(n.given)) e(`name[${i}].given`, 'must be a list of names'); }); },
  Encounter: (r, e) => { if (!['planned', 'arrived', 'triaged', 'in-progress', 'onleave', 'finished', 'cancelled', 'entered-in-error', 'unknown'].includes(r.status)) e('status', 'is required and must be an R4 encounter status, for example in-progress or finished'); if (!r.class || !r.class.code) e('class', 'is required: a Coding with a code such as AMB (ambulatory) or IMP (inpatient)'); },
  Observation: (r, e) => { if (!['registered', 'preliminary', 'final', 'amended', 'corrected', 'cancelled', 'entered-in-error', 'unknown'].includes(r.status)) e('status', 'is required, for example final'); if (!codeable(r.code)) e('code', 'is required: a CodeableConcept with coding[] or text'); if (r.valueQuantity && typeof r.valueQuantity.value !== 'number') e('valueQuantity.value', 'must be a number without quotes'); if (r.effectiveDateTime !== undefined && !DT.test(r.effectiveDateTime)) e('effectiveDateTime', 'must be a date or a date-time with a time zone'); },
  Condition: (r, e) => { if (!r.subject) e('subject', 'is required'); if (r.clinicalStatus !== undefined && !codeable(r.clinicalStatus)) e('clinicalStatus', 'must be a CodeableConcept'); },
  MedicationRequest: (r, e) => { if (!['active', 'on-hold', 'cancelled', 'completed', 'entered-in-error', 'stopped', 'draft', 'unknown'].includes(r.status)) e('status', 'is required, for example active'); if (!['proposal', 'plan', 'order', 'original-order', 'reflex-order', 'filler-order', 'instance-order', 'option'].includes(r.intent)) e('intent', 'is required, for example order'); if (!codeable(r.medicationCodeableConcept) && !r.medicationReference) e('medication[x]', 'is required: medicationCodeableConcept or medicationReference'); if (!r.subject) e('subject', 'is required'); },
  ServiceRequest: (r, e) => { if (!['draft', 'active', 'on-hold', 'revoked', 'completed', 'entered-in-error', 'unknown'].includes(r.status)) e('status', 'is required, for example active'); if (!r.intent) e('intent', 'is required, for example order'); if (!r.subject) e('subject', 'is required'); },
  DiagnosticReport: (r, e) => { if (!['registered', 'partial', 'preliminary', 'final', 'amended', 'corrected', 'appended', 'cancelled', 'entered-in-error', 'unknown'].includes(r.status)) e('status', 'is required, for example final'); if (!codeable(r.code)) e('code', 'is required'); },
  Immunization: (r, e) => { if (!['completed', 'entered-in-error', 'not-done'].includes(r.status)) e('status', 'is required: completed, not-done or entered-in-error'); if (!codeable(r.vaccineCode)) e('vaccineCode', 'is required'); if (!r.patient) e('patient', 'is required'); if (!r.occurrenceDateTime && !r.occurrenceString) e('occurrence[x]', 'is required'); },
  Task: (r, e) => { if (!['draft', 'requested', 'received', 'accepted', 'rejected', 'ready', 'cancelled', 'in-progress', 'on-hold', 'failed', 'completed', 'entered-in-error'].includes(r.status)) e('status', 'is required, for example ready'); if (!r.intent) e('intent', 'is required, for example plan or order'); },
  CarePlan: (r, e) => { if (!['draft', 'active', 'on-hold', 'revoked', 'completed', 'entered-in-error', 'unknown'].includes(r.status)) e('status', 'is required, for example active'); if (!r.intent) e('intent', 'is required, for example plan'); if (!r.subject) e('subject', 'is required'); },
  Questionnaire: (r, e) => { if (!['draft', 'active', 'retired', 'unknown'].includes(r.status)) e('status', 'is required: draft, active, retired or unknown'); const T = ['group', 'display', 'question', 'boolean', 'decimal', 'integer', 'date', 'dateTime', 'time', 'string', 'text', 'url', 'choice', 'open-choice', 'attachment', 'reference', 'quantity'], ids = new Set(); const walk = (L, p) => (L || []).forEach((i, k) => { const at = `${p}item[${k}]`; if (!i.linkId) e(at + '.linkId', 'is required'); else if (ids.has(i.linkId)) e(at + '.linkId', `"${i.linkId}" is used twice`); ids.add(i.linkId); if (!T.includes(i.type)) e(at + '.type', `must be an R4 item type, for example ${T.slice(3, 8).join(', ')} or choice`); if (i.type === 'choice' && !i.answerOption && !i.answerValueSet) e(at, 'a choice needs answerOption or answerValueSet'); if (i.answerOption && i.answerValueSet) e(at, 'use answerOption or answerValueSet, not both'); (i.enableWhen || []).forEach((w, j) => { if (!w.question) e(`${at}.enableWhen[${j}].question`, 'is required'); if (!['exists', '=', '!=', '>', '<', '>=', '<='].includes(w.operator)) e(`${at}.enableWhen[${j}].operator`, 'is required, for example ='); if (!Object.keys(w).some((x) => x.startsWith('answer'))) e(`${at}.enableWhen[${j}]`, 'needs an answer[x], for example answerBoolean or answerCoding'); }); if (i.enableWhen && i.enableWhen.length > 1 && !i.enableBehavior) e(at + '.enableBehavior', 'is required (all or any) when there is more than one condition'); walk(i.item, at + '.'); }); walk(r.item, ''); const all = JSON.stringify(r.item || []); const wq = [...all.matchAll(/"question":"([^"]+)"/g)].map((m) => m[1]); wq.forEach((q) => { if (!ids.has(q)) e('enableWhen.question', `points to "${q}", which is not a linkId of this form`); }); },
  QuestionnaireResponse: (r, e) => { if (!['in-progress', 'completed', 'amended', 'entered-in-error', 'stopped'].includes(r.status)) e('status', 'is required, for example completed'); const walk = (L, p) => (L || []).forEach((i, k) => { if (!i.linkId) e(`${p}item[${k}].linkId`, 'is required'); walk(i.item, `${p}item[${k}].`); }); walk(r.item, ''); },
  Bundle: (r, e, deep) => { if (!['document', 'message', 'transaction', 'transaction-response', 'batch', 'batch-response', 'history', 'searchset', 'collection'].includes(r.type)) e('type', 'is required, for example transaction'); (r.entry || []).forEach((x, i) => { if (['transaction', 'batch'].includes(r.type)) { if (!x.request || !['GET', 'HEAD', 'POST', 'PUT', 'DELETE', 'PATCH'].includes(x.request.method) || !x.request.url) e(`entry[${i}].request`, 'needs method and url in a transaction'); } if (x.resource) deep(x.resource, `entry[${i}].resource.`); }); },
  PlanDefinition: (r, e) => { if (!['draft', 'active', 'retired', 'unknown'].includes(r.status)) e('status', 'is required, for example active'); },
  Organization: () => {}, Location: () => {}, Practitioner: () => {}, PractitionerRole: () => {}, CareTeam: () => {}, Group: (r, e) => { if (!r.type) e('type', 'is required, for example person'); if (typeof r.actual !== 'boolean') e('actual', 'is required: true or false'); }, Binary: (r, e) => { if (!r.contentType) e('contentType', 'is required'); }, Composition: (r, e) => { for (const k of ['status', 'type', 'date', 'author', 'title']) if (!r[k]) e(k, 'is required'); }, Parameters: () => {}, Library: (r, e) => { if (!r.status) e('status', 'is required'); if (!codeable(r.type)) e('type', 'is required'); }, OperationOutcome: () => {}, CapabilityStatement: () => {}, ValueSet: (r, e) => { if (!r.status) e('status', 'is required'); }, ConceptMap: (r, e) => { if (!r.status) e('status', 'is required'); }, StructureMap: (r, e) => { if (!r.url) e('url', 'is required'); if (!r.status) e('status', 'is required'); },
};
export function fhirIssues(r, prefix = '') {
  const out = [], e = (p, m) => out.push({ path: prefix + p, msg: m }); if (!r || typeof r !== 'object' || Array.isArray(r)) return [{ path: prefix || '(root)', msg: 'a FHIR resource is a JSON object { }' }]; if (!r.resourceType) { e('resourceType', 'is required and says which resource this is'); return out; } const f = RULES[r.resourceType]; if (!f) { e('resourceType', `"${r.resourceType}" is not covered by this training validator`); return out; }
  if (r.id !== undefined && !/^[A-Za-z0-9.-]{1,64}$/.test(r.id)) e('id', 'may contain letters, digits, - and . only (max 64)'); f(r, e, (x, p) => out.push(...fhirIssues(x, prefix + p)));
  const refs = (o, p) => { if (!o || typeof o !== 'object') return; for (const [k, v] of Object.entries(o)) { if (k === 'resource') continue; if (k === 'reference' && typeof v === 'string' && !REF.test(v)) e(p + 'reference', `"${v}" is not a valid reference; use Type/id, for example Patient/123`); else refs(v, `${p}${Array.isArray(o) ? `[${k}]` : k}.`); } }; if (r.resourceType !== 'Bundle') refs(r, ''); return out;
}

// ───────── expressions (display conditions, calculations, program rules) ─────────
// Dialects: xpath (CommCare / ODK style), dhis2 (program rules) and js (O3 form expressions).
export function tokenize(src, d) {
  const out = []; let i = 0; const s = String(src); const err = (m) => { throw new Error(m); };
  while (i < s.length) {
    const c = s[i], rest = s.slice(i); let m; if (/\s/.test(c)) { i++; continue; }
    if ((m = /^(?:#|A|V|C|PS_)\{\s*([^}]+?)\s*\}/.exec(rest)) && (d === 'dhis2' || rest.startsWith('#{'))) { out.push({ t: 'var', v: m[1] }); i += m[0].length; continue; }
    if ((m = /^\$\{\s*([^}]+?)\s*\}/.exec(rest))) { out.push({ t: 'var', v: m[1] }); i += m[0].length; continue; }
    if (d === 'xpath' && (m = /^(?:#(?:form|case|user|session)\/|\/data\/|\.\.?\/|current\(\)\/)[A-Za-z_][\w./-]*/.exec(rest))) { out.push({ t: 'var', v: m[0].replace(/^(#(form|case|user|session)|\/data|\.\.?|current\(\))\//, '').split('/').pop() }); i += m[0].length; continue; }
    if (d === 'xpath' && c === '.' && !/^\.\d/.test(rest)) { out.push({ t: 'var', v: '.' }); i++; continue; }
    if ((m = /^\d+(\.\d+)?/.exec(rest))) { out.push({ t: 'num', v: +m[0] }); i += m[0].length; continue; }
    if (c === '"' || c === "'") { const e = s.indexOf(c, i + 1); if (e < 0) err('A quotation mark is not closed.'); out.push({ t: 'str', v: s.slice(i + 1, e) }); i = e + 1; continue; }
    if ((m = /^(===|!==|==|!=|<=|>=|&&|\|\||[=<>+\-*/%!(),?:])/.exec(rest))) { out.push({ t: 'op', v: m[0] }); i += m[0].length; continue; }
    if ((m = (d === 'xpath' ? /^[A-Za-z_][\w-]*/ : /^(?:d2:)?[A-Za-z_][\w.]*/).exec(rest))) { out.push({ t: 'id', v: m[0] }); i += m[0].length; continue; }
    err(`Unexpected character "${c}".`);
  }
  return out;
}
const isEmpty = (v) => v === undefined || v === null || v === '';
const toNum = (v) => (v === true ? 1 : v === false ? 0 : isEmpty(v) ? NaN : /^\d{4}-\d{2}-\d{2}/.test(v) ? Date.parse(v) / 86400000 : Number(v));
const same = (a, b) => { if (typeof a === 'boolean' || typeof b === 'boolean') return truthy(a) === truthy(b); const x = toNum(a), y = toNum(b); if (Number.isFinite(x) && Number.isFinite(y)) return x === y; return String(isEmpty(a) ? '' : a) === String(isEmpty(b) ? '' : b); };
const truthy = (v) => (typeof v === 'string' ? v !== '' && v !== 'false' : typeof v === 'number' ? !Number.isNaN(v) && v !== 0 : !!v);
const words = (v) => String(isEmpty(v) ? '' : v).split(/\s+/).filter(Boolean);
const FN = {
  selected: (a, b) => words(a).includes(String(b)), 'count-selected': (a) => words(a).length, 'selected-at': (a, n) => words(a)[n] || '', if: (c, a, b) => (truthy(c) ? a : b), not: (a) => !truthy(a), coalesce: (a, b) => (isEmpty(a) ? b : a), cond: (...a) => { for (let i = 0; i + 1 < a.length; i += 2) if (truthy(a[i])) return a[i + 1]; return a.length % 2 ? a[a.length - 1] : ''; }, round: (a, n = 0) => { const p = 10 ** (n || 0); return Math.round(toNum(a) * p) / p; }, floor: (a) => Math.floor(toNum(a)), ceiling: (a) => Math.ceil(toNum(a)), int: (a) => Math.trunc(toNum(a)), number: (a) => toNum(a), abs: (a) => Math.abs(toNum(a)), min: (...a) => Math.min(...a.map(toNum)), max: (...a) => Math.max(...a.map(toNum)), concat: (...a) => a.map((x) => (isEmpty(x) ? '' : x)).join(''), 'string-length': (a) => String(isEmpty(a) ? '' : a).length, today: () => TODAY, now: () => TODAY, date: (a) => a, true: () => true, false: () => false, regex: (a, r) => new RegExp(r).test(String(isEmpty(a) ? '' : a)), contains: (a, b) => String(a || '').includes(b),
  'd2:hasValue': (a) => !isEmpty(a), 'd2:count': (a) => (isEmpty(a) ? 0 : 1), 'd2:round': (a) => Math.round(toNum(a)), 'd2:floor': (a) => Math.floor(toNum(a)), 'd2:ceil': (a) => Math.ceil(toNum(a)), 'd2:daysBetween': (a, b) => toNum(b) - toNum(a), 'd2:weeksBetween': (a, b) => Math.floor((toNum(b) - toNum(a)) / 7), 'd2:yearsBetween': (a, b) => { const [y1, m1, d1] = String(a).split('-').map(Number), [y2, m2, d2] = String(b).split('-').map(Number); return y2 - y1 - (m2 < m1 || (m2 === m1 && d2 < d1) ? 1 : 0); }, 'd2:monthsBetween': (a, b) => { const [y1, m1, d1] = String(a).split('-').map(Number), [y2, m2, d2] = String(b).split('-').map(Number); return (y2 - y1) * 12 + m2 - m1 - (d2 < d1 ? 1 : 0); }, 'd2:addDays': (a, n) => new Date((toNum(a) + toNum(n)) * 86400000).toISOString().slice(0, 10), 'd2:concatenate': (...a) => a.join(''), 'd2:length': (a) => String(isEmpty(a) ? '' : a).length, 'd2:validatePattern': (a, r) => new RegExp('^(?:' + r + ')$').test(String(a)), 'd2:zScoreWFA': () => 0,
  isEmpty: (a) => isEmpty(a) || (Array.isArray(a) && !a.length), includes: (a, b) => (Array.isArray(a) ? a : words(a)).includes(b), calcBMI: (h, w) => Math.round((toNum(w) / (toNum(h) / 100) ** 2) * 10) / 10, isDateBefore: (a, b) => toNum(a) < toNum(b), isDateAfter: (a, b) => toNum(a) > toNum(b),
};
export const TODAY = '2026-12-15';
export function evalExpr(src, vars, d = 'xpath') {
  const tk = tokenize(src, d); let p = 0; const peek = () => tk[p], is = (v) => tk[p] && tk[p].v === v && tk[p].t !== 'str', eat = (v) => { if (!is(v)) throw new Error(`Expected "${v}"${tk[p] ? ` but found "${tk[p].v}"` : ' at the end'}.`); p++; };
  if (!tk.length) throw new Error('The expression is empty.');
  const look = (n) => { if (d === 'dhis2' && /^(current_date|event_date|enrollment_date)$/.test(n) && vars[n] === undefined) return TODAY; if (!(n in vars)) throw new Error(`Unknown question or variable "${n}".`); return vars[n]; };
  const bin = (next, ops) => () => { let a = next(); while (peek() && peek().t !== 'str' && peek().t !== 'num' && ops[peek().v]) { const o = tk[p++].v, b = next(); a = ops[o](a, b); } return a; };
  const prim = () => {
    const t = tk[p++]; if (!t) throw new Error('The expression ends too early.'); if (t.t === 'num' || t.t === 'str') return t.v; if (t.t === 'var') return look(t.v);
    if (t.t === 'op') { if (t.v === '(') { const v = tern(); eat(')'); return v; } if (t.v === '-') return -toNum(prim()); if (t.v === '!') return !truthy(prim()); throw new Error(`"${t.v}" is not expected here.`); }
    if (is('(')) { p++; const a = []; if (!is(')')) { a.push(tern()); while (is(',')) { p++; a.push(tern()); } } eat(')'); const f = FN[t.v]; if (!f) throw new Error(`Unknown function "${t.v}()".`); return f(...a); }
    if (t.v === 'true') return true; if (t.v === 'false') return false; if (t.v === 'null' || t.v === 'undefined') return null; if (d === 'xpath') throw new Error(`"${t.v}" is not a question reference. Use #form/${t.v}.`); if (d === 'dhis2') throw new Error(`"${t.v}" is not a variable reference. Use #{${t.v}}.`); return look(t.v);
  };
  const X = d === 'xpath', mul = bin(prim, X ? { '*': (a, b) => toNum(a) * toNum(b), div: (a, b) => toNum(a) / toNum(b), mod: (a, b) => toNum(a) % toNum(b) } : { '*': (a, b) => toNum(a) * toNum(b), '/': (a, b) => toNum(a) / toNum(b), '%': (a, b) => toNum(a) % toNum(b) }), add = bin(mul, { '+': (a, b) => toNum(a) + toNum(b), '-': (a, b) => toNum(a) - toNum(b) });
  const cmp = bin(add, { '<': (a, b) => toNum(a) < toNum(b), '>': (a, b) => toNum(a) > toNum(b), '<=': (a, b) => toNum(a) <= toNum(b), '>=': (a, b) => toNum(a) >= toNum(b) }), eqq = bin(cmp, X ? { '=': same, '!=': (a, b) => !same(a, b) } : { '==': same, '!=': (a, b) => !same(a, b), ...(d === 'js' ? { '===': same, '!==': (a, b) => !same(a, b) } : {}) });
  const and = bin(eqq, X ? { and: (a, b) => truthy(a) && truthy(b) } : { '&&': (a, b) => truthy(a) && truthy(b) }), or = bin(and, X ? { or: (a, b) => truthy(a) || truthy(b) } : { '||': (a, b) => truthy(a) || truthy(b) });
  function tern() { const a = or(); if (d === 'js' && is('?')) { p++; const x = tern(); eat(':'); const y = tern(); return truthy(a) ? x : y; } return a; }
  const v = tern(); if (p < tk.length) { const w = tk[p].v; throw new Error(X && w === '&&' ? 'Use "and" instead of "&&".' : X && w === '||' ? 'Use "or" instead of "||".' : X && w === '==' ? 'Use one = to compare in this language.' : !X && w === '=' ? 'Use == to compare; a single = is not a comparison here.' : !X && (w === 'and' || w === 'or') ? `Use "${w === 'and' ? '&&' : '||'}" instead of "${w}".` : `"${w}" is not expected here.`); } return v;
}
export function checkExpr(src, task) { const res = (task.cases || []).map((c) => { try { const v = evalExpr(src, c.in, task.dialect); const ok = typeof c.out === 'boolean' ? truthy(v) === c.out : typeof c.out === 'number' ? Math.abs(toNum(v) - c.out) < 1e-6 : same(v, c.out); return { ok, got: v, want: c.out }; } catch (e) { return { ok: false, error: e.message, want: c.out }; } }); return { ok: res.every((r) => r.ok), results: res }; }

// ───────── simulated terminal ─────────
const TERM_DANGER = [[/\brm\s+(-\w+\s+)*(\/|\/\*|~|\/var\/lib\/\S*)\s*$/, 'This would delete system or database files without any way back. On a real server, check the path twice and take a backup first.'], [/chmod\s+(-R\s+)?777/, 'Permission 777 lets every account read and change the files. Give the least access that works, for example 640 for configuration files.'], [/\bdrop\s+database\b/i, 'Dropping a database deletes all its data. Only do it on a scratch database after a verified backup.'], [/curl[^|]*\|\s*(sudo\s+)?(ba)?sh/, 'Running a script straight from the internet as administrator is unsafe. Download it, read it, then run it.']];
export const newTerm = (lab) => ({ i: 0, log: [], files: { ...(lab.spec.files || {}) }, cwd: lab.spec.cwd || '~' });
export function termRun(lab, st, line) {
  const cmd = String(line).trim().replace(/\s+/g, ' '), T = lab.spec.tasks, cur = T[st.i]; const say = (out, kind = 'out') => { st.log.push({ cmd: line, out, kind }); return { kind }; }; if (!cmd) return { kind: 'none' };
  const danger = [...(lab.spec.danger || []).map(([r, m]) => [new RegExp(r), m]), ...TERM_DANGER].find(([r]) => r.test(cmd)); if (danger && !(cur && cur.accept.some((a) => new RegExp(`^(?:${a})$`).test(cmd)))) return say('⛔ ' + danger[1], 'bad');
  if (cmd === 'clear') { st.log = []; return { kind: 'none' }; } if (cmd === 'help') return say('This is a simulated terminal. Follow the current task. You can also use: ls, cat <file>, pwd, clear.');
  if (cur && cur.accept.some((a) => new RegExp(`^(?:${a})$`).test(cmd))) { Object.assign(st.files, cur.creates || {}); if (cur.cwd) st.cwd = cur.cwd; st.i++; say(cur.out || '', 'ok'); return { kind: 'ok', done: st.i >= T.length }; }
  const cat = /^(?:sudo )?(?:cat|less|more) (.+)$/.exec(cmd); if (cat) { const f = cat[1].trim(); return st.files[f] !== undefined ? say(st.files[f]) : say(`cat: ${f}: No such file or directory`, 'bad'); }
  if (/^ls( -\w+)?( \S+)?$/.test(cmd)) return say(Object.keys(st.files).join('\n') || '(empty)'); if (cmd === 'pwd') return say(st.cwd.replace('~', '/home/admin')); if (cur) { const near = (cur.near || []).find(([r]) => new RegExp(r).test(cmd)); if (near) return say(near[1], 'bad'); }
  return say(`${cmd.split(' ')[0]}: this command is not needed for the current task. Read the task again or open the hint.`, 'bad');
}

// ───────── branching scenarios ─────────
export const newScenario = (lab) => ({ at: lab.spec.start, path: [], good: 0, bad: 0, end: null });
export function choose(lab, st, i) { const n = lab.spec.nodes[st.at], o = n.options[i]; if (!o) return st; st.path.push({ at: st.at, i, ok: o.ok !== false, fb: o.fb, t: o.t }); if (o.ok === false) st.bad++; else st.good++; if (o.to) st.at = o.to; const x = lab.spec.nodes[st.at]; if (x.end) st.end = x.end; return st; }
export const scenarioScore = (st) => Math.round((st.good / Math.max(1, st.good + st.bad)) * 100);
export const scenarioPassed = (st) => st.end === 'good' && scenarioScore(st) >= 60;

// ───────── SQL result comparison ─────────
const cell = (v) => (v == null ? '∅' : typeof v === 'number' ? String(Math.round(v * 1000) / 1000) : String(v).trim());
export function sameRows(a, b, ordered) { if (!a || !b) return false; const A = a.values.map((r) => r.map(cell).join('|')), B = b.values.map((r) => r.map(cell).join('|')); if (A.length !== B.length) return false; if (!ordered) { A.sort(); B.sort(); } return A.every((x, i) => x === B[i]); }

// ───────── worksheets ─────────
export const wordCount = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
export function sheetState(lab, st) { const S = lab.spec.sections, miss = S.filter((x) => wordCount(st.v[x.id]) < (x.min || 15)).map((x) => x.id), C = lab.spec.checklist || []; return { done: !miss.length && C.every((_, i) => st.c[i]), missing: miss, ticks: C.filter((_, i) => st.c[i]).length }; }
export function sheetText(lab, st, name = '') { return `# ${lab.title}\n\n${name ? `Prepared by: ${name}\n` : ''}Date: ${new Date().toISOString().slice(0, 10)}\n\n${lab.spec.sections.map((s) => `## ${s.title}\n\n${(st.v[s.id] || '').trim() || '_Not completed_'}`).join('\n\n')}\n\n## Self-review\n\n${(lab.spec.checklist || []).map((c, i) => `- [${st.c[i] ? 'x' : ' '}] ${c}`).join('\n')}\n`; }
