// Job-readiness tests: every critical frontline task is explained, demonstrated, practised, assessed and verified;
// every simulator runs end to end in English and French and catches its harmful actions; explainers are well formed;
// the supervisor's practical sign-off is permission-checked, needs the online part done and issues a certificate.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { makeWorld, loadStarter } from './helpers.js';

// the browser modules fetch locale files: serve them from disk so French can be exercised under Node
globalThis.fetch = async (u) => { try { return { ok: true, json: async () => JSON.parse(readFileSync(/^file:/.test(u) ? new URL(u) : new URL('../public/' + String(u).replace(/^\.?\//, ''), import.meta.url))) }; } catch { return { ok: false, json: async () => ({}) }; } };
globalThis.document = globalThis.document || { documentElement: {} }; // i18n sets <html lang>; a stub is enough here
const { initI18n, setLang } = await import('../public/js/i18n.js');
const { SIMS, simById } = await import('../public/js/sims.js');
const { newRun, act, timeline, resultOf } = await import('../public/js/sim.js');
const { VIDEOS, AVIDEOS, videoById, makeVideo } = await import('../public/js/player.js');
const { EXPLAINERS } = await import('../public/js/explainers.js');
const { AEXPLAINERS } = await import('../public/js/aexplainers.js');
const { str } = await import('../public/js/ui.js');
await initI18n('en');
const cur = loadStarter().cur;
const mods = Object.fromEntries(cur.trackModules.map((m) => [m.id, m]));

test('readiness: every critical frontline task has all five layers (E/D/P/A/V) and every reference resolves', () => {
  assert.ok(cur.readiness.length >= 25, 'critical tasks defined');
  for (const tool of ['literacy', 'dhis2', 'emr', 'echis', 'opensrp']) assert.ok(cur.readiness.filter((r) => r.tool === tool).length >= 4, tool + ' has day-one tasks');
  const prac = new Set(cur.tracks.flatMap((t) => t.practical.map((p) => p.id)));
  for (const r of cur.readiness) {
    for (const m of r.modules) assert.ok(mods[m], `${r.id}: E module ${m}`);
    for (const v of r.videos) assert.ok(videoById(v), `${r.id}: D video ${v}`);
    for (const s of r.sims) { assert.ok(simById(s), `${r.id}: P/A simulator ${s}`); assert.ok(simById(s).steps.length >= 4, `${r.id}: ${s} has real steps`); }
    for (const p of r.practical) assert.ok(prac.has(p), `${r.id}: V practical item ${p}`);
    assert.ok(r.modules.length && r.videos.length && r.sims.length && r.practical.length, r.id + ' complete');
  }
});

test('readiness: simulators and videos are attached to the modules learners take, and the track skills list matches', () => {
  for (const s of SIMS) { assert.ok(mods[s.module], `${s.id} module ${s.module}`); assert.ok((mods[s.module].sims || []).includes(s.id), `${s.id} attached to ${s.module}`); assert.equal(mods[s.module].track, s.tool, `${s.id} tool = track`); }
  for (const m of cur.trackModules) { for (const v of m.videos || []) assert.ok(videoById(v), `${m.id} video ${v}`); for (const s of m.sims || []) assert.equal(simById(s).module, m.id, `${m.id} sim ${s}`); }
  for (const tr of cur.tracks) assert.deepEqual(tr.skills, [...new Set(tr.modules.flatMap((id) => mods[id].sims || []))], tr.id);
  assert.equal(VIDEOS.length, SIMS.length + EXPLAINERS.length, 'one walkthrough per simulator plus explainers');
  for (const v of VIDEOS) assert.ok(cur.trackModules.some((m) => (m.videos || []).includes(v.id)), `${v.id} is shown in a module`);
});

for (const lang of ['en', 'fr']) test(`simulators (${lang}): the scripted demo completes every step with no error and every screen renders`, async () => {
  await setLang(lang);
  for (const def of SIMS) {
    const run = newRun(def, 'check'); const html = () => str(def.view(run.s, {})) + (def.aside ? str(def.aside(run.s, {})) : '');
    assert.ok(html().length > 200, def.id + ' renders');
    def.steps.forEach((st, i) => {
      assert.equal(run.i, i, `${def.id}: at step ${st.id}`);
      for (const [k, v] of st.demo) { const r = act(run, k, v); assert.ok(!r.ignored && !r.err && !r.harm, `${def.id}/${st.id}: ${k}=${v} → ${JSON.stringify(r)}`); assert.ok(html().length > 200); }
      for (const f of ['task', 'hint']) assert.ok(st[f].en && st[f].fr, `${def.id}/${st.id} ${f} bilingual`);
    });
    assert.ok(run.done, def.id + ' done'); assert.equal(resultOf(run).passed, true, def.id + ' passes with the scripted path');
    for (const f of ['title', 'intro', 'debrief']) assert.ok(def[f].en && def[f].fr, `${def.id} ${f} bilingual`);
    const tl = timeline(def); assert.ok(tl.dur > 20 && tl.dur < 120, `${def.id} video length ${tl.dur}s`);
  }
  await setLang('en');
});

test('simulators: longer video-only paths (vdemo) still complete their step without any harmful action', () => {
  for (const def of SIMS) def.steps.forEach((st, i) => {
    if (!st.vdemo) return; const run = newRun(def, 'demo'); def.steps.slice(0, i).forEach((s) => s.demo.forEach(([k, v]) => act(run, k, v)));
    for (const [k, v] of st.vdemo) { const r = act(run, k, v); assert.ok(!r.harm && !r.ignored, `${def.id}/${st.id} video path: ${k}`); }
    assert.ok(run.i > i, `${def.id}/${st.id}: video path completes the step`);
  });
});

test('simulators: harmful actions fail the skills check and are explained and undone in practice', () => {
  let n = 0;
  for (const def of SIMS) for (const tr of def.traps) {
    const idx = def.steps.findIndex((s) => s.id === tr.before); assert.ok(idx > -1, `${def.id} trap step ${tr.before}`);
    for (const mode of ['check', 'guided']) {
      const run = newRun(def, mode); def.steps.slice(0, idx).forEach((s) => s.demo.forEach(([k, v]) => act(run, k, v)));
      const before = JSON.stringify(run.s); let last; for (const [k, v] of tr.do) last = act(run, k, v);
      assert.ok(last && last.harm && last.harm.en && last.harm.fr, `${def.id}: ${tr.label.en} is critical`);
      if (mode === 'check') { assert.ok(run.harm); assert.equal(resultOf(run).passed, false); assert.ok(act(run, 'back').ignored, 'a failed check accepts no further actions'); }
      else { assert.equal(run.harm, null); assert.ok(run.errs.length >= 1); if (tr.do.length === 1) assert.equal(JSON.stringify(run.s), before, 'practice undoes the harmful action'); }
    }
    n++;
  }
  assert.ok(n >= 10, 'at least 10 critical errors are trained and assessed');
  for (const tool of ['literacy', 'dhis2', 'emr', 'echis', 'opensrp']) assert.ok(SIMS.filter((s) => s.tool === tool).some((s) => s.traps.length), tool + ' assesses at least one critical error');
});

test('simulators: too many errors fail the check even when the task is finished', () => {
  const def = simById('d-dash'), run = newRun(def, 'check');
  for (let i = 0; i < 4; i++) act(run, 'bar', 'valley');
  def.steps.forEach((s) => s.demo.forEach(([k, v]) => act(run, k, v)));
  assert.ok(run.done); assert.equal(run.errors, 4); assert.equal(resultOf(run).passed, false);
});

test('videos: explainers are well formed (boxes on canvas, arrows between known boxes, captions in order, EN+FR)', () => {
  for (const e of [...EXPLAINERS, ...AEXPLAINERS]) {
    const boxes = new Set(e.items.filter((i) => i.type === 'box').map((b) => b.id));
    let t = 0;
    for (const it of e.items) {
      if (it.type === 'box') { assert.ok(it.x >= 0 && it.y >= 0 && it.x + it.w <= 1280 && it.y + it.h <= 540, `${e.id}/${it.id} on canvas`); assert.ok(typeof it.label === 'string' ? /^[A-Z0-9 .:-]+$/.test(it.label) : it.label.en && it.label.fr, `${e.id}/${it.id} has both languages or is a code`); }
      if (it.type === 'arrow' || it.type === 'dot') assert.ok(boxes.has(it.from) && boxes.has(it.to), `${e.id}: ${it.from}→${it.to}`);
      if (it.type === 'badge') assert.ok(boxes.has(it.on), `${e.id}: badge on ${it.on}`);
      if (it.type === 'cap') { assert.ok(it.t0 >= t, `${e.id}: captions in order`); t = it.t0; assert.ok(it.text.en && it.text.fr); }
      if (it.t0 != null) assert.ok(it.t0 < e.dur, `${e.id}: item starts before the end`);
    }
    const v = makeVideo(e.id); assert.equal(v.dur, e.dur); assert.ok(v.caps.length >= 5 && v.chapters.length >= 4);
  }
  for (const s of SIMS) { const v = makeVideo('v-' + s.id); assert.equal(v.chapters.length, s.steps.length); }
});

test('academy videos: every course has one, every video is used, can be made and has an MP4 file in English and French', () => {
  const used = new Set(), man = JSON.parse(readFileSync(new URL('../public/media/videos/manifest.json', import.meta.url))).files;
  const dir = new URL('../public/data/academy/courses/', import.meta.url);
  for (const f of readdirSync(dir)) {
    const c = JSON.parse(readFileSync(new URL(f, dir))), ids = c.modules.flatMap((m) => m.lessons.flatMap((l) => l.blocks.filter((b) => b.t === 'video').map((b) => b.id)));
    assert.ok(ids.length, `${c.id} has a video`); for (const id of ids) { assert.ok(videoById(id), `${c.id}: video ${id} exists`); used.add(id); }
  }
  assert.equal(AVIDEOS.length, new Set(AVIDEOS.map((v) => v.id)).size, 'identifiers are unique'); assert.ok(AVIDEOS.length >= 17);
  for (const v of AVIDEOS) {
    assert.ok(used.has(v.id), `${v.id} is shown in a course`); const m = makeVideo(v.id); assert.ok(m.dur > 20 && m.chapters.length >= 3, `${v.id} can be made`);
    for (const l of ['en', 'fr']) { const e = man[`${l}/${v.id}.mp4`], file = new URL(`../public/media/videos/${l}/${v.id}.mp4`, import.meta.url); assert.ok(e && existsSync(file) && statSync(file).size === e.bytes, `${l}/${v.id}.mp4 is complete`); assert.ok(Math.abs(e.dur - m.dur) < 1.5, `${l}/${v.id}.mp4 has the length of the animation`); }
  }
});

// ── practical sign-off ──
const finishTrack = (w, u, trackId) => {
  const tr = w.starter.cur.tracks.find((t) => t.id === trackId);
  for (const id of tr.modules) w.pass(u, id);
  for (const sim of tr.skills) w.call(u, 'POST', '/api/progress', { course: simById(sim).module, skill: { sim, passed: true, errors: 0, seconds: 120 } });
  return tr;
};
test('practical sign-off: needs the online part done, is scoped to supervisors, can be partial, and issues a certificate when complete', () => {
  const w = makeWorld(); const { l1, l2, lCF, trMR, faMR, msCF, root } = w.users;
  const tr = w.starter.cur.tracks.find((t) => t.id === 'echis'), all = tr.practical.map((p) => p.id);
  // the trainer supervises only learners of their own cohorts
  assert.equal(w.call(trMR, 'GET', '/api/admin/practical/' + l1.id).status, 403);
  const h = w.call(faMR, 'POST', '/api/admin/cohorts', { name: 'eCHIS cohort', trainer: trMR.id }).body.cohort;
  w.call(faMR, 'POST', `/api/admin/cohorts/${h.id}/members`, { users: [l1.id] });
  assert.equal(w.call(trMR, 'GET', '/api/admin/practical/' + l1.id).status, 200);
  assert.equal(w.call(trMR, 'GET', '/api/admin/practical/' + l2.id).status, 403, 'not in the trainer\'s cohort');
  assert.equal(w.call(msCF, 'POST', '/api/admin/practical', { user: l1.id, track: 'echis', items: all }).status, 403, 'other Member State');
  assert.equal(w.call(l2, 'POST', '/api/admin/practical', { user: l1.id, track: 'echis', items: all }).status, 403, 'learners cannot sign off');
  // not ready until every module and skills check of the track is done
  assert.equal(w.call(trMR, 'POST', '/api/admin/practical', { user: l1.id, track: 'echis', items: all }).status, 409);
  finishTrack(w, l1, 'echis');
  let st = w.call(trMR, 'GET', '/api/admin/practical/' + l1.id).body.tracks.find((t) => t.id === 'echis'); assert.equal(st.ready, true); assert.equal(st.record, null);
  // partial sign-off: recorded, no certificate
  let r = w.call(trMR, 'POST', '/api/admin/practical', { user: l1.id, track: 'echis', items: all.slice(0, 3).concat(['bogus']), notes: 'Observed 2 household visits', system: 'eCHIS, Green Valley' });
  assert.equal(r.status, 200); assert.equal(r.body.record.passed, false); assert.equal(r.body.record.items.length, 3, 'unknown items ignored'); assert.equal(r.body.certificate, null);
  // complete sign-off: certificate scope practical-echis, verifiable, once only
  w.tick(); r = w.call(trMR, 'POST', '/api/admin/practical', { user: l1.id, track: 'echis', items: all });
  assert.equal(r.body.record.passed, true); assert.ok(r.body.certificate);
  const v = w.call(null, 'GET', '/api/verify/' + r.body.certificate).body; assert.equal(v.status, 'valid'); assert.match(v.title.en, /ready for independent work/);
  w.tick(); assert.equal(w.call(trMR, 'POST', '/api/admin/practical', { user: l1.id, track: 'echis', items: all }).body.certificate, null, 'no duplicate certificate');
  const me = w.call(l1, 'GET', '/api/me').body.summary; assert.ok(me.practicals.some((p) => p.track === 'echis' && p.passed)); assert.equal(me.tracks.find((t) => t.id === 'echis').practical, true);
  assert.ok(w.db.all('audit').some((a) => a.action === 'practical.signoff' && a.target === l1.id), 'audited');
  // facility and national admins in scope may sign off too; super admin anywhere
  finishTrack(w, lCF, 'echis'); assert.equal(w.call(faMR, 'POST', '/api/admin/practical', { user: lCF.id, track: 'echis', items: all }).status, 403);
  assert.equal(w.call(msCF, 'POST', '/api/admin/practical', { user: lCF.id, track: 'echis', items: all }).status, 200);
  assert.equal(w.call(root, 'GET', '/api/admin/practical/' + lCF.id).status, 200);
});
