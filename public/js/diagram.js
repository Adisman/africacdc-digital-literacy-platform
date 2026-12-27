// Small text → SVG diagram renderer used in lessons, manuals and slides (no external library).
// Kinds: flow, layers, tree, cycle, sequence. Lines that start with "* Name: note" describe a part; in the lesson
// player the reader can select that part to read the note.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const C = { dark: '#0F4D26', green: '#1B7A3D', gold: '#C9A227', maroon: '#8A1538', tint: '#EEF5EF', mid: '#A9C9B0', line: '#7FA98B', ink: '#1A1A1A', cream: '#FFFBEA' };
const CW = 7; // average character width at 13px Arial
const wrap = (s, w, cw = CW) => { const max = Math.max(4, Math.floor(w / cw)), out = []; let l = ''; for (let word of String(s).split(/\s+/)) { while (word.length > max) { if (l) { out.push(l); l = ''; } out.push(word.slice(0, max)); word = word.slice(max); } if ((l + ' ' + word).trim().length > max) { out.push(l); l = word; } else l = (l + ' ' + word).trim(); } if (l) out.push(l); return out; };
const tspans = (lines, x, y, lh = 16) => lines.map((l, i) => `<tspan x="${x}" y="${y + i * lh}">${esc(l)}</tspan>`).join('');
const txt = (lines, cx, cy, { size = 13, fill = C.ink, weight = 400, anchor = 'middle', lh = 16 } = {}) => `<text font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${tspans(lines, cx, cy - ((lines.length - 1) * lh) / 2 + size * 0.35, lh)}</text>`;

export function parseDiagram(kind, spec) {
  const notes = {}, body = []; for (const l of String(spec || '').split('\n')) { const m = /^\* (.+?): (.+)$/.exec(l); if (m) notes[m[1].trim()] = m[2].trim(); else if (l.trim()) body.push(l); }
  return { kind, notes, body };
}
const node = (name, x, y, w, h, notes, i, { fill = C.tint, stroke = C.green, color = C.dark, weight = 700, r = 10, statik } = {}) => {
  const lines = wrap(name, w - 16), has = notes[name];
  const attrs = !statik && has ? ` class="dgn has" data-act="dg" data-k="${esc(name)}" tabindex="0" role="button" aria-label="${esc(name)}"` : ' class="dgn"';
  return `<g${attrs}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${txt(lines, x + w / 2, y + h / 2, { fill: color, weight })}${!statik && has ? `<circle cx="${x + w - 9}" cy="${y + 9}" r="5" fill="${C.gold}"/>` : ''}</g>`;
};
const arrowDefs = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.line}"/></marker></defs>`;
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="${esc(title || 'Diagram')}">${body}</svg>`;
let seq = 0;

function flow(d, o) {
  // "A > B: label" edges. Nodes are ranked left to right by the longest path that reaches them; long chains wrap.
  const nodes = [], edges = []; const add = (n) => { n = n.trim(); let i = nodes.indexOf(n); if (i < 0) { nodes.push(n); i = nodes.length - 1; } return i; };
  for (const l of d.body) { const parts = l.split(/\s+>\s+/); if (parts.length === 1) { add(parts[0]); continue; } let prev = null; parts.forEach((p, k) => { const m = k === parts.length - 1 ? /^(.+?):\s+(.+)$/.exec(p) : null; const i = add(m ? m[1] : p); if (prev != null) edges.push([prev, i, m ? m[2] : '']); prev = i; }); }
  const n = nodes.length, rank = Array(n).fill(0); for (let k = 0; k < n; k++) for (const [a, b] of edges) if (a !== b && rank[b] < rank[a] + 1 && rank[a] + 1 < n) { if (k > n - 2) continue; rank[b] = rank[a] + 1; }
  const maxRank = Math.max(...rank), linear = maxRank === n - 1; const W = 158, GX = edges.some((e) => e[2]) ? 92 : 54, perRow = 4;
  const H = Math.max(...nodes.map((x) => wrap(x, W - 16).length)) * 16 + 26; const pos = [];
  if (linear && n > perRow) { // snake layout for long chains
    const GY = 56; const order = rank.map((r, i) => [r, i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    order.forEach((i, k) => { const row = Math.floor(k / perRow), col = k % perRow, c = row % 2 ? perRow - 1 - col : col; pos[i] = [10 + c * (W + GX), 10 + row * (H + GY)]; });
    const rows = Math.ceil(n / perRow), w = 20 + perRow * W + (perRow - 1) * GX, h = 20 + rows * H + (rows - 1) * GY; return draw(w, h);
  }
  const cols = []; rank.forEach((r, i) => (cols[r] = cols[r] || []).push(i)); const GY = 30, mh = Math.max(...cols.map((c) => c.length)); const h = 20 + mh * H + (mh - 1) * GY;
  cols.forEach((c, r) => { const ch = c.length * H + (c.length - 1) * GY; c.forEach((i, k) => { pos[i] = [10 + r * (W + GX), (h - ch) / 2 + k * (H + GY)]; }); });
  return draw(20 + cols.length * W + (cols.length - 1) * GX, h);
  function draw(w, hh) {
    const id = 'ar' + ++seq; let e = '', lab = '';
    for (const [a, b, t] of edges) {
      const [ax, ay] = pos[a], [bx, by] = pos[b]; let x1, y1, x2, y2, path;
      if (Math.abs(ay - by) < 2 && bx > ax) { x1 = ax + W; y1 = ay + H / 2; x2 = bx; y2 = y1; path = `M${x1} ${y1} L${x2 - 3} ${y2}`; }
      else if (Math.abs(ay - by) < 2) { x1 = ax; y1 = ay + H / 2; x2 = bx + W; y2 = y1; if (bx + W + GX + 4 >= ax) path = `M${x1} ${y1} L${x2 + 3} ${y2}`; else { path = `M${ax + W / 2} ${ay + H} C${ax + W / 2} ${ay + H + 34}, ${bx + W / 2} ${by + H + 34}, ${bx + W / 2} ${by + H + 3}`; hh = Math.max(hh, ay + H + 34); y1 = y2 = ay + H + 30; } }
      else if (Math.abs(ax - bx) < 2) { x1 = x2 = ax + W / 2; y1 = by > ay ? ay + H : ay; y2 = by > ay ? by : by + H; path = `M${x1} ${y1} L${x2} ${by > ay ? y2 - 3 : y2 + 3}`; }
      else { const f = bx > ax; x1 = f ? ax + W : ax; y1 = ay + H / 2; x2 = f ? bx : bx + W; y2 = by + H / 2; const mx = (x1 + x2) / 2; path = `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${f ? x2 - 3 : x2 + 3} ${y2}`; }
      e += `<path d="${path}" fill="none" stroke="${C.line}" stroke-width="2" marker-end="url(#${id})"/>`;
      if (t) { const vertical = Math.abs(x1 - x2) < 2, lw = vertical ? 150 : GX - 8, ls = wrap(t, lw, 5.6), lx = (x1 + x2) / 2 + (vertical ? 6 : 0), ly = vertical ? (y1 + y2) / 2 : (y1 + y2) / 2 - 8 - (ls.length - 1) * 6; lab += `<g>${ls.map((s, i) => `<text x="${lx}" y="${ly + i * 12 + (vertical ? 4 : 0)}" font-size="10.5" fill="${C.maroon}" text-anchor="${vertical ? 'start' : 'middle'}" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(s)}</text>`).join('')}</g>`; }
    }
    const start = new Set(edges.map((x) => x[1])); const ns = nodes.map((x, i) => node(x, pos[i][0], pos[i][1], W, H, d.notes, i, { statik: o.statik, ...(start.has(i) || !edges.length ? {} : { fill: C.dark, stroke: C.dark, color: '#fff' }) })).join('');
    return [w, hh, arrowDefs(id) + e + lab + ns];
  }
}
function layers(d, o) {
  const W = 760, LW = 150, rows = d.body.map((l) => { const k = l.indexOf(':'); return k < 0 ? [l.trim(), []] : [l.slice(0, k).trim(), l.slice(k + 1).split('|').map((x) => x.trim()).filter(Boolean)]; }); let y = 10, s = '';
  const shades = [[C.dark, '#fff'], [C.green, '#fff'], ['#4C8F63', '#fff'], [C.gold, C.dark], [C.maroon, '#fff'], ['#355e44', '#fff']];
  rows.forEach(([t, items], i) => {
    const iw = items.length ? (W - LW - 20 - (items.length - 1) * 10) / items.length : 0, lines = Math.max(wrap(t, LW - 18).length, ...items.map((x) => wrap(x, iw - 14).length), 1), h = lines * 16 + 30; const [f, c] = shades[i % shades.length];
    s += `<rect x="10" y="${y}" width="${W}" height="${h}" rx="10" fill="#fff" stroke="${C.mid}" stroke-width="1.5"/>`; s += node(t, 10, y, LW, h, d.notes, i, { fill: f, stroke: f, color: c, statik: o.statik });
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
  const it = d.body.map((x) => x.trim()), n = it.length, W = 150, R = Math.max(135, n * 27), RX = R * 1.45; const H = Math.max(...it.map((x) => wrap(x, W - 16).length)) * 16 + 24, cx = RX + W / 2 + 14, cy = R + H / 2 + 12, id = 'ar' + ++seq; let s = arrowDefs(id);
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
const KINDS = { flow, layers, tree, cycle, sequence };
export const DIAGRAM_KINDS = Object.keys(KINDS);
export function diagramSvg(kind, spec, caption = '', o = {}) { const d = parseDiagram(kind, spec), f = KINDS[kind]; if (!f || !d.body.length) return ''; const [w, h, s] = f(d, o); return svg(w, h, s, caption); }
export const diagramNotes = (kind, spec) => parseDiagram(kind, spec).notes;
