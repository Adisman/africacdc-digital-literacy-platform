// Safe-by-default templating (auto-escapes), tiny markdown, formatting and toast helpers.
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);
export const raw = (s) => ({ __raw: String(s) });
const val = (v) => (Array.isArray(v) ? v.map(val).join('') : v && v.__raw !== undefined ? v.__raw : v == null || v === false ? '' : esc(v));
export const html = (strs, ...vals) => raw(strs.reduce((a, s, i) => a + s + (i < vals.length ? val(vals[i]) : ''), ''));
export const str = (h) => (h && h.__raw !== undefined ? h.__raw : String(h));
// Markdown subset for lesson bodies: paragraphs, - bullets, 1. numbered steps (lists may follow a heading line
// inside the same block), ### headings, **bold**, `code`. Input is escaped first.
export const mdHtml = (src) => {
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  const kind = (l) => (/^- /.test(l) ? 'ul' : /^\d+\. /.test(l) ? 'ol' : /^### /.test(l) ? 'h' : 'p');
  return String(src || '').split(/\n\n+/).map((blk) => {
    const runs = []; for (const l of blk.split('\n')) { const k = kind(l), last = runs[runs.length - 1]; if (last && last.k === k && k !== 'h') last.lines.push(l); else runs.push({ k, lines: [l] }); }
    return runs.map(({ k, lines }) => k === 'ul' ? '<ul>' + lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('') + '</ul>'
      : k === 'ol' ? `<ol start="${parseInt(lines[0], 10) || 1}">` + lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('') + '</ol>'
      : k === 'h' ? `<h3>${inline(lines[0].slice(4))}</h3>` : `<p>${lines.map(inline).join('<br>')}</p>`).join('');
  }).join('');
};
export const md = (src) => raw(mdHtml(src));
const DATES = { fr: 'fr-FR', pt: 'pt-PT', ar: 'ar-u-nu-latn', am: 'am-ET-u-ca-gregory' };
export const fmtDate = (ms, lang = 'en') => (ms ? new Date(ms).toLocaleDateString(DATES[lang] || 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' }) : '—');
export const pct = (x) => Math.round((x || 0) * 100) + '%';
export const num = (x) => (typeof x === 'number' ? x.toLocaleString('en-US') : x);
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
/** Connects every label that stands before its field with this field, so that screen readers and a click on the label find it. */
let fieldNo = 0;
export const linkLabels = (root) => root && root.querySelectorAll('label:not([for])').forEach((l) => { if (l.querySelector('input,select,textarea')) return; const n = l.nextElementSibling, f = n && (n.matches('input,select,textarea') ? n : n.querySelector('input,select,textarea')); if (f) { f.id = f.id || 'field-' + ++fieldNo; l.htmlFor = f.id; } });
let toastBox;
export function toast(msg, kind = 'ok') {
  toastBox = toastBox || Object.assign(document.body.appendChild(document.createElement('div')), { className: 'toasts', role: 'status' }); toastBox.setAttribute('aria-live', 'polite');
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg; toastBox.appendChild(t); while (toastBox.children.length > 3) toastBox.firstChild.remove(); setTimeout(() => t.remove(), kind === 'bad' ? 7000 : 4000);
}
export const debounce = (fn, ms = 250) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
export const download = (name, data, type = 'application/octet-stream') => { const b = data instanceof Blob ? data : new Blob([data], { type }); const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(b), download: name }); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); };
