// Building blocks for the tool simulators: bilingual text, mock-device frames and small UI widgets.
// Every interactive element carries data-k (the action key) and optionally data-v (a value); the engine in sim.js
// routes clicks (data-act="sim"), typing (data-in="sim") and choices (data-chg="sim") to the simulation's handlers.
// Simulators are simplified training mock-ups: no product logos, fictional people and places.
import { html } from './ui.js';
import { lang, frsp } from './i18n.js';

export const x = (en, fr) => (lang() === 'fr' ? frsp(fr) : en); // inline bilingual text inside views
export const T = (en, fr) => ({ en, fr: frsp(fr) }); // bilingual text object (steps, messages, transcripts)

// ── frames ──
export const phone = (body, { net = true, time = '09:41', battery = 82, data = true } = {}) => html`<div class="s-phone"><div class="s-status"><span>${time}</span><span>${net ? (data ? '📶 4G' : '📶') : '✈︎ ' + x('No network', 'Pas de réseau')} · 🔋${battery}%</span></div><div class="s-screen">${body}</div></div>`;
export const web = (body, { url = 'https://training.example/', app = '' } = {}) => html`<div class="s-web"><div class="s-chrome"><i></i><i></i><i></i><span class="s-url">🔒 ${url}</span></div><div class="s-page">${app ? html`<div class="s-appbar">${app}</div>` : ''}${body}</div></div>`;
export const appbar = (title, { back, right = '', color } = {}) => html`<div class="s-bar" style="${color ? 'background:' + color : ''}">${back ? btn(back, '←', { kind: 'icon', label: x('Back', 'Retour') }) : ''}<b>${title}</b><span class="s-sp"></span>${right}</div>`;

export const navbar = () => html`<div class="s-nav">${btn('back', '◁', { kind: 'icon', label: x('Back', 'Retour') })}${btn('home', '○', { kind: 'icon', label: x('Home', 'Accueil') })}</div>`;
export const toggle = (k, label, on, sub = '') => html`<button type="button" class="s-row s-tgl" data-act="sim" data-k="${k}" role="switch" aria-checked="${on ? 'true' : 'false'}"><span><b>${label}</b>${sub ? html`<small>${sub}</small>` : ''}</span><span class="s-sw ${on ? 'on' : ''}" aria-hidden="true"></span></button>`;

// ── widgets ──
export const btn = (k, label, { v, kind = 'pri', dis = false, label: aria, cls = '' } = {}) => html`<button type="button" class="s-btn ${kind} ${cls}" data-act="sim" data-k="${k}" ${v !== undefined ? html`data-v="${v}"` : ''} ${dis ? 'disabled' : ''} ${aria ? html`aria-label="${aria}"` : ''}>${label}</button>`;
export const inp = (k, label, val, { type = 'text', unit = '', ph = '', err = '', w = '', mode = '' } = {}) => html`<label class="s-f ${err ? 'bad' : ''}" style="${w ? 'max-width:' + w : ''}"><span>${label}</span><span class="s-in"><input type="${type}" data-in="sim" data-k="${k}" value="${val == null ? '' : val}" placeholder="${ph}" autocomplete="off" ${mode ? html`inputmode="${mode}"` : ''}>${unit ? html`<i>${unit}</i>` : ''}</span>${err ? html`<em>${err}</em>` : ''}</label>`;
export const sel = (k, label, val, options, { err = '' } = {}) => html`<label class="s-f ${err ? 'bad' : ''}"><span>${label}</span><select data-chg="sim" data-k="${k}"><option value="">${x('— Select —', '— Choisir —')}</option>${options.map(([v, l]) => html`<option value="${v}" ${String(val) === String(v) ? 'selected' : ''}>${l}</option>`)}</select>${err ? html`<em>${err}</em>` : ''}</label>`;
export const chk = (k, label, on, { danger = false } = {}) => html`<label class="s-chk ${danger && on ? 'danger' : ''}"><input type="checkbox" data-chg="sim" data-k="${k}" ${on ? 'checked' : ''}><span>${label}</span></label>`;
export const radio = (k, label, val, options) => html`<fieldset class="s-radio"><legend>${label}</legend>${options.map(([v, l]) => html`<label><input type="radio" name="r-${k}" data-chg="sim" data-k="${k}" value="${v}" ${String(val) === String(v) ? 'checked' : ''}><span>${l}</span></label>`)}</fieldset>`;
export const row = (k, v, main, sub = '', right = '', { on = false, cls = '' } = {}) => html`<button type="button" class="s-row ${on ? 'on' : ''} ${cls}" data-act="sim" data-k="${k}" data-v="${v}"><span><b>${main}</b>${sub ? html`<small>${sub}</small>` : ''}</span><span class="s-right">${right}</span></button>`;
export const note = (kind, text) => html`<div class="s-note ${kind}" role="${kind === 'bad' ? 'alert' : 'status'}">${text}</div>`;
export const tabs = (k, cur, items) => html`<div class="s-tabs" role="tablist">${items.map(([v, l]) => html`<button type="button" role="tab" aria-selected="${String(cur === v)}" class="${cur === v ? 'on' : ''}" data-act="sim" data-k="${k}" data-v="${v}">${l}</button>`)}</div>`;
export const badge = (kind, text) => html`<span class="s-badge ${kind}">${text}</span>`;
export const kv = (pairs) => html`<dl class="s-kv">${pairs.map(([a, b]) => html`<dt>${a}</dt><dd>${b}</dd>`)}</dl>`;
export const say = (who, text) => html`<div class="s-say"><b>${who}</b><span>${text}</span></div>`;
// a "paper" source document shown beside a form (register page, referral slip...)
export const paper = (title, rows) => html`<div class="s-paper"><b>${title}</b><table>${rows.map(([a, b]) => html`<tr><td>${a}</td><td>${b}</td></tr>`)}</table></div>`;

// ── helpers for simulation definitions ──
export const same = (a, b) => String(a == null ? '' : a).trim().toLowerCase() === String(b).trim().toLowerCase();
export const allSame = (obj, ref) => Object.entries(ref).every(([k, v]) => same(obj[k], v));
export const numv = (v) => { const n = Number(String(v == null ? '' : v).replace(',', '.').trim()); return String(v == null ? '' : v).trim() === '' ? NaN : n; };
