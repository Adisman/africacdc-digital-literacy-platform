// Language framework: JSON locale files; English is the fallback. Add a language by dropping
// public/locales/<code>.json and an entry in public/locales/index.json (dir: "rtl" for Arabic etc.; "partial": true while
// texts are missing: they then appear in English and the screen says so). Course content has its own language, see academy.js.
/** French sets a space before ? ! : ; % and inside « ». It must not end a line, so it becomes a non-breaking space. */
export const frsp = (s) => (typeof s === 'string' ? s.replace(/ (?=[?!:;»%])/g, '\u00a0').replace(/« /g, '«\u00a0') : s);
let dict = {}, fallback = {}, meta = { en: { name: 'English', dir: 'ltr' } }, cur = 'en';
const load = async (c) => { const r = await fetch(`locales/${c}.json`, { cache: 'no-cache' }); if (!r.ok) throw new Error('locale ' + c); return r.json(); };
export async function initI18n(lang) {
  const [m, en] = await Promise.all([fetch('locales/index.json', { cache: 'no-cache' }).then((r) => r.json()).catch(() => meta), load('en')]);
  meta = m; fallback = en; return setLang(lang);
}
export async function setLang(lang) {
  if (!meta[lang]) lang = 'en'; cur = lang; dict = lang === 'en' ? fallback : await load(lang).catch(() => ({})); if (lang === 'fr') for (const k in dict) dict[k] = frsp(dict[k]);
  document.documentElement.lang = lang; document.documentElement.dir = (meta[lang] && meta[lang].dir) || 'ltr'; try { localStorage.setItem('dlp-lang', lang); } catch {} return lang;
}
export const lang = () => cur;
/** The colon after a label: French sets a space before it. */
export const colon = () => (cur === 'fr' ? '\u00a0:' : ':');
/** A decimal number for the screen: 7.5, in French and Portuguese 7,5. */
export const dec = (v) => (cur === 'fr' || cur === 'pt' ? String(v).replace('.', ',') : String(v));
export const languages = () => meta;
export function t(key, vars) { let s = dict[key] ?? fallback[key] ?? key; if (vars) for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]); return s; }
/** Pick the content-language variant of a {en, fr, ...} object, falling back to English then any. */
export const L = (o) => { const v = o == null ? '' : typeof o === 'string' ? o : o[cur] || o.en || Object.values(o).find(Boolean) || ''; return cur === 'fr' && typeof o !== 'string' ? frsp(v) : v; };
