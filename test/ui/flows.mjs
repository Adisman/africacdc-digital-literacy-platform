// End-to-end UI checks against the static demo build. Usage: NODE_PATH=$(npm root -g) node test/ui/flows.mjs http://127.0.0.1:8099/
import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); const base = process.argv[2] || 'http://127.0.0.1:8099/';
const m1 = JSON.parse(readFileSync(new URL('../../public/data/modules/m1.json', import.meta.url)));
let fails = 0; const ok = (c, msg) => { console.log((c ? 'PASS ' : 'FAIL ') + msg); if (!c) fails++; };
const b = await chromium.launch(); const errs = [];
const mk = async (w = 1280, h = 900) => { const ctx = await b.newContext({ viewport: { width: w, height: h } }); const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); return { ctx, p }; };
const as = async (p, who) => { await p.goto(base); await p.waitForFunction(() => window.__ready); const id = await p.evaluate(async (w) => { const { api } = await import('./js/api.js'); return api.demoPersonas().find((x) => x.email.startsWith(w + '@')).id; }, who); await p.evaluate((i) => sessionStorage.setItem('dlp-demo-user', i), id); await p.reload(); await p.waitForFunction(() => window.__ready); };
const hash = async (p, r) => { await p.evaluate((x) => { if (location.hash === '#' + x) return; document.documentElement.dataset.busy = '1'; location.hash = '#' + x; }, r); await p.waitForFunction(() => !document.documentElement.dataset.busy && !document.querySelector('.skeleton')); await p.waitForTimeout(250); };

// 1 ── learner completes module 1 (lessons → activity → quiz) and earns CEU
{ const { ctx, p } = await mk(); await as(p, 'learner'); await hash(p, '/course/m1');
  for (let i = 0; i < 12 && !(await p.$('[data-act="quiz-start"]')); i++) { const nx = (await p.$('[data-act="lesson-next"]')) || (await p.$('[data-act="act-check"]')) || (await p.$('[data-act="next"]:not([disabled])')); if (!nx) { // activity: try until check enabled
      const checks = await p.$$('[data-act="act-sort"],select'); void checks; }
    if (await p.$('[data-act="act-check"]')) { await solveActivity(p); } else if (nx) await nx.click(); await p.waitForTimeout(150); if (await p.$('[data-act="next"]:not([disabled])')) await p.click('[data-act="next"]'); }
  ok(!!(await p.$('[data-act="quiz-start"]')), 'learner reaches quiz after lessons + activity');
  await p.click('[data-act="quiz-start"]'); await p.waitForSelector('.opt');
  const total = await p.$eval('body', () => 0); void total;
  for (let n = 0; n < 12; n++) { const q = (await p.$eval('#main', (m) => (m.querySelector('b,h3') || {}).textContent)) || ''; const opts = await p.$$eval('.opt', (e) => e.map((x) => x.textContent.trim())); if (!opts.length) break;
    const stem = await p.$eval('#main', (m) => [...m.querySelectorAll('h2,h3,b,p')].map((x) => x.textContent).join('|')); const item = m1.quiz.find((x) => stem.includes(x.q.en)); const want = item ? item.c.en : null; let idx = opts.findIndex((o) => o.includes(want || '\u0000')); if (idx < 0) idx = 0;
    await p.click(`.opt >> nth=${idx}`); const submit = await p.$('[data-act="quiz-submit"]:not([disabled])'); if (submit) { await submit.click(); break; } await p.click('[data-act="quiz-next"]'); }
  await p.waitForTimeout(400); const txt = await p.$eval('#main', (m) => m.textContent); ok(/Passed!/.test(txt), 'learner passes module 1 quiz'); await ctx.close(); }

// 2 ── authoring workflow: trainer drafts → admin reviews (four-eyes) → publish → share → other Member State sees it
{ const { ctx, p } = await mk(); await as(p, 'trainer.mr'); await hash(p, '/author'); await p.click('[data-act="au-new"]'); await p.fill('#at', 'Handwashing data tools'); await p.fill('#af', 'Outils de données'); await p.click('dialog button.btn:not(.ghost)'); await p.waitForSelector('[data-act="au-save"]');
  await p.fill('[data-path="lessons[0].title.en"]', 'Why data matters'); await p.fill('[data-path="lessons[0].body.en"]', 'Good data saves lives.\n\n- Collect\n- Check');
  for (let i = 0; i < 3; i++) { await p.click('[data-act="au-add"][data-k="quiz"]'); await p.waitForSelector(`[data-path="quiz[${i}].q.en"]`); await p.fill(`[data-path="quiz[${i}].q.en"]`, 'Question ' + i + '?'); await p.fill(`[data-path="quiz[${i}].c.en"]`, 'Right'); await p.fill(`[data-path="quiz[${i}].w[0].en"]`, 'Wrong A'); await p.fill(`[data-path="quiz[${i}].w[1].en"]`, 'Wrong B'); }
  await p.click('[data-act="au-save"]'); await p.waitForTimeout(400); await p.click('[data-act="au-act"][data-a="submit_review"]'); await p.waitForTimeout(500);
  ok(/In review/.test(await p.$eval('h1', (h) => h.textContent)), 'trainer submits course for review');
  const url = p.url(); const p2 = await ctx.newPage(); p2.on('pageerror', (e) => errs.push(e.message)); await as(p2, 'admin.mr'); await p2.goto(url); await p2.waitForSelector('[data-form="au-review"]');
  for (const k of ['competency', 'accuracy', 'accessibility', 'branding']) await p2.check(`[name="chk_${k}"]`); await p2.fill('[name=ceu]', '0.5'); await p2.click('[data-d="approve"]'); await p2.waitForTimeout(500);
  ok(/Approved/.test(await p2.$eval('h1', (h) => h.textContent)), 'admin approves with all four checks');
  await p2.click('[data-act="au-act"][data-a="publish"]'); await p2.waitForTimeout(500); ok(/Published/.test(await p2.$eval('h1', (h) => h.textContent)), 'admin publishes');
  await p2.check('[data-form="au-share"] input[value="CF"]'); await p2.click('[data-form="au-share"] button.btn:not(.gold):not(.ghost)'); await p2.waitForTimeout(500);
  await p2.waitForTimeout(1200); ok(/Shared/.test(await p2.$eval('h1', (h) => h.textContent)), 'course shared with named partner (CAR)');
  await as(p2, 'admin.cf'); await hash(p2, '/learn'); await p2.click('[data-tab="library"]'); await p2.waitForTimeout(300); ok(/Handwashing data tools/.test(await p2.$eval('#main', (m) => m.textContent)), 'partner Member State sees the shared course in its library');
  await as(p2, 'admin.mr'); await hash(p2, '/cohorts'); await ctx.close(); }

// 3 ── French UI, no horizontal scroll on mobile, offline simulation
{ const { ctx, p } = await mk(390, 800); await as(p, 'learner'); await p.selectOption('select[data-chg="lang"]', 'fr'); await p.waitForTimeout(500);
  ok(/Bonjour/.test(await p.$eval('h1', (h) => h.textContent)), 'French UI after switching language');
  for (const r of ['/home', '/learn', '/ceu', '/certs', '/offline']) { await hash(p, r); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(w <= 1, `no horizontal scroll on mobile ${r} (${w}px)`); }
  await p.selectOption('select[data-chg="lang"]', 'en'); await p.click('[data-act="toggle-offline"]'); await p.waitForTimeout(300); ok(/Offline/.test(await p.$eval('.sync', (s) => s.textContent)), 'offline simulation shows status'); await ctx.close(); }

// 4 ── public verification page needs no login
{ const { ctx, p } = await mk(); await p.goto(base + '#/verify/ACDC-ZZZZ-ZZZZ-ZZZZ'); await p.waitForFunction(() => window.__ready); await p.waitForSelector('.sbadge, .card'); await p.waitForTimeout(400); ok(/Unknown code/.test(await p.$eval('#main', (m) => m.textContent)), 'verify page works logged-out and rejects unknown codes'); await ctx.close(); }
// 5 ── training tracks: catalogue → track page → module → practice lab (validation + answer check) → programme → MS dashboard
{ const { ctx, p } = await mk(); await as(p, 'learner'); await hash(p, '/learn');
  ok((await p.$$('.card.trk')).length === 5, 'learn page lists the 5 training tracks by default');
  await hash(p, '/track/dhis2'); const th = await p.$eval('h1', (h) => h.textContent); ok(/DHIS2/.test(th), 'DHIS2 track page opens');
  ok((await p.$$('.reslist a[target="_blank"][rel~="noopener"]')).length >= 4, 'track lists official resources/sandboxes in new tabs');
  ok((await p.$$eval('#main ol li', (l) => l.length)) >= 5, 'track shows the 5-day workshop agenda');
  ok(/Basic[\s\S]*Intermediate[\s\S]*Advanced/.test(await p.$eval('#main', (m) => m.textContent)), 'modules grouped basic → intermediate → advanced');
  await hash(p, '/course/d2');
  for (let i = 0; i < 16 && !(await p.$('[data-act="lab-check"]')); i++) { if (await p.$('[data-act="act-check"]')) { await p.click('[data-act="act-check"]'); await p.waitForTimeout(150); } const nx = (await p.$('[data-act="lesson-next"]')) || (await p.$('[data-act="next"]:not([disabled])')); if (nx) await nx.click(); await p.waitForTimeout(150); }
  ok(!!(await p.$('[data-act="lab-check"]')), 'module d2 reaches the DHIS2 data-entry practice lab');
  const put = async (id, v) => { await p.fill(`[data-id="${id}"]`, String(v)); };
  await put('p1', 39); await put('p3', 41); await p.click('[data-act="lab-validate"]'); await p.waitForTimeout(200);
  ok(/Penta 3 doses cannot exceed Penta 1/.test(await p.$eval('#main', (m) => m.textContent)), 'lab validation rule catches Penta 3 > Penta 1 (February/March mix-up)');
  for (const [k, v] of [['bcg', 52], ['p1', 48], ['p3', 41], ['mr1', 39], ['fic', 36]]) await put(k, v);
  await p.click('[data-act="lab-validate"]'); await p.waitForTimeout(200); ok(!!(await p.$('.fb.ok')), 'validation passes with the March values');
  await p.click('[data-act="lab-check"]'); await p.waitForTimeout(200); ok(/All answers are correct/.test(await p.$eval('#main', (m) => m.textContent)), 'lab answer check confirms the correct entry');
  ok(!!(await p.$('[data-act="next"]:not([disabled])')), 'learner can continue to the quiz after the lab');
  await hash(p, '/programme'); const pt = await p.$eval('#main', (m) => m.textContent);
  ok(/Mauritania/.test(pt) && /Central African Republic/.test(pt) && /Burundi/.test(pt), 'programme page shows the three cohort countries');
  ok((await p.$$('#main table tbody tr')).length >= 5, 'programme page shows the benchmark of gaps addressed');
  await p.selectOption('select[data-chg="lang"]', 'fr'); await p.waitForTimeout(400); await hash(p, '/track/echis');
  ok(/Fondamental/.test(await p.$eval('#main', (m) => m.textContent)), 'track page in French'); await p.selectOption('select[data-chg="lang"]', 'en'); await ctx.close(); }
{ const { ctx, p } = await mk(390, 800); await as(p, 'learner');
  for (const r of ['/track/opensrp', '/programme', '/course/c2']) { await hash(p, r); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(w <= 1, `no horizontal scroll on mobile ${r} (${w}px)`); }
  await ctx.close(); }
{ const { ctx, p } = await mk(); await as(p, 'admin.mr'); await hash(p, '/dash'); await p.click('[data-tab="learn"]'); await p.waitForTimeout(400);
  ok(/Training tracks/.test(await p.$eval('#main', (m) => m.textContent)), 'Member State dashboard shows the training-track funnel'); await ctx.close(); }

// 6 ── job readiness: role dropdown login (no countries), tools showcase, videos, simulators (practice → skills check,
//      critical error), course steps, supervisor sign-off, mobile and French
{ const { ctx, p } = await mk(); const COUNTRY = /Mauritan|Burundi|Centrafri|Central African|Bangui|Nouakchott|Bujumbura|Gitega|\b(MR|CF|BI)\b/;
  await p.goto(base); await p.waitForFunction(() => window.__ready); await p.evaluate(() => sessionStorage.clear()); await p.reload(); await p.waitForSelector('#drole');
  ok(!(await p.$('.persona')), 'demo login is a role dropdown, not a list of personas');
  const opts = await p.$$eval('#drole option', (o) => o.map((x) => x.textContent));
  ok(opts.length === 9 && opts.some((o) => /Trainer \/ facilitator/.test(o)) && opts.includes('Data / HMIS officer') && !opts.some((o) => /coordinator|exam ready/i.test(o)) && opts.filter((o) => /administrator/i.test(o)).length === 4, 'dropdown offers learner, data officer, trainer/facilitator and admin roles: ' + opts.join(' | '));
  ok(!COUNTRY.test(await p.evaluate(() => document.body.innerText)), 'first page names no country (EN)');
  await p.selectOption('#drole', 'trainer'); ok(/cohort/i.test(await p.$eval('#drole-desc', (e) => e.textContent)), 'role description follows the selection');
  await p.selectOption('select[data-chg="lang"]', 'fr'); await p.waitForTimeout(300); ok(!COUNTRY.test(await p.evaluate(() => document.body.innerText)), 'first page names no country (FR)');
  await p.selectOption('select[data-chg="lang"]', 'en'); await p.waitForSelector('#drole');
  await p.selectOption('#drole', 'learner'); await p.click('form[data-form="demo-enter"] button'); await p.waitForSelector('#main h1');
  ok(await p.evaluate(async () => (await (await import('./js/api.js')).api.call('GET', '/api/me')).body.user.role === 'learner'), 'dropdown signs in as the chosen role');
  await p.evaluate(async () => { const { setLang } = await import('./js/i18n.js'); await setLang('en'); });
  await hash(p, '/tools'); ok((await p.$$('.card.opens')).length === 5 && (await p.$$('.vcard')).length === 18, 'tools page: 5 tools and 18 videos');
  await hash(p, '/tools/emr'); await p.waitForSelector('.tour-spot'); ok((await p.$$('.tour-spot')).length === 4, 'EMR showcase: interactive screen tour with 4 hotspots');
  await p.click('.tour-spot'); ok(!!(await p.$('.tour-list li.on')), 'tapping a hotspot highlights its explanation');
  ok((await p.$$('details.faq')).length === 5 && (await p.$$eval('.card ol.small li', (l) => l.length)) >= 7, 'troubleshooting FAQ and the 7-item supervisor checklist are shown');
  ok((await p.$$('.cov')).length === 7, 'all 7 EMR day-one tasks show E/D/P/A/V coverage');
  await hash(p, '/watch/v-c-sickchild'); await p.click('.vp-big'); await p.waitForTimeout(5000);
  const cap = await p.$eval('.vs-cap span', (e) => e.textContent); ok(cap.length > 15, 'video plays with captions: ' + cap.slice(0, 60));
  ok(!/^0:00/.test(await p.$eval('.vp-time', (e) => e.textContent)), 'video time advances');
  await p.click('.vp-pp'); await p.$eval('.vp-seek', (e) => { e.value = 400; e.dispatchEvent(new Event('input', { bubbles: true })); }); ok(/^0:40/.test(await p.$eval('.vp-time', (e) => e.textContent)), 'seeking works');
  ok((await p.$$('.vp-tr li')).length >= 7, 'transcript lists the captions');
  // guided practice with "Show me" until done
  await hash(p, '/practice/o-visit'); await p.waitForSelector('[data-act="sim-show"]');
  for (let i = 0; i < 12 && (await p.$('[data-act="sim-show"]')); i++) { await p.click('[data-act="sim-show"]'); await p.waitForTimeout(3500); }
  ok(/completed the practice/.test(await p.$eval('.sim-coach', (e) => e.textContent)), 'guided practice completes with "Show me"');
  // skills check done by hand through the DOM, then recorded on the learner's profile
  const drive = async (sim, upto) => p.evaluate(async ([sim, upto]) => {
    const { simById } = await import('./js/sims.js'); const def = simById(sim); const steps = upto ? def.steps.slice(0, def.steps.findIndex((s) => s.id === upto)) : def.steps;
    const host = document.querySelector('.sim-host'); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (const st of steps) for (const [k, v] of st.demo) {
      const q = (sel) => host.querySelector(sel), ek = CSS.escape(k);
      if (k.startsWith('f:')) { const el = q(`[data-k="${ek}"]`); el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); }
      else if (k.startsWith('s:')) { const el = q(`[data-k="${ek}"]`); el.value = String(v); el.dispatchEvent(new Event('change', { bubbles: true })); }
      else if (k.startsWith('c:')) { const el = q(`[data-k="${ek}"]`); if (el.checked !== !!v) el.click(); }
      else if (k.startsWith('r:')) q(`[data-k="${ek}"][value="${CSS.escape(String(v))}"]`).click();
      else (v !== undefined ? q(`[data-k="${ek}"][data-v="${CSS.escape(String(v))}"]`) : q(`[data-k="${ek}"]`)).click();
      await wait(30);
    }
  }, [sim, upto || null]);
  await hash(p, '/practice/d-entry?check'); await p.waitForSelector('.sim-host[data-mode="check"] .sim-coach'); await drive('d-entry'); await p.waitForTimeout(600);
  ok(/Skills check passed/.test(await p.$eval('.sim-coach', (e) => e.textContent)), 'skills check passed by doing the task on the simulated screen');
  ok(await p.evaluate(async () => { const r = await (await import('./js/api.js')).api.call('GET', '/api/me'); return !!(r.body.summary.skills['d-entry'] || {}).passed; }), 'skills-check result is recorded on the learner profile');
  await hash(p, '/practice/c-sickchild?check'); await p.waitForSelector('.sim-host[data-mode="check"] .sim-coach'); await drive('c-sickchild', 'decide');
  await p.click('.sim-host input[data-k="r:decision"][value="home"]'); await p.waitForTimeout(300);
  ok(/critical error/i.test(await p.$eval('.sim-coach', (e) => e.textContent)), 'treating a child with a danger sign at home fails the skills check (critical error)');
  // course player: watch → practise → activity/lab → skills check → quiz
  await hash(p, '/course/o2'); const kinds = await p.evaluate(async () => (await import('./js/learner.js')) && document.querySelectorAll('.stepper button').length);
  const o2 = await p.evaluate(async () => (await fetch('data/modules/o2.json')).json()); const expect = 1 + o2.lessons.length + 2 + (o2.activity ? 1 : 0) + (o2.lab ? 1 : 0) + 3;
  ok(kinds === expect, `course o2: intro, ${o2.lessons.length} lessons, watch, practise,${o2.activity ? ' activity,' : ''} skills check, quiz, done (${kinds} steps)`);
  await hash(p, '/track/dhis2'); ok(/Skills checks passed: 1\/4/.test(await p.$eval('.card.dark', (e) => e.textContent)), 'track page shows skills-check progress');
  await ctx.close(); }
{ const { ctx, p } = await mk(); await as(p, 'trainer.mr'); await p.evaluate(async () => { const { setLang } = await import('./js/i18n.js'); await setLang('en'); }); await hash(p, '/cohorts');
  const uid = await p.evaluate(async () => { const { api } = await import('./js/api.js'); for (const h of (await api.call('GET', '/api/admin/cohorts')).body.cohorts) for (const u of h.members) { const r = await api.call('GET', '/api/admin/practical/' + u); if (r.status === 200 && r.body.tracks.some((x) => x.ready && !x.record)) return u; } return null; });
  ok(!!uid, 'a cohort learner is ready for a practical sign-off');
  await p.click('[data-act="coh-progress"]'); await p.waitForSelector('dialog#dlg[open] [data-act="prac-open"]'); await p.click(`dialog#dlg [data-act="prac-open"][data-id="${uid}"]`); await p.waitForSelector('dialog#dlg form[data-form="prac"]');
  const posts = await p.evaluate(async () => { const { api } = await import('./js/api.js'); const o = api.call.bind(api); window.__p = 0; api.call = (m, u, ...r) => { if (m === 'POST' && u === '/api/admin/practical') window.__p++; return o(m, u, ...r); }; return 0; }); void posts;
  await p.$$eval('dialog#dlg form[data-form="prac"] input[type=checkbox]', (els) => els.forEach((e) => { e.checked = true; })); await p.fill('dialog#dlg form[data-form="prac"] input[name=system]', 'Real system, observed on site');
  await p.click('dialog#dlg form[data-form="prac"] button'); await p.waitForTimeout(800);
  ok((await p.$$eval('.toast', (t) => t.map((x) => x.textContent).join(' '))).includes('certificate issued'), 'trainer signs off a learner for independent work');
  ok((await p.evaluate(() => window.__p)) === 1, 'a dialog form submits once');
  await ctx.close(); }
{ const { ctx, p } = await mk(390, 844); await as(p, 'learner'); await p.evaluate(async () => { const { setLang } = await import('./js/i18n.js'); await setLang('fr'); });
  for (const r of ['/practice/c-household', '/practice/e-consult', '/tools/dhis2', '/watch/x-offline']) { await hash(p, r); await p.waitForTimeout(300); ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'no horizontal scroll on a phone: ' + r); }
  await p.click('.vp-big'); await p.waitForTimeout(4500); ok(/synchron|réseau|téléphone|fiche/i.test(await p.$eval('.vs-cap span', (e) => e.textContent)), 'French captions in the video');
  await ctx.close(); }

console.log(errs.length ? 'PAGE ERRORS:\n' + errs.join('\n') : 'no page errors'); await b.close(); process.exit(fails || errs.length ? 1 : 0);

async function solveActivity(p) { // try every dropdown option / reorder until "Check" turns green, using the module JSON when possible
  const act = m1.activity; void act;
  const sels = await p.$$('select[data-act="act-pick"], select[data-chg], select'); void sels;
  for (let t = 0; t < 30; t++) { await p.click('[data-act="act-check"]'); await p.waitForTimeout(100); if (await p.$('.fb.ok')) break; const picks = await p.$$('select[data-act]'); for (const s of picks) { const n = await s.$$eval('option', (o) => o.length); void n; }
    const ups = await p.$$('[data-act="act-move"][data-d="1"]'); if (ups.length) { await ups[t % ups.length].click(); } else if (picks.length) { const s = picks[t % picks.length]; const n = (await s.$$eval('option', (o) => o.length)); await s.selectOption({ index: 1 + (t % (n - 1)) }); } }
}
