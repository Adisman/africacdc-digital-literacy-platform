// Animated training videos: tool screencasts generated from the simulators, and concept explainer animations.
// Everything is drawn on a fixed 1280×720 stage that is scaled to fit. renderAt(t) draws the exact frame for time t,
// so the same code plays in the browser (offline, EN/FR, captions) and renders the MP4 files (scripts/render-videos.mjs).
import { html, raw, str, toast } from './ui.js';
import { t, L, colon } from './i18n.js';
import { SIMS, ASIMS, simById } from './sims.js';
import { EXPLAINERS, explainerById } from './explainers.js';
import { AEXPLAINERS, aexplainerById } from './aexplainers.js';
import { timeline, stateAt, newRun, act, findTarget, TIMING } from './sim.js';

export const W = 1280, H = 720;
export const TOOL_NAME = { literacy: { en: 'Digital basics', fr: 'Bases du numérique' }, dhis2: { en: 'DHIS2', fr: 'DHIS2' }, emr: { en: 'EMR/EHR', fr: 'DME/DSE' }, echis: { en: 'eCHIS', fr: 'eCHIS' }, opensrp: { en: 'OpenSRP 2', fr: 'OpenSRP 2' }, academy: { en: 'Digital Health Academy', fr: 'Académie de santé numérique' } };
export const VIDEOS = [
  ...SIMS.map((s) => ({ id: 'v-' + s.id, kind: 'sim', ref: s.id, tool: s.tool, title: s.title, icon: s.icon })),
  ...EXPLAINERS.map((e) => ({ id: e.id, kind: 'explainer', ref: e.id, tool: e.tool, title: e.title, icon: e.icon })),
];
// Videos of the academy courses: walkthroughs of the academy simulators and concept animations. They are listed separately,
// because the training tracks have their own list. A video of the academy shows the product name instead of the track name.
const BRAND = { 'o3-': 'OpenMRS 3', 'b-': 'Bahmni', 'cc-': 'CommCare', 'oc-': 'OpenClinic GA' }, brandOf = (d) => { const b = d.brand || (Object.entries(BRAND).find(([k]) => String(d.id).startsWith(k)) || [])[1]; return b ? { en: b, fr: b } : TOOL_NAME[d.tool]; };
export const AVIDEOS = [...ASIMS.map((s) => ({ id: 'v-' + s.id, kind: 'sim', ref: s.id, tool: s.tool, title: s.title, icon: s.icon, academy: true })), ...AEXPLAINERS.map((e) => ({ id: e.id, kind: 'explainer', ref: e.id, tool: 'academy', title: e.title, icon: e.icon, academy: true }))];
export const videoById = (id) => VIDEOS.find((v) => v.id === id) || AVIDEOS.find((v) => v.id === id) || null;
export const videosFor = (tool) => VIDEOS.filter((v) => v.tool === tool);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const q = (x) => Math.round(x * 20) / 20; // quantise transition progress for frame keys

// ───────── stage skeleton ─────────
function skeleton(v, title, name, body) {
  return `<div class="vstage" style="width:${W}px;height:${H}px"><div class="vs-head"><span class="vs-tool">${str(html`${L(name)}`)}</span><b>${str(html`${L(title)}`)}</b><span class="vs-tag">${str(html`${t(v.kind === 'sim' ? 'vid.tag_sim' : 'vid.tag_explainer')}`)}</span></div>${body}<div class="vs-cap"><span></span></div><div class="vs-card"></div><div class="vs-cursor" aria-hidden="true"><svg width="34" height="40" viewBox="0 0 34 40"><path d="M3 2 L3 32 L11 25 L17 38 L23 35 L17 22 L28 22 Z" fill="#111" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg></div><div class="vs-ripple" aria-hidden="true"></div></div>`;
}
const centerOf = (el, stage) => { const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(), k = s.width / W || 1; return { x: (r.left + r.width / 2 - s.left) / k, y: (r.top + r.height / 2 - s.top) / k }; };
const scroller = (dev) => dev.querySelector('.s-screen, .s-page');

// ───────── screencast from a simulator ─────────
function simVideo(def) {
  const tl = timeline(def), v = { kind: 'sim' };
  const caps = tl.caps.map((c) => ({ t0: c.t0, t1: c.t1, text: c.title ? c.text : c.text }));
  let stage, dev, side, capEl, card, cur, rip, pos = [], cache = {}, lastN = -1, lastCap = -2, lastCard = '';
  const sideHtml = (ci) => { const si = ci >= 1 && ci <= def.steps.length ? ci - 1 : ci > def.steps.length ? def.steps.length : -1;
    return str(html`<div class="vs-steps"><b>${t('vid.steps')}</b><ol>${def.steps.map((s, i) => html`<li class="${i < si ? 'done' : i === si ? 'cur' : ''}">${L(s.task)}</li>`)}</ol></div>${def.aside ? html`<div class="vs-aside">${def.aside(cache.run ? cache.run.s : def.init(), { mode: 'demo' })}</div>` : ''}`); };
  function measure() { // cursor target of every scripted action, in stage coordinates (and the scroll needed to see it)
    pos = []; const run = newRun(def, 'demo');
    tl.acts.forEach((a) => { dev.innerHTML = str(def.view(run.s, { mode: 'demo' })); const sc = scroller(dev); const el = findTarget(dev, a.k, a.v); let scroll = 0;
      if (el && sc) { const er = el.getBoundingClientRect(), sr = sc.getBoundingClientRect(); if (er.bottom > sr.bottom - 8) { scroll = er.bottom - sr.bottom + 40; sc.scrollTop = scroll; } }
      pos.push(el ? { ...centerOf(el, stage), scroll } : { x: W / 2, y: H / 2, scroll }); act(run, a.k, a.v); });
    lastN = -1;
  }
  return Object.assign(v, {
    dur: tl.dur, caps, chapters: def.steps.map((s, i) => ({ t: tl.caps[i + 1].t0, label: s.task })),
    mount(el) {
      el.innerHTML = skeleton(v, def.title, brandOf(def), `<div class="vs-body sim ${def.device}"><div class="vs-dev"></div><div class="vs-side"></div></div>`);
      stage = el.querySelector('.vstage'); dev = stage.querySelector('.vs-dev'); side = stage.querySelector('.vs-side'); capEl = stage.querySelector('.vs-cap span'); card = stage.querySelector('.vs-card'); cur = stage.querySelector('.vs-cursor'); rip = stage.querySelector('.vs-ripple');
      measure(); cache = {}; lastCap = -2; lastCard = '';
    },
    renderAt(time) {
      const T0 = Math.max(0, Math.min(time, tl.dur - 0.001)); const run = stateAt(def, tl, T0, cache), n = cache.n;
      if (n !== lastN) { dev.innerHTML = str(def.view(run.s, { mode: 'demo' })); const p = pos[n] || pos[n - 1]; const sc = scroller(dev); if (sc && p) sc.scrollTop = p.scroll || 0; lastN = n; lastCap = -2; }
      const ci = caps.findIndex((c) => T0 >= c.t0 && T0 < c.t1);
      if (ci !== lastCap) { capEl.textContent = ci > 0 && ci < caps.length - 1 ? L(caps[ci].text) : ''; capEl.parentNode.style.opacity = capEl.textContent ? 1 : 0; side.innerHTML = sideHtml(ci); lastCap = ci; }
      // title card at the start, key points at the end
      const tIn = clamp((TIMING.title - T0) / 0.4), outro = caps[caps.length - 1], tOut = clamp((T0 - outro.t0) / 0.5);
      const cardKey = tIn > 0 ? 'in' + q(tIn) : tOut > 0 ? 'out' + q(tOut) : '';
      if (cardKey !== lastCard) { if (tIn > 0) { card.style.opacity = tIn; card.innerHTML = str(html`<div class="vs-ttl"><span>${def.icon} ${L(brandOf(def))}</span><h2>${L(def.title)}</h2><p>${L(def.intro)}</p></div>`); } else if (tOut > 0) { card.style.opacity = tOut; card.innerHTML = str(html`<div class="vs-ttl end"><span>📝 ${t('sim.debrief')}</span><p>${L(def.debrief)}</p></div>`); } else { card.style.opacity = 0; card.innerHTML = ''; } lastCard = cardKey; }
      // cursor: glide to the next target, press, then type/select
      const a = tl.acts[n], prev = n > 0 ? pos[n - 1] : { x: W * 0.72, y: H * 0.8 };
      let x = prev.x, y = prev.y, press = 0, typed = -1, show = T0 > TIMING.title - 0.2 && tOut === 0;
      if (a && T0 >= a.t0) {
        const to = pos[n], p = ease(clamp((T0 - a.t0) / (a.tc - a.t0))); x = prev.x + (to.x - prev.x) * p; y = prev.y + (to.y - prev.y) * p;
        if (T0 >= a.tc) press = clamp((T0 - a.tc) / TIMING.press);
        const el = findTarget(dev, a.k, a.v);
        if (el && a.kind === 'type') { const ts = a.tc + TIMING.press; if (T0 >= ts) { typed = Math.min(String(a.v).length, Math.floor((T0 - ts) / TIMING.char) + 1); if (el.dataset.typing !== '1') { el.dataset.typing = '1'; el.dataset.orig = el.value; } el.value = String(a.v).slice(0, typed); el.classList.add('s-focus'); } else if (el.dataset.typing === '1') { el.value = el.dataset.orig; el.dataset.typing = ''; el.classList.remove('s-focus'); } }
        if (el && a.kind === 'select') el.classList.toggle('s-focus', T0 >= a.tc);
      }
      cur.style.transform = `translate(${x - 3}px,${y - 2}px) scale(${press > 0 && press < 1 ? 0.86 : 1})`; cur.style.opacity = show ? 1 : 0;
      const rp = a && T0 >= a.tc && T0 < a.tc + 0.45 ? (T0 - a.tc) / 0.45 : 0; rip.style.opacity = rp ? 1 - rp : 0; rip.style.transform = `translate(${x - 22}px,${y - 22}px) scale(${0.3 + rp})`;
      return `${n}|${ci}|${cardKey}|${Math.round(x)},${Math.round(y)}|${q(press)}|${typed}|${q(rp)}|${show}`;
    },
  });
}

// ───────── concept explainer ─────────
function explainerVideo(e) {
  const v = { kind: 'explainer' }, items = e.items.filter((i) => i.type !== 'cap');
  const capList = e.items.filter((i) => i.type === 'cap').sort((a, b) => a.t0 - b.t0);
  const caps = [{ t0: 0, t1: capList[0].t0, text: e.title }, ...capList.map((c, i) => ({ t0: c.t0, t1: i + 1 < capList.length ? capList[i + 1].t0 : e.dur, text: c.text }))];
  const boxes = Object.fromEntries(items.filter((i) => i.type === 'box').map((b) => [b.id, b]));
  const OY = 64; // canvas offset inside the stage
  const edge = (b, tx, ty) => { const cx = b.x + b.w / 2, cy = b.y + b.h / 2, dx = tx - cx, dy = ty - cy; const k = Math.min(Math.abs((b.w / 2 + 10) / (dx || 1e-9)), Math.abs((b.h / 2 + 10) / (dy || 1e-9))); return [cx + dx * k, cy + dy * k]; };
  const seg = (a, b) => { const A = boxes[a], B = boxes[b]; const [x1, y1] = edge(A, B.x + B.w / 2, B.y + B.h / 2), [x2, y2] = edge(B, A.x + A.w / 2, A.y + A.h / 2); return { x1, y1, x2, y2, len: Math.hypot(x2 - x1, y2 - y1) }; };
  let stage, els = [], capEl, card, lastCap = -2, lastCard = '';
  const txt = (x) => (x && typeof x === 'object' ? L(x) : x || '');
  return Object.assign(v, {
    dur: e.dur, caps, chapters: capList.map((c) => ({ t: c.t0, label: c.text })),
    mount(el) {
      const svg = items.filter((i) => i.type === 'arrow').map((a, i) => { const s = seg(a.from, a.to); return `<g class="vx-arrow ${a.tone}" data-a="${i}"><line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke-dasharray="${a.dashed ? '10 8' : s.len}" marker-end="url(#vx-head)"/>${a.label ? `<text x="${(s.x1 + s.x2) / 2}" y="${(s.y1 + s.y2) / 2 - 10}" text-anchor="middle">${str(html`${a.label}`)}</text>` : ''}</g>`; }).join('');
      const divs = items.map((it, i) => {
        if (it.type === 'box') return `<div class="vx-box ${it.tone}" data-i="${i}" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.h}px"><span class="vx-ico">${it.icon}</span><b>${str(html`${txt(it.label)}`)}</b><small>${str(html`${txt(it.sub)}`)}</small></div>`;
        if (it.type === 'note') return `<div class="vx-note ${it.tone}" data-i="${i}" style="left:${it.x}px;top:${it.y}px;width:${it.w}px">${str(html`${txt(it.text)}`)}</div>`;
        if (it.type === 'badge') { const b = boxes[it.on]; return `<div class="vx-badge ${it.tone}" data-i="${i}" style="left:${b.x + b.w / 2}px;top:${b.y - 27}px">${str(html`${txt(it.text)}`)}</div>`; }
        if (it.type === 'dot') return `<div class="vx-dot ${it.tone}" data-i="${i}">${it.icon || ''}</div>`;
        return '';
      }).join('');
      el.innerHTML = skeleton(v, e.title, brandOf(e), `<div class="vs-body ex"><div class="vx-canvas" style="top:${OY}px"><svg class="vx-svg" width="${W}" height="540" viewBox="0 0 ${W} 540"><defs><marker id="vx-head" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" refX="15" refY="9" orient="auto"><path d="M0,1 L18,9 L0,17 z" fill="#1B7A3D"/></marker></defs>${svg}</svg>${divs}</div></div>`);
      stage = el.querySelector('.vstage'); capEl = stage.querySelector('.vs-cap span'); card = stage.querySelector('.vs-card');
      const arrows = [...stage.querySelectorAll('.vx-arrow')]; let ai = 0;
      els = items.map((it, i) => (it.type === 'arrow' ? arrows[ai++] : stage.querySelector(`.vx-canvas > [data-i="${i}"]`)));
      lastCap = -2; lastCard = '';
    },
    renderAt(time) {
      const T0 = Math.max(0, Math.min(time, e.dur - 0.001)); const key = [];
      items.forEach((it, i) => {
        const el = els[i]; if (!el) return; let k;
        if (it.type === 'arrow') { const p = clamp((T0 - it.t0) / 0.6), s = seg(it.from, it.to); el.style.opacity = p > 0 ? 1 : 0; if (!it.dashed) el.querySelector('line').style.strokeDashoffset = s.len * (1 - ease(p)); k = q(p); }
        else if (it.type === 'dot') { const p = (T0 - it.t0) / it.dur; if (p <= 0 || p >= 1) { el.style.opacity = 0; k = p <= 0 ? 0 : 1; } else { const s = seg(it.from, it.to), e2 = ease(p); el.style.opacity = clamp(Math.min(p, 1 - p) * 8); el.style.transform = `translate(${s.x1 + (s.x2 - s.x1) * e2 - 18}px,${s.y1 + (s.y2 - s.y1) * e2 - 18}px)`; k = Math.round(p * 300); } }
        else { const pin = clamp((T0 - it.t0) / (it.type === 'badge' ? 0.3 : 0.5)), pout = it.t1 != null ? clamp((T0 - it.t1) / 0.35) : 0, o = pin * (1 - pout);
          el.style.opacity = o; el.style.transform = it.type === 'badge' ? `translateX(-50%) scale(${0.6 + 0.4 * ease(pin)})` : `translateY(${(1 - ease(pin)) * 14}px)`; k = q(pin) + '/' + q(pout); }
        key.push(k);
      });
      const ci = caps.findIndex((c) => T0 >= c.t0 && T0 < c.t1);
      if (ci !== lastCap) { capEl.textContent = ci > 0 ? L(caps[ci].text) : ''; capEl.parentNode.style.opacity = capEl.textContent ? 1 : 0; lastCap = ci; }
      const tIn = clamp((TIMING.title - T0) / 0.4), cardKey = tIn > 0 ? 'in' + q(tIn) : '';
      if (cardKey !== lastCard) { card.style.opacity = tIn; card.innerHTML = tIn > 0 ? str(html`<div class="vs-ttl"><span>${e.icon} ${L(brandOf(e))}</span><h2>${L(e.title)}</h2></div>`) : ''; lastCard = cardKey; }
      return key.join(',') + '|' + ci + '|' + cardKey;
    },
  });
}
export function makeVideo(id) { const v = videoById(id); if (!v) return null; return v.kind === 'sim' ? simVideo(simById(v.ref)) : explainerVideo(explainerById(v.ref) || aexplainerById(v.ref)); }

// ───────── player UI ─────────
const PLAYERS = new WeakMap(); let manifest = null;
const loadManifest = () => manifest || (manifest = fetch('media/videos/manifest.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
export const videoHost = (id) => raw(`<div class="vp-host" dir="ltr" data-video="${id}"></div>`);
const SPEEDS = [1, 1.25, 1.5, 0.75];
function mountPlayer(host) {
  const id = host.dataset.video, meta = videoById(id), vid = makeVideo(id); if (!vid) { host.innerHTML = '<p class="err">Unknown video</p>'; return; }
  host.dataset.painted = '1';
  host.innerHTML = str(html`<div class="vp" tabindex="0" role="region" aria-label="${t('vid.player')}${colon()} ${L(meta.title)}"><div class="vp-screen"><div class="vp-scale"></div><button class="vp-big" data-act="vp-play" aria-label="${t('vid.play')}">▶</button></div>
    <div class="vp-bar"><button class="vp-pp" data-act="vp-play" aria-label="${t('vid.play')}">▶</button><input class="vp-seek" type="range" min="0" max="${Math.round(vid.dur * 10)}" value="0" step="1" data-in="vp-seek" aria-label="${t('vid.seek')}"><span class="vp-time">0:00 / ${fmt(vid.dur)}</span><button data-act="vp-cc" aria-pressed="true" title="${t('vid.captions')}">CC</button><button data-act="vp-speed" title="${t('vid.speed')}">1×</button><button data-act="vp-full" title="${t('vid.full')}" aria-label="${t('vid.full')}">⛶</button><a class="vp-dl" hidden download>⬇ MP4</a></div>
    <details class="vp-tr"><summary>${t('vid.transcript')}</summary><ol>${vid.caps.slice(1).filter((c) => c.text).map((c) => html`<li><button class="linkish" data-act="vp-jump" data-t="${c.t0}">${fmt(c.t0)}</button> ${L(c.text)}</li>`)}</ol></details></div>`);
  const scale = host.querySelector('.vp-scale'), screen = host.querySelector('.vp-screen');
  vid.mount(scale);
  const P = { vid, t: 0, playing: false, speed: 1, cc: true, host, last: 0 };
  PLAYERS.set(host, P);
  const fit = () => { const k = screen.clientWidth / W; scale.style.transform = `scale(${k})`; screen.style.height = H * k + 'px'; };
  fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(screen);
  vid.renderAt(0); sync(P);
  loadManifest().then((m) => { const F = (m && m.files) || {}, lg = F[`${document.documentElement.lang}/${id}.mp4`] ? document.documentElement.lang : 'en', f = F[`${lg}/${id}.mp4`]; const a = host.querySelector('.vp-dl'); if (f && a) { a.href = `media/videos/${lg}/${id}.mp4`; a.title = `${(f.bytes / 1048576).toFixed(1)} MB`; a.hidden = false; } });
}
function sync(P) {
  const h = P.host; h.querySelector('.vp-seek').value = Math.round(P.t * 10); h.querySelector('.vp-time').textContent = `${fmt(P.t)} / ${fmt(P.vid.dur)}`;
  const pp = h.querySelector('.vp-pp'); pp.textContent = P.playing ? '❚❚' : '▶'; pp.setAttribute('aria-label', P.playing ? t('vid.pause') : t('vid.play'));
  h.querySelector('.vp-big').hidden = P.playing; h.querySelector('.vs-cap').classList.toggle('off', !P.cc);
}
function loop(P) {
  const step = (now) => { if (!P.playing || !P.host.isConnected) { P.playing = false; return; } const dt = Math.min(0.1, (now - P.last) / 1000); P.last = now; P.t = Math.min(P.vid.dur, P.t + dt * P.speed); P.vid.renderAt(P.t); if (P.t >= P.vid.dur) P.playing = false; sync(P); if (P.playing) requestAnimationFrame(step); };
  P.last = performance.now(); requestAnimationFrame(step);
}
const playerOf = (el) => PLAYERS.get(el.closest('.vp-host'));
export function bindPlayer({ ACT, INPUT }) {
  ACT['vp-play'] = (el) => { const P = playerOf(el); if (!P) return; if (P.t >= P.vid.dur - 0.05) P.t = 0; P.playing = !P.playing; sync(P); if (P.playing) loop(P); };
  ACT['vp-cc'] = (el) => { const P = playerOf(el); P.cc = !P.cc; el.setAttribute('aria-pressed', P.cc); sync(P); };
  ACT['vp-speed'] = (el) => { const P = playerOf(el); P.speed = SPEEDS[(SPEEDS.indexOf(P.speed) + 1) % SPEEDS.length]; el.textContent = P.speed + '×'; };
  ACT['vp-full'] = (el) => { const v = el.closest('.vp'); if (document.fullscreenElement) document.exitFullscreen(); else if (v.requestFullscreen) v.requestFullscreen().catch(() => toast(t('vid.no_full'), 'bad')); };
  ACT['vp-jump'] = (el) => { const P = playerOf(el); P.t = +el.dataset.t; P.vid.renderAt(P.t); sync(P); };
  INPUT['vp-seek'] = (el) => { const P = playerOf(el); P.t = +el.value / 10; P.vid.renderAt(P.t); sync(P); };
  document.addEventListener('keydown', (e) => { if (e.key !== ' ' || !e.target.classList || !e.target.classList.contains('vp')) return; e.preventDefault(); const b = e.target.querySelector('.vp-pp'); if (b) ACT['vp-play'](b); });
  document.addEventListener('dlp:rendered', () => document.querySelectorAll('.vp-host').forEach((h) => { if (!h.dataset.painted) mountPlayer(h); }));
  document.addEventListener('fullscreenchange', () => document.querySelectorAll('.vp-host').forEach((h) => { const P = PLAYERS.get(h); if (P) { const sc = h.querySelector('.vp-screen'), s = h.querySelector('.vp-scale'); requestAnimationFrame(() => { const k = Math.min(sc.clientWidth / W, (document.fullscreenElement ? window.innerHeight - 60 : 1e9) / H); s.style.transform = `scale(${k})`; sc.style.height = H * k + 'px'; }); } }));
}
export const videoLength = (id) => { const v = makeVideo(id); return v ? fmt(v.dur) : ''; };
