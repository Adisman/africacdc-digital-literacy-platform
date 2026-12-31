// Places in a page for simulators, videos and practice labs. These programs are large, so the page is shown at once and
// practice.js follows as soon as a page holds such a place (see app.js); after the first page it is fetched quietly in the
// background. Nothing in this file may import the programs themselves.
import { raw, esc } from './ui.js';
import { lang } from './i18n.js';

/** mode: guided | check. */
export const simHost = (id, mode = 'guided', { compact = false } = {}) => raw(`<div class="sim-host${compact ? ' compact' : ''}" dir="ltr" data-sim="${id}" data-mode="${mode}" data-key="${id}:${mode}"></div>`);
export const videoHost = (id) => raw(`<div class="vp-host" dir="ltr" data-video="${id}"></div>`);
export const labHost = (id, l = lang()) => raw(`<div class="lab-host" dir="ltr" data-lab="${esc(id)}" data-l="${esc(l)}"></div>`);
export const HOSTS = '.sim-host,.vp-host,.lab-host';

export const LAB_ICON = { sim: '🖱️', sql: '🗄️', json: '🧩', api: '🔌', terminal: '⌨️', expr: '🧮', scenario: '🧭', worksheet: '📝', sheet: '🔢', local: '💻' };
/** Academy with the full courses for each tool track. */
/** Short names of the frontline tools. */
export const TOOL_NAME = { literacy: { en: 'Digital basics', fr: 'Bases du numérique' }, dhis2: { en: 'DHIS2', fr: 'DHIS2' }, emr: { en: 'EMR/EHR', fr: 'DME/DSE' }, echis: { en: 'eCHIS', fr: 'eCHIS' }, opensrp: { en: 'OpenSRP 2', fr: 'OpenSRP 2' }, academy: { en: 'Digital Health Academy', fr: 'Académie de santé numérique' } };
export const ACADEMY_OF = { dhis2: 'dhis2', emr: 'openmrs', echis: 'commcare', opensrp: 'opensrp', literacy: 'literacy' };
/** Names and symbols of simulators and videos. practice.js fills it in; pages that show them load practice.js first. */
export const names = { sim: () => null, video: () => null };
