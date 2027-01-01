// Official marks of Africa CDC and the African Union in the language of the interface. The files in public/brand are the vector
// artwork of the Africa CDC Communication Style Guide; they are not covered by the licence of the source code (see NOTICE).
// A language without an official version shows the English one.
import { html } from './ui.js';
import { t, lang } from './i18n.js';
import { asset } from './base.js';
const LOGO = { fr: ['fr', 831], pt: ['pt', 678], ar: ['ar', 558] }, SIGN = { fr: ['fr', 530], pt: ['pt', 507], ar: ['ar', 396] };
export const logo = () => { const [l, w] = LOGO[lang()] || ['en', 777]; return html`<img src="${asset(`brand/logo-${l}.svg`)}" alt="${t('brand.logo')}" width="${w}" height="200">`; };
export const signoff = () => { const [l, w] = SIGN[lang()] || ['en', 457]; return html`<img src="${asset(`brand/signoff-${l}.svg`)}" alt="${t('brand.entity')}" width="${w}" height="200">`; };
/** The official artwork of the tagline: two lines in English, one line in the other languages of the guide. */
export const tagline = () => { const [l, w, h] = { fr: ['fr', 512, 30], pt: ['pt', 399, 30], ar: ['ar', 416, 30] }[lang()] || ['en', 209, 60]; return html`<p class="tagline ${h === 30 ? 'one' : ''}"><img src="${asset(`brand/tagline-${l}.svg`)}" alt="${t('brand.tagline')}" width="${w}" height="${h}"></p>`; };
