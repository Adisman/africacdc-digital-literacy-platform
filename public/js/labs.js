// Practice laboratory — screens for every lab type. The rules live in labs-core.js / labs-api.js (unit-tested in Node).
// All environments are simulations with synthetic data, except "local" labs, which are instructions for the
// learner's own computer. Progress is recorded on every enrolled academy course that contains the lab.
import { html, raw, str, toast, download, esc } from './ui.js';
import { t, lang } from './i18n.js';
import { api } from './api.js';
import { ACT, INPUT, CHG, FORM, S } from './state.js';
import { mdToHtml, mdInline } from './academy-parse.js';
import { checkJson, checkExpr, runCheck, newTerm, termRun, newScenario, choose, scenarioScore, scenarioPassed, sameRows, sheetState, sheetText, wordCount } from './labs-core.js';
import { sendApi, newApi, parseHeaders, apiHost } from './labs-api.js';
import { newSheet, checkSheet, fillDown, display, expand, refOf, colName, typed, show as showNum } from './sheet-core.js';
import { simHost } from './sim.js';

const md = (s) => raw(mdToHtml(s));
let LABS = null; const ST = {}; // lab id -> state (kept while the page is open)
export const LAB_ICON = { sim: '🖱️', sql: '🗄️', json: '🧩', api: '🔌', terminal: '⌨️', expr: '🧮', scenario: '🧭', worksheet: '📝', sheet: '🔢', local: '💻' };
export async function loadLabs() { if (!LABS) { const r = await fetch('data/academy/labs.json', { cache: 'no-cache' }); LABS = await r.json(); } return LABS; }
export const labById = (id) => (LABS || []).find((l) => l.id === id) || null;
// A lab may hold a second language: { "fr": { title, intro, debrief, spec } }. Everything that is not repeated there comes from the original.
const LOC = {}; export const locLab = (lab, l) => { if (!lab || !l || !lab[l]) return lab; const k = `${lab.id}:${l}`; return LOC[k] || (LOC[k] = { ...lab, ...lab[l], spec: { ...lab.spec, ...(lab[l].spec || {}) } }); };
export const labHost = (id, l = lang()) => raw(`<div class="lab-host" dir="ltr" data-lab="${esc(id)}" data-l="${esc(l)}"></div>`);
const stateOf = (lab) => ST[lab.id] || (ST[lab.id] = { i: 0, done: false, hint: false, sol: false, used: 0, msg: null });
// A control is replaced when its lab is drawn again, so its host is remembered at the first look.
const host = (el) => el.__host || (el.__host = el.closest('.lab-host')); const labAt = (h) => locLab(labById(h.dataset.lab), h.dataset.l), labOf = (el) => labAt(host(el));
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// ───────── completion ─────────
/** Shows "done" in the head of the lab without drawing the body again (a simulator or an open text keeps its place). */
const markDone = (h) => { const r = h && h.querySelector('section.lab > .row > .row'); if (r && !r.querySelector('.chip.green')) r.insertAdjacentHTML('beforeend', str(html`<span class="chip green">✔ ${t('lab.done')}</span>`)); };
async function finish(lab, st, score) {
  if (st.reported && st.score >= score) return; st.done = true; st.score = score; st.reported = true; if (!S.user) return; let n = 0;
  for (const c of lab.courses || []) { const r = await api.call('POST', '/api/academy/progress', { course: c, lab: lab.id, passed: true, score }); if (r.status === 200) { n++; (r.body.certificates || []).forEach(() => toast('🎓 ' + t('aca.course_done'))); } }
  if (n) { toast('🏅 ' + t('lab.recorded')); document.dispatchEvent(new CustomEvent('academy:progress', { detail: { lab: lab.id } })); }
}
const taskScore = (st, n) => Math.max(40, Math.round(100 - (st.used / Math.max(1, n)) * 40));

// ───────── shell ─────────
function paint(h) {
  const lab = labAt(h); if (!lab) { h.innerHTML = `<p class="err">${esc(t('lab.missing'))}</p>`; return; } h.dataset.painted = '1'; const st = stateOf(lab), own = location.hash.startsWith('#/lab/'); // on its own page the title is the main heading
  h.innerHTML = str(html`<section class="lab card" aria-label="${lab.title}"><div class="row between">${raw(own ? '<h1 class="labh">' : '<h3 class="labh">')}${LAB_ICON[lab.type]} ${lab.title}${raw(own ? '</h1>' : '</h3>')}<span class="row" style="gap:6px"><span class="chip ${lab.type === 'local' ? 'gold' : 'maroon'}">${lab.type === 'local' ? t('lab.local') : t('lab.simulated')}</span><span class="chip">${lab.minutes} min</span>${st.done ? html`<span class="chip green">✔ ${t('lab.done')}</span>` : ''}</span></div>
  <div class="small">${md(lab.intro)}</div>${labLinks(lab)}<div class="lab-body"></div></section>`); body(h, lab, st);
}
const labLinks = (lab) => html`<p class="small row" style="gap:12px">${lab.sheet ? html`<a href="${lab.sheet}" download>⬇ ${t('lab.sheet')}</a>` : ''}${(lab.files || []).map((f) => html`<a href="${f.url}" download>⬇ ${f.title}</a>`)}</p>`;
function body(h, lab, st, focus) {
  const b = h.querySelector('.lab-body'), F = { sql: vSql, json: vJson, api: vApi, terminal: vTerm, expr: vExpr, scenario: vScen, worksheet: vSheet, sheet: vGrid, local: vLocal, sim: vSim }[lab.type]; const act = document.activeElement, id = focus || (act && b.contains(act) && act.dataset.f), pos = act && act.selectionStart; b.innerHTML = str(F(lab, st));
  if (id) { const e = b.querySelector(`[data-f="${id}"]`); if (e) { e.focus(); if (e.setSelectionRange && pos != null) try { e.setSelectionRange(pos, pos); } catch {} } } const log = b.querySelector('.term-log'); if (log) log.scrollTop = log.scrollHeight; if (lab.type === 'sim') { const s = b.querySelector('.sim-host'); if (s && !s.dataset.painted) document.dispatchEvent(new CustomEvent('dlp:rendered')); }
}
const refresh = (el, focus) => { const h = host(el), lab = labOf(el); body(h, lab, stateOf(lab), focus); };
/** Task panel shared by the sql, json, api, terminal and expr labs. */
function tasks(lab, st, i = st.i) {
  const T = lab.spec.tasks, x = T[i], n = T.length; if (i >= n) return html`<div class="fb ok"><b>🎉 ${t('lab.all_done')}</b>${lab.debrief ? md(lab.debrief) : ''}</div><button class="btn ghost sm" data-act="lab-reset">⟲ ${t('lab.again')}</button>`;
  return html`<div class="lab-task" aria-live="polite"><div class="small muted">${t('lab.task_n', { i: i + 1, n })}</div><div class="bar" style="height:6px;margin:4px 0 8px"><i style="width:${(i / n) * 100}%"></i></div>${md(x.task)}<div class="row" style="gap:6px"><button class="btn sm ghost" data-act="lab-hint" aria-expanded="${String(!!(st.hint))}">💡 ${t('lab.hint')}</button>${x.solution !== undefined ? html`<button class="btn sm ghost" data-act="lab-sol" aria-expanded="${String(!!(st.sol))}">👁 ${t('lab.solution')}</button>` : ''}</div>${st.hint && x.hint ? html`<div class="note-box">${md(x.hint)}</div>` : ''}${st.sol && x.solution !== undefined ? html`<pre class="code"><code>${typeof x.solution === 'string' ? x.solution : JSON.stringify(x.solution, null, 2)}</code></pre>${lab.type !== 'api' ? html`<button class="btn sm" data-act="lab-use">${t('lab.use')}</button>` : ''}` : ''}</div>`;
}
const msgBox = (m) => (m ? html`<div class="fb ${m.ok ? 'ok' : 'bad'}" role="status">${m.ok ? '✅ ' : '⚠️ '}${raw(mdInline(String(m.text)))}${m.list && m.list.length ? html`<ul class="small">${m.list.map((x) => html`<li>${raw(mdInline(String(x)))}</li>`)}</ul>` : ''}</div>` : '');
function advance(el, lab, st, note) { const T = lab.spec.tasks; st.msg = { ok: true, text: note || t('lab.correct') }; st.i++; st.hint = st.sol = false; if (st.i < T.length && T[st.i].start !== undefined) st.text = asText(T[st.i].start); refresh(el); if (st.i >= T.length) finish(lab, st, taskScore(st, T.length)).then(() => { const h = host(el); if (h) paint(h); }); }
ACT['lab-hint'] = (el) => { const st = stateOf(labOf(el)); st.hint = !st.hint; refresh(el); };
ACT['lab-sol'] = (el) => { const st = stateOf(labOf(el)); st.sol = !st.sol; if (st.sol && !st['s' + st.i]) { st['s' + st.i] = 1; st.used++; } refresh(el); };
ACT['lab-use'] = (el) => { const lab = labOf(el), st = stateOf(lab), x = lab.spec.tasks[st.i]; if (lab.type === 'sheet') { st.sh.sel = expand(x.cell)[0]; st.sh.draft = x.solution; return refresh(el, 'fx'); } st.text = asText(x.solution); if (lab.type === 'terminal') st.line = x.solution; refresh(el, lab.type === 'terminal' ? 'line' : 'text'); };
ACT['lab-reset'] = (el) => { const lab = labOf(el), old = ST[lab.id]; ST[lab.id] = { i: 0, done: old && old.done, reported: old && old.reported, score: old && old.score, hint: false, sol: false, used: 0, msg: null }; paint(host(el)); };
const asText = (x) => (typeof x === 'string' ? x : JSON.stringify(x, null, 2));
INPUT['lab-text'] = (el) => { stateOf(labOf(el))[el.dataset.f] = el.value; };

// ───────── SQL ─────────
let sqlLib = null; const DBS = {};
async function sqlEngine() { if (!sqlLib) { sqlLib = (async () => { if (!window.initSqlJs) await new Promise((ok, bad) => { const s = document.createElement('script'); s.src = 'vendor/sqljs/sql-wasm.js'; s.onload = ok; s.onerror = () => bad(new Error('sql engine')); document.head.appendChild(s); }); return window.initSqlJs({ locateFile: (f) => 'vendor/sqljs/' + f }); })(); sqlLib.catch(() => { sqlLib = null; }); } return sqlLib; }
async function sqlDb(name, fresh) { const E = await sqlEngine(); if (!DBS[name]) DBS[name] = await (await fetch(`downloads/academy/datasets/${name}.sql`)).text(); if (fresh || !DBS['db:' + name]) { const d = new E.Database(); d.run(DBS[name]); DBS['db:' + name] = d; } return DBS['db:' + name]; }
const rowsOf = (r) => (r && r.length ? r[r.length - 1] : { columns: [], values: [] });
const table = (r, max = 100) => html`<div class="tw"><table class="labtable small"><thead><tr>${r.columns.map((c) => html`<th>${c}</th>`)}</tr></thead><tbody>${r.values.slice(0, max).map((v) => html`<tr>${v.map((x) => html`<td>${x == null ? html`<i class="muted">NULL</i>` : x}</td>`)}</tr>`)}</tbody></table></div><p class="small muted">${t('lab.rows', { n: r.values.length })}</p>`;
function vSql(lab, st) {
  if (!st.schema) { if (!st.loading) { st.loading = true; sqlDb(lab.spec.dataset).then((d) => { st.schema = rowsOf(d.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")).values.map(([n]) => [n, rowsOf(d.exec(`PRAGMA table_info(${n})`)).values.map((c) => c[1])]); rerender(lab.id); }).catch(() => { st.loadErr = true; rerender(lab.id); }); } return st.loadErr ? html`<p class="err">${t('lab.sql_fail')}</p>` : html`<p class="muted" aria-busy="true">${t('common.loading')}</p>`; }
  return html`<div class="labgrid wide"><div>${tasks(lab, st)}<details class="more"><summary>🗂 ${t('lab.tables')}</summary><ul class="small schema">${st.schema.map(([n, c]) => html`<li><button class="btn sm ghost" data-act="lab-peek" data-t="${n}">${n}</button> <span class="muted">${c.join(', ')}</span></li>`)}</ul></details></div>
  <div><label for="sq-${lab.id}">${t('lab.query')}</label><textarea id="sq-${lab.id}" class="mono codearea" data-in="lab-text" data-f="text" rows="7" spellcheck="false" autocapitalize="off" placeholder="SELECT …">${st.text || ''}</textarea><div class="row" style="margin:6px 0"><button class="btn" data-act="lab-run">▶ ${t('lab.run')}</button><button class="btn ghost sm" data-act="lab-dbreset">⟲ ${t('lab.reset_db')}</button></div>${msgBox(st.msg)}${st.res ? table(st.res) : ''}</div></div>`;
}
const rerender = (id) => document.querySelectorAll(`.lab-host[data-lab="${CSS.escape(id)}"]`).forEach((h) => { const l = labAt(h); body(h, l, stateOf(l)); });
ACT['lab-peek'] = async (el) => { const lab = labOf(el), st = stateOf(lab), d = await sqlDb(lab.spec.dataset); st.res = rowsOf(d.exec(`SELECT * FROM ${el.dataset.t.replace(/\W/g, '')} LIMIT 10`)); st.msg = { ok: true, text: t('lab.peek', { t: el.dataset.t }) }; refresh(el); };
ACT['lab-dbreset'] = async (el) => { const lab = labOf(el); await sqlDb(lab.spec.dataset, true); stateOf(lab).msg = { ok: true, text: t('lab.db_ready') }; refresh(el); };
ACT['lab-run'] = async (el) => {
  const lab = labOf(el), st = stateOf(lab), q = String(st.text || '').trim(), x = lab.spec.tasks[st.i]; if (!q) { st.msg = { ok: false, text: t('lab.write_query') }; return refresh(el); } const d = await sqlDb(lab.spec.dataset); let r;
  try { r = rowsOf(d.exec(q)); st.res = r; } catch (e) { st.res = null; st.msg = { ok: false, text: 'SQL: ' + e.message }; return refresh(el); }
  if (!x) { st.msg = null; return refresh(el); } const want = rowsOf(d.exec(x.solution)); if (sameRows(r, want, x.ordered)) return advance(el, lab, st, x.good || t('lab.sql_ok', { n: r.values.length }));
  st.msg = { ok: false, text: r.values.length !== want.values.length ? t('lab.sql_rows', { a: r.values.length, b: want.values.length }) : r.columns.length !== want.columns.length ? t('lab.sql_cols', { a: r.columns.length, b: want.columns.length }) : t('lab.sql_diff') }; refresh(el);
};

// ───────── JSON / FHIR / configuration ─────────
function vJson(lab, st) { const x = lab.spec.tasks[st.i]; if (st.text === undefined && x) st.text = asText(x.start === undefined ? '{\n  \n}' : x.start); return html`<div class="labgrid wide"><div>${tasks(lab, st)}</div><div><label for="js-${lab.id}">${lab.spec.label || 'JSON'}</label><textarea id="js-${lab.id}" class="mono codearea" data-in="lab-text" data-f="text" rows="${lab.spec.rows || 18}" spellcheck="false" autocapitalize="off">${st.text || ''}</textarea><div class="row" style="margin:6px 0"><button class="btn" data-act="plab-check">✔ ${t('lab.check')}</button><button class="btn ghost sm" data-act="lab-format">{ } ${t('lab.format')}</button></div>${msgBox(st.msg)}</div></div>`; }
ACT['lab-format'] = (el) => { const st = stateOf(labOf(el)); try { st.text = JSON.stringify(JSON.parse(st.text), null, 2); st.msg = null; } catch { const r = checkJson(st.text || '', {}); st.msg = { ok: false, text: t('lab.json_err', { l: r.error.line, c: r.error.col }) + ' ' + r.error.msg }; } refresh(el, 'text'); };
ACT['plab-check'] = (el) => {
  const lab = labOf(el), st = stateOf(lab), x = lab.spec.tasks[st.i]; if (!x) return; if (lab.type === 'expr') return checkEx(el, lab, st, x); const r = checkJson(st.text || '', x);
  if (r.error) st.msg = { ok: false, text: t('lab.json_err', { l: r.error.line, c: r.error.col }) + ' ' + r.error.msg }; else if (r.ok) return advance(el, lab, st, x.good); else st.msg = { ok: false, text: t('lab.fix'), list: [...r.issues.map((i) => `${i.path}: ${i.msg}`), ...r.results.filter((c) => !c.ok).map((c) => c.msg)] }; refresh(el);
};

// ───────── expressions ─────────
const show = (v) => (v === '' || v == null ? '(empty)' : typeof v === 'boolean' ? String(v) : String(v));
function vExpr(lab, st) { const x = lab.spec.tasks[st.i]; return html`<div class="labgrid wide"><div>${tasks(lab, st)}</div><div>${x ? html`<label for="ex-${lab.id}">${x.label || t('lab.expression')}</label><textarea id="ex-${lab.id}" class="mono codearea" data-in="lab-text" data-f="text" rows="3" spellcheck="false" autocapitalize="off">${st.text || ''}</textarea><div class="row" style="margin:6px 0"><button class="btn" data-act="plab-check">✔ ${t('lab.test')}</button></div>${msgBox(st.msg)}<div class="tw"><table class="labtable small"><thead><tr>${Object.keys(x.cases[0].in).map((k) => html`<th>${k}</th>`)}<th>${t('lab.expected')}</th><th>${t('lab.result')}</th></tr></thead><tbody>${x.cases.map((c, i) => { const r = st.cases && st.cases[i]; return html`<tr>${Object.values(c.in).map((v) => html`<td>${show(v)}</td>`)}<td>${show(c.out)}</td><td>${r ? (r.ok ? '✅ ' : '❌ ') + (r.error ? '' : show(r.got)) : '—'}</td></tr>`; })}</tbody></table></div>` : ''}</div></div>`; }
function checkEx(el, lab, st, x) { const r = checkExpr(st.text || '', x), er = r.results.find((c) => c.error); st.cases = r.results; if (r.ok) { st.cases = null; const keep = st.text; advance(el, lab, st, x.good || t('lab.expr_ok')); st.text = ''; st.lastExpr = keep; refresh(el); return; } st.msg = { ok: false, text: er ? er.error : t('lab.expr_bad', { n: r.results.filter((c) => !c.ok).length, m: r.results.length }) }; refresh(el); }

// ───────── API client ─────────
function vApi(lab, st) {
  const x = lab.spec.tasks[st.i]; if (!st.req) st.req = { method: 'GET', url: lab.spec.url || '', headers: headLines(lab.spec.headers), body: '' }; const q = st.req, r = st.resp;
  return html`<div class="labgrid wide"><div>${tasks(lab, st)}<p class="small muted">${t('lab.api_note', { h: apiHost(lab.spec.server) })}</p></div><div><div class="row" style="flex-wrap:nowrap;align-items:flex-end"><div><label for="am-${lab.id}">${t('lab.method')}</label><select id="am-${lab.id}" class="f" data-chg="lab-req" data-f="method">${['GET', 'POST', 'PUT', 'DELETE'].map((m) => html`<option ${m === q.method ? 'selected' : ''}>${m}</option>`)}</select></div><div style="flex:1;min-width:0"><label for="au-${lab.id}">URL</label><input id="au-${lab.id}" type="text" class="mono" data-in="lab-req" data-f="url" value="${q.url}" spellcheck="false" autocapitalize="off"></div></div>
  <label for="ah-${lab.id}">${t('lab.headers')}</label><textarea id="ah-${lab.id}" class="mono codearea" data-in="lab-req" data-f="headers" rows="2" spellcheck="false">${q.headers}</textarea>${q.method === 'GET' || q.method === 'DELETE' ? '' : html`<label for="ab-${lab.id}">${t('lab.body')}</label><textarea id="ab-${lab.id}" class="mono codearea" data-in="lab-req" data-f="body" rows="8" spellcheck="false">${q.body}</textarea>`}
  <div class="row" style="margin:6px 0"><button class="btn" data-act="lab-send">➤ ${t('lab.send')}</button></div>${msgBox(st.msg)}${r ? html`<p style="margin:.3em 0"><b>${t('lab.response')}</b> <span class="chip ${r.status < 300 ? 'green' : 'maroon'}">${r.status}</span></p><pre class="code resp"><code>${JSON.stringify(r.body, null, 2).slice(0, 9000)}</code></pre>` : ''}</div></div>`;
}
INPUT['lab-req'] = (el) => { stateOf(labOf(el)).req[el.dataset.f] = el.value; }; CHG['lab-req'] = (el) => { if (el.dataset.f === 'method') { stateOf(labOf(el)).req.method = el.value; refresh(el); } };
/** Does the exchange satisfy the task? */
export function apiTaskOk(x, req, resp) { const e = x.expect || {}; const u = decodeURIComponent(String(req.url).replace(/^https?:\/\/[^/]+/, '')); return (!e.method || e.method === req.method) && (!e.path || new RegExp(e.path).test(u)) && (!e.also || e.also.every((p) => new RegExp(p).test(u))) && (!e.status || e.status === resp.status) && (!e.checks || e.checks.every((c) => runCheck(resp.body, c))); }
// the start headers of a lab are written as an object in the lab file and shown as one line each
function headLines(h) { return h && typeof h === 'object' ? Object.entries(h).map(([k, v]) => `${k}: ${v}`).join('\n') : h || ''; }
ACT['lab-send'] = (el) => { const lab = labOf(el), st = stateOf(lab), x = lab.spec.tasks[st.i]; st.srv = st.srv || newApi(); const q = { ...st.req, headers: parseHeaders(st.req.headers) }; if (q.method === 'GET') q.body = ''; st.resp = sendApi(lab.spec.server, st.srv, q); if (x && apiTaskOk(x, st.req, st.resp)) return advance(el, lab, st, x.good); st.msg = x ? { ok: false, text: st.resp.status >= 400 ? t('lab.api_err', { s: st.resp.status }) : t('lab.api_not') } : null; refresh(el); };

// ───────── terminal ─────────
function vTerm(lab, st) { st.term = st.term || newTerm(lab); const T = st.term; st.i = T.i; return html`<div class="labgrid wide"><div>${msgBox(st.msg)}${tasks(lab, st, T.i)}</div><div class="term"><div class="term-bar">${lab.spec.host || 'training-server'} — ${t('lab.sim_terminal')}</div><div class="term-log" role="log" aria-live="polite" tabindex="0">${lab.spec.banner ? html`<pre>${lab.spec.banner}</pre>` : ''}${T.log.map((l) => html`<div><span class="ps">${lab.spec.user || 'admin'}:~$</span> ${l.cmd}</div>${l.out ? html`<pre class="${l.kind}">${l.out}</pre>` : ''}`)}</div><form class="term-in" data-form="lab-term"><label class="sr" for="tm-${lab.id}">${t('lab.command')}</label><span class="ps" aria-hidden="true">$</span><input id="tm-${lab.id}" name="line" data-f="line" data-in="lab-text" value="${st.line || ''}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn sm">⏎</button></form></div></div>`; }
FORM['lab-term'] = (f, d) => { const lab = labOf(f), st = stateOf(lab); const x = lab.spec.tasks[st.term.i], r = termRun(lab, st.term, d.get('line')); st.line = ''; if (r.kind === 'ok') { st.hint = st.sol = false; st.msg = x && x.good ? { ok: true, text: x.good } : null; } else if (r.kind === 'bad') st.msg = null; refresh(f, 'line'); if (r.done) finish(lab, st, taskScore(st, lab.spec.tasks.length)).then(() => { const h = document.querySelector(`.lab-host[data-lab="${CSS.escape(lab.id)}"]`); if (h) paint(h); }); };

// ───────── spreadsheet ─────────
const SH_ERR = { '#DIV/0!': 'div', '#NAME?': 'name', '#VALUE!': 'value', '#CIRC!': 'circ' }, shErr = (e) => t('lab.sh_e_' + (SH_ERR[e] || 'other'));
const commit = (sh) => { if (sh.draft != null) { sh.cells[sh.sel] = typed(sh.draft); sh.draft = null; } };
function vGrid(lab, st) {
  const sp = lab.spec, x = sp.tasks[st.i], sh = st.sh || (st.sh = newSheet(sp)); if (!sh.sel) sh.sel = x ? expand(x.cell)[0] : 'A1'; const goal = new Set(x ? expand(x.cell) : []), c0 = sh.cells[sh.sel], inBar = sh.draft != null ? sh.draft : typeof c0 === 'number' ? showNum(c0, null, lang()) : c0 ?? '';
  const cell = (c, r) => { const ref = refOf(c, r), d = display(sh, ref, lang()), v = sh.cells[ref]; return html`<td><button type="button" class="shc ${typeof v === 'number' || (typeof v === 'string' && v[0] === '=') ? 'n' : ''} ${ref === sh.sel ? 'on' : ''} ${goal.has(ref) ? 'goal' : ''} ${d.e ? 'er' : ''}" data-act="sh-cell" data-r="${ref}" data-f="c-${ref}" aria-label="${ref}: ${d.t || t('lab.sh_blank')}" ${ref === sh.sel ? raw('aria-current="true"') : ''}>${d.t}</button></td>`; };
  return html`<div class="labgrid sheet"><div>${tasks(lab, st)}<p class="small muted">${t('lab.sh_note')}</p></div><div><form class="shbar" data-form="sh-set"><b aria-hidden="true">${sh.sel}</b><label class="sr" for="fx-${lab.id}">${t('lab.sh_bar', { c: sh.sel })}</label><input id="fx-${lab.id}" class="mono" type="text" data-in="sh-in" data-f="fx" value="${inBar}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn sm">⏎ ${t('lab.sh_set')}</button></form>
  <div class="row" style="margin:6px 0;gap:6px"><button class="btn sm ghost" data-act="sh-fill">⬇ ${t('lab.sh_fill')}</button><button class="btn sm ghost" data-act="sh-pct">% ${t('lab.sh_pct')}</button></div>
  <div class="tw"><table class="shgrid"><thead><tr><th></th>${Array.from({ length: sp.cols }, (_, c) => html`<th scope="col">${colName(c)}</th>`)}</tr></thead><tbody>${Array.from({ length: sp.rows }, (_, i) => html`<tr><th scope="row">${i + 1}</th>${Array.from({ length: sp.cols }, (_, c) => cell(c, i + 1))}</tr>`)}</tbody></table></div>${msgBox(st.msg)}${x ? html`<button class="btn" data-act="sh-check">✔ ${t('lab.check')}</button>` : ''}</div></div>`;
}
INPUT['sh-in'] = (el) => { stateOf(labOf(el)).sh.draft = el.value; };
FORM['sh-set'] = (f) => { const st = stateOf(labOf(f)); commit(st.sh); st.msg = null; refresh(f, 'fx'); };
// while a formula waits for a value, a click on a cell writes its name into the formula, as in every spreadsheet
ACT['sh-cell'] = (el) => { const st = stateOf(labOf(el)), sh = st.sh, r = el.dataset.r; if (sh.draft != null && sh.draft[0] === '=' && /[=(,;:+\-*/^<>&]\s*$/.test(sh.draft) && r !== sh.sel) { sh.draft += r; return refresh(el, 'fx'); } commit(sh); sh.sel = r; refresh(el, 'c-' + r); };
ACT['sh-fill'] = (el) => { const st = stateOf(labOf(el)); commit(st.sh); fillDown(st.sh, st.sh.sel); st.msg = null; refresh(el); };
ACT['sh-pct'] = (el) => { const st = stateOf(labOf(el)), sh = st.sh; commit(sh); sh.fmt[sh.sel] = /%$/.test(sh.fmt[sh.sel] || '') ? '' : '0%'; refresh(el); };
ACT['sh-check'] = (el) => { const lab = labOf(el), st = stateOf(lab), x = lab.spec.tasks[st.i]; if (!x) return; commit(st.sh); const r = checkSheet(lab.spec, st.sh, x); if (!r.ok) { st.msg = { ok: false, text: r.code === 'error' ? t('lab.sh_error', { c: r.at, e: r.error, why: shErr(r.error) }) : t('lab.sh_' + r.code, { c: r.at }) }; return refresh(el); } const nx = lab.spec.tasks[st.i + 1]; if (nx) st.sh.sel = expand(nx.cell)[0]; advance(el, lab, st, x.good); };
document.addEventListener('keydown', (e) => { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key], b = d && e.target.closest && e.target.closest('[data-act="sh-cell"]'); if (!b) return; const td = b.parentElement, row = td.parentElement, i = [...row.children].indexOf(td) + d[0], tr = d[1] < 0 ? row.previousElementSibling : d[1] > 0 ? row.nextElementSibling : row, to = tr && tr.children[i] && tr.children[i].querySelector('button'); if (to) { e.preventDefault(); ACT['sh-cell'](to); } });

// ───────── scenario ─────────
function vScen(lab, st) {
  st.sc = st.sc || newScenario(lab); const s = st.sc, n = lab.spec.nodes[s.at], last = s.path[s.path.length - 1];
  return html`${last ? html`<div class="fb ${last.ok ? 'ok' : 'bad'}" role="status">${last.ok ? '✅ ' : '⚠️ '}${last.fb}</div>` : ''}<div class="scen">${md(n.text)}${s.end ? html`<div class="fb ${scenarioPassed(s) ? 'ok' : 'bad'}"><b>${scenarioPassed(s) ? '🎉 ' + t('lab.scen_good') : t('lab.scen_bad')}</b> ${t('lab.scen_score', { n: scenarioScore(s) })}</div>${lab.debrief ? md(lab.debrief) : ''}<details class="more"><summary>${t('lab.scen_path')}</summary><ol class="small">${s.path.map((p) => html`<li>${p.ok ? '✅' : '⚠️'} ${p.t} — <span class="muted">${p.fb}</span></li>`)}</ol></details><button class="btn" data-act="lab-scen-reset">⟲ ${t('lab.again')}</button>` : html`<div role="group" aria-label="${t('lab.choose')}">${n.options.map((o, i) => html`<button class="opt" data-act="lab-choose" data-i="${i}">${o.t}</button>`)}</div>`}</div>`;
}
ACT['lab-choose'] = (el) => { const lab = labOf(el), st = stateOf(lab); choose(lab, st.sc, +el.dataset.i); const h = host(el); refresh(el); if (scenarioPassed(st.sc)) finish(lab, st, scenarioScore(st.sc)).then(() => paint(h)); };
ACT['lab-scen-reset'] = (el) => { stateOf(labOf(el)).sc = null; refresh(el); };

// ───────── worksheet ─────────
const wkey = (lab) => `dlp-sheet:${S.user ? S.user.id : 'guest'}:${lab.id}`;
function vSheet(lab, st) { st.ws = st.ws || lsGet(wkey(lab)) || { v: {}, c: {} }; const w = st.ws, z = sheetState(lab, w); return html`<p class="small muted">${t('lab.sheet_note')}</p>${lab.spec.sections.map((s, i) => { const n = wordCount(w.v[s.id]), need = s.min || 15; return html`<div class="ws"><label for="ws-${lab.id}-${s.id}">${i + 1}. ${s.title}</label><div class="small">${md(s.prompt)}</div><textarea id="ws-${lab.id}-${s.id}" data-in="lab-ws" data-id="${s.id}" data-f="ws-${s.id}" rows="4">${w.v[s.id] || ''}</textarea><div class="small muted" data-n="${s.id}">${n >= need ? '✔ ' : ''}${t('lab.words', { n, m: need })}</div>${s.example ? html`<details class="more"><summary>${t('lab.example')}</summary>${md(s.example)}</details>` : ''}</div>`; })}<h4>${t('lab.self_review')}</h4><div class="checks">${lab.spec.checklist.map((c, i) => html`<label><input type="checkbox" data-chg="lab-ck" data-i="${i}" ${w.c[i] ? 'checked' : ''}> ${c}</label>`)}</div>${msgBox(st.msg)}<div class="row"><button class="btn" data-act="lab-ws-done">✔ ${t('lab.finish')}</button><button class="btn ghost" data-act="lab-ws-dl">⬇ ${t('lab.download_doc')}</button></div><p class="small muted">${t('lab.sheet_state', { a: lab.spec.sections.length - z.missing.length, b: lab.spec.sections.length })}</p>`; }
INPUT['lab-ws'] = (el) => { const lab = labOf(el), st = stateOf(lab), s = lab.spec.sections.find((x) => x.id === el.dataset.id); st.ws.v[s.id] = el.value; lsSet(wkey(lab), st.ws); const n = wordCount(el.value), need = s.min || 15, o = host(el).querySelector(`[data-n="${s.id}"]`); if (o) o.textContent = (n >= need ? '✔ ' : '') + t('lab.words', { n, m: need }); };
CHG['lab-ck'] = (el) => { const lab = labOf(el), st = stateOf(lab); st.ws.c[el.dataset.i] = el.checked; lsSet(wkey(lab), st.ws); };
ACT['lab-ws-done'] = (el) => { const lab = labOf(el), st = stateOf(lab), z = sheetState(lab, st.ws), h = host(el); if (!z.done) { st.msg = { ok: false, text: t('lab.sheet_missing'), list: [...z.missing.map((m) => lab.spec.sections.find((s) => s.id === m).title), ...(z.ticks < lab.spec.checklist.length ? [t('lab.sheet_ticks', { a: z.ticks, b: lab.spec.checklist.length })] : [])] }; return refresh(el); } st.msg = { ok: true, text: t('lab.sheet_ok') }; finish(lab, st, 100).then(() => paint(h)); };
ACT['lab-ws-dl'] = (el) => { const lab = labOf(el), st = stateOf(lab), text = sheetText(lab, st.ws, S.user ? S.user.name : ''); const doc = `<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(lab.title)}</title><style>body{font-family:Arial;font-size:11pt}h1,h2{color:#0F4D26}</style></head><body>${mdToHtml(text.replace(/^# (.*)$/m, '### $1').replace(/^## /gm, '#### '))}</body></html>`; download(`${lab.id}.doc`, '\ufeff' + doc, 'application/msword'); };

// ───────── local environment and simulator ─────────
function vLocal(lab, st) { return html`${md(lab.spec.md)}<div class="card tint"><label class="row" style="margin:0"><input type="checkbox" data-chg="lab-local" ${st.done ? 'checked' : ''} style="width:20px;height:20px"> ${t('lab.local_done')}</label><p class="small muted" style="margin:.4em 0 0">${t('lab.local_note')}</p></div>`; }
CHG['lab-local'] = (el) => { const lab = labOf(el), st = stateOf(lab), h = host(el); if (el.checked) finish(lab, st, 100).then(() => markDone(h)); };
const vSim = (lab) => simHost(lab.spec.sim, 'guided');
document.addEventListener('sim:done', (e) => { const h = e.detail.host.closest('.lab-host'); if (!h) return; const lab = labAt(h), r = e.detail.result; if (e.detail.mode === 'check' ? r.passed : true) finish(lab, stateOf(lab), e.detail.mode === 'check' ? Math.max(60, 100 - r.errors * 10) : 70).then(() => markDone(h)); });

document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && e.target.closest && e.target.closest('.lab-host')) { const b = host(e.target).querySelector('[data-act="lab-run"],[data-act="plab-check"],[data-act="lab-send"],[data-act="sh-check"]'); if (b) { e.preventDefault(); ACT[b.dataset.act](b); } } });
document.addEventListener('dlp:rendered', async () => { const H = document.querySelectorAll('.lab-host:not([data-painted])'); if (!H.length) return; await loadLabs(); H.forEach((h) => { if (!h.dataset.painted) paint(h); }); });
export const labState = (id) => ST[id] || null;
