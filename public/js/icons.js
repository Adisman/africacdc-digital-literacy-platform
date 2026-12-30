// Line icons of the interface. icon('home') is used in templates. Older screens, translations and the course catalogue mark
// things with emoji; watchIcons() exchanges these for the same line icons, so that the interface looks alike on every device.
// Lesson texts, imitated systems and videos are left as they are: there the emoji belong to the content.
import { raw, esc } from './ui.js';
import { t } from './i18n.js';
import { ICONS } from './icon-set.js';

const svg = (name, label, gap) => `<svg class="ic ic-${name}${gap ? ' gap' : ''}" viewBox="0 0 32 32" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${ICONS[name] || ''}</svg>`;
/** An icon for a template. With a label it is read aloud, without one it is decoration. */
export const icon = (name, label) => raw(svg(name, label));

const MAP = {
  '✅': 'ok', '✔': 'check', '✓': 'check', '❌': 'no', '✘': 'no', '✗': 'no', '✕': 'close', '⛔': 'stop', '⚠': 'warning', '🎓': 'education', '⬇': 'download', '⬆': 'upload', '📤': 'upload', '📥': 'clouddown', '🎯': 'exam', '📝': 'quiz', '📊': 'dashboard', '📈': 'chart', '📋': 'list', '👣': 'numbered', '🔢': 'digits',
  '🌍': 'africa', '🌐': 'translate', '🧰': 'toolbox', '🛠': 'tools', '🔧': 'tools', '🧭': 'compass', '🧪': 'flask', '🏅': 'badge', '📜': 'certificate', '🏆': 'trophy', '🎉': 'trophy', '👥': 'people', '👤': 'user', '👩‍🏫': 'teacher', '🧑‍🏫': 'teacher', '👨‍🏫': 'teacher', '🔗': 'link', '🏥': 'hospital', '🏛': 'building', '🏘': 'community',
  '⏳': 'waiting', '⏱': 'time', '📅': 'calendar', '🗓': 'calendar', '🔐': 'locked', '🔒': 'locked', '🔓': 'unlocked', '🔑': 'key', '🛡': 'security', '🎬': 'video', '▶': 'play', '❚❚': 'pause', '⏹': 'halt', '⛶': 'maximize', '🔎': 'search', '🔍': 'search', '⭐': 'starred', '★': 'starred', '☆': 'star', '💡': 'idea', '🧠': 'help',
  '📚': 'books', '📘': 'book', '📖': 'book', '📗': 'notebook', '📒': 'notebook', '📄': 'document', '🧾': 'receipt', '🗒': 'note', '✍': 'edit', '✏': 'edit', '📎': 'attachment', '📌': 'pin', '🔖': 'bookmark', '↗': 'launch', '↩': 'undo', '👁': 'view', '🧩': 'category', '🕹': 'touch', '👆': 'tap', '🖱': 'cursor', '⌨': 'keyboard', '🖥': 'screen', '💻': 'laptop', '📱': 'mobile', '📲': 'mobiledown', '🔬': 'microscope', '🩺': 'stethoscope',
  '🚀': 'rocket', '💾': 'save', '🗑': 'trash', '📴': 'offline', '🟢': 'ok', '🖨': 'printer', '🏠': 'home', '⚙': 'settings', 'ℹ': 'info', '💬': 'chat', '🔊': 'sound', '⬜': 'box', '☑': 'boxchecked', '🗺': 'map', '🔁': 'renew', '🔄': 'renew', '⟲': 'renew', '📽': 'slides', '⚡': 'flash', '💼': 'work', '↔': 'swipe', '☰': 'menu', '🗃': 'archive', '🗄': 'database', '➕': 'add', '＋': 'add', '🏁': 'flag', '🚩': 'flag',
  '📦': 'package', '🔌': 'plug', '🧮': 'calculator', '🗂': 'folders', '📁': 'folder', '➤': 'send', '✉': 'mail', '🤱': 'child', '👶': 'child', '🧬': 'flask', '🧱': 'cube', '💪': 'strong', '🎣': 'phishing', '💉': 'medicine', '💊': 'medicine', '🪪': 'idcard', '📶': 'signal', '📨': 'mail', '🔀': 'swap', '🛏': 'bed', '🤰': 'health', '🧒': 'child', '👪': 'family', '🔔': 'bell', '📣': 'call', '📍': 'place', '💰': 'money', '🏷': 'bookmark', '🧑‍💻': 'laptop', '🧑‍⚕️': 'stethoscope',
};
const RE = new RegExp('(' + Object.keys(MAP).sort((a, b) => b.length - a.length).join('|') + ')\\uFE0F?', 'gu'), HAS = new RegExp(RE.source, 'u');
// a sign that stands alone carries meaning and gets a spoken name
const SAY = { ok: 'common.yes', check: 'common.yes', boxchecked: 'common.yes', no: 'common.no', stop: 'common.no', box: 'common.no' };
const OFF = 'svg,select,textarea,pre,code,script,style,title,.mono,.sim-dev,.vp-scale,.vstage,.tour-dev,.term,.shgrid', ON = '.blk>h3,.callout>b,.key>b,.labh,.lab .btn,.lab .chip,.lab .fb,.lab summary,.lab a,.sim-coach,.sim-aside>h4,.vp-bar,.vp-big';
const allowed = (el) => el && !el.closest(OFF) && (!el.closest('.lessonbody') || !!el.closest(ON));

function dressText(n) {
  const s = n.data, el = n.parentElement; if (!s || !el) return; const link = el.closest('a,button'), arrow = link && /^\s*[←→] |\s[←→]\s*$|^[←→↑↓]$/.test(s); if (!arrow && !HAS.test(s)) return; if (!allowed(el)) return;
  const only = s.replace(RE, '').trim() === '' && el.childNodes.length === 1 && !el.getAttribute('aria-label') && !el.closest('[aria-hidden]'); let h = '', i = 0;
  const lone = { '←': ['back', 'common.back'], '→': ['next', 'common.next'], '↑': ['up', 'act.up'], '↓': ['downarrow', 'act.down'] }, txt = (x) => (lone[x] ? svg(lone[x][0], link.getAttribute('aria-label') || link.textContent.trim() !== x ? '' : t(lone[x][1])) : arrow ? esc(x).replace(/^(\s*)([←→]) /, (_, a, b) => a + svg(b === '→' ? 'next' : 'back', '', true)).replace(/(^|\s)([←→])\s*$/, (_, a, b) => (a ? ' ' : '') + svg(b === '→' ? 'next' : 'back')) : esc(x));
  for (const m of s.matchAll(RE)) { const k = MAP[m[1]]; let e = m.index + m[0].length; const gap = /[ \u00a0]/.test(s[e] || '') && s.slice(e).trim() !== ''; if (gap) e++; h += txt(s.slice(i, m.index)) + svg(k, only && SAY[k] ? t(SAY[k]) : '', gap); i = e; }
  h += txt(s.slice(i)); const box = document.createElement('template'); box.innerHTML = h; n.replaceWith(box.content);
}
export function dress(root) {
  if (root.nodeType === 3) return dressText(root); if (root.nodeType !== 1 || root.closest('svg')) return;
  const w = document.createTreeWalker(root, 4), L = []; while (w.nextNode()) L.push(w.currentNode); L.forEach(dressText);
}
/** Exchanges the emoji now and in everything that is added later (screens, dialogs, messages). */
export function watchIcons(root = document.body) { dress(root); new MutationObserver((ms) => { for (const m of ms) { if (m.target.nodeType === 1 && m.target.closest('.vp-scale,.sim-dev')) continue; for (const n of m.addedNodes) dress(n); } }).observe(root, { childList: true, subtree: true }); }
