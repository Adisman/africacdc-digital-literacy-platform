// Application shell: bootstrap, router, role navigation, login (demo personas · password + MFA), account, sync status.
import { html, raw, str, $, $$, toast, debounce, linkLabels } from './ui.js';
import { t, L, initI18n, setLang, lang, languages, colon } from './i18n.js';
import { api } from './api.js';
import { VERSION } from './env.js';
import { S, ACT, FORM, INPUT, CHG, hooks, go } from './state.js';
import { toSvg } from './qr.js';
import * as aca from './academy.js';
import { landing } from './landing.js';
import { icon, watchIcons } from './icons.js';
import { logo, tagline, signoff } from './brand.js';
import { HOSTS } from './hosts.js';
import { asset, FIXED } from './base.js';

// The first page and the academy pages are loaded at once. All other parts follow when a page needs them, or in the background
// as soon as the first page is on the screen.
const part = (get) => { let p = null; return () => p || (p = get().catch((e) => { p = null; throw e; })); };
let running = false; // the programs for simulators, videos and labs are there
const PART = { practice: part(() => import('./practice.js').then((m) => { running = true; return m; })), learner: part(() => import('./learner.js')), staff: part(() => import('./academy-staff.js')), admin: part(() => import('./admin.js')), author: part(() => import('./author.js')) };
const learner = (fn) => async (m) => fn(await PART.learner(), m), staff = (fn) => async (m) => fn(await PART.staff(), m), admin = (fn) => async (m) => fn(await PART.admin(), m), author = (fn) => async (m) => fn(await PART.author(), m), tools = (fn) => async (m) => fn((await PART.practice()).tools, m);
/** Course pages of the frontline curriculum name simulators and videos. */
const course = (fn) => async (m) => { const [x] = await Promise.all([PART.learner(), PART.practice()]); return fn(x, m); };
/** A certificate can be revoked by administrators; the dialog for it belongs to the administration pages. */
const paper = (fn) => async (m) => { const [x] = await Promise.all([PART.learner(), S.user && S.user.role !== 'learner' ? PART.admin() : null]); return fn(x, m); };

const errText = (c) => (t('err.' + c) !== 'err.' + c ? t('err.' + c) : t('err.generic'));
// Navigation per role: '§key' starts a group, [label key, path, icon name] is an entry.
const ACA = ['§academy', ['academy', '/academy', 'education'], ['catalogue', '/catalogue', 'search'], ['pathways', '/pathways', 'certificate'], ['labs', '/labs', 'microscope'], ['library', '/library', 'books'], ['calendar', '/calendar', 'calendar']];
const FRONT = ['§frontline', ['learn', '/learn', 'compass'], ['programme', '/programme', 'africa'], ['tools', '/tools', 'toolbox']];
const NAV = {
  learner: [['home', '/home', 'home'], ['mylearning', '/mylearning', 'chart'], ['certs', '/certs', 'badge'], ...ACA, ...FRONT, ['exam', '/exam', 'exam'], ['ceu', '/ceu', 'star'], ['offline', '/offline', 'clouddown']],
  trainer: [['home', '/home', 'home'], ['mylearning', '/mylearning', 'chart'], ['certs', '/certs', 'badge'], '§teach', ['teach', '/teach', 'teacher'], ['grading', '/grading', 'quiz'], ['cohorts', '/cohorts', 'people'], ['author', '/author', 'edit'], ...ACA, ...FRONT, ['ceu', '/ceu', 'star'], ['offline', '/offline', 'clouddown']],
  coordinator: ['§manage', ['institutions', '/institutions', 'building'], ['workforce', '/workforce', 'dashboard'], ['teach', '/teach', 'teacher'], ['cohorts', '/cohorts', 'people'], ['users', '/users', 'user'], ['grading', '/grading', 'quiz'], ...ACA, ['mylearning', '/mylearning', 'chart'], ['certs', '/certs', 'badge'], ...FRONT],
  facility_admin: ['§manage', ['dash', '/dash', 'dashboard'], ['workforce', '/workforce', 'chart'], ['users', '/users', 'user'], ['cohorts', '/cohorts', 'people'], ['teach', '/teach', 'teacher'], ['grading', '/grading', 'quiz'], ['exports', '/exports', 'download'], ...ACA, ...FRONT, ['ceu', '/ceu', 'star']],
  designer: ['§content', ['studio', '/studio', 'tools'], ['completeness', '/completeness', 'list'], ['resources', '/resources', 'link'], ...ACA, ['mylearning', '/mylearning', 'chart'], ...FRONT],
  course_manager: ['§content', ['studio', '/studio', 'tools'], ['completeness', '/completeness', 'list'], ['resources', '/resources', 'link'], ['grading', '/grading', 'quiz'], ['workforce', '/workforce', 'dashboard'], ...ACA, ['mylearning', '/mylearning', 'chart'], ...FRONT],
  academy_admin: ['§manage', ['workforce', '/workforce', 'dashboard'], ['institutions', '/institutions', 'building'], ['users', '/users', 'user'], ['cohorts', '/cohorts', 'people'], ['teach', '/teach', 'teacher'], ['grading', '/grading', 'quiz'], '§content', ['studio', '/studio', 'tools'], ['completeness', '/completeness', 'list'], ['resources', '/resources', 'link'], ...ACA, ...FRONT],
  ms_admin: ['§manage', ['dash', '/dash', 'dashboard'], ['workforce', '/workforce', 'chart'], ['institutions', '/institutions', 'building'], ['users', '/users', 'user'], ['facilities', '/facilities', 'hospital'], ['cohorts', '/cohorts', 'people'], ['teach', '/teach', 'teacher'], ['grading', '/grading', 'quiz'], ['author', '/author', 'edit'], ['completeness', '/completeness', 'list'], ['audit', '/audit', 'security'], ['exports', '/exports', 'download'], ...ACA, ...FRONT, ['ceu', '/ceu', 'star']],
  super_admin: ['§manage', ['dash', '/dash', 'dashboard'], ['workforce', '/workforce', 'chart'], ['institutions', '/institutions', 'building'], ['tenants', '/tenants', 'africa'], ['users', '/users', 'user'], ['facilities', '/facilities', 'hospital'], ['cohorts', '/cohorts', 'people'], ['grading', '/grading', 'quiz'], ['audit', '/audit', 'security'], ['exports', '/exports', 'download'], '§content', ['studio', '/studio', 'tools'], ['completeness', '/completeness', 'list'], ['resources', '/resources', 'link'], ['author', '/author', 'edit'], ...ACA, ...FRONT],
};
const navItems = (r) => NAV[r].filter(Array.isArray);
const homeFor = (r) => ({ learner: '/home', trainer: '/home', coordinator: '/institutions', designer: '/studio', course_manager: '/studio', academy_admin: '/workforce' }[r] || '/dash');
const L0 = { phase: 'boot', login: { step: 'creds' } };
const $app = () => $('#app');

// ───────── routing ─────────
const ROUTES = [
  [/^\/academy$/, () => aca.academies()], [/^\/academy\/([\w-]+)$/, (m) => aca.academy(m[1])], [/^\/catalogue$/, () => aca.catalogue()], [/^\/acourse\/([\w-]+)$/, (m) => aca.course(m[1])], [/^\/pathways(?:\/[\w-]+)?$/, () => aca.pathways()], [/^\/library$/, () => aca.library()], [/^\/labs$/, () => aca.labs()], [/^\/lab\/([\w-]+)$/, (m) => aca.lab(m[1])], [/^\/register-institution$/, () => aca.registerInstitution()], [/^\/calendar$/, () => aca.calendar()],
  [/^\/study\/([\w-]+)$/, (m) => aca.study(m[1])], [/^\/study\/([\w-]+)\/exam$/, (m) => aca.quiz(m[1], null)], [/^\/study\/([\w-]+)\/assignment$/, (m) => aca.assignment(m[1])], [/^\/study\/([\w-]+)\/quiz\/(m\d+)$/, (m) => aca.quiz(m[1], m[2])], [/^\/study\/([\w-]+)\/([\w-]+)$/, (m) => aca.study(m[1], m[2])], [/^\/mylearning(?:\/(\w+))?$/, (m) => aca.mylearning(m[1] || 'assess')],
  [/^\/teach$/, staff((x) => x.teach())], [/^\/teach\/([\w-]+)$/, staff((x, m) => x.cohort(m[1]))], [/^\/grading$/, staff((x) => x.grading())], [/^\/grading\/([\w-]+)$/, staff((x, m) => x.gradeOne(m[1]))], [/^\/institutions$/, staff((x) => x.institutions())], [/^\/institutions\/([\w-]+)(?:\/(\w+))?$/, staff((x, m) => x.institution(m[1], m[2] || 'overview'))], [/^\/workforce$/, staff((x) => x.workforce())], [/^\/completeness$/, staff((x) => x.completeness())], [/^\/resources$/, staff((x) => x.resources())],
  [/^\/studio$/, staff((x) => x.studio())], [/^\/studio\/([\w-]+)(?:\/(\w+)(?:\/([\w-]+))?)?$/, staff((x, m) => x.studioCourse(m[1], m[2] || 'overview', m[3]))],
  [/^\/home$/, async () => html`${await aca.dashboard()}<details class="front" ${S.summary && (S.summary.completed || (S.summary.tracks || []).some((x) => x.started)) ? 'open' : ''}><summary><h2>${t('aca.frontline')}</h2><span class="small muted">${t('aca.frontline_t')}</span></summary>${await (await PART.learner()).home()}</details>`], [/^\/learn$/, learner((x) => x.learn(S.tab || 'tracks'))], [/^\/course\/([^/]+)$/, course((x, m) => x.course(m[1]))], [/^\/track\/([^/]+)$/, course((x, m) => x.track(m[1]))], [/^\/programme$/, learner((x) => x.programme())], [/^\/tools$/, tools((x) => x.toolsIndex())], [/^\/tools\/([^/]+)$/, tools((x, m) => x.tool(m[1]))], [/^\/practice\/([^/]+)$/, tools((x, m) => x.practice(m[1], /[?&]check\b/.test(location.hash)))], [/^\/watch\/([^/]+)$/, tools((x, m) => x.watch(m[1]))],
  [/^\/exam$/, learner((x) => x.exam())], [/^\/ceu$/, learner((x) => x.ceu())], [/^\/certs$/, learner((x) => x.certs())], [/^\/cert\/([^/]+)$/, paper((x, m) => x.cert(m[1]))], [/^\/offline$/, learner((x) => x.offline())],
  [/^\/dash$/, admin((x) => x.dash())], [/^\/users$/, admin((x) => x.users())], [/^\/facilities$/, admin((x) => x.facilities())], [/^\/cohorts$/, admin((x) => x.cohorts())], [/^\/tenants$/, admin((x) => x.tenants())],
  [/^\/audit$/, admin((x) => x.audit())], [/^\/exports$/, admin((x) => x.exports())], [/^\/author$/, author((x) => x.list())], [/^\/author\/([^/]+)$/, author((x, m) => x.detail(m[1]))],
  [/^\/author-preview\/([^/]+)$/, async (m) => { const r = await api.call('GET', '/api/authoring/courses/' + m[1]); return r.status === 200 ? course((x) => x.course('preview-' + m[1], r.body.course))() : html`<p class="err">${errText(r.body.error)}</p>`; }],
  [/^\/account$/, () => account()],
];
const route = () => (location.hash.replace(/^#/, '') || '/').split('?')[0];
const PUBLIC = /^\/(academy(\/[\w-]+)?|catalogue|acourse\/[\w-]+|pathways(\/[\w-]+)?|library|labs|lab\/[\w-]+|register-institution)$/;
const allowed = (p) => { const r = S.user.role; if (/^\/(dash|users|facilities|cohorts|tenants|audit|exports|teach|grading|institutions|workforce|studio|completeness|resources)/.test(p)) return navItems(r).some((n) => p === n[1] || p.startsWith(n[1] + '/')); if (p.startsWith('/author')) return ['ms_admin', 'trainer', 'super_admin'].includes(r); if (/^\/(exam|offline|home)/.test(p)) return ['learner', 'trainer'].includes(r); return true; };

const root = document.documentElement;
/** Draws the page of the address. The old page stays until the new one is ready; only if that takes a moment, "Loading" is shown. */
async function render() {
  S.since = performance.now(); const p = route(), my = ++S.rt, app = $app(), blend = !S.keep && !!$('#main'), mine = () => my === S.rt; root.dataset.busy = '1'; let user = S.user, bare = false, view = null;
  const vm = /^\/verify\/(.*)$/.exec(p), page = vm ? learner((x) => x.verify(decodeURIComponent(vm[1]))) : (() => { for (const [re, fn] of ROUTES) { const m = re.exec(p); if (m) return () => fn(m); } return null; })();
  if (vm) { S.route = p; if (L0.phase === 'login') user = null; }
  // visitors can browse the academy; everything else shows the first page with the sign-in panel
  else if (L0.phase === 'login' || !S.user) { user = null; S.route = p; if (!PUBLIC.test(p)) view = () => landing(loginCard()); }
  else if (S.user.mustChange) { bare = true; view = () => forcePw(); }
  else if (p === '/' || p === '' || !allowed(p)) return go(homeFor(S.user.role));
  else S.route = p;
  const late = setTimeout(() => { if (mine()) app.innerHTML = shell(user, html`<div class="skeleton" aria-busy="true">${t('common.loading')}</div>`, bare).__raw; }, 180);
  try { view = await (view || page || (() => null))(); } catch (e) { if (await renewed(e)) return; const net = lostNet(e); if (!net) console.error(e); view = net ? lost() : user || vm || PUBLIC.test(p) ? html`<div class="card"><p class="err">${errText('generic')}</p></div>` : html`<div class="login">${loginCard()}</div>`; }
  clearTimeout(late); if (!mine()) return; if (!view) view = html`<div class="card"><h1>404</h1><p>${t('aca.not_found')}</p><a class="btn" href="#${user ? homeFor(user.role) : '/'}">${t('nav.home')}</a></div>`;
  return put(shell(user, view, bare).__raw, blend, mine);
}
/** The page could not be loaded because of the connection: say so, and offer to try again. It also tries by itself when the connection is back. */
const lostNet = (e) => e.net === true || api.trouble > S.since || /dynamically imported module|module script failed|importing a module/i.test(e.message);
const lost = () => html`<div class="card lost">${icon('offline')}<h1>${t('err.lost_t')}</h1><p>${t('err.lost')}</p><button class="btn" data-act="retry">${t('common.retry')}</button></div>`;
ACT.retry = () => hooks.render(); window.addEventListener('online', () => { if ($('.lost')) hooks.render(); });
/** A page that was open while a new version was published may miss a part of its own version. Then the new version is loaded. */
async function renewed(e) { if (!FIXED || !/module/i.test(e.message)) return false; try { const s = await (await fetch('./', { cache: 'no-store' })).text(), m = /"(v[\w.]+-[0-9a-f]+)\/js\/app\.js"/.exec(s); if (!m || asset('').includes('/' + m[1] + '/')) return false; location.reload(); return true; } catch { return false; } }
/** Puts the finished page on the screen. A change of page is blended where the browser can do it: the cover of a course grows
 *  from its tile into the head of the course page. The side menu keeps its position. */
function put(markup, blend, mine) {
  const swap = () => { if (!mine()) return; const side = $('nav.side'), y = side ? side.scrollTop : 0; $app().innerHTML = markup; const s = $('nav.side'); if (s) s.scrollTop = y; document.body.classList.remove('menu-open'); if (blend) window.scrollTo(0, 0); after(); delete root.dataset.busy; };
  if (blend && document.startViewTransition && !document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) { try { const v = document.startViewTransition(swap); v.ready.catch(() => {}); v.finished.catch(() => {}); return v.updateCallbackDone.catch(() => {}); } catch {} }
  swap();
}
// the picture that travels to the next page
document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href^="#/acourse/"],a[href^="#/academy/"]'), c = a && (a.closest('.weft,.acard,.aca-card,.aca-link') || a).querySelector('.cv'); if (!c) return; document.querySelectorAll('.cv').forEach((x) => { x.style.viewTransitionName = ''; }); document.querySelectorAll('.page-head>.cv').forEach((x) => { x.style.viewTransitionName = 'none'; }); c.style.viewTransitionName = 'cover'; }, true);
const after = () => { const h = $('#main h1'); if (h) { h.setAttribute('tabindex', '-1'); if (!S.keep) h.focus({ preventScroll: true }); } S.keep = false; linkLabels($('#main')); document.querySelectorAll('#main .tw').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1 && !e.querySelector('a,button,input,select')) { e.tabIndex = 0; e.setAttribute('role', 'group'); e.setAttribute('aria-label', t('common.table')); } }); document.dispatchEvent(new CustomEvent('dlp:rendered')); };
hooks.render = () => { S.keep = true; return render(); };
hooks.refreshMe = async () => { const r = await api.call('GET', '/api/me'); if (r.status === 200) { Object.assign(S, { user: r.body.user, tenant: r.body.tenant, facility: r.body.facility, institution: r.body.institution, summary: r.body.summary }); } return r; };
window.addEventListener('hashchange', () => { S.keep = false; render(); });

// ───────── layout ─────────
// Frame of every page as in the website template of the style guide: gold strip (notice, connection, language), white header with
// the logo at the top left and the tagline at the top right, gold menu bar for visitors or green side menu, AU sign-off at the bottom left.
function syncPill() {
  const q = api.outbox().length;
  return html`<span class="sync ${api.offline ? 'off' : q ? 'q' : ''}" role="status"><i></i>${api.offline ? t('sync.offline') : q ? t('sync.pending', { n: q }) : t('sync.online')}</span>`;
}
function langSelect() { return html`<label>${icon('translate')}<span class="sr">${t('common.language')}</span><select data-chg="lang" aria-label="${t('common.language')}">${Object.entries(languages()).map(([c, m]) => html`<option value="${c}" lang="${c}" ${lang() === c ? 'selected' : ''}>${m.name}${m.partial ? ' (beta)' : ''}</option>`)}</select></label>`; }
/** First name, without a title such as Dr. */
const first = (n) => n.split(' ').find((x) => !/\.$/.test(x)) || n;
/** What a person is called under the name: the profession of a learner, otherwise the role. */
const calling = (u) => (u.role === 'learner' && u.profession && u.profession !== 'other' ? t('prof.' + u.profession) : t('role.' + u.role));
function shell(user, body, bare) {
  const nav = user && !bare ? NAV[user.role] : null, cur = (p) => S.route === p || S.route.startsWith(p + '/') || (p === '/catalogue' && /^\/(acourse|study)\//.test(S.route)) || (p === '/labs' && S.route.startsWith('/lab/')), home = user ? '#' + homeFor(user.role) : '#/';
  return html`<a class="skip" href="#main">${t('common.skip')}</a>
  <div class="strip-top"><p>${api.mode === 'demo' ? html`${t('demo.banner')}<button class="plain" data-act="demo-reset">${t('demo.reset')}</button>` : ''}</p><div class="ctls">${syncPill()}${user ? html`<label class="simoff" title="${t('sync.simulate')}">${icon('offline')}<span>${t('sync.simulate')}</span><button class="switch" role="switch" aria-checked="${String(!!api.forcedOffline)}" aria-label="${t('sync.simulate')}" data-act="toggle-offline"></button></label>` : ''}${langSelect()}</div></div>
  <header class="top">${nav ? html`<button class="menubtn" data-act="menu" aria-expanded="false" aria-controls="side" aria-label="${t('nav.main')}">${icon('menu')}</button>` : ''}<a class="brand" href="${home}">${logo()}</a><a class="product" href="${home}">${t('app.short')}</a>${user ? html`<div class="who"><a class="me" href="#/account"><span class="sr">${t('nav.account')}${colon()} </span><span class="avatar" aria-hidden="true">${user.name.split(' ').map((x) => x[0]).slice(0, 2).join('')}</span><span>${first(user.name)}</span></a><button class="btn ghost sm out" data-act="logout" aria-label="${t('auth.logout')}">${icon('leave')}<span>${t('auth.logout')}</span></button></div>` : html`<a class="btn main sm signin-m" href="#/" data-act="signin">${t('auth.login')}</a>`}${tagline()}</header>
  ${languages()[lang()] && languages()[lang()].partial ? html`<p class="lang-note">${icon('translate')} ${t('common.partial')}</p>` : ''}
  ${!user ? html`<nav class="pubnav" aria-label="${t('nav.main')}">${ACA.filter(Array.isArray).slice(0, 5).map(([k, p]) => html`<a href="#${p}" ${cur(p) ? raw('aria-current="page"') : ''}>${t('nav.' + k)}</a>`)}<a href="#/verify/" ${/^\/verify/.test(route()) ? raw('aria-current="page"') : ''}>${t('nav.verify')}</a><a class="signin" href="#/" data-act="signin">${t('auth.login')}</a></nav>` : ''}
  <div class="layout ${/^\/study\//.test(S.route) ? 'focus' : ''}">${nav ? html`<nav class="side" id="side" aria-label="${t('nav.main')}"><div class="id"><b>${user.name}</b><span>${calling(user)}</span></div>${nav.map((n) => (Array.isArray(n) ? html`<button data-act="nav" data-to="${n[1]}" ${cur(n[1]) ? raw('aria-current="page"') : ''}>${icon(n[2])}<span>${t('nav.' + n[0])}</span></button>` : html`<div class="sep">${t('nav.g_' + n.slice(1))}</div>`))}<div class="sep"></div><button data-act="nav" data-to="/verify/" ${/^\/verify/.test(S.route) ? raw('aria-current="page"') : ''}>${icon('security')}<span>${t('nav.verify')}</span></button></nav><button class="scrim" data-act="menu" tabindex="-1" aria-label="${t('common.back')}"></button>` : ''}
  <main id="main" tabindex="-1">${body}</main></div>
  <footer><div class="foot-in">${signoff()}${tagline()}<nav aria-label="${t('app.short')}">${ACA.filter(Array.isArray).slice(0, 5).map(([k, p]) => html`<a href="#${p}">${t('nav.' + k)}</a>`)}<a href="#/verify/">${t('nav.verify')}</a><a href="#/register-institution">${t('land.register')}</a></nav><a class="site" href="https://africacdc.org" target="_blank" rel="noopener">africacdc.org</a></div><p class="foot-line"><span>${t('app.footer')}</span><span>v${VERSION}</span><span>${api.mode === 'server' ? t('app.mode_server') : t('app.mode_demo')}</span></p></footer>`;
}
const menu = (open) => { document.body.classList.toggle('menu-open', open); const b = $('.menubtn'); if (b) b.setAttribute('aria-expanded', String(open)); if (open) { const f = $('nav.side [aria-current]') || $('nav.side button'); if (f) setTimeout(() => f.focus(), 30); } else if (b && document.activeElement && document.activeElement.closest('nav.side')) b.focus(); };
ACT.menu = () => menu(!document.body.classList.contains('menu-open'));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) menu(false); });
// "Sign in" on the first page goes to the panel, elsewhere it opens the first page
ACT.signin = (el, e) => { const f = $('.land-login select, .land-login input'); if (f) { e.preventDefault(); f.focus(); f.scrollIntoView({ block: 'center' }); } };
ACT.nav = (el) => { document.body.classList.remove('menu-open'); go(el.dataset.to); };
ACT['toggle-offline'] = async () => { api.forcedOffline = !api.forcedOffline; if (!api.forcedOffline) { const r = await api.flush(); if (r && r.length) { toast(t('sync.synced', { n: r.length })); await hooks.refreshMe(); } } api.emit(); await redraw('[data-act="toggle-offline"]'); };
api.on(() => { const s = $('.sync'); if (s) s.outerHTML = str(syncPill()); });
/** Draws the same page again and gives the focus back to the control that was used. */
const redraw = async (sel) => { await hooks.render(); const e = $(sel); if (e) e.focus({ preventScroll: true }); };
CHG.lang = async (el) => { await setLang(el.value); document.title = t('app.name'); if (S.user && api.mode === 'server') api.call('PATCH', '/api/me', { lang: el.value }); await redraw('select[data-chg="lang"]'); };
ACT['demo-reset'] = () => { if (confirm(t('demo.reset_confirm'))) api.resetDemo(); };
ACT.logout = async () => { if (api.mode === 'server') await api.call('POST', '/api/logout', {}); else api.demoLogout(); api.forcedOffline = false; Object.assign(S, { user: null, tenant: null, facility: null, institution: null, summary: null }); aca.dropCatalog(); L0.phase = 'login'; L0.login = { step: 'creds' }; to('#/'); };

// ───────── login ─────────
const qrBox = (text) => raw(`<div class="qrbox" style="width:200px;max-width:100%;margin:8px auto" role="img" aria-label="QR">${toSvg(text, { margin: 2, cls: 'qr' })}</div>`);
/** The sign-in card (demo role picker, password, MFA steps). It names roles only, never a country or tenant. */
function loginCard() {
  const st = L0.login, demo = api.mode === 'demo';
  let inner;
  if (demo && st.step === 'creds') {
    // Demo sign-in: pick a role from a dropdown. The login screen names roles only, never a country or tenant.
    const opts = demoRoles(), sel = opts.some(([k]) => k === st.role) ? st.role : (opts[0] || [])[0];
    inner = html`<form data-form="demo-enter"><label for="drole">${t('auth.role_pick')}</label><select id="drole" class="f" name="role" data-chg="demo-role">${opts.map(([k]) => html`<option value="${k}" ${k === sel ? 'selected' : ''}>${t('auth.as_' + k)}</option>`)}</select><p class="desc" id="drole-desc" aria-live="polite">${sel ? t('auth.desc_' + sel) : ''}</p><button class="btn main" type="submit">${t('auth.enter')}</button></form>`;
  }
  else if (st.step === 'creds') inner = html`<h2>${t('auth.login')}</h2><form data-form="login"><label for="le">Email</label><input id="le" name="email" type="email" autocomplete="username" value="${st.email || ''}" required><label for="lp">${t('auth.password')}</label><input id="lp" name="password" type="password" autocomplete="current-password" required>${st.err ? html`<p class="err" role="alert">${st.err}</p>` : ''}<button class="btn main" style="margin-top:14px">${t('auth.login')}</button></form>`;
  else if (st.step === 'mfa') inner = html`<h2>🔐 ${t('auth.mfa_title')}</h2><p class="small">${t('auth.mfa_help')}</p><form data-form="mfa"><label for="mc">${st.recovery ? t('auth.recovery_code') : t('auth.code')}</label><input id="mc" name="code" inputmode="${st.recovery ? 'text' : 'numeric'}" autocomplete="one-time-code" required ${st.recovery ? '' : 'pattern="[0-9]{6}" maxlength="6"'}>${st.err ? html`<p class="err" role="alert">${st.err}</p>` : ''}<button class="btn" style="margin-top:14px;width:100%">${t('auth.verify')}</button></form><button class="btn ghost sm" style="margin-top:8px" data-act="mfa-recovery">${st.recovery ? t('auth.use_code') : t('auth.use_recovery')}</button>`;
  else if (st.step === 'setup') inner = html`<h2>🔐 ${t('auth.mfa_setup')}</h2><p class="small">${t('auth.mfa_setup_help')}</p>${qrBox(st.otpauth)}<p class="small">${t('auth.mfa_manual')}${colon()} <span class="mono">${st.secret}</span></p><form data-form="mfa-confirm"><label for="mc">${t('auth.code')}</label><input id="mc" name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" required>${st.err ? html`<p class="err" role="alert">${st.err}</p>` : ''}<button class="btn" style="margin-top:14px;width:100%">${t('auth.enable')}</button></form>`;
  else if (st.step === 'codes') inner = html`<h2>✅ ${t('auth.recovery_title')}</h2><p class="small">${t('auth.recovery_help')}</p><pre class="mono card tint">${st.codes.join('\n')}</pre><div class="row"><button class="btn ghost" data-act="codes-dl">⬇ ${t('auth.download')}</button><button class="btn" data-act="codes-done">${t('auth.saved_continue')}</button></div>`;
  return html`<div class="card logincard">${inner}</div>`;
}
// Role choices shown on the demo login (role key -> demo account email prefix). Kept to one account per role.
const DEMO_ROLES = [['learner', 'learner'], ['hmis', 'hmis'], ['trainer', 'trainer.mr'], ['facility', 'facility.mr'], ['designer', 'designer'], ['coursem', 'course.manager'], ['academy', 'academy'], ['ms', 'admin.mr'], ['super', 'super']];
const demoUser = (k) => { const e = (DEMO_ROLES.find((r) => r[0] === k) || [])[1]; return e && api.demoPersonas().find((u) => u.email.split('@')[0] === e); };
const demoRoles = () => (api.people ? DEMO_ROLES : DEMO_ROLES.filter(([k]) => demoUser(k)));
CHG['demo-role'] = (el) => { L0.login.role = el.value; const p = $('#drole-desc'); if (p) p.textContent = t('auth.desc_' + el.value); };
FORM['demo-enter'] = async (f, d) => { if (api.people) { const b = f.querySelector('button'); b.disabled = true; b.textContent = t('common.loading'); await api.people; } const u = demoUser(d.get('role')); if (!u) return; api.demoLogin(u.id); await enter(); };
/** Opens an address; draws it again if it is the current one. */
const to = (h) => { if (location.hash === h) { S.keep = false; render(); } else location.hash = h; };
const enter = async () => { const r = await hooks.refreshMe(); if (r.status !== 200) { L0.phase = 'login'; return render(); } L0.phase = 'app'; if (S.user.lang && languages()[S.user.lang] && S.user.lang !== lang()) await setLang(S.user.lang); to('#' + homeFor(S.user.role)); };
/** Shows the next step of the sign-in (or its message) in the same place, with the focus in its first field. */
const nextStep = async () => { await hooks.render(); const e = $('.land-login input'); if (e) e.focus({ preventScroll: true }); };
FORM.login = async (f, d) => {
  const r = await api.call('POST', '/api/login', { email: d.get('email'), password: d.get('password') }); const b = r.body;
  if (r.status === 200 && b.mfaRequired) L0.login = { step: 'mfa', token: b.mfaToken }; else if (r.status === 200 && b.mfaSetupRequired) { const s = await api.call('POST', '/api/mfa/setup', { setupToken: b.setupToken }); if (s.status !== 200) L0.login = { step: 'creds', err: errText(s.body.error) }; else L0.login = { step: 'setup', token: b.setupToken, secret: s.body.secret, otpauth: s.body.otpauth }; }
  else if (r.status === 200) return enter(); else L0.login = { step: 'creds', err: errText(b.error), email: d.get('email') };
  nextStep();
};
ACT['mfa-recovery'] = () => { L0.login.recovery = !L0.login.recovery; L0.login.err = ''; nextStep(); };
FORM.mfa = async (f, d) => { const r = await api.call('POST', '/api/login/mfa', { mfaToken: L0.login.token, ...(L0.login.recovery ? { recovery: d.get('code') } : { code: d.get('code') }) }); if (r.status === 200) return enter(); L0.login.err = errText(r.body.error); nextStep(); };
FORM['mfa-confirm'] = async (f, d) => { const r = await api.call('POST', '/api/mfa/confirm', { setupToken: L0.login.token, code: d.get('code') }); if (r.status === 200) { L0.login = { step: 'codes', codes: r.body.recoveryCodes }; return nextStep(); } L0.login.err = errText(r.body.error); nextStep(); };
ACT['codes-dl'] = () => import('./ui.js').then((u) => u.download('africacdc-dlp-recovery-codes.txt', L0.login.codes.join('\n') + '\n', 'text/plain'));
ACT['codes-done'] = () => enter();

// ───────── account / forced password change ─────────
const pwForm = (forced) => html`<form data-form="pw"><label for="pc">${t('auth.current_password')}</label><input id="pc" name="current" type="password" autocomplete="current-password" required><label for="pn">${t('auth.new_password')}</label><input id="pn" name="password" type="password" autocomplete="new-password" minlength="10" required><p class="hint">${t('auth.pw_rules')}</p><label for="pn2">${t('auth.confirm_password')}</label><input id="pn2" name="again" type="password" autocomplete="new-password" required><button class="btn" style="margin-top:12px">${t('common.save')}</button></form>`;
const forcePw = () => html`<div class="login"><div class="card"><h2>🔑 ${t('auth.must_change')}</h2><p class="small">${t('auth.must_change_help')}</p>${pwForm(true)}</div></div>`;
FORM.pw = async (f, d) => { if (d.get('password') !== d.get('again')) return toast(t('auth.pw_mismatch'), 'bad'); const r = await api.call('POST', '/api/password', { current: d.get('current'), password: d.get('password') }); if (r.status !== 200) return toast(r.body.problems ? t('auth.pw_weak') + ': ' + r.body.problems.join(', ') : errText(r.body.error), 'bad'); S.user.mustChange = false; toast(t('common.saved')); f.reset(); await hooks.refreshMe(); render(); };
async function account() {
  const u = S.user;
  return html`<h1>${t('nav.account')}</h1><div class="grid g2"><div class="card"><h3>${u.name}</h3><p class="small muted">${u.email}</p><p>${t('role.' + u.role)} · ${S.tenant ? S.tenant.name : ''}${S.facility ? ' · ' + S.facility.name : ''}${S.institution ? ' · ' + S.institution.name : ''}</p><p class="small">${u.mfa ? '🔐 ' + t('account.mfa_on') : t('account.mfa_off')}</p></div>
  ${api.mode === 'server' ? html`<div class="card"><h3>${t('auth.change_password')}</h3>${pwForm(false)}</div>` : html`<div class="card"><p class="small muted">${t('account.demo_note')}</p></div>`}
  <div class="card"><h3>${t('account.privacy')}</h3><p class="small">${t('account.privacy_text')}</p>${['learner', 'trainer'].includes(u.role) ? html`<button class="btn ghost sm" data-act="my-export">⬇ ${t('account.export_mine')}</button>` : ''}</div></div>`;
}
ACT['my-export'] = async () => { const [a, b, c] = await Promise.all([api.call('GET', '/api/me'), api.call('GET', '/api/me/ceu'), api.call('GET', '/api/me/certificates')]); (await import('./ui.js')).download('my-data.json', JSON.stringify({ profile: a.body, ceu: b.body, certificates: c.body }, null, 2), 'application/json'); };

// ───────── event delegation (CSP-safe: no inline handlers) ─────────
const inDlg = (e) => e.target.closest && e.target.closest('dialog#dlg');
// a dialog's own listeners handle (and preventDefault) its events; its re-render can detach e.target before the event reaches here
document.addEventListener('click', (e) => { if (e.defaultPrevented || inDlg(e)) return; const el = e.target.closest('[data-act]'); if (el && ACT[el.dataset.act]) { if (el.tagName === 'A' && !el.getAttribute('href')) e.preventDefault(); const r = ACT[el.dataset.act](el, e); if (r && r.catch) r.catch((x) => { console.error(x); toast(errText('generic'), 'bad'); }); } });
document.addEventListener('submit', (e) => { if (e.defaultPrevented || inDlg(e)) return; const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); const h = FORM[f.dataset.form]; if (h) Promise.resolve(h(f, new FormData(f))).catch((x) => { console.error(x); toast(errText('generic'), 'bad'); }); });
document.addEventListener('input', (e) => { const el = e.target.closest('[data-in]'); if (el && INPUT[el.dataset.in]) INPUT[el.dataset.in](el, e); });
document.addEventListener('change', (e) => { const el = e.target.closest('[data-chg]'); if (el && CHG[el.dataset.chg]) Promise.resolve(CHG[el.dataset.chg](el, e)).catch(console.error); });

ACT.print = () => window.print();
// a page with a place for a simulator, a video or a lab calls for the programs; once they are there, they fill such places themselves
document.addEventListener('dlp:rendered', () => { if (running || !document.querySelector(HOSTS)) return; PART.practice().then(() => document.dispatchEvent(new CustomEvent('dlp:rendered'))).catch((e) => { console.error(e); toast(errText('network'), 'bad'); }); });

// ───────── boot ─────────
// Whoever points at a course or touches it will probably open it: its file is fetched at that moment, so the page opens sooner.
for (const ev of ['pointerover', 'touchstart', 'focusin']) document.addEventListener(ev, (e) => { const a = e.target.closest && e.target.closest('a[href^="#/acourse/"],a[href^="#/study/"]'); if (a) api.fetchCourse(a.getAttribute('href').split('/')[2]).catch(() => {}); }, { passive: true });
/** After the first page, quietly in the background: the other parts of the program, all courses and the frontline modules, then the
 *  copy for work without a connection. Not in advance where the connection is very weak or the visitor saves data. */
async function follow() {
  const net = navigator.connection || {}, thrifty = net.saveData || /2g/.test(net.effectiveType || '');
  if (!thrifty) { await Promise.allSettled([PART.learner(), PART.practice(), ...(S.user && S.user.role === 'learner' ? [] : [PART.admin(), PART.staff()])]); await api.fetchAll(); await api.frontline().catch(() => {}); }
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) return;
  try { await navigator.serviceWorker.register('sw.js'); if (!thrifty) await api.keepAll(); } catch { /* the platform also works without the stored copy */ }
}
const weak = () => { const b = $('.opening'); if (!b) return; b.innerHTML = '<img src="' + asset('brand/seal.svg') + '" alt="" width="84" height="84"><p>The connection is weak. / La connexion est faible.</p><button type="button" class="btn">Try again / Réessayer</button>'; b.querySelector('button').onclick = () => location.reload(); };
(async function boot() {
  try { sessionStorage.removeItem('dlp-open'); } catch { /* no storage */ }
  const saved = (() => { try { return localStorage.getItem('dlp-lang'); } catch { return null; } })();
  try { await Promise.all([initI18n(saved || (navigator.language || 'en').slice(0, 2)).then(() => { document.title = t('app.name'); }), api.init()]); } catch (e) { console.error(e); return weak(); }
  if (api.mode === 'server') { const c = await api.call('GET', '/api/curriculum'); S.cur = c.body; } else S.cur = api.starter.cur;
  const mine = await (api.mode === 'server' ? api.call('GET', '/api/me') : api.demoUser() ? hooks.refreshMe() : { status: 401 });
  if (api.mode === 'server' && mine.status === 200) Object.assign(S, { user: mine.body.user, tenant: mine.body.tenant, facility: mine.body.facility, institution: mine.body.institution, summary: mine.body.summary });
  L0.phase = S.user ? 'app' : 'login';
  watchIcons(); await render(); await api.people; window.__ready = true; // for the browser tests
  (window.requestIdleCallback || ((f) => setTimeout(f, 500)))(follow, { timeout: 3000 });
})();
