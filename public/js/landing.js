// Public first page: the message, the sign-in panel and a "cloth" of four strips with every academy and every course. The strips
// move from left to right without gaps (from right to left in Arabic); the tile that crosses the middle is highlighted. Below:
// all courses as a list, how learning works, certification pathways and materials. The page names roles, never countries.
import { html, raw, $ } from './ui.js';
import { t } from './i18n.js';
import { ACT, INPUT, FORM, go } from './state.js';
import { catalog, bestOf, loc, plain, hrs, cn, tx, level, setSearch } from './academy.js';
import { cover, PANEL } from './covers.js';
import { icon } from './icons.js';

const store = { get: () => { try { return localStorage.getItem('dlp-cloth'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('dlp-cloth', v); } catch {} } };
const order = (a, b) => a.level - b.level || a.code.localeCompare(b.code);

// ───────── tiles ─────────
const tile = (c, copy) => html`<li><a class="weft" href="#/acourse/${c.id}" draggable="false" ${copy ? raw('tabindex="-1"') : ''}><span class="${cover(c.academy, c.code, c.level)}"></span><span><span class="acode">${c.code}<em>${hrs(c.minutes)}</em></span><span class="t">${tx(c.title, c.language || 'en')}</span><span class="m">${level(c.difficulty)}<span>${cn('aca.lessons_n', c.lessons)}</span></span></span></a></li>`;
const acaTile = (a, cs, copy) => { const [g, i] = PANEL[a.id] || PANEL.dhis2; return html`<li><a class="weft aca" href="#/academy/${a.id}" draggable="false" style="--g:${g};--i:${i}" ${copy ? raw('tabindex="-1"') : ''}><span class="${cover(a.id)}"></span><span><span class="t">${plain(a, 'short')}</span><span class="m"><span>${cn('aca.courses_n', cs.length)}</span><span>${hrs(cs.reduce((x, c) => x + c.minutes, 0))}</span></span></span></a></li>`; };
/** One strip: the set of tiles and its copies, which close the loop. Only the first set is read aloud. */
const strip = (tiles, speed, copies = 2) => html`<div class="strip" data-speed="${speed}" data-n="${copies}"><div class="strip-run">${Array.from({ length: copies }, (_, k) => html`<ul class="strip-set" ${k ? raw('aria-hidden="true"') : ''}>${tiles(!!k)}</ul>`)}</div></div>`;

/** login = the sign-in card (rendered by app.js). */
export async function landing(login) {
  const C = await catalog(), one = bestOf(C.courses), of = Object.fromEntries(C.academies.map((a) => [a.id, one.filter((c) => c.academy === a.id).sort(order)])), all = C.academies.flatMap((a) => of[a.id]);
  // neighbours in a strip come from different academies: every seventh course of the list in turn
  const step = [7, 5, 3, 11, 1].find((k) => { let a = k, b = all.length; while (b) [a, b] = [b, a % b]; return a === 1; }), mixed = all.map((_, i) => all[(i * step) % all.length]), third = Math.ceil(mixed.length / 3), rows = [0, 1, 2].map((i) => mixed.slice(i * third, (i + 1) * third));
  const sum = (f) => one.reduce((a, c) => a + f(c), 0), docs = C.courses.reduce((a, c) => a + c.docs.length, 0), F = C.pathways.filter((p) => p.featured), courses = (r, s) => strip((copy) => r.map((c) => tile(c, copy)), s);
  const steps = [['book', 1], ['touch', 2], ['exam', 3], ['certificate', 4]];
  return html`<div class="land"><section class="stage land-hero"><div class="stage-in"><h1>${t('land.title')}</h1><p class="lead">${t('land.lead')}</p><div class="land-login">${login}</div></div>
  <div class="cloth" role="region" aria-label="${t('land.cloth')}">${courses(rows[0], 44)}${strip((copy) => C.academies.map((a) => acaTile(a, of[a.id], copy)), 30, 3)}${courses(rows[1], 52)}${courses(rows[2], 38)}<button class="cloth-btn" type="button" data-act="cloth" aria-pressed="false">${icon('pause')}<span>${t('land.pause')}</span></button></div></section>
  <section class="band" id="courses"><div class="find-head"><div><h2>${t('land.find')}</h2><p class="intro">${t('land.find_t', { c: one.length, a: C.academies.length, l: sum((c) => c.lessons), b: C.labs.length })}</p></div><form data-form="aca-find" class="land-search" role="search"><label class="sr" for="lq">${t('aca.search')}</label><input id="lq" type="search" name="q" data-in="land-q" autocomplete="off" placeholder="${t('aca.search_ph')}"><button class="btn">${icon('search')}${t('aca.search')}</button></form></div>
  <div class="toc">${C.academies.map((a) => html`<section class="toc-a"><h3 style="margin:0"><a class="aca-link" href="#/academy/${a.id}"><span class="${cover(a.id)}" style="--cz:.55"></span><span>${loc(a, 'title')}</span></a></h3><ol>${of[a.id].map((c) => html`<li><a href="#/acourse/${c.id}"><b>${c.code}</b><span>${tx(c.title, c.language || 'en')}</span><span>${hrs(c.minutes)}</span></a></li>`)}</ol></section>`)}</div><p class="land-none" role="status" hidden>${t('land.none')}</p></section>
  <section class="band sand"><h2>${t('land.how')}</h2><ol class="steps4">${steps.map(([i, n]) => html`<li>${icon(i)}<b>${t('land.h_' + n)}</b><p>${t('land.h_' + n + 't')}</p></li>`)}</ol></section>
  <section class="band"><div class="paths"><div><h2>${t('land.pathways')}</h2><p class="intro">${t('land.pathways_t', { n: C.pathways.length })}</p><p style="margin-top:22px"><a class="btn ghost" href="#/pathways">${t('aca.all_paths')}</a></p></div><ul>${F.map((p) => html`<li><a href="#/pathways/${p.id}"><span class="${cover(p.academy)}" style="--cz:.46"></span><span><b>${loc(p, 'title')}</b><span>${loc(p, 'desc')}</span></span><span>${cn('aca.courses_n', p.courses.length)}</span></a></li>`)}</ul></div></section>
  <section class="band gold"><div class="mats"><div><h2>${t('land.resources')}</h2><p>${t('land.resources_t', { n: docs, d: C.datasets.length })}</p></div><div class="row"><a class="btn" href="#/library">${t('nav.library')}</a><a class="btn ghost" href="#/labs">${t('nav.labs')}</a><a class="btn ghost" href="#/register-institution">${t('land.register')}</a></div></div></section></div>`;
}
// the list narrows down while the visitor types; the button searches lessons and topics in the catalogue as well
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
INPUT['land-q'] = (el) => { const W = norm(el.value).split(/\s+/).filter(Boolean); let any = false; document.querySelectorAll('.toc-a').forEach((s) => { const head = norm(s.querySelector('h3').textContent); let n = 0; s.querySelectorAll('li').forEach((li) => { const x = head + ' ' + norm(li.textContent), hit = W.every((w) => x.includes(w)); li.hidden = !hit; if (hit) n++; }); s.hidden = !n; any = any || n > 0; }); const e = $('.land-none'); if (e) e.hidden = any; };
FORM['aca-find'] = (f, d) => { setSearch(String(d.get('q') || '')); go('/catalogue'); };

// ───────── movement ─────────
// Every strip is one Web Animation (it runs beside the page and stays smooth). Hovering or dragging slows one strip, the
// button stops all, and visitors who asked their device for less motion get rows that they move themselves.
let live = null;
const stop = () => { if (!live) return; live.obs.forEach((o) => o.disconnect()); live.S.forEach((s) => s.an.cancel()); cancelAnimationFrame(live.raf); live = null; };
function start(root) {
  stop(); const still = matchMedia('(prefers-reduced-motion: reduce)').matches; root.classList.toggle('still', still);
  const L = live = { root, S: [], obs: [], raf: 0, off: store.get() === 'off', seen: true }, dir = document.documentElement.dir === 'rtl' ? -1 : 1;
  for (const el of root.querySelectorAll('.strip')) {
    // the tile on the middle line of the strip is highlighted
    const mid = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)), { root: el, rootMargin: '0px -50% 0px -50%' }); el.querySelectorAll('.weft').forEach((x) => mid.observe(x)); L.obs.push(mid); if (still) continue;
    const run = el.firstElementChild, n = +el.dataset.n, w = run.firstElementChild.getBoundingClientRect().width || 4000, dur = (w / +el.dataset.speed) * 1000, from = `translate3d(${dir * -100 / n}%,0,0)`;
    const an = run.animate([{ transform: from }, { transform: 'translate3d(0,0,0)' }], { duration: dur, iterations: Infinity }); an.currentTime = dur * (1000 + L.S.length * 0.23); // far from zero, so that a strip can also be pushed back
    const s = { el, an, w, dur, rate: 1, hold: false, dir }; L.S.push(s); bindHand(s, L);
  }
  if (still) return;
  const eye = new IntersectionObserver((es) => { L.seen = es[0].isIntersecting; glide(L); }); eye.observe(root); L.obs.push(eye); if (L.off) L.S.forEach((s) => { s.rate = 0; s.an.pause(); }); paint(L);
}
/** Brings every strip softly to the speed that it should have now. */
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
  // keyboard: the strip waits and brings the tile that has the focus into view
  el.addEventListener('focusin', (e) => { const a = e.target.closest('.weft'); if (!a || !a.matches(':focus-visible')) return; s.hold = true; s.rate = 0; s.an.pause(); el.scrollLeft = 0; const b = el.getBoundingClientRect(), r = a.getBoundingClientRect(); push(s, b.left + b.width / 2 - (r.left + r.width / 2)); });
  el.addEventListener('focusout', () => { s.hold = false; glide(L); });
}
const paint = (L) => { const b = L.root.querySelector('.cloth-btn'); if (!b) return; b.setAttribute('aria-pressed', String(L.off)); b.innerHTML = `${icon(L.off ? 'play' : 'pause').__raw}<span></span>`; b.lastChild.textContent = t(L.off ? 'land.play' : 'land.pause'); };
ACT.cloth = () => { if (!live) return; live.off = !live.off; store.set(live.off ? 'off' : 'on'); paint(live); glide(live); };
if (typeof document !== 'undefined') document.addEventListener('dlp:rendered', () => { const r = document.querySelector('.cloth'); if (r) { if (!live || live.root !== r) start(r); } else stop(); });
if (typeof matchMedia === 'function') matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => { const r = document.querySelector('.cloth'); if (r) start(r); });
