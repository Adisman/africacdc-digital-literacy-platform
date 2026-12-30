// Small text → SVG diagram renderer used in lessons, manuals and slides (no external library).
// Kinds: flow, layers, tree, cycle, sequence, the data figures of figures.js (line, bar, score, map) and the labelled drawings
// of pictures.js (picture). Lines that start with "* Name: note" describe a part; in the lesson
// player the reader can select that part to read the note.
import { FIGURES, drawFigure, figureProblems, figureTable } from './figures.js';
import { drawPicture, pictureProblems, parsePicture } from './pictures.js';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// primary colours of the Africa CDC style guide and tints of them; green is a step between the two greens of the guide, dark enough for white text
const C = { dark: '#1A5632', green: '#2C7A37', gold: '#B4A269', maroon: '#9F2241', tint: '#EEF2EE', mid: '#B9C7BD', line: '#7F9A87', ink: '#2F3336', cream: '#F6F3EA' };
const CW = 7; // average character width at 13px Arial
const cutAt = (w, max) => { for (let i = max; i > 3; i--) if (/[_\-/.]/.test(w[i - 1]) || (/[a-z0-9]/.test(w[i - 1]) && /[A-Z]/.test(w[i] || ''))) return i; return max; }; // break long names such as QuestionnaireResponse between their parts
// a non-breaking space (French « » ? ! : ;) keeps its words on one line, unless the pair is wider than the box
const words = (s, max) => String(s).split(/[ \t\r\n]+/).flatMap((w) => (w.length > max ? w.split(/\s+/) : [w]));
const wrap = (s, w, cw = CW) => { const max = Math.max(4, Math.floor(w / cw)), out = []; let l = ''; for (let word of words(s, max)) { while (word.length > max) { if (l) { out.push(l); l = ''; } const k = cutAt(word, max); out.push(word.slice(0, k)); word = word.slice(k); } if ((l + ' ' + word).trim().length > max) { out.push(l); l = word; } else l = (l + ' ' + word).trim(); } if (l) out.push(l); return out; };
const tspans = (lines, x, y, lh = 16) => lines.map((l, i) => `<tspan x="${x}" y="${y + i * lh}">${esc(l)}</tspan>`).join('');
const txt = (lines, cx, cy, { size = 13, fill = C.ink, weight = 400, anchor = 'middle', lh = 16 } = {}) => `<text font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${tspans(lines, cx, cy - ((lines.length - 1) * lh) / 2 + size * 0.35, lh)}</text>`;

export function parseDiagram(kind, spec) {
  const notes = {}, body = []; for (const l of String(spec || '').split('\n')) { const m = /^\* (.+?): (.+)$/.exec(l); if (m) notes[m[1].trim()] = m[2].trim(); else if (l.trim()) body.push(l); }
  return { kind, notes, body };
}
/** The note of a box. A note for "Location" also belongs to the boxes "Location: Mandi" and "Location: Kora". */
export const noteOf = (notes, name) => notes[name] || notes[String(name).split(':')[0].trim()];
const node = (name, x, y, w, h, notes, i, { fill = C.tint, stroke = C.green, color = C.dark, weight = 700, r = 0, statik } = {}) => {
  const lines = wrap(name, w - 16), has = noteOf(notes, name);
  const attrs = !statik && has ? ` class="dgn has" data-act="dg" data-k="${esc(name)}" tabindex="0" role="button" aria-label="${esc(name)}"` : ' class="dgn"';
  return `<g${attrs}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${txt(lines, x + w / 2, y + h / 2, { fill: color, weight })}${!statik && has ? `<circle cx="${x + w - 9}" cy="${y + 9}" r="5" fill="${C.gold}"/>` : ''}</g>`;
};
const arrowDefs = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.line}"/></marker></defs>`;
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" font-family="Arial, Helvetica, sans-serif" role="${/tabindex=/.test(body) ? 'group' : 'img'}" aria-label="${esc(title || 'Diagram')}">${body}</svg>`; // boxes with notes are buttons, so such a drawing is a group and not one picture
let seq = 0;

function flow(d, o) {
  // "A > B: label" edges. The first box is the start. Edges that return to an earlier box are drawn as return lines and do not
  // change the order. Boxes are ranked by the longest path; long flows continue in the next band, in snake order.
  const nodes = [], edges = []; const add = (n) => { n = n.trim(); let i = nodes.indexOf(n); if (i < 0) { nodes.push(n); i = nodes.length - 1; } return i; };
  for (const l of d.body) { const parts = l.split(/\s+>\s+/); if (parts.length === 1) { add(parts[0]); continue; } let prev = null; parts.forEach((p, k) => { const m = k === parts.length - 1 ? /^(.+?):\s+(.+)$/.exec(p) : null; const i = add(m ? m[1] : p); if (prev != null) edges.push([prev, i, m ? m[2] : '']); prev = i; }); }
  const n = nodes.length, out = nodes.map(() => []), state = Array(n).fill(0), back = new Set(), topo = []; edges.forEach(([a], k) => out[a].push(k));
  const visit = (i) => { state[i] = 1; for (const k of out[i]) { const j = edges[k][1]; if (state[j] === 1) back.add(k); else if (!state[j]) visit(j); } state[i] = 2; topo.unshift(i); };
  const into = new Set(edges.map((e) => e[1])); [...nodes.keys()].sort((x, y) => (into.has(x) && x ? 1 : 0) - (into.has(y) && y ? 1 : 0) || x - y).forEach((i) => { if (!state[i]) visit(i); });
  const rank = Array(n).fill(0); for (const i of topo) for (const k of out[i]) if (!back.has(k)) rank[edges[k][1]] = Math.max(rank[edges[k][1]], rank[i] + 1);
  const R = Math.max(...rank) + 1, per = Math.ceil(R / Math.ceil(R / 4)), W = 158, GX = edges.some((e) => e[2]) ? 92 : 54, GY = 30, BY = edges.some((e) => e[2]) ? 66 : 48;
  const H = Math.max(...nodes.map((x) => wrap(x, W - 16).length)) * 16 + 26, cols = Array.from({ length: R }, () => []); rank.forEach((r, i) => cols[r].push(i));
  const at = Array(n).fill(0); cols.forEach((c) => { const key = (i) => { const P = edges.filter((e, k) => e[1] === i && !back.has(k)).map((e) => at[e[0]]); return P.length ? P.reduce((x, y) => x + y, 0) / P.length : 0; }; c.sort((x, y) => key(x) - key(y) || x - y); c.forEach((i, k) => (at[i] = k - (c.length - 1) / 2)); });
  const pos = [], band = (i) => Math.floor(rank[i] / per); let y0 = 0;
  for (let q = 0; q * per < R; q++) { const g = cols.slice(q * per, (q + 1) * per), mh = Math.max(...g.map((c) => c.length)), h = mh * H + (mh - 1) * GY; g.forEach((c, k) => { const col = q % 2 ? per - 1 - k : k, ch = c.length * H + (c.length - 1) * GY; c.forEach((i, m) => { pos[i] = [col * (W + GX), y0 + (h - ch) / 2 + m * (H + GY)]; }); }); y0 += h + BY; }
  const id = 'ar' + ++seq; let e = '', lab = '', x0 = 0, x1 = 0, yb = 0, yt = 0; const boxes = nodes.map((_, i) => [pos[i][0], pos[i][1], W, H]), placed = [];
  boxes.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x + W); yb = Math.max(yb, y + H); yt = Math.min(yt, y); });
  const hit = (r, L, pad = 0) => L.reduce((s, b) => { const w = Math.min(r[0] + r[2], b[0] + b[2] + pad) - Math.max(r[0], b[0] - pad), h = Math.min(r[1] + r[3], b[1] + b[3] + pad) - Math.max(r[1], b[1] - pad); return s + (w > 0 && h > 0 ? w * h : 0); }, 0);
  const bez = (P, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]); };
  // every line may leave and enter a box at any side; the route with the lowest cost wins (no box in the way, few overlaps, short, simple)
  const SIDE = { r: [1, 0], l: [-1, 0], b: [0, 1], t: [0, -1] }, drawn = [], used = {}, TS = Array.from({ length: 23 }, (_, i) => (i + 1) / 24);
  const port = (i, sd, off, gap) => { const [x, y] = pos[i], [nx, ny] = SIDE[sd]; return [x + W / 2 + nx * (W / 2 + gap) + (ny ? off : 0), y + H / 2 + ny * (H / 2 + gap) + (nx ? off * 0.55 : 0)]; };
  const route = (a, b, bk) => { let best = null; const off = bk ? 20 : 0;
    for (const sa of 'rlbt') for (const sb of 'rlbt') {
      const p0 = port(a, sa, off, 0), p3 = port(b, sb, off, 3), D = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]), na = SIDE[sa], nb = SIDE[sb], op = na[0] === -nb[0] && na[1] === -nb[1], same = sa === sb, k = same ? 40 + D * 0.07 : Math.max(24, Math.min(80, D * 0.5));
      const P = [p0, [p0[0] + na[0] * k, p0[1] + na[1] * k], [p3[0] + nb[0] * k, p3[1] + nb[1] * k], p3], S = TS.map((t) => bez(P, t)); let c = D * 0.5 + (op ? 0 : same ? 46 : 62) + (bk && !same ? 24 : 0); let q = p0;
      for (const [x, y] of S) { c += Math.hypot(x - q[0], y - q[1]) * 0.35; q = [x, y]; boxes.forEach((z, i) => { const m = i === a || i === b ? -1.5 : 7; if (x > z[0] - m && x < z[0] + W + m && y > z[1] - m && y < z[1] + H + m) c += 260; }); if (drawn.some((r) => r[2] !== a && r[3] !== b && Math.abs(r[0] - x) < 7 && Math.abs(r[1] - y) < 7)) c += 13; }
      if (!bk && used[a + sa] === 'in') c += 70; if (!bk && used[b + sb] === 'out') c += 70; // a line that arrives and a line that leaves should not share one point
      if (!best || c < best.c) best = { c, P, S, sa, sb };
    }
    if (!bk) { used[a + best.sa] = used[a + best.sa] || 'out'; used[b + best.sb] = used[b + best.sb] || 'in'; } drawn.push(...best.S.slice(2, -2).map((q) => [...q, a, b])); return best.P;
  };
  const order = edges.map((_, k) => k).sort((x, y) => (back.has(x) ? 1 : 0) - (back.has(y) ? 1 : 0) || Math.abs(rank[edges[x][1]] - rank[edges[x][0]]) - Math.abs(rank[edges[y][1]] - rank[edges[y][0]]) || x - y), ROUTE = []; order.forEach((k) => (ROUTE[k] = route(edges[k][0], edges[k][1], back.has(k))));
  edges.forEach(([a, b, t], k) => {
    const bk = back.has(k), P = ROUTE[k];
    P.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }); for (let z = 0; z <= 1; z += 0.1) { const y = bez(P, z)[1]; yb = Math.max(yb, y + 4); yt = Math.min(yt, y - 4); }
    e += `<path d="M${P[0].map((v) => +v.toFixed(1)).join(' ')} C${P.slice(1).map((q) => q.map((v) => +v.toFixed(1)).join(' ')).join(', ')}" fill="none" stroke="${C.line}" stroke-width="2"${bk ? ' stroke-dasharray="6 4"' : ''} marker-end="url(#${id})"/>`;
    if (!t) return; const steep = Math.abs(P[0][0] - P[3][0]) < 30, ls = wrap(t, steep ? 150 : GX - 6, 5.6), lw = Math.max(...ls.map((x) => x.length)) * 5.5, lh = ls.length * 12; let best = null;
    for (const [z, sx, sy] of [[0.5, 0, -1], [0.5, 0, 1], [0.6, 0, -1], [0.4, 0, -1], [0.68, 0, -1], [0.32, 0, -1], [0.68, 0, 1], [0.32, 0, 1], [0.5, 1, 0], [0.5, -1, 0], [0.75, 1, 0], [0.25, 1, 0], [0.75, -1, 0], [0.25, -1, 0]]) { const [px, py] = bez(P, z), x = px + sx * (lw / 2 + 7) - (steep && !sx ? -(lw / 2 + 7) : 0), y = py + (sy < 0 ? -lh / 2 - 5 : sy > 0 ? lh / 2 + 6 : 0), r = [x - lw / 2, y - lh / 2, lw, lh], cost = hit(r, boxes, 3) * 6 + hit(r, placed, 1) * 4 + (best ? 1 : 0); if (!best || cost < best.cost - 0.5) best = { cost, x, y, r }; if (cost < 2) break; }
    placed.push(best.r); x0 = Math.min(x0, best.r[0]); x1 = Math.max(x1, best.r[0] + lw); yt = Math.min(yt, best.r[1]); yb = Math.max(yb, best.r[1] + lh);
    lab += `<g>${ls.map((s, i) => `<text x="${+best.x.toFixed(1)}" y="${+(best.r[1] + 9.5 + i * 12).toFixed(1)}" font-size="10.5" fill="${C.maroon}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(s)}</text>`).join('')}</g>`;
  });
  const ns = nodes.map((x, i) => node(x, pos[i][0], pos[i][1], W, H, d.notes, i, { statik: o.statik, ...((into.has(i) && i) || !edges.length ? {} : { fill: C.dark, stroke: C.dark, color: '#fff' }) })).join('');
  return [x1 - x0 + 20, yb - yt + 20, `${arrowDefs(id)}<g transform="translate(${+(10 - x0).toFixed(1)} ${+(10 - yt).toFixed(1)})">${e}${lab}${ns}</g>`];
}
function layers(d, o) {
  const W = 760, LW = 150, rows = d.body.map((l) => { const k = l.indexOf(':'); return k < 0 ? [l.trim(), []] : [l.slice(0, k).trim(), l.slice(k + 1).split('|').map((x) => x.trim()).filter(Boolean)]; }); let y = 10, s = '';
  const shades = [[C.dark, '#fff'], [C.green, '#fff'], ['#53575A', '#fff'], [C.gold, '#1D1D1B'], [C.maroon, '#fff'], ['#6E5E2D', '#fff']];
  rows.forEach(([t, items], i) => {
    const iw = items.length ? (W - LW - 20 - (items.length - 1) * 10) / items.length : 0, lines = Math.max(wrap(t, LW - 18).length, ...items.map((x) => wrap(x, iw - 14).length), 1), h = lines * 16 + 30; const [f, c] = shades[i % shades.length];
    s += `<rect x="10" y="${y}" width="${W}" height="${h}" rx="0" fill="#fff" stroke="${C.mid}" stroke-width="1.5"/>`; s += node(t, 10, y, LW, h, d.notes, i, { fill: f, stroke: f, color: c, statik: o.statik });
    items.forEach((x, k) => { s += node(x, 10 + LW + 10 + k * (iw + 10), y + 7, iw, h - 14, d.notes, k, { fill: C.tint, stroke: C.mid, weight: 600, r: 8, statik: o.statik }); });
    y += h; if (i < rows.length - 1) { s += `<path d="M${W / 2 + 10} ${y + 1} v14" stroke="${C.line}" stroke-width="2"/><path d="M${W / 2 + 4} ${y + 9} l6 8 l6 -8 z" fill="${C.line}"/>`; y += 18; }
  });
  return [W + 20, y + 10, s];
}
function tree(d, o) {
  const root = { kids: [] }, st = [{ d: -1, n: root }]; for (const l of d.body) { const dep = /^ */.exec(l)[0].length, n = { t: l.trim(), kids: [] }; while (st[st.length - 1].d >= dep) st.pop(); st[st.length - 1].n.kids.push(n); st.push({ d: dep, n }); }
  const W = 172, GX = 34, GY = 12; let y = 10, s = '', maxX = 0; const hOf = (t) => wrap(t, W - 16).length * 16 + 16;
  const place = (n, dep) => { const h = hOf(n.t); n.h = h; n.x = 10 + dep * (W + GX); maxX = Math.max(maxX, n.x + W); if (!n.kids.length) { n.y = y; y += h + GY; } else { n.kids.forEach((k) => place(k, dep + 1)); const a = n.kids[0], b = n.kids[n.kids.length - 1]; n.y = (a.y + a.h / 2 + b.y + b.h / 2) / 2 - h / 2; if (n.y < 10) n.y = 10; } };
  root.kids.forEach((k) => place(k, 0)); const palette = [{ fill: C.dark, stroke: C.dark, color: '#fff' }, { fill: C.green, stroke: C.green, color: '#fff' }, { fill: C.tint, stroke: C.green, color: C.dark }, { fill: C.cream, stroke: C.gold, color: C.dark }, { fill: '#fff', stroke: C.mid, color: C.ink }];
  const draw = (n, dep) => { for (const k of n.kids) { const x1 = n.x + W, y1 = n.y + n.h / 2, y2 = k.y + k.h / 2, mx = x1 + GX / 2; s += `<path d="M${x1} ${y1} H${mx} V${y2} H${k.x}" fill="none" stroke="${C.line}" stroke-width="2"/>`; draw(k, dep + 1); } s += node(n.t, n.x, n.y, W, n.h, d.notes, 0, { ...palette[Math.min(dep, 4)], weight: dep < 2 ? 700 : 600, statik: o.statik }); };
  root.kids.forEach((k) => draw(k, 0)); return [maxX + 10, y + 2, s];
}
function cycle(d, o) {
  const it = d.body.flatMap((x) => x.split(/\s+>\s+/)).map((x) => x.trim()).filter(Boolean), n = it.length, W = 150, R = Math.max(135, n * 27), RX = R * 1.45; const H = Math.max(...it.map((x) => wrap(x, W - 16).length)) * 16 + 24, cx = RX + W / 2 + 14, cy = R + H / 2 + 12, id = 'ar' + ++seq; let s = arrowDefs(id);
  const P = it.map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + RX * Math.cos(a), cy + R * Math.sin(a), a]; });
  // each arrow starts and ends just outside the boxes it joins
  const at = (a) => [cx + RX * Math.cos(a), cy + R * Math.sin(a)], clear = (i, dir) => { let a = P[i][2]; for (let k = 0; k < 200; k++) { a += dir * 0.01; const [x, y] = at(a); if (Math.abs(x - P[i][0]) > W / 2 + 7 || Math.abs(y - P[i][1]) > H / 2 + 7) break; } return a; };
  it.forEach((_, i) => { const s0 = at(clear(i, 1)), e0 = at(clear((i + 1) % n, -1)); s += `<path d="M${s0[0]} ${s0[1]} A${RX} ${R} 0 0 1 ${e0[0]} ${e0[1]}" fill="none" stroke="${C.line}" stroke-width="2.5" marker-end="url(#${id})"/>`; });
  it.forEach((t, i) => { s += node(t, P[i][0] - W / 2, P[i][1] - H / 2, W, H, d.notes, i, i ? { statik: o.statik } : { fill: C.dark, stroke: C.dark, color: '#fff', statik: o.statik }); }); return [cx * 2, cy * 2, s];
}
function sequence(d, o) {
  const first = /^actors:/i.test(d.body[0] || '') ? d.body.shift() : ''; const act = first ? first.replace(/^actors:/i, '').split('|').map((x) => x.trim()) : []; const msgs = [];
  for (const l of d.body) { const m = /^(.+?)\s+>\s+(.+?):\s+(.+)$/.exec(l); if (!m) continue; for (const a of [m[1].trim(), m[2].trim()]) if (!act.includes(a)) act.push(a); msgs.push([m[1].trim(), m[2].trim(), m[3]]); }
  const n = act.length, GX = Math.max(170, Math.min(230, 860 / n)), BW = Math.min(150, GX - 24), X = (i) => 14 + BW / 2 + i * GX, BH = Math.max(...act.map((x) => wrap(x, BW - 14).length)) * 16 + 18, id = 'ar' + ++seq; let y = 10 + BH + 18, s = '';
  const rows = msgs.map(([a, b, t], k) => { const ia = act.indexOf(a), ib = act.indexOf(b), self = ia === ib, lw = self ? GX - 30 : Math.abs(X(ib) - X(ia)) - 26, ls = wrap(`${k + 1}. ${t}`, lw, 6.2); const top = y; y += ls.length * 14 + 14; const r = { ia, ib, self, ls, top, ly: y }; y += self ? 22 : 12; return r; }); const H = y + 6;
  act.forEach((a, i) => { s += `<path d="M${X(i)} ${10 + BH} V${H}" stroke="${C.mid}" stroke-width="2" stroke-dasharray="5 5"/>`; });
  rows.forEach((r) => { const x1 = X(r.ia), x2 = X(r.ib), mid = r.self ? x1 + 12 : (x1 + x2) / 2; s += r.ls.map((l, i) => `<text x="${mid}" y="${r.top + 12 + i * 14}" font-size="12" fill="${C.ink}" text-anchor="${r.self ? 'start' : 'middle'}" paint-order="stroke" stroke="#fff" stroke-width="4">${esc(l)}</text>`).join(''); s += r.self ? `<path d="M${x1} ${r.ly} h34 v14 h-31" fill="none" stroke="${C.green}" stroke-width="2" marker-end="url(#${id})"/>` : `<path d="M${x1} ${r.ly} H${x2 > x1 ? x2 - 3 : x2 + 3}" stroke="${C.green}" stroke-width="2" marker-end="url(#${id})"/>`; });
  act.forEach((a, i) => { s += node(a, X(i) - BW / 2, 10, BW, BH, d.notes, i, { fill: C.dark, stroke: C.dark, color: '#fff', statik: o.statik }); }); return [28 + BW + (n - 1) * GX, H + 6, arrowDefs(id) + s];
}
const KINDS = { flow, layers, tree, cycle, sequence, picture: (d, o) => drawPicture(d.body, o.legend !== false), ...Object.fromEntries(Object.keys(FIGURES).map((k) => [k, (d, o) => drawFigure(k, d.body, o)])) };
/** Figures show numbers: they have a table instead of notes. */
export const isFigure = (kind) => kind in FIGURES;
export const figureErrors = (kind, spec) => (kind === 'picture' ? pictureProblems(parseDiagram(kind, spec).body) : figureProblems(kind, parseDiagram(kind, spec).body));
/** The numbered texts of a drawing: [[1, 'Screen'], …]. */
export const pictureItems = (spec) => parsePicture(parseDiagram('picture', spec).body).items;
export const figureRows = (kind, spec) => figureTable(kind, parseDiagram(kind, spec).body);
export const DIAGRAM_KINDS = Object.keys(KINDS);
export function diagramSvg(kind, spec, caption = '', o = {}) { const d = parseDiagram(kind, spec), f = KINDS[kind]; if (!f || !d.body.length) return ''; const [w, h, s] = f(d, o); return svg(w, h, s, caption); }
export const diagramNotes = (kind, spec) => parseDiagram(kind, spec).notes;
export const diagramBody = (kind, spec) => parseDiagram(kind, spec).body;
/** Names of all boxes of a diagram (used by the build to check the notes and the names). */
export function diagramBoxes(kind, spec) {
  const b = parseDiagram(kind, spec).body, cut = (l) => l.split(/\s+>\s+/); if (isFigure(kind) || kind === 'picture') return [];
  if (kind === 'flow') return [...new Set(b.flatMap((l) => { const p = cut(l); return p.map((x, k) => (k && k === p.length - 1 ? (/^(.+?):\s+(.+)$/.exec(x) || [0, x])[1] : x).trim()); }))];
  if (kind === 'cycle') return b.flatMap(cut).map((x) => x.trim()); if (kind === 'layers') return b.flatMap((l) => { const i = l.indexOf(': '); return i < 0 ? [l.trim()] : [l.slice(0, i).trim(), ...l.slice(i + 2).split('|').map((x) => x.trim())]; });
  if (kind === 'sequence') return (b[0] || '').replace(/^actors:/i, '').split('|').map((x) => x.trim()); return b.map((x) => x.trim());
}
