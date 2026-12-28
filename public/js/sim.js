// Simulator engine: runs the tool simulations in three modes.
//  • guided   — practice with the next target highlighted, a hint and "Show me"; harmful actions are explained and undone.
//  • check    — skills check: no hints, errors counted, a harmful (critical) action fails the check; result is recorded.
//  • demo     — scripted playback used by the video player (see timeline/stateAt) and by "Show me".
// The headless part (newRun/act/timeline) has no DOM access so unit tests can run every simulation end to end.
import { html, raw, str, $, toast } from './ui.js';
import { t, L } from './i18n.js';
import { SIMS, simById } from './sims.js';

// ───────── headless core ─────────
const clone = (o) => JSON.parse(JSON.stringify(o));
/** A text that is typed in a demonstration may have two languages: T('…', '…'). */
export const plain = (v) => (v && typeof v === 'object' && v.en !== undefined ? L(v) : v);
export const kindOf = (k) => (/^f:/.test(k) ? 'type' : /^s:/.test(k) ? 'select' : /^[cr]:/.test(k) ? 'check' : 'click');
export function newRun(def, mode = 'guided') { const r = { def, mode, s: def.init(), i: 0, errors: 0, errs: [], harm: null, msg: null, done: false, started: Date.now(), prev: null }; advance(r); return r; }
export function advance(run) { const st = run.def.steps; while (run.i < st.length && st[run.i].done(run.s)) run.i++; run.done = run.i >= st.length; return run; }
/** Apply one learner action. Handlers may return {err}, {harm}, {ok}, {info} (bilingual texts) and {render:true}. */
export function act(run, k, v) {
  v = plain(v);
  if (run.done || (run.harm && run.mode === 'check')) return { ignored: true };
  const h = run.def.on && run.def.on[k];
  if (!h && !/^[fscr]:/.test(k)) return { ignored: true };
  const before = clone(run.s);
  let r = {};
  if (h) r = h(run.s, v, run) || {};
  else run.s.f[k.slice(2)] = k[0] === 'c' ? !!v : v; // generic field / select / checkbox / radio
  if (r.harm) {
    run.errors++; run.errs.push(r.harm); run.msg = { kind: 'harm', text: r.harm };
    if (run.mode === 'check') run.harm = r.harm; else { run.prev = null; run.s = before; } // practice: explain and undo
  } else if (r.err) { run.errors++; run.errs.push(r.err); run.msg = { kind: 'err', text: r.err }; }
  else if (r.ok || r.info) run.msg = { kind: r.ok ? 'ok' : 'info', text: r.ok || r.info };
  else if (kindOf(k) === 'click') run.msg = null;
  advance(run);
  return r;
}
export const maxErrors = (def) => (def.maxErrors == null ? 3 : def.maxErrors);
export const resultOf = (run) => ({ sim: run.def.id, passed: run.done && !run.harm && run.errors <= maxErrors(run.def), errors: run.errors, seconds: Math.round((Date.now() - run.started) / 1000) });

// ───────── scripted timeline (videos, "Show me") ─────────
export const TIMING = { title: 3.2, lead: 1.5, move: 0.75, press: 0.22, char: 0.055, gap: 0.45, hold: 1.7, outro: 5 };
export function timeline(def) {
  const tm = TIMING; let t = tm.title; const acts = [], caps = [{ t0: 0, t1: tm.title, text: def.title, title: true }];
  def.steps.forEach((st, si) => {
    const c0 = t; t += tm.lead;
    (st.vdemo || st.demo || []).forEach(([k, v0, pause]) => { const v = plain(v0); // vdemo: a longer path shown only in the video (e.g. an alert); pause: extra seconds to read the result
      const kind = kindOf(k), t0 = t, tc = t0 + tm.move, tt = kind === 'type' ? Math.max(0.35, String(v).length * tm.char) : kind === 'select' ? 0.5 : 0;
      acts.push({ k, v, kind, step: si, t0, tc, t1: tc + tm.press + tt }); t = tc + tm.press + tt + tm.gap + (pause || 0);
    });
    t += st.hold || tm.hold; caps.push({ t0: c0, t1: t, text: st.say || st.hint || st.task, step: si });
  });
  caps.push({ t0: t, t1: t + tm.outro, text: def.debrief, outro: true }); t += tm.outro;
  return { acts, caps, dur: Math.round(t * 100) / 100 };
}
/** Run state after every scripted action applied before time t (incremental when moving forward). */
export function stateAt(def, tl, t, cache) {
  const n = tl.acts.filter((a) => a.t1 <= t).length;
  if (!cache.run || cache.n > n) { cache.run = newRun(def, 'demo'); cache.n = 0; }
  while (cache.n < n) { const a = tl.acts[cache.n]; act(cache.run, a.k, a.v); cache.n++; }
  return cache.run;
}

// ───────── interactive UI ─────────
const RUNS = {}; let caret = null; // host key -> run (survives page re-renders); place of the cursor in the field in use
/** The screen without the text inside its fields. If typing changes anything else (a result list, a new question), the screen is drawn again. */
const look = (r) => { const o = { mode: r.mode }; return (str(r.def.view(r.s, o)) + (r.def.aside ? str(r.def.aside(r.s, o)) : '')).replace(/ value="[^"]*"/g, '').replace(/(<textarea[^>]*>)[^<]*/g, '$1'); };
let hooksRef = null, apiRef = null;
export function bindSim({ ACT, INPUT, CHG, hooks, api }) {
  hooksRef = hooks; apiRef = api;
  const host = (el) => el.closest('.sim-host');
  const run = (el) => { const h = host(el); return h && RUNS[h.dataset.key]; };
  ACT.sim = (el) => { const r = run(el); if (!r) return; const res = act(r, el.dataset.k, el.dataset.v); after(host(el), r, res); };
  INPUT.sim = (el) => { const r = run(el); if (!r || !/^f:/.test(el.dataset.k)) return; const i0 = r.i, seen = look(r); caret = el.selectionStart; const res = act(r, el.dataset.k, el.value); if (res.render || res.err || res.harm || look(r) !== seen) after(host(el), r, res, el.dataset.k); else if (r.i !== i0 || r.done) after(host(el), r, res, el.dataset.k, true); };
  CHG.sim = (el) => { const r = run(el); if (!r) return; const k = el.dataset.k; if (/^f:/.test(k)) return; const res = act(r, k, k[0] === 'c' ? el.checked : el.value); after(host(el), r, res); };
  ACT['sim-restart'] = (el) => { const h = host(el); RUNS[h.dataset.key] = newRun(simById(h.dataset.sim), h.dataset.mode); paint(h); };
  ACT['sim-mode'] = (el) => { const h = host(el); h.dataset.mode = el.dataset.mode; h.dataset.key = h.dataset.sim + ':' + el.dataset.mode; if (!RUNS[h.dataset.key] || RUNS[h.dataset.key].done || RUNS[h.dataset.key].harm) RUNS[h.dataset.key] = newRun(simById(h.dataset.sim), el.dataset.mode); paint(h); };
  ACT['sim-show'] = async (el) => { // perform the current step for the learner, slowly, so they can see where things are
    const h = host(el), r = RUNS[h.dataset.key]; if (!r || r.done) return; const st = r.def.steps[r.i]; el.disabled = true;
    for (const [k, v] of st.demo || []) { const tg = findTarget(h.querySelector('.sim-dev'), k, v); if (tg) { tg.classList.add('s-press'); await wait(650); } act(r, k, v); paint(h); await wait(250); }
    if (r.done) after(h, r, {});
  };
  document.addEventListener('dlp:rendered', () => document.querySelectorAll('.sim-host').forEach((h) => { if (!h.dataset.painted) paint(h); }));
}
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
/** Placeholder for a simulator; mounted after the page renders. mode: guided | check. */
export const simHost = (id, mode = 'guided', { compact = false } = {}) => raw(`<div class="sim-host${compact ? ' compact' : ''}" dir="ltr" data-sim="${id}" data-mode="${mode}" data-key="${id}:${mode}"></div>`);
export function findTarget(root, k, v) {
  if (!root) return null; const ek = CSS.escape(k);
  if (v !== undefined && v !== null) { const ev = CSS.escape(String(v)); const el = root.querySelector(`[data-k="${ek}"][data-v="${ev}"]`) || root.querySelector(`input[type=radio][data-k="${ek}"][value="${ev}"]`); if (el) return el; }
  return root.querySelector(`[data-k="${ek}"]`);
}
function after(h, r, res, focusKey, coachOnly) {
  if (!h) return;
  if (coachOnly) { paintCoach(h, r); highlight(h, r); }
  else paint(h, focusKey);
  if (r.mode === 'check' && (r.done || r.harm) && !r.reported) { r.reported = true; report(h, r); }
  if (r.done && !r.announced) { r.announced = true; document.dispatchEvent(new CustomEvent('sim:done', { detail: { host: h, result: resultOf(r), mode: r.mode } })); } // academy labs listen for this
}
async function report(h, r) {
  const res = resultOf(r), def = r.def; r.result = res;
  if (!apiRef || !def.module) return;
  const x = await apiRef.call('POST', '/api/progress', { course: def.module, skill: res });
  if (x.status === 200 && x.body.certificates && x.body.certificates.length) toast('🎓 ' + t('sim.cert_new'));
  if (hooksRef && (x.status === 200 || x.status === 202)) await hooksRef.refreshMe();
}
function paint(h, focusKey) {
  const def = simById(h.dataset.sim); if (!def) { h.innerHTML = '<p class="err">Unknown simulator</p>'; return; }
  const key = h.dataset.key; const r = RUNS[key] || (RUNS[key] = newRun(def, h.dataset.mode));
  h.dataset.painted = '1';
  h.innerHTML = str(html`<div class="sim-coach" aria-live="polite"></div><div class="sim-wrap ${def.device}"><div class="sim-dev">${def.view(r.s, { mode: r.mode })}</div>${def.aside ? html`<aside class="sim-aside">${def.aside(r.s, { mode: r.mode })}</aside>` : ''}</div>`);
  paintCoach(h, r); highlight(h, r);
  if (focusKey) { const el = h.querySelector(`[data-k="${CSS.escape(focusKey)}"]`); if (el) { el.focus(); if (el.setSelectionRange && /^(text|search|textarea|tel)$/.test(el.type)) { const n = Math.min(el.value.length, caret ?? el.value.length); el.setSelectionRange(n, n); } } }
}
const fmtS = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function paintCoach(h, r) {
  const c = h.querySelector('.sim-coach'); if (!c) return; const def = r.def, st = def.steps[r.i], n = def.steps.length, guided = r.mode === 'guided';
  const modeBtns = html`<div class="seg" role="group" aria-label="${t('sim.mode')}"><button class="${guided ? 'on' : ''}" data-act="sim-mode" data-mode="guided" aria-pressed="${String(guided)}">🎯 ${t('sim.guided')}</button><button class="${!guided ? 'on' : ''}" data-act="sim-mode" data-mode="check" aria-pressed="${String(!guided)}">✅ ${t('sim.check')}</button></div>`;
  const msg = r.msg ? html`<div class="fb ${r.msg.kind === 'ok' || r.msg.kind === 'info' ? 'ok' : 'bad'}">${r.msg.kind === 'harm' ? html`<b>⛔ ${t('sim.harm')}</b> ` : r.msg.kind === 'err' ? '⚠️ ' : '✅ '}${L(r.msg.text)}${r.msg.kind === 'harm' && guided ? html`<br><span class="small">${t('sim.undone')}</span>` : ''}</div>` : '';
  let body;
  if (r.mode === 'check' && r.harm) body = html`<div class="fb bad"><b>⛔ ${t('sim.failed_harm')}</b><br>${L(r.harm)}</div><p class="small">${t('sim.retry_note')}</p><div class="row"><button class="btn" data-act="sim-restart">⟲ ${t('sim.retry')}</button><button class="btn ghost" data-act="sim-mode" data-mode="guided">🎯 ${t('sim.practise_first')}</button></div>`;
  else if (r.done) { const res = resultOf(r); body = html`<div class="fb ${res.passed || guided ? 'ok' : 'bad'}"><b>${guided ? '🎉 ' + t('sim.done_guided') : res.passed ? '🏅 ' + t('sim.passed') : '⚠️ ' + t('sim.too_many', { n: res.errors, m: maxErrors(def) })}</b>${!guided ? html`<br><span class="small">${t('sim.stats', { e: res.errors, s: fmtS(res.seconds) })}</span>` : ''}</div><div class="key"><b>📝 ${t('sim.debrief')}</b><p class="small">${L(def.debrief)}</p>${r.errs.length ? html`<p class="small"><b>${t('sim.your_errors')}</b></p><ul class="small">${[...new Set(r.errs.map(L))].map((e) => html`<li>${e}</li>`)}</ul>` : ''}</div><div class="row">${guided ? html`<button class="btn" data-act="sim-mode" data-mode="check">✅ ${t('sim.take_check')}</button>` : ''}<button class="btn ghost" data-act="sim-restart">⟲ ${t('sim.again')}</button></div>`; }
  else body = html`<div class="row between" style="align-items:flex-start"><div style="flex:1;min-width:220px"><div class="small muted">${t('sim.step', { i: r.i + 1, n })}${r.mode === 'check' ? html` · ${t('sim.errors', { e: r.errors, m: maxErrors(def) })}` : ''}</div><p style="margin:.2em 0"><b>${L(st.task)}</b></p>${guided ? html`<p class="small muted" style="margin:0">💡 ${L(st.hint)}</p>` : ''}</div><div class="row" style="gap:6px">${guided ? html`<button class="btn sm" data-act="sim-show">👆 ${t('sim.show')}</button>` : ''}<button class="btn sm ghost" data-act="sim-restart" title="${t('sim.restart')}">⟲</button></div></div>${msg}<div class="bar" style="margin-top:6px"><i style="width:${(r.i / n) * 100}%"></i></div>`;
  c.innerHTML = str(html`<div class="row between" style="margin-bottom:6px"><b>${def.icon || '🧪'} ${L(def.title)}</b>${modeBtns}</div>${r.i === 0 && !r.done && !r.harm && !r.msg ? html`<p class="small" style="margin:0 0 6px">📋 ${L(def.intro)}</p>` : ''}${body}`);
}
function highlight(h, r) {
  h.querySelectorAll('.s-hl').forEach((e) => e.classList.remove('s-hl'));
  if (r.mode !== 'guided' || r.done) return; const st = r.def.steps[r.i]; const [k, v] = st.at || (st.demo || [])[0] || [];
  if (!k) return; const el = findTarget(h.querySelector('.sim-dev'), k, v); if (!el) return;
  const box = el.closest('.s-radio,.s-chk,.s-f') || el; box.classList.add('s-hl');
}

// ───────── catalogue helpers ─────────
export const simsFor = (tool) => SIMS.filter((s) => s.tool === tool);
export { SIMS, simById };
