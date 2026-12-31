// The official logos of the tools that are taught. The files in public/brand/tools come from the projects themselves; they are shown
// unaltered, on white, with free space around them. They belong to their owners (see NOTICE and docs/BRANDING.md, section 5).
// Every logo is a link to the website of its tool: OpenMRS and Bahmni allow their logos on other websites only in this way.
// Courses that teach no single tool (digital literacy, advanced digital health, EMR and eCHIS in general) show a symbol of their subject.
import { html } from './ui.js';
import { t } from './i18n.js';
import { asset } from './base.js';
import { icon } from './icons.js';

/** tool: [name, file, width and height of the file, width on the page (css/site.css, --lz), website]. OpenMRS asks that its logo covers at most a
 *  quarter of the area of the own main logo, and Bahmni follows the same policy; the other four are drawn to look equally large. */
const TOOL = {
  dhis2: ['DHIS2', 'dhis2.svg', 600, 182, 96, 'https://dhis2.org', 'dhis2.org'],
  openmrs: ['OpenMRS', 'openmrs.webp', 502, 125, 90, 'https://openmrs.org', 'openmrs.org'],
  bahmni: ['Bahmni', 'bahmni.webp', 520, 148, 84, 'https://www.bahmni.org', 'bahmni.org'],
  opensrp: ['OpenSRP', 'opensrp.webp', 435, 80, 106, 'https://opensrp.io', 'opensrp.io'],
  commcare: ['CommCare', 'commcare.webp', 560, 122, 104, 'https://commcare.dimagi.com', 'dimagi.com'],
  openclinic: ['OpenClinic GA', 'openclinic.webp', 420, 191, 68, 'https://sourceforge.net/projects/open-clinic/', 'sourceforge.net'],
};
const SUBJECT = { 'DL 101': 'mobile', 'DL 102': 'laptop', 'DL 103': 'chat', 'DL 104': 'security', 'DL 105': 'edit', 'DL 106': 'bars', 'ADH 610': 'network', 'ADH 620': 'database', 'ADH 630': 'chart', 'ADH 640': 'building', 'ADH 650': 'globe', literacy: 'touch', advanced: 'network', emr: 'stethoscope', echis: 'community' };
/** Tools of an academy; the academy for OpenMRS and Bahmni has two. */
export const toolsOf = (academy) => (academy === 'openmrs' ? ['openmrs', 'bahmni'] : TOOL[academy] ? [academy] : []);
/** Tool of a course: the code tells OpenMRS from Bahmni. */
export const toolOf = (academy, code = '') => (academy === 'openmrs' && /^BAH/.test(code) ? 'bahmni' : TOOL[academy] ? academy : null);
export const toolName = (tool) => TOOL[tool][0];
/** The logo of a tool as a link to its website. withSite: also writes the address, where there is room for it. */
export const toolLogo = (tool, withSite = false) => { const [name, file, w, h, show, url, site] = TOOL[tool], label = t('tool.site', { name: withSite ? `${name} ${site}` : name }); return html`<a class="tool-link" href="${url}" target="_blank" rel="noopener" title="${label}" aria-label="${label}"><img src="${asset('brand/tools/' + file)}" alt="${name}" width="${w}" height="${h}" style="--lw:${show}px" draggable="false"><span class="tool-site">${withSite ? site : ''}${icon('launch')}</span></a>`; };
/** Symbol and name for a subject without a tool. */
export const subject = (academy, name, code = '') => html`<span class="subject">${icon(SUBJECT[String(code).replace(/ [A-Z]{2}$/, '')] || SUBJECT[academy] || 'education')}<b>${name}</b></span>`;
/** Head of a card: the logo or the symbol. */
export const mark = (academy, name, code) => { const one = code ? toolOf(academy, code) : null, all = code ? (one ? [one] : []) : toolsOf(academy); return html`<div class="mark">${all.length ? all.map((x) => toolLogo(x, all.length === 1)) : subject(academy, name, code)}</div>`; };
/** White field beside the title of a page: the logo, and the progress of the learner where there is some. */
export const headMark = (academy, name, code, ring = '') => { const one = code ? toolOf(academy, code) : null, all = code ? (one ? [one] : []) : toolsOf(academy); return html`<div class="head-mark">${ring}${all.length ? all.map((x) => toolLogo(x, true)) : subject(academy, name, code)}</div>`; };
