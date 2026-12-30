// Cover art of academies and courses: a woven pattern drawn in code, in the primary colours of the Africa CDC style guide.
// Every academy has its own stitch, taken from its subject (keys, bars, crosses, roofs, leaves, wards, nodes). The code of the
// course sets the arrangement and its level sets how fine the weave is. The result is a small repeating swatch (SVG data URI).
const C = { green: '#1A5632', leaf: '#348F41', red: '#9F2241', gold: '#B4A269', white: '#FFFFFF' };
/** academy: [ground, main colour, second colour, colour of text on the ground] */
export const SCHEME = {
  literacy: [C.gold, C.green, C.white, '#1D1D1B'], dhis2: [C.green, C.leaf, C.gold, '#FFFFFF'], openmrs: [C.red, C.gold, C.white, '#FFFFFF'], opensrp: [C.leaf, C.green, C.white, '#FFFFFF'],
  commcare: [C.gold, C.red, C.white, '#1D1D1B'], openclinic: [C.white, C.green, C.gold, C.green], advanced: [C.green, C.gold, C.red, '#FFFFFF'],
};
const other = [C.green, C.gold, C.leaf, '#FFFFFF'];
// One stitch fills a square of 12 × 12. v: 0 to 3 (turn), k: 'a' main shape, 'b' second shape. Returns path data at the origin.
const turn = (v, f) => f(v & 3);
const STITCH = {
  // fingertips and keys: quarter discs and dots
  literacy: { a: (v) => turn(v, (r) => ['M0 0H12A12 12 0 0 1 0 12Z', 'M12 0V12A12 12 0 0 1 0 0Z', 'M12 12H0A12 12 0 0 1 12 0Z', 'M0 12V0A12 12 0 0 1 12 12Z'][r]), b: () => 'M6 2.6A3.4 3.4 0 1 1 6 9.4A3.4 3.4 0 1 1 6 2.6Z' },
  // columns of a chart that become steps in the cloth
  dhis2: { a: (v) => (v & 1 ? 'M0 12V0H4V4H8V8H12V12Z' : 'M0 12V8H4V4H8V0H12V12Z'), b: (v) => (v & 1 ? 'M4 0H12V4H8V4H4Z' : 'M0 0H8V4H0Z') },
  // the cross of a patient record
  openmrs: { a: (v) => (v & 1 ? 'M4 0H8V4H12V8H8V12H4V8H0V4H4Z' : 'M4.3 1.2H7.7V4.3H10.8V7.7H7.7V10.8H4.3V7.7H1.2V4.3H4.3Z'), b: () => 'M4.7 4.7H7.3V7.3H4.7Z' },
  // roofs of a village
  opensrp: { a: (v) => (v & 1 ? 'M0 0H12L6 6Z M0 6L6 12H0Z M12 6V12H6Z' : 'M0 12H12L6 6Z M0 6L6 0H0Z M12 6V0H6Z'), b: (v) => (v & 1 ? 'M3 9L6 6L9 9L6 12Z' : 'M3 3L6 0L9 3L6 6Z') },
  // leaves: two people who speak
  commcare: { a: (v) => (v & 1 ? 'M0 12A12 12 0 0 1 12 0A12 12 0 0 1 0 12Z' : 'M0 0A12 12 0 0 1 12 12A12 12 0 0 1 0 0Z'), b: (v) => (v & 1 ? 'M0 0H4A4 4 0 0 1 0 4Z M12 12H8A4 4 0 0 1 12 8Z' : 'M12 0V4A4 4 0 0 1 8 0Z M0 12V8A4 4 0 0 1 4 12Z') },
  // wards and windows
  openclinic: { a: (v) => (v & 1 ? 'M0 0H12V12H0Z M3 3V9H9V3Z' : 'M0 0H5V5H0Z M7 7H12V12H7Z M7 0H12V5H7Z M0 7H5V12H0Z'), b: (v) => (v & 1 ? 'M4.6 4.6H7.4V7.4H4.6Z' : 'M5 5H7V7H5Z') },
  // nodes and links
  advanced: { a: (v) => turn(v, (r) => ['M0 0H12L0 12Z', 'M0 0H12V12Z', 'M12 0V12H0Z', 'M0 0V12H12Z'][r]), b: () => 'M6 2L10 6L6 10L2 6Z' },
};
const seedOf = (s) => [...String(s)].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const rng = (s) => () => { s = (s + 0x6D2B79F5) >>> 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const shift = (d, x, y) => d.replace(/([MLHVA])([^MLHVAZ]*)/g, (_, c, a) => { const n = a.trim().split(/[ ,]+/).filter(Boolean).map(Number); if (c === 'H') return 'H' + n.map((q) => q + x).join(' '); if (c === 'V') return 'V' + n.map((q) => q + y).join(' '); if (c === 'A') { for (let i = 0; i < n.length; i += 7) { n[i + 5] += x; n[i + 6] += y; } return 'A' + n.join(' '); } return c + n.map((q, i) => q + (i % 2 ? y : x)).join(' '); });
// turn of a stitch when the quarter is mirrored to the right (h) or down (d)
const MIR = { literacy: { h: [1, 0, 3, 2], d: [3, 2, 1, 0] }, advanced: { h: [1, 0, 3, 2], d: [3, 2, 1, 0] }, dhis2: { h: [1, 0, 1, 0], d: [0, 1, 0, 1] }, opensrp: { h: [0, 1, 0, 1], d: [1, 0, 1, 0] }, commcare: { h: [1, 0, 1, 0], d: [1, 0, 1, 0] } };
const cache = new Map();
/** The swatch of an academy or a course: { url, size (px of the repeating square), ground, ink }. */
export function swatch(academy, code = '', level = 1) {
  const key = academy + code + level, hit = cache.get(key); if (hit) return hit;
  const [ground, main, second, ink] = SCHEME[academy] || other, st = STITCH[academy] || STITCH.advanced, m = MIR[academy] || { h: [0, 1, 2, 3], d: [0, 1, 2, 3] }, r = rng(seedOf(code || academy)), n = code ? 3 : 2, q = []; let a = '', b = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) q.push({ x, y, v: Math.floor(r() * 4), a: r() < 0.86, b: r() < 0.45 });
  const put = (c, x, y, v) => { if (c.a) a += shift(st.a(v), x * 12, y * 12); if (c.b || !c.a) b += shift(st.b(v), x * 12, y * 12); }, N = 2 * n;
  for (const c of q) { put(c, c.x, c.y, c.v); put(c, N - 1 - c.x, c.y, m.h[c.v]); put(c, c.x, N - 1 - c.y, m.d[c.v]); put(c, N - 1 - c.x, N - 1 - c.y, m.h[m.d[c.v]]); }
  const S = N * 12, svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${S}' height='${S}' viewBox='0 0 ${S} ${S}'><path fill='${ground}' d='M0 0H${S}V${S}H0Z'/><path fill='${main}' fill-rule='evenodd' d='${a}'/><path fill='${second}' d='${b}'/></svg>`;
  const unit = [34, 29, 25, 21, 18, 16][Math.min(6, Math.max(1, level)) - 1], out = { url: `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/').replace(/%22/g, "'").replace(/%2C/g, ',')}")`, size: unit * N, ground, main, second, ink };
  cache.set(key, out); return out;
}
/** Colour of the text field beside the cover of an academy: [ground, text]. */
export const PANEL = { literacy: [C.gold, '#1D1D1B'], dhis2: [C.green, '#FFFFFF'], openmrs: [C.red, '#FFFFFF'], opensrp: [C.green, '#FFFFFF'], commcare: [C.gold, '#1D1D1B'], openclinic: [C.green, '#FFFFFF'], advanced: [C.red, '#FFFFFF'] };
let sheet = null; const made = new Set();
/** Class names of an element that shows a cover. The rule with the picture is written once, the first time it is needed. A translated course (code DL 101 FR) wears the cover of its original. */
export function cover(academy, code = '', level = 1) {
  const base = String(code).replace(/ [A-Z]{2}$/, ''), cls = 'cv-' + (base || academy).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (!made.has(cls)) { const s = swatch(academy, base, level); if (!sheet) { const el = document.head.appendChild(document.createElement('style')); sheet = el.sheet; } sheet.insertRule(`.${cls}{background:${s.ground} ${s.url} 0 0/calc(${s.size}px*var(--cz,1))}`, sheet.cssRules.length); made.add(cls); }
  return 'cv ' + cls;
}
