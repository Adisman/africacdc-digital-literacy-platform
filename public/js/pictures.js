// Labelled drawings for the digital literacy courses. The course text names a scene and gives one line of text for each
// number, so a course can be translated without a new drawing:
//
//   ::diagram picture | The parts of a work phone
//   scene: phone
//   1: Screen
//   2: Front camera
//   ::
//
// All drawings are original and generic: no logos, no product design, no real screens.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const D = '#0F4D26', G = '#1B7A3D', T = '#EEF5EF', M = '#A9C9B0', Y = '#C9A227', R = '#8A1538', K = '#26323A', S = '#546E7A', L = '#CFD8DC', P = '#F5F7F8', SKIN = '#8D5524', W = '#FFFFFF', B = '#2B6CB0';
const r = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 4}" fill="${f}"${o.s ? ` stroke="${o.s}" stroke-width="${o.sw || 2}"` : ''}${o.op ? ` fill-opacity="${o.op}"` : ''}/>`;
const c = (x, y, q, f, o = {}) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${o.s ? ` stroke="${o.s}" stroke-width="${o.sw || 2}"` : ''}/>`;
const p = (d, o = {}) => `<path d="${d}" fill="${o.f || 'none'}" stroke="${o.s || (o.f ? 'none' : K)}" stroke-width="${o.w || 2}" stroke-linecap="round" stroke-linejoin="round"${o.d ? ` stroke-dasharray="${o.d}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.z || 11}" fill="${o.f || K}" text-anchor="${o.a || 'middle'}" font-weight="${o.b ? 700 : 400}">${esc(s)}</text>`;
const lines = (x, y, w, n, o = {}) => Array.from({ length: n }, (_, i) => r(x, y + i * (o.g || 9), i === n - 1 ? w * 0.6 : w, o.h || 3, o.f || L, { r: 1.5 })).join('');
/** Paper with a small table, used for "photo of the register". */
const paper = (x, y, w, h, ink = K, bg = W) => r(x, y, w, h, bg, { s: L, sw: 1.5, r: 2 }) + r(x + 6, y + 6, w - 12, 6, ink, { r: 1, op: 0.75 }) + Array.from({ length: 5 }, (_, i) => p(`M${x + 6} ${y + 20 + i * ((h - 28) / 4)}H${x + w - 6}`, { s: ink, w: 1, op: 0.6 })).join('') + [0.36, 0.66].map((q) => p(`M${x + w * q} ${y + 20}V${y + h - 8}`, { s: ink, w: 1, op: 0.6 })).join('');
const finger = (x, y, a = -28) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-9 4a9 9 0 0 1 18 0v44h-18z" fill="${SKIN}"/><path d="M-5 2a5 5 0 0 1 10 0v5a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2z" fill="#D9A47A"/></g>`;
const arrow = (x1, y1, x2, y2, col = R) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (d) => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`; return p(`M${x1} ${y1}L${x2} ${y2}M${q(0.5)}L${x2} ${y2}L${q(-0.5)}`, { s: col, w: 3 }); };
const key = (x, y, w, s, on, h = 24) => r(x, y, w, h, on ? '#F6E7B0' : W, { s: on ? Y : L, sw: on ? 2 : 1.5, r: 4 }) + (s ? t(x + w / 2, y + h / 2 + 4, s, { z: 10, b: on }) : '');

// Each scene: size, drawing, and for every number the place of the mark and (if it stands beside the part) the end of its line.
export const SCENES = {
  phone: { w: 420, h: 316, pins: [[118, 197], [55, 24, 112, 24], [218, 112, 185, 112], [218, 72, 185, 72], [55, 292, 115, 280], [218, 262, 140, 280], [22, 262, 92, 280], [398, 60, 330, 56], [22, 100, 53, 100]], draw: () =>
    r(54, 14, 130, 268, K, { r: 18 }) + r(60, 34, 118, 224, T, { r: 6 }) + c(119, 24, 4, S) + r(66, 38, 106, 10, M, { r: 3 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => r(70 + (i % 3) * 34, 62 + Math.floor(i / 3) * 36, 24, 24, [G, B, Y, R, S, G, Y, B, '#6A1B9A'][i], { r: 6 })).join('') + r(66, 230, 106, 22, W, { r: 8, s: M, sw: 1 }) + c(119, 241, 6, 'none', { s: S }) + p('M88 236l-6 5l6 5', { s: S }) + r(146, 236, 10, 10, 'none', { s: S, r: 2 })
    + r(184, 56, 4, 34, S, { r: 2 }) + r(184, 102, 4, 22, Y, { r: 2 }) + r(50, 90, 4, 22, S, { r: 2 }) + r(107, 276, 24, 5, '#0B1114', { r: 2.5 }) + [140, 146, 152, 158].map((x) => c(x, 278.5, 1.6, L)).join('') + c(92, 278.5, 1.8, L)
    + r(252, 14, 130, 268, '#455A64', { r: 18 }) + r(268, 28, 66, 58, '#37474F', { r: 12 }) + c(286, 46, 12, '#0B1114', { s: S }) + c(286, 46, 5, B) + c(314, 46, 12, '#0B1114', { s: S }) + c(314, 46, 5, B) + c(300, 73, 5, '#FFF3C4') },
  gestures: { w: 420, h: 300, pins: [[20, 18], [160, 18], [300, 18], [20, 164], [160, 164], [300, 164]], draw: () => {
    const at = [[14, 10], [154, 10], [294, 10], [14, 156], [154, 156], [294, 156]], out = at.map(([x, y]) => r(x, y, 116, 128, T, { r: 12, s: M })), put = (i, d) => { const [x, y] = at[i]; out[i] += `<svg x="${x + 1}" y="${y + 1}" width="114" height="126" viewBox="${x + 1} ${y + 1} 114 126">${d}</svg>`; };
    put(0, c(72, 56, 15, 'none', { s: R, sw: 3 }) + r(60, 44, 24, 24, G, { r: 6 }) + finger(76, 66)); // tap
    put(1, c(212, 56, 15, 'none', { s: R, sw: 3 }) + c(212, 56, 22, 'none', { s: R, sw: 2 }) + r(200, 44, 24, 24, G, { r: 6 }) + finger(216, 66) + c(250, 36, 11, W, { s: K }) + p('M250 30v6l4 3', { w: 2 })); // press and hold
    put(2, lines(312, 34, 80, 6, { g: 12, h: 5, f: M }) + finger(356, 84) + arrow(334, 92, 334, 40)); // swipe up
    put(3, r(28, 186, 34, 60, M, { r: 6 }) + r(68, 186, 48, 60, G, { r: 6 }) + finger(98, 236) + arrow(108, 176, 44, 176)); // sideways
    put(4, r(186, 192, 54, 44, W, { s: M, r: 4 }) + p('M190 230l14-18l10 10l8-8l14 16z', { f: G }) + c(228, 203, 4, Y) + finger(180, 252, 38) + finger(246, 250, -38) + arrow(196, 246, 176, 258) + arrow(230, 246, 250, 256)); // spread two fingers
    put(5, r(312, 190, 24, 24, M, { r: 6 }) + p('M340 206C360 200 366 216 372 226', { s: R, w: 3, d: '5 6' }) + r(362, 226, 24, 24, G, { r: 6 }) + finger(380, 246)); return out.join(''); } }, // drag
  icons: { w: 420, h: 220, pins: [[20, 18], [102, 18], [184, 18], [266, 18], [348, 18], [20, 124], [102, 124], [184, 124], [266, 124], [348, 124]], draw: () => {
    const at = (i) => [12 + (i % 5) * 82, i < 5 ? 10 : 116]; let s = Array.from({ length: 10 }, (_, i) => r(at(i)[0], at(i)[1], 70, 90, T, { r: 12, s: M })).join(''); const o = (i) => { const [x, y] = at(i); return [x + 35, y + 52]; }; let [x, y] = o(0);
    s += p(`M${x - 22} ${y - 8}a31 31 0 0 1 44 0M${x - 14} ${y + 1}a20 20 0 0 1 28 0M${x - 7} ${y + 10}a9 9 0 0 1 14 0`, { s: D, w: 4 }) + c(x, y + 17, 3.4, D);
    [x, y] = o(1); s += [0, 1, 2, 3].map((k) => r(x - 20 + k * 11, y + 12 - k * 8, 8, 8 + k * 8, D, { r: 1.5 })).join('');
    [x, y] = o(2); s += r(x - 11, y - 18, 22, 38, W, { s: D, sw: 3, r: 4 }) + r(x - 5, y - 23, 10, 5, D, { r: 1 }) + r(x - 7, y, 14, 16, G, { r: 1 });
    [x, y] = o(3); s += p(`M${x} ${y - 24}c3 0 4 4 4 8v10l19 12v6l-19-6v10l6 5v4l-10-3l-10 3v-4l6-5v-10l-19 6v-6l19-12v-10c0-4 1-8 4-8z`, { f: D });
    [x, y] = o(4); s += p(`M${x - 15} ${y + 11}c5-4 5-10 5-15a10 10 0 0 1 20 0c0 5 0 11 5 15zM${x - 4} ${y + 16}a4 4 0 0 0 8 0`, { f: D }) + p(`M${x - 20} ${y - 18}L${x + 20} ${y + 20}`, { s: R, w: 4 });
    [x, y] = o(5); s += p(`M${x} ${y + 21}c-10-14-15-20-15-28a15 15 0 0 1 30 0c0 8-5 14-15 28z`, { f: D }) + c(x, y - 7, 5.5, T);
    [x, y] = o(6); s += c(x, y, 17, W, { s: D, sw: 3.5 }) + p(`M${x} ${y - 10}v10l7 5`, { s: D, w: 3.5 }) + p(`M${x - 20} ${y - 14}l8-7M${x + 20} ${y - 14}l-8-7`, { s: D, w: 3.5 });
    [x, y] = o(7); s += p(`M${x - 15} ${y - 2}a16 16 0 0 1 28-9M${x + 15} ${y + 2}a16 16 0 0 1-28 9`, { s: D, w: 4 }) + p(`M${x + 15} ${y - 21}v12h-12zM${x - 15} ${y + 21}v-12h12z`, { f: D });
    [x, y] = o(8); s += [0, 1, 2, 3].map((k) => r(x - 22 + k * 10, y + 12 - k * 8, 7, 8 + k * 8, 'none', { r: 1.5, s: S, sw: 2 })).join('') + p(`M${x + 12} ${y + 6}l12 12M${x + 24} ${y + 6}l-12 12`, { s: R, w: 4 });
    [x, y] = o(9); s += r(x - 14, y - 5, 28, 24, D, { r: 4 }) + p(`M${x - 8} ${y - 5}v-7a8 8 0 0 1 16 0v7`, { s: D, w: 4 }) + c(x, y + 6, 3, W); return s; } },
  photo: { w: 420, h: 292, pins: [[22, 20], [228, 20], [22, 164], [228, 164]], draw: () => {
    const f = (x, y, col) => r(x, y, 184, 130, '#D7CCC8', { r: 10, s: col, sw: 4 }); let s = f(12, 10, R) + f(218, 10, R) + f(12, 154, R) + f(218, 154, G);
    s += paper(64, 24, 80, 102, '#4E5B61', '#8A9298') + r(14, 12, 180, 126, '#0B1114', { r: 8, op: 0.62 }); // too dark
    s += [[-3, -2], [3, 2], [-1, 3], [2, -3]].map(([a, b]) => `<g opacity=".34">${paper(270 + a, 24 + b, 80, 102, S)}</g>`).join(''); // not sharp
    s += `<svg x="14" y="156" width="180" height="126" viewBox="14 156 180 126">${paper(132, 196, 100, 128)}</svg>`; // cut off
    s += paper(270, 168, 80, 102) + p('M370 262l7 8l14-17', { s: G, w: 5 }); return s; } },
  computer: { w: 420, h: 300, pins: [[160, 84], [286, 92], [286, 62, 310, 62], [158, 236], [292, 224, 264, 238], [372, 184], [44, 210], [44, 92]], draw: () =>
    p('M26 146H394L420 258H0z', { f: '#E0D2CB' }) + r(0, 258, 420, 9, '#8D6E63', { r: 2 }) + r(16, 267, 12, 32, '#6D4C41', { r: 0 }) + r(392, 267, 12, 32, '#6D4C41', { r: 0 })
    + r(84, 26, 152, 106, K, { r: 8 }) + r(92, 34, 136, 86, T, { r: 3 }) + r(100, 42, 50, 8, G, { r: 2 }) + lines(100, 58, 44, 5) + r(172, 44, 46, 60, W, { r: 3, s: M, sw: 1 }) + [0, 1, 2].map((i) => r(180 + i * 12, 92 - i * 12, 8, 8 + i * 12, G, { r: 1 })).join('') + p('M150 132v26h-26h72h-26v-26z', { f: S, s: S }) + r(120, 156, 80, 6, S)
    + r(262, 40, 66, 124, '#37474F', { r: 6 }) + c(316, 62, 6, Y) + r(270, 74, 36, 5, S) + r(270, 128, 14, 5, L, { r: 1 }) + r(290, 128, 14, 5, L, { r: 1 }) + r(270, 142, 46, 4, S)
    + r(94, 222, 128, 28, L, { r: 5 }) + [0, 1, 2].map((q) => Array.from({ length: 11 }, (_, i) => r(100 + i * 10.6, 226 + q * 7.4, 8, 5, W, { r: 1 })).join('')).join('') + p('M242 250v-10a13 13 0 0 1 26 0v10z', { f: '#455A64' }) + p('M255 228v10', { s: L })
    + r(348, 206, 62, 44, '#607D8B', { r: 5 }) + r(356, 192, 46, 16, W, { s: L, r: 1 }) + r(354, 232, 50, 6, K, { r: 1 }) + lines(360, 196, 38, 2, { g: 6 })
    + r(20, 188, 50, 62, '#455A64', { r: 5 }) + c(34, 238, 4, Y) + r(28, 196, 34, 5, S) + r(24, 74, 44, 16, K, { r: 4 }) + p('M32 74V50M60 74V50', { w: 3 }) + p('M38 60a12 12 0 0 1 16 0M42 66a6 6 0 0 1 8 0', { s: G, w: 2.5 }) + r(20, 90, 54, 5, '#8D6E63', { r: 1 }) },
  ports: { w: 420, h: 214, pins: [[22, 20], [162, 20], [302, 20], [22, 122], [162, 122], [302, 122]], draw: () => {
    let s = [[12, 10], [152, 10], [292, 10], [12, 112], [152, 112], [292, 112]].map(([x, y]) => r(x, y, 116, 92, T, { r: 12, s: M })).join('');
    s += r(40, 42, 62, 26, L, { r: 3, s: K }) + r(46, 47, 50, 8, K, { r: 1 }) + [0, 1, 2, 3].map((i) => r(50 + i * 11, 57, 7, 6, Y, { r: 1 })).join('');
    s += r(184, 46, 54, 20, L, { r: 10, s: K }) + r(194, 53, 34, 6, K, { r: 3 });
    s += p('M326 44h50v11l-8 11h-34l-8-11z', { f: L, s: K }) + r(338, 52, 26, 5, K, { r: 1 });
    s += p('M38 142h64v14l-8 12H46l-8-12z', { f: L, s: K }) + r(48, 150, 44, 5, K, { r: 1 });
    s += r(186, 136, 48, 42, L, { r: 3, s: K }) + r(200, 168, 20, 10, K, { r: 1 }) + Array.from({ length: 8 }, (_, i) => r(191 + i * 5, 140, 2.6, 13, Y, { r: 0 })).join('');
    s += c(350, 158, 22, L, { s: K }) + c(350, 158, 9, K) + c(350, 158, 3, S); return s; } },
  keyboard: { w: 420, h: 214, pins: [[12, 33, 36, 33], [408, 33, 384, 33], [408, 63, 384, 63], [12, 93, 36, 93], [12, 123, 36, 123], [12, 153, 36, 153], [220, 200, 220, 164], [338, 200, 338, 164], [408, 123, 384, 123]], draw: (o) => { // "layout: AZERTY" shows a French keyboard
    const F = /azerty/i.test(o.layout || ''), K = F ? ['Échap', 'Entrée ↵', 'Verr. maj', 'Maj ⇧', 'Suppr'] : ['Esc', 'Enter ↵', 'Caps', 'Shift ⇧', 'Delete']; let s = r(2, 18, 416, 182, '#ECEFF1', { r: 10, s: L }), x; const row = (y, first, letters, last) => { x = 10; let o = key(x, y, first[1], first[0], first[2]); x += first[1] + 4; for (const l of letters) { o += key(x, y, 24, l); x += 28; } return o + key(x, y, 408 - x, last[0], last[1]); };
    s += key(10, 26, 42, K[0], true) + Array.from({ length: 10 }, (_, i) => key(56 + i * 28, 26, 24, String((i + 1) % 10))).join('') + key(340, 26, 68, '⌫', true);
    s += row(60, ['Tab', 42, false], F ? 'AZERTYUIOP' : 'QWERTYUIOP', [K[1], true]) + row(94, [K[2], 52, true], F ? 'QSDFGHJKLM' : 'ASDFGHJKL', ['', false]) + row(128, [K[3], 62, true], F ? 'WXCVBN' : 'ZXCVBNM', [K[4], true]);
    s += key(10, 162, 44, 'Ctrl', true) + key(58, 162, 40, '') + key(102, 162, 38, 'Alt') + key(144, 162, 150, '', true) + key(298, 162, 34, '←', true) + key(336, 162, 34, '↑↓', true) + key(374, 162, 34, '→', true); return `<g transform="translate(27 0) scale(.88)">${s}</g>`; } },
  window: { w: 420, h: 292, pins: [[40, 26], [318, 40, 332, 27], [356, 40, 358, 27], [394, 42, 384, 27], [170, 56], [404, 150], [150, 126], [22, 236, 22, 264], [210, 273]], draw: () =>
    r(4, 6, 412, 280, '#B0BEC5', { r: 8 }) + r(20, 14, 380, 236, W, { r: 6, s: S, sw: 1.5 }) + r(20, 14, 380, 24, B, { r: 6 }) + t(150, 31, '2026-10_malaria_Kora', { f: W, b: 1 }) + p('M328 27h9M354 22.500h8v9h-8zM380 23l8 8M388 23l-8 8', { s: W }) + r(20, 38, 380, 34, '#ECEFF1', { r: 0 }) + [30, 54, 78, 102].map((x) => r(x, 46, 18, 18, W, { s: L, sw: 1 })).join('') + t(39, 60, 'B', { b: 1 }) + t(63, 60, 'I') + r(196, 46, 60, 18, W, { s: L, sw: 1 }) + r(262, 46, 30, 18, W, { s: L, sw: 1 })
    + r(70, 82, 270, 168, '#FAFAFA', { r: 0, s: L, sw: 1 }) + r(90, 98, 130, 9, D, { r: 2 }) + lines(90, 120, 220, 5, { g: 14, h: 4 }) + p('M226 171v14', { s: R, w: 2.5 }) + r(386, 74, 12, 174, '#ECEFF1', { r: 2 }) + r(387, 100, 10, 46, S, { r: 4 })
    + r(4, 260, 412, 26, K, { r: 6 }) + [0, 1, 2, 3].map((i) => r(14 + i * 8 - (i > 1 ? 16 : 0), i > 1 ? 274 : 266, 6, 6, M, { r: 1 })).join('') + [60, 84, 108].map((x, i) => r(x, 265, 16, 16, [Y, G, B][i], { r: 3 })).join('') + t(388, 277, '09:42', { f: W }) },
  browser: { w: 420, h: 250, pins: [[70, 24], [22, 66, 26, 52], [50, 66, 52, 52], [92, 66, 86, 53], [318, 51], [364, 66, 360, 53], [398, 66, 394, 52], [210, 140]], draw: () =>
    r(6, 8, 408, 234, W, { r: 8, s: S, sw: 1.5 }) + r(6, 8, 408, 28, '#CFD8DC', { r: 8 }) + r(16, 14, 128, 24, W, { r: 6 }) + t(104, 30, 'Guide', { b: 1 }) + r(150, 16, 90, 18, '#B0BEC5', { r: 6 }) + p('M252 25h10M257 20v10', { s: S })
    + p('M30 45l-7 6l7 6M23 51h10', { s: K }) + p('M57 48a7 7 0 1 0 2 6M59 45v5h-5', { s: K }) + r(74, 40, 270, 22, '#ECEFF1', { r: 11 }) + r(82, 49, 9, 8, G, { r: 1.5 }) + p('M84 49v-2a2.500 2.500 0 0 1 5 0v2', { s: G }) + t(100, 55, 'https://health.example/cholera', { a: 'start', z: 11 }) + p('M360 44l2.300 5l5.400.500l-4 3.600l1.200 5.300l-4.900-2.800l-4.900 2.800l1.200-5.300l-4-3.600l5.400-.500z', { s: K, w: 1.6 }) + [46, 51, 56].map((y) => c(394, y, 1.8, K)).join('')
    + r(6, 66, 408, 1, L, { r: 0 }) + r(40, 92, 180, 12, D, { r: 2 }) + lines(40, 116, 330, 4, { g: 12, h: 4 }) + r(40, 176, 104, 24, G, { r: 6 }) + t(92, 192, 'PDF ⬇', { f: W, b: 1 }) + r(260, 164, 110, 56, T, { r: 6, s: M, sw: 1 }) + lines(270, 176, 88, 3, { g: 12, h: 4, f: M }) },
  posture: { w: 420, h: 310, pins: [[232, 34, 196, 62], [250, 92, 232, 100], [112, 132, 134, 140], [70, 176, 112, 180], [170, 292, 196, 284], [390, 40, 364, 56]], draw: () =>
    r(0, 292, 420, 6, '#8D6E63', { r: 1 }) + p('M330 20h60v70h-60z', { f: '#E3F2FD', s: L }) + p('M360 20v70M330 55h60', { s: L }) // floor and window
    + r(230, 172, 160, 8, '#8D6E63', { r: 2 }) + r(376, 180, 8, 112, '#6D4C41', { r: 0 }) + r(262, 60, 10, 84, K, { r: 3 }) + p('M272 104h20v68', { s: S, w: 6 }) + r(276, 168, 34, 5, S) + r(226, 166, 34, 6, L, { r: 2, s: S, sw: 1 }) // desk, screen, keyboard
    + p('M184 64L258 64', { s: R, w: 1.5, d: '5 5' }) + p('M182 100H256M188 95l-6 5l6 5M250 95l6 5l-6 5', { s: S, w: 1.5 }) + r(96, 118, 10, 96, S, { r: 5 }) + r(100, 208, 78, 10, S, { r: 5 }) + r(134, 218, 8, 56, S, { r: 0 }) + p('M112 288l26-16l26 16', { s: S, w: 6 }) // chair
    + c(152, 66, 23, SKIN) + p('M130 66a23 23 0 0 1 44-9c-14-2-26 2-30 8c-2 8-8 8-14 1z', { f: '#1A1A1A' }) + c(168, 66, 2.400, W) + p('M150 88v14', { s: SKIN, w: 12 }) + p('M146 108v88', { s: G, w: 40 }) // head, body
    + p('M146 200h62v78', { s: '#37474F', w: 24 }) + p('M200 284h32', { s: K, w: 12 }) + p('M148 116v48h34', { s: D, w: 14 }) + p('M182 164h46', { s: SKIN, w: 10 }) },
};
const optsOf = (body) => Object.fromEntries(body.map((l) => /^([a-z]+)\s*:\s*(.+)$/.exec(l.trim())).filter(Boolean).map((m) => [m[1], m[2]]));
const list = (body) => body.map((l) => /^(\d+)\s*:\s*(.+)$/.exec(l.trim())).filter(Boolean).map((m) => [+m[1], m[2]]), sceneOf = (body) => { const l = body.find((x) => /^scene\s*:/.test(x)); return l ? l.split(':')[1].trim() : ''; };
const wrap = (s, max) => { const out = []; let l = ''; for (const w of String(s).split(/[ \t\r\n]+/).flatMap((x) => (x.length > max ? x.split(/\s+/) : [x]))) { if ((l + ' ' + w).trim().length > max && l) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); } if (l) out.push(l); return out; };
export const parsePicture = (body) => ({ scene: sceneOf(body), items: list(body) });
export function pictureProblems(body) {
  const { scene, items } = parsePicture(body), q = SCENES[scene]; if (!q) return [`has an unknown scene "${scene}" (known: ${Object.keys(SCENES).join(', ')})`]; if (!items.length) return ['has no numbered lines'];
  return items.map(([n], i) => (n !== i + 1 ? `the numbers must run 1, 2, 3 … (found ${n})` : n > q.pins.length ? `the scene "${scene}" has only ${q.pins.length} numbers` : '')).filter(Boolean);
}
/** [width, height, svg]. With legend (for print and slides) the texts stand beside the drawing; without it the page shows them as a list. */
export function drawPicture(body, legend = true) {
  const { scene, items } = parsePicture(body), q = SCENES[scene]; let s = q.draw(optsOf(body));
  items.forEach(([n], i) => { const [x, y, x2, y2] = q.pins[i]; if (x2 !== undefined) s += `<path d="M${x} ${y}L${x2} ${y2}" stroke="${R}" stroke-width="2"/><circle cx="${x2}" cy="${y2}" r="2.6" fill="${R}"/>`; s += `<circle cx="${x}" cy="${y}" r="11" fill="${R}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 4.500}" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`; });
  if (!legend) return [q.w, q.h, s];
  const X = q.w + 26, rows = items.map(([n, txt]) => [n, wrap(txt, 40)]), need = rows.reduce((a, [, l]) => a + l.length * 16 + 9, 0), H = Math.max(q.h, need + 6); let y = Math.max(16, (H - need) / 2 + 14), g = '';
  for (const [n, l] of rows) { g += `<circle cx="${X}" cy="${y - 4}" r="9.5" fill="${R}"/><text x="${X}" y="${y}" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`; l.forEach((k, i) => { g += `<text x="${X + 18}" y="${y + i * 16}" font-size="13" fill="#1A1A1A">${esc(k)}</text>`; }); y += l.length * 16 + 9; }
  return [740, H, `<g transform="translate(0 ${(H - q.h) / 2})">${s}</g>${g}`];
}
