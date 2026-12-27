// Authoring: bilingual course editor, Draft → Review → Publish workflow, sharing, continental library.
import { html, fmtDate, toast, download, $ } from './ui.js';
import { t, L } from './i18n.js';
import { api } from './api.js';
import { S, ACT, FORM, INPUT, CHG, hooks, go } from './state.js';
import { dlg, closeDlg } from './admin.js';

const errText = (c) => (t('err.' + c) !== 'err.' + c ? t('err.' + c) : t('err.generic'));
const A = { c: null, problems: [], dirty: false, tab: 'mine' };
const CHECKS = ['competency', 'accuracy', 'accessibility', 'branding'];
const setPath = (o, p, v) => { const k = p.replace(/\[(\d+)\]/g, '.$1').split('.'); let x = o; k.slice(0, -1).forEach((a) => { x = x[a]; }); x[k.at(-1)] = v; };

const stChip = (c) => html`<span class="chip ${c.status === 'published' ? 'green' : c.status === 'draft' ? 'grey' : 'gold'}">${t('wf.' + c.status)}</span>${c.visibility && c.status === 'published' ? html` <span class="chip">${t('vis.' + c.visibility)}</span>` : ''}${c.continental === 'submitted' ? html` <span class="chip gold">${t('vis.submitted')}</span>` : ''}${c.continental === 'returned' ? html` <span class="chip maroon">${t('vis.returned')}</span>` : ''}`;

export async function list() {
  const r = await api.call('GET', '/api/authoring/courses'); if (r.status !== 200) return html`<div class="card"><p class="err">${errText(r.body.error)}</p></div>`;
  const sup = S.user.role === 'super_admin', cs = r.body.courses; S.authTenants = r.body.tenants;
  const pendingC = sup ? cs.filter((c) => c.continental === 'submitted') : [], inRev = cs.filter((c) => c.status === 'in_review' && c.tenant === S.user.tenant && S.user.role === 'ms_admin');
  const card = (c) => html`<div class="card"><div class="row between"><b>${L(c.title) || t('author.untitled')}</b>${stChip(c)}</div><p class="small muted">${c.tenantName} · v${c.version} · ${c.lessons} ${t('author.lessons')} · ${c.quiz} ${t('author.questions')} · ${c.ceu} CEU</p><div class="row"><a class="btn sm" href="#/author/${c.id}">${c.status === 'draft' && S.user.role !== 'super_admin' ? t('common.edit') : t('author.open')}</a></div></div>`;
  return html`<div class="row between"><h1>${t('nav.author')}</h1>${sup ? '' : html`<div class="row"><button class="btn" data-act="au-new">＋ ${t('author.new')}</button><button class="btn ghost" data-act="au-adapt">⧉ ${t('author.adapt')}</button></div>`}</div><p class="muted">${t('author.intro')}</p>
  ${pendingC.length ? html`<div class="card tint"><h3>⏳ ${t('author.continental_queue')} (${pendingC.length})</h3>${pendingC.map((c) => html`<div class="rowline"><span class="grow"><b>${L(c.title)}</b><br><span class="small muted">${c.tenantName}</span></span><a class="btn sm" href="#/author/${c.id}">${t('author.review')}</a></div>`)}</div>` : ''}
  ${inRev.length ? html`<div class="card tint" style="margin-top:12px"><h3>⏳ ${t('author.review_queue')} (${inRev.length})</h3>${inRev.map((c) => html`<div class="rowline"><span class="grow"><b>${L(c.title)}</b></span><a class="btn sm" href="#/author/${c.id}">${t('author.review')}</a></div>`)}</div>` : ''}
  <div class="grid g2" style="margin-top:14px">${cs.map(card)}${!cs.length ? html`<div class="card"><p>${t('author.empty')}</p></div>` : ''}</div>`;
}
ACT['au-new'] = () => dlg(html`<div><h2>${t('author.new')}</h2><form data-form="au-new"><label for="at">${t('author.title_en')}</label><input id="at" name="title_en" required maxlength="120"><label for="af">${t('author.title_fr')}</label><input id="af" name="title_fr" maxlength="120"><div class="row" style="margin-top:14px"><button class="btn">${t('common.save')}</button><button class="btn ghost" type="button" data-act="au-close">${t('common.cancel')}</button></div></form></div>`);
ACT['au-close'] = closeDlg;
FORM['au-new'] = async (f, d) => { const r = await api.call('POST', '/api/authoring/courses', { title: { en: d.get('title_en'), fr: d.get('title_fr') } }); if (r.status !== 201) return toast(errText(r.body.error), 'bad'); ACT['au-close'](); go('/author/' + r.body.course.id); };
ACT['au-adapt'] = async () => {
  const r = await api.call('GET', '/api/courses'); const all = [...r.body.starter, ...r.body.library];
  dlg(html`<div><h2>${t('author.adapt')}</h2><p class="small">${t('author.adapt_help')}</p><form data-form="au-adapt"><select class="f" name="from" aria-label="${t('author.adapt')}">${all.map((c) => html`<option value="${c.id}">${c.n ? c.n + '. ' : ''}${L(c.title)}</option>`)}</select><div class="row" style="margin-top:14px"><button class="btn">${t('author.adapt')}</button><button class="btn ghost" type="button" data-act="au-close">${t('common.cancel')}</button></div></form></div>`);
};
FORM['au-adapt'] = async (f, d) => { const r = await api.call('POST', '/api/authoring/courses', { from: d.get('from') }); if (r.status !== 201) return toast(errText(r.body.error), 'bad'); ACT['au-close'](); go('/author/' + r.body.course.id); };

// ───────── editor / detail ─────────
const bi = (path, label, v, { area = false, rows = 4 } = {}) => html`<div class="grid g2"><div><label>${label} · EN</label>${area ? html`<textarea data-in="au" data-path="${path}.en" rows="${rows}">${v.en || ''}</textarea>` : html`<input data-in="au" data-path="${path}.en" value="${v.en || ''}">`}</div><div><label>${label} · FR</label>${area ? html`<textarea data-in="au" data-path="${path}.fr" rows="${rows}">${v.fr || ''}</textarea>` : html`<input data-in="au" data-path="${path}.fr" value="${v.fr || ''}">`}</div></div>`;
INPUT.au = (el) => { if (!A.c) return; setPath(A.c, el.dataset.path, el.type === 'number' ? el.value : el.value); A.dirty = true; };

export async function detail(id) {
  if (!A.c || A.c.id !== id || !A.dirty) { const r = await api.call('GET', '/api/authoring/courses/' + id); if (r.status !== 200) return html`<div class="card"><p class="err">${errText(r.body.error)}</p><a class="btn" href="#/author">←</a></div>`; A.c = r.body.course; A.problems = r.body.problems; A.dirty = false; }
  if (!S.authTenants) { const l = await api.call('GET', '/api/authoring/courses'); S.authTenants = (l.body && l.body.tenants) || []; }
  const c = A.c, u = S.user, own = c.tenant === u.tenant, editable = c.status === 'draft' && own && (u.role === 'ms_admin' || (u.role === 'trainer' && c.owner === u.id));
  const rev = u.role === 'ms_admin' && own && c.status === 'in_review', fourEyes = c.owner === u.id;
  return html`<div class="row between"><div><a href="#/author" class="small">← ${t('nav.author')}</a><h1>${L(c.title) || t('author.untitled')} ${stChip(c)}</h1></div><div class="row"><button class="btn ghost" data-act="au-preview">👁 ${t('author.preview')}</button><button class="btn ghost" data-act="au-scorm">🧩 SCORM</button></div></div>
  ${A.problems.length && editable ? html`<div class="banner" role="alert"><b>${t('author.problems')}</b>: ${A.problems.join(' · ')}</div>` : ''}
  ${editable ? editor(c) : html`<div class="card"><p class="small muted">${c.tenantName} · v${c.version} · ${c.minutes} min · ${c.ceu} CEU</p><p>${L(c.summary)}</p><p class="small">${c.lessons.length} ${t('author.lessons')} · ${c.quiz.length} ${t('author.questions')}</p>${c.status !== 'draft' ? html`<p class="small muted">${t('author.locked')}</p>` : ''}</div>`}
  ${workflow(c, { own, rev, fourEyes })}
  <h2 style="margin-top:20px">${t('author.history')}</h2><div class="card">${(c.history || []).slice().reverse().map((h) => html`<div class="rowline"><span class="chip">${h.action}</span><span class="grow small">${h.byName}${h.notes ? ' — ' + h.notes : ''}${h.with ? ' → ' + h.with.join(', ') : ''}</span><span class="small muted">${fmtDate(h.at)}</span></div>`)}</div>`;
}
function editor(c) {
  return html`<div class="card"><h3>${t('author.basics')}</h3>${bi('title', t('author.title'), c.title)}${bi('summary', t('author.summary'), c.summary, { area: true, rows: 2 })}<div class="grid g3"><div><label>${t('author.minutes')}</label><input type="number" min="5" max="600" data-in="au" data-path="minutes" value="${c.minutes}"></div><div><label>CEU</label><input type="number" min="0" max="10" step="0.25" data-in="au" data-path="ceu" value="${c.ceu}"><p class="hint">${t('author.ceu_note')}</p></div></div></div>
  <h2 style="margin-top:18px">${t('author.lessons')}</h2>${c.lessons.map((l, i) => html`<div class="card" style="margin-bottom:10px"><div class="row between"><b>${t('author.lesson')} ${i + 1}</b><button class="btn sm ghost" data-act="au-del" data-k="lessons" data-i="${i}" aria-label="${t('common.delete')}">🗑</button></div>${bi(`lessons[${i}].title`, t('author.title'), l.title)}${bi(`lessons[${i}].body`, t('author.body'), l.body, { area: true, rows: 7 })}<p class="hint">${t('author.md_hint')}</p></div>`)}<button class="btn ghost" data-act="au-add" data-k="lessons">＋ ${t('author.add_lesson')}</button>
  <h2 style="margin-top:18px">${t('author.quiz')}</h2><p class="muted small">${t('author.quiz_help')}</p>${c.quiz.map((q, i) => html`<div class="card" style="margin-bottom:10px"><div class="row between"><b>${t('author.question')} ${i + 1}</b><button class="btn sm ghost" data-act="au-del" data-k="quiz" data-i="${i}" aria-label="${t('common.delete')}">🗑</button></div>${bi(`quiz[${i}].q`, t('author.question'), q.q)}${bi(`quiz[${i}].c`, '✅ ' + t('author.correct'), q.c)}${bi(`quiz[${i}].w[0]`, '❌ ' + t('author.wrong') + ' 1', q.w[0] || { en: '', fr: '' })}${bi(`quiz[${i}].w[1]`, '❌ ' + t('author.wrong') + ' 2', q.w[1] || { en: '', fr: '' })}${bi(`quiz[${i}].why`, t('author.why'), q.why || { en: '', fr: '' }, { area: true, rows: 2 })}</div>`)}<button class="btn ghost" data-act="au-add" data-k="quiz">＋ ${t('author.add_question')}</button>
  <div class="row" style="margin:20px 0"><button class="btn" data-act="au-save">💾 ${t('common.save')}</button>${A.c.status === 'draft' ? html`<button class="btn maroon" data-act="au-delete">🗑 ${t('author.delete_draft')}</button>` : ''}</div>`;
}
const blank = () => ({ en: '', fr: '' });
ACT['au-add'] = (el) => { if (el.dataset.k === 'lessons') A.c.lessons.push({ title: blank(), body: blank(), key: [] }); else A.c.quiz.push({ q: blank(), c: blank(), w: [blank(), blank()], why: blank() }); A.dirty = true; hooks.render(); };
ACT['au-del'] = (el) => { A.c[el.dataset.k].splice(+el.dataset.i, 1); A.dirty = true; hooks.render(); };
const save = async () => { const r = await api.call('PUT', '/api/authoring/courses/' + A.c.id, A.c); if (r.status !== 200) { toast(errText(r.body.error), 'bad'); return false; } A.c = r.body.course; A.problems = r.body.problems; A.dirty = false; return true; };
ACT['au-save'] = async () => { if (await save()) { toast(t('common.saved')); hooks.render(); } };
ACT['au-delete'] = async () => { if (!confirm(t('author.confirm_delete'))) return; const r = await api.call('DELETE', '/api/authoring/courses/' + A.c.id); if (r.status !== 200) return toast(errText(r.body.error), 'bad'); A.c = null; go('/author'); };
ACT['au-preview'] = async () => { if (A.c.status === 'draft' && A.dirty) await save(); go('/author-preview/' + A.c.id); };
ACT['au-scorm'] = async () => { if (A.c.status === 'draft' && A.dirty) await save(); const r = await api.call('GET', '/api/export/scorm/' + A.c.id); if (r.status !== 200) return toast(errText(r.body.error), 'bad'); download(r.body.filename, r.body.blob); };

function checkBoxes(prefix) { return html`<fieldset class="card tint" style="border:0"><legend class="small"><b>${t('author.checks')}</b></legend>${CHECKS.map((k) => html`<label class="row" style="font-weight:600;margin:4px 0"><input type="checkbox" name="${prefix}${k}" style="width:20px;height:20px"> ${t('check.' + k)}</label>`)}</fieldset>`; }
function workflow(c, { own, rev, fourEyes }) {
  const u = S.user, admin = u.role === 'ms_admin' && own, sup = u.role === 'super_admin'; const out = [];
  if (c.status === 'draft' && own && (admin || c.owner === u.id)) out.push(html`<button class="btn gold" data-act="au-act" data-a="submit_review">📤 ${t('author.submit_review')}</button>`);
  if (rev) out.push(fourEyes ? html`<p class="banner">${t('author.four_eyes')}</p>` : html`<form data-form="au-review" class="card"><h3>${t('author.review')}</h3>${checkBoxes('chk_')}<label>CEU</label><input type="number" name="ceu" min="0" max="10" step="0.25" value="${c.ceu}" style="max-width:140px"><label>${t('author.notes')}</label><textarea name="notes" rows="2" maxlength="500"></textarea><div class="row" style="margin-top:10px"><button class="btn" name="decision" value="approve" data-d="approve">✅ ${t('author.approve')}</button><button class="btn maroon" name="decision" value="reject" data-d="reject">↩ ${t('author.return')}</button></div></form>`);
  if (c.status === 'approved' && admin) out.push(html`<button class="btn" data-act="au-act" data-a="publish">🚀 ${t('author.publish')}</button>`);
  if (c.status === 'published' && admin) {
    out.push(html`<div class="card"><h3>${t('author.sharing')}</h3><p class="small muted">${t('author.sharing_help')}</p><form data-form="au-share"><div style="max-height:150px;overflow:auto;border:2px solid var(--line);border-radius:10px;padding:6px">${(S.authTenants || []).map((x) => html`<label class="row" style="font-weight:600;margin:3px 0"><input type="checkbox" name="t" value="${x.id}" style="width:20px;height:20px" ${(c.sharedWith || []).includes(x.id) ? 'checked' : ''}> ${x.name}</label>`)}</div><div class="row" style="margin-top:10px"><button class="btn">${t('author.share')}</button>${c.visibility !== 'continental' && c.continental !== 'submitted' ? html`<button type="button" class="btn gold" data-act="au-act" data-a="submit_continental">🌍 ${t('author.submit_continental')}</button>` : ''}<button type="button" class="btn ghost" data-act="au-act" data-a="new_version">⧉ ${t('author.new_version')}</button><button type="button" class="btn ghost" data-act="au-act" data-a="unpublish">${t('author.unpublish')}</button></div></form></div>`);
  }
  if (sup && c.continental === 'submitted') out.push(html`<form data-form="au-cont" class="card"><h3>🌍 ${t('author.continental_review')}</h3>${checkBoxes('chk_')}<label>${t('author.notes')}</label><textarea name="notes" rows="2" maxlength="500"></textarea><div class="row" style="margin-top:10px"><button class="btn" name="decision" value="promote" data-d="promote">✅ ${t('author.promote')}</button><button class="btn maroon" name="decision" value="return" data-d="return">↩ ${t('author.return')}</button></div></form>`);
  return out.length ? html`<div style="margin-top:16px;display:grid;gap:12px">${out}</div>` : '';
}
let lastDecision = '';
document.addEventListener('click', (e) => { const b = e.target.closest('button[data-d]'); if (b) lastDecision = b.dataset.d; }, true);
const checksOf = (d) => Object.fromEntries(CHECKS.map((k) => [k, d.get('chk_' + k) === 'on']));
ACT['au-act'] = async (el) => { const a = el.dataset.a; if (a === 'unpublish' && !confirm(t('author.confirm_unpublish'))) return; const r = await api.call('POST', `/api/authoring/courses/${A.c.id}/${a}`, {}); if (r.status !== 200 && r.status !== 201) return toast(errText(r.body.error) + (r.body.problems ? ': ' + r.body.problems.join(', ') : ''), 'bad'); A.dirty = false; if (a === 'new_version') { A.c = null; return go('/author/' + r.body.course.id); } toast(t('common.saved')); A.c = null; hooks.render(); };
FORM['au-review'] = async (f, d) => { const r = await api.call('POST', `/api/authoring/courses/${A.c.id}/review`, { decision: lastDecision || d.get('decision'), checks: checksOf(d), ceu: d.get('ceu'), notes: d.get('notes') }); if (r.status !== 200) return toast(errText(r.body.error), 'bad'); A.c = null; toast(t('common.saved')); hooks.render(); };
FORM['au-share'] = async (f, d) => { const r = await api.call('POST', `/api/authoring/courses/${A.c.id}/share`, { tenants: d.getAll('t') }); if (r.status !== 200) return toast(errText(r.body.error), 'bad'); A.c = null; toast(t('common.saved')); hooks.render(); };
FORM['au-cont'] = async (f, d) => { const r = await api.call('POST', `/api/authoring/courses/${A.c.id}/continental_review`, { decision: lastDecision || d.get('decision'), checks: checksOf(d), notes: d.get('notes') }); if (r.status !== 200) return toast(errText(r.body.error), 'bad'); A.c = null; toast(t('common.saved')); hooks.render(); };
export const draftOf = () => A.c;
