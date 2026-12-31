// Public first page: the message, the sign-in panel, and one line for every tool. At the start of a line stands the official logo of
// the tool; all its courses float out from there, from left to right, without end (from right to left in Arabic). The course that
// crosses the middle of its line is highlighted. Below: search, how learning works, pathways, materials. The page names roles, never countries.
import { html, raw, $ } from './ui.js';
import { t } from './i18n.js';
import { ACT, INPUT, FORM, go } from './state.js';
import { catalog, bestOf, loc, plain, hrs, cn, tx, level, setSearch } from './academy.js';
import { toolsOf, toolOf, toolLogo, toolName, subject } from './marks.js';
import { icon } from './icons.js';

const order = (a, b) => a.level - b.level || a.code.localeCompare(b.code);

// ───────── lines ─────────
// A tile is as wide as its title needs in two rows, measured in the type of the page (css/site.css, .weft .t).
let ruler = null; const known = new Map();
const measure = (s) => { if (!ruler) { ruler = document.createElement('canvas').getContext('2d'); ruler.font = `700 16.32px ${getComputedStyle(document.body).fontFamily}`; } return ruler.measureText(s).width; };
const width = (s) => { if (!known.has(s)) { const W = s.split(' '); let best = measure(s); for (let i = 1; i < W.length; i++) best = Math.min(best, Math.max(measure(W.slice(0, i).join(' ')), measure(W.slice(i).join(' ')))); known.set(s, Math.ceil(Math.max(196, best)) + 40); } return known.get(s); };
const tile = (c, copy) => html`<li><a class="weft" href="#/acourse/${c.id}" draggable="false" style="--w:${width(c.title)}px" ${copy ? raw('tabindex="-1"') : ''}><span class="c"><b>${c.code}</b>${level(c.difficulty)}<span>${hrs(c.minutes)}</span></span><span class="t">${tx(c.title, c.language || 'en')}</span></a></li>`;
const SPEED = [46, 56, 42, 50, 40, 44, 52, 48];
/** One line: head with logo, and the set of tiles with as many copies as the loop needs. Only the first set is read aloud. */
function line({ academy, tool, name, courses }, i) {
  const set = courses.reduce((a, c) => a + width(c.title) + 12, 0), n = Math.ceil(Math.max(typeof innerWidth === 'number' ? innerWidth : 0, 1500) / set) + 1;
  return html`<section class="line k${i % 3}"><div class="line-head">${tool ? toolLogo(tool) : subject(academy, name)}<a class="line-n" href="#/academy/${academy}" aria-label="${name}, ${cn('aca.courses_n', courses.length)}">${cn('aca.courses_n', courses.length)}${icon('next')}</a></div>
    <div class="strip" data-speed="${SPEED[i % SPEED.length]}" data-n="${n}"><div class="strip-run">${Array.from({ length: n }, (_, k) => html`<ul class="strip-set" ${k ? raw('aria-hidden="true"') : ''}>${courses.map((c) => tile(c, !!k))}</ul>`)}</div></div></section>`;
}

/** login = the sign-in card (rendered by app.js). */
export async function landing(login) {
  const C = await catalog(), one = bestOf(C.courses), of = Object.fromEntries(C.academies.map((a) => [a.id, one.filter((c) => c.academy === a.id).sort(order)]));
  // an academy for two tools gets two lines, so that every line has one logo
  const lines = C.academies.flatMap((a) => (toolsOf(a.id).length ? toolsOf(a.id).map((tool) => ({ academy: a.id, tool, name: toolName(tool), courses: of[a.id].filter((c) => toolOf(a.id, c.code) === tool) })) : [{ academy: a.id, name: plain(a, 'short'), courses: of[a.id] }])).filter((x) => x.courses.length);
  const sum = (f) => one.reduce((a, c) => a + f(c), 0), docs = C.courses.reduce((a, c) => a + c.docs.length, 0), F = C.pathways.filter((p) => p.featured), steps = [['book', 1], ['touch', 2], ['exam', 3], ['certificate', 4]];
  return html`<div class="land"><section class="stage land-hero"><div class="stage-in"><h1>${t('land.title')}</h1><p class="lead">${t('land.lead')}</p><div class="land-login">${login}</div></div>
  <div class="cloth" role="region" aria-label="${t('land.cloth')}" style="--n:${lines.length}">${lines.map(line)}<button class="cloth-btn" type="button" data-act="cloth" aria-pressed="false">${icon('pause')}<span>${t('land.pause')}</span></button></div></section>
  <section class="band" id="courses"><div class="find-head"><div><h2>${t('land.find')}</h2><p class="intro">${t('land.find_t', { c: one.length, a: C.academies.length, l: sum((c) => c.lessons), b: C.labs.length })}</p></div><form data-form="aca-find" class="land-search" role="search"><label class="sr" for="lq">${t('aca.search')}</label><input id="lq" type="search" name="q" data-in="land-q" autocomplete="off" placeholder="${t('aca.search_ph')}"><button class="btn">${icon('search')}${t('aca.search')}</button></form></div>
  <button class="btn ghost" type="button" data-act="toc" aria-expanded="false" aria-controls="toc">${t('land.list')}</button>
  <div class="toc" id="toc" hidden>${C.academies.map((a) => html`<section class="toc-a"><h3 style="margin:0"><a class="aca-link" href="#/academy/${a.id}">${loc(a, 'title')}</a></h3><ol>${of[a.id].map((c) => html`<li><a href="#/acourse/${c.id}"><b>${c.code}</b><span>${tx(c.title, c.language || 'en')}</span><span>${hrs(c.minutes)}</span></a></li>`)}</ol></section>`)}</div><p class="land-none" role="status" hidden>${t('land.none')}</p></section>
  <section class="band sand"><h2>${t('land.how')}</h2><ol class="steps4">${steps.map(([i, n]) => html`<li>${icon(i)}<b>${t('land.h_' + n)}</b><p>${t('land.h_' + n + 't')}</p></li>`)}</ol></section>
  <section class="band"><div class="paths"><div><h2>${t('land.pathways')}</h2><p class="intro">${t('land.pathways_t', { n: C.pathways.length })}</p><p style="margin-top:22px"><a class="btn ghost" href="#/pathways">${t('aca.all_paths')}</a></p></div><ul>${F.map((p) => html`<li><a href="#/pathways/${p.id}"><span><b>${loc(p, 'title')}</b><span>${loc(p, 'desc')}</span></span><span>${cn('aca.courses_n', p.courses.length)}</span></a></li>`)}</ul></div></section>
  <section class="band gold"><div class="mats"><div><h2>${t('land.resources')}</h2><p>${t('land.resources_t', { n: docs, d: C.datasets.length })}</p></div><div class="row"><a class="btn" href="#/library">${t('nav.library')}</a><a class="btn ghost" href="#/labs">${t('nav.labs')}</a><a class="btn ghost" href="#/register-institution">${t('land.register')}</a></div></div></section></div>`;
}
// The list of all courses opens with its button, or shows the hits while the visitor types; the search button also looks into lessons and topics.
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const list = () => { const q = $('#lq'), b = $('[data-act="toc"]'), box = $('#toc'); if (!box) return; const W = norm(q.value).split(/\s+/).filter(Boolean), open = b.getAttribute('aria-expanded') === 'true'; let any = false; box.querySelectorAll('.toc-a').forEach((s) => { const head = norm(s.querySelector('h3').textContent); let n = 0; s.querySelectorAll('li').forEach((li) => { const x = head + ' ' + norm(li.textContent), hit = W.every((w) => x.includes(w)); li.hidden = !hit; if (hit) n++; }); s.hidden = !n; any = any || n > 0; }); box.hidden = !(open || W.length); b.hidden = !open && W.length > 0; $('.land-none').hidden = any; };
INPUT['land-q'] = list;
ACT.toc = (b) => { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(open)); b.textContent = t(open ? 'land.list_hide' : 'land.list'); list(); };
FORM['aca-find'] = (f, d) => { setSearch(String(d.get('q') || '')); go('/catalogue'); };

// ───────── movement ─────────
// Every line is one Web Animation (it runs beside the page and stays smooth). Pointing at a line or dragging it slows it, the button
// stops all. Where the device asks for less motion, the lines wait until the visitor starts them.
let live = null, paused = null; // paused: the choice of the visitor on this visit; null = as the device wants it
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const stop = () => { if (!live) return; live.obs.forEach((o) => o.disconnect()); live.S.forEach((s) => s.an.cancel()); cancelAnimationFrame(live.raf); live = null; };
function start(root) {
  stop(); const L = live = { root, S: [], obs: [], raf: 0, off: paused === null ? calm() : paused, seen: true }, dir = document.documentElement.dir === 'rtl' ? -1 : 1;
  for (const el of root.querySelectorAll('.strip')) {
    // the course on the middle of the line is highlighted, until the next one arrives there
    let on = null; const mid = new IntersectionObserver((es) => { const e = es.filter((x) => x.isIntersecting).pop(); if (!e || e.target === on) return; if (on) on.classList.remove('on'); on = e.target; on.classList.add('on'); }, { root: el, rootMargin: '0px -50% 0px -50%' }); el.querySelectorAll('.weft').forEach((x) => mid.observe(x)); L.obs.push(mid);
    const run = el.firstElementChild, n = +el.dataset.n, w = run.firstElementChild.getBoundingClientRect().width || 2000, dur = (w / +el.dataset.speed) * 1000, from = `translate3d(${dir * -100 / n}%,0,0)`;
    const an = run.animate([{ transform: from }, { transform: 'translate3d(0,0,0)' }], { duration: dur, iterations: Infinity }); an.currentTime = dur * (1000 + L.S.length * 0.23); // far from zero, so that a line can also be pushed back
    const s = { el, an, w, dur, rate: 1, hold: false, dir }; L.S.push(s); bindHand(s, L);
  }
  const eye = new IntersectionObserver((es) => { L.seen = es[0].isIntersecting; glide(L); }); eye.observe(root); L.obs.push(eye); if (L.off) L.S.forEach((s) => { s.rate = 0; s.an.pause(); }); paint(L);
}
/** Brings every line softly to the speed that it should have now. */
function glide(L) {
  if (L.raf) return; const tick = () => { L.raf = 0; if (live !== L) return; let busy = false; for (const s of L.S) { if (s.drag) continue; const want = L.off || !L.seen || s.hold ? 0 : 1, d = want - s.rate; if (Math.abs(d) < 0.02) { if (s.rate !== want) { s.rate = want; set(s); } continue; } s.rate += d * 0.14; set(s); busy = true; } if (busy) L.raf = requestAnimationFrame(tick); }; L.raf = requestAnimationFrame(tick);
}
const set = (s) => { if (Math.abs(s.rate) < 0.001) s.an.pause(); else { s.an.playbackRate = s.rate; if (s.an.playState === 'paused') s.an.play(); } };
const push = (s, px) => { s.an.currentTime += (s.dir * px / s.w) * s.dur; };
function bindHand(s, L) {
  const { el } = s; let x0 = 0, last = 0, at = 0, v = 0, moved = false;
  el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { s.hold = true; glide(L); } }); el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !s.drag) { s.hold = false; glide(L); } });
  el.addEventListener('pointerdown', (e) => { if (e.button) return; s.drag = true; moved = false; x0 = last = e.clientX; at = e.timeStamp; v = 0; s.an.pause(); });
  const move = (e) => { if (!s.drag) return; const dx = e.clientX - last; if (!moved && Math.abs(e.clientX - x0) > 6) { moved = true; el.classList.add('drag'); try { el.setPointerCapture(e.pointerId); } catch {} } if (!moved) return; push(s, dx); v = 0.7 * v + 0.3 * (dx / Math.max(1, e.timeStamp - at)); last = e.clientX; at = e.timeStamp; };
  const up = (e) => { if (!s.drag) return; s.drag = false; el.classList.remove('drag'); s.hold = e.pointerType === 'mouse' && el.matches(':hover'); s.rate = moved ? Math.max(-14, Math.min(14, (s.dir * v * s.dur) / s.w)) : 0; set(s); glide(L); };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  // keyboard: the line waits and brings the tile that has the focus into view
  el.addEventListener('focusin', (e) => { const a = e.target.closest('.weft'); if (!a || !a.matches(':focus-visible')) return; s.hold = true; s.rate = 0; s.an.pause(); el.scrollLeft = 0; const b = el.getBoundingClientRect(), r = a.getBoundingClientRect(); push(s, b.left + b.width / 2 - (r.left + r.width / 2)); });
  el.addEventListener('focusout', () => { s.hold = false; glide(L); });
}
const paint = (L) => { const b = L.root.querySelector('.cloth-btn'); if (!b) return; b.setAttribute('aria-pressed', String(L.off)); b.innerHTML = `${icon(L.off ? 'play' : 'pause').__raw}<span></span>`; b.title = b.lastChild.textContent = t(L.off ? 'land.play' : 'land.pause'); };
ACT.cloth = () => { if (!live) return; paused = live.off = !live.off; paint(live); glide(live); };
if (typeof document !== 'undefined') document.addEventListener('dlp:rendered', () => { const r = document.querySelector('.cloth'); if (r) { if (!live || live.root !== r) start(r); } else stop(); });
if (typeof matchMedia === 'function') matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => { paused = null; const r = document.querySelector('.cloth'); if (r) start(r); });
