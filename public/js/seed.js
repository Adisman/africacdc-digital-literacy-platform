// Seed data. seedBase(): the 55 tenant spaces + continental space (+ super admin on request).
// seedDemo(): clearly-labelled SYNTHETIC people and learning activity so dashboards are populated.
import { migrate } from './academy-core.js';
import { COUNTRIES, PILOTS } from './countries.js';
import { CONTINENTAL, issueCert, FACILITY_TYPES, PROFESSIONS, AGE_BANDS, DAY, audit, xapi } from './core.js';
import { mulberry32 } from './core.js';

export function seedBase(db, env, { admin } = {}) {
  if (!db.get('tenants', CONTINENTAL)) db.put('tenants', { id: CONTINENTAL, name: 'Africa CDC', status: 'live', languages: ['en', 'fr'], createdAt: env.now() });
  for (const [code, name] of COUNTRIES) if (!db.get('tenants', code)) db.put('tenants', { id: code, name, status: 'provisioned', pilot: PILOTS.includes(code), languages: ['en', 'fr'], createdAt: env.now() });
  let sa = null;
  if (admin && !db.all('users').some(u => u.role === 'super_admin')) { sa = { id: env.uid('u'), tenant: CONTINENTAL, facility: null, role: 'super_admin', name: admin.name || 'Africa CDC Administrator', email: admin.email.toLowerCase(), phone: '', sex: 'X', ageBand: null, profession: 'public_health', lang: 'en', pw: env.hashPassword(admin.password), mustChange: !!admin.mustChange, createdAt: env.now(), disabled: false }; db.put('users', sa); audit({ db, env, user: sa }, 'system.bootstrap', sa.id); }
  return sa;
}

const FIRST = { F: ['Aminetou', 'Fatima', 'Mariam', 'Khadija', 'Esperance', 'Claudine', 'Josiane', 'Aicha', 'Nadine', 'Aline', 'Grace', 'Sarah', 'Hawa', 'Chantal', 'Rose', 'Beatrice', 'Zainab', 'Salimata'], M: ['Mohamed', 'Seydou', 'Ibrahim', 'Cheikh', 'Jean-Pierre', 'Emmanuel', 'Prosper', 'Gaspard', 'Moussa', 'David', 'Samuel', 'Oumar', 'Abdoulaye', 'Evariste', 'Joseph', 'Pascal', 'Boubacar', 'Daniel'] };
const LAST = ['Ould Brahim', 'Sow', 'Diallo', 'Ndayishimiye', 'Niyonkuru', 'Nzeyimana', 'Bangui', 'Yakoité', 'Mbaïkoua', 'Kane', 'Ba', 'Fall', 'Mahamat', 'Habimana', 'Ouedraogo', 'Mensah', 'Banda', 'Njoroge', 'Camara', 'Ahmed', 'Traoré', 'Koné', 'Nkurunziza', 'Zoungrana'];
const REGIONS = { MR: ['Nouakchott', 'Hodh Ech Chargui', 'Assaba', 'Gorgol', 'Trarza'], CF: ['Bangui', 'Ombella-M’Poko', 'Lobaye', 'Ouham', 'Nana-Mambéré'], BI: ['Bujumbura', 'Gitega', 'Ngozi', 'Kayanza', 'Makamba'], SN: ['Dakar', 'Thiès', 'Saint-Louis', 'Kaolack'], RW: ['Kigali', 'Northern', 'Southern', 'Western'], KE: ['Nairobi', 'Kisumu', 'Mombasa', 'Nakuru'], GH: ['Greater Accra', 'Ashanti', 'Northern', 'Volta'], ZM: ['Lusaka', 'Copperbelt', 'Southern', 'Eastern'], MG: ['Analamanga', 'Atsinanana', 'Boeny', 'Vakinankaratra'], CI: ['Abidjan', 'Bouaké', 'Korhogo', 'Daloa'] };
const FT_W = [['health_post', 4], ['health_centre', 5], ['community', 2], ['district_hospital', 2], ['referral_hospital', 1], ['admin_office', 1], ['laboratory', 1]];
const PR_W = [['nurse', 6], ['midwife', 3], ['clinical_officer', 2], ['physician', 1.5], ['chw', 4], ['pharmacist', 1], ['lab_tech', 1.2], ['data_officer', 2], ['public_health', 1.5], ['other', 1]];
const AG_W = [['<25', 1.2], ['25-34', 4], ['35-44', 3.2], ['45-54', 1.6], ['55+', .6]];
const pick = (rnd, w) => { const t = w.reduce((a, x) => a + x[1], 0); let r = rnd() * t; for (const [v, k] of w) { if ((r -= k) <= 0) return v; } return w[0][0]; };

export function seedDemo(db, env, starter, { scale = 1 } = {}) {
  const rnd = mulberry32(20261124), now = env.now(), cur = starter.cur, mods = cur.modules;
  const plan = [['MR', 90, 14, 'pilot'], ['CF', 70, 10, 'pilot'], ['BI', 80, 12, 'pilot'], ['SN', 36, 7, 'live'], ['RW', 34, 7, 'live'], ['KE', 30, 6, 'live'], ['GH', 24, 6, 'live'], ['ZM', 18, 5, 'live'], ['MG', 14, 5, 'live'], ['CI', 10, 4, 'live']];
  const pwh = env.hashPassword('Demo#2026'); const out = { tenants: {} };
  const mk = (o) => { const u = { id: env.uid('u'), facility: null, phone: '', sex: 'X', ageBand: null, profession: 'other', lang: 'en', pw: pwh, mustChange: false, createdAt: now - 300 * DAY, disabled: false, demo: true, ...o }; db.put('users', u); return u; };
  const sa = mk({ tenant: CONTINENTAL, role: 'super_admin', name: 'Dr. Demo Continental', email: 'super@demo.africacdc.example', profession: 'public_health' });
  for (const [code, n0, nf0, status] of plan) {
    const n = Math.round(n0 * scale), nf = Math.max(3, Math.round(nf0 * scale)), t = db.get('tenants', code); t.status = status; db.put('tenants', t);
    const regs = REGIONS[code] || ['Capital', 'North', 'South', 'East']; const facs = [];
    for (let i = 0; i < nf; i++) { const type = pick(rnd, FT_W), [, , la, lo] = COUNTRIES.find(c => c[0] === code); const f = { id: env.uid('f'), tenant: code, name: `${regs[i % regs.length]} ${({ health_post: 'Health Post', health_centre: 'Health Centre', community: 'Community Site', district_hospital: 'District Hospital', referral_hospital: 'Referral Hospital', admin_office: 'District Office', laboratory: 'Laboratory' })[type]} ${i + 1}`, type, region: regs[i % regs.length], lat: la + (rnd() - .5) * 5, lon: lo + (rnd() - .5) * 5, createdAt: now - 320 * DAY }; db.put('facilities', f); facs.push(f); }
    const email = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '');
    const ms = mk({ tenant: code, role: 'ms_admin', name: `Admin ${db.get('tenants', code).name}`, email: `admin.${code.toLowerCase()}@demo.africacdc.example`, profession: 'public_health', lang: ['MR', 'CF', 'BI', 'SN', 'CI', 'MG'].includes(code) ? 'fr' : 'en' });
    const fa = mk({ tenant: code, role: 'facility_admin', facility: facs[0].id, name: `Facility Lead ${code}`, email: `facility.${code.toLowerCase()}@demo.africacdc.example`, profession: 'nurse' });
    const tr = mk({ tenant: code, role: 'trainer', facility: facs[1 % facs.length].id, name: `Trainer ${code}`, email: `trainer.${code.toLowerCase()}@demo.africacdc.example`, profession: 'public_health' });
    const cohort = { id: env.uid('h'), tenant: code, facility: null, name: `${code} Cohort 1`, trainer: tr.id, members: [], createdAt: now - 200 * DAY }; const learners = [];
    const engagement = status === 'pilot' ? 0.72 : 0.5;
    for (let i = 0; i < n; i++) {
      const sex = rnd() < 0.58 ? 'F' : 'M', f = facs[Math.floor(rnd() * facs.length)], nm = `${FIRST[sex][Math.floor(rnd() * FIRST[sex].length)]} ${LAST[Math.floor(rnd() * LAST.length)]}`;
      const u = mk({ tenant: code, role: 'learner', facility: f.id, name: nm, email: `${email(nm)}.${code.toLowerCase()}${i}@demo.africacdc.example`, sex, ageBand: pick(rnd, AG_W), profession: pick(rnd, PR_W), lang: ['MR', 'CF', 'BI', 'SN', 'CI', 'MG'].includes(code) ? 'fr' : 'en' }); learners.push(u); cohort.members.push(u.id);
      if (rnd() > engagement) continue; // never started
      const r = rnd(); const k = r < .30 ? 0 : r < .62 ? 1 + Math.floor(rnd() * 5) : r < .86 ? 6 + Math.floor(rnd() * 10) : r < .96 ? 16 + Math.floor(rnd() * 5) : 21;
      const start = now - Math.floor((20 + rnd() * 240) * DAY); let t0 = start;
      for (let j = 0; j < Math.min(21, k + (k < 21 ? 1 : 0)); j++) {
        const m = mods[j], done = j < k; t0 += Math.floor((1 + rnd() * 9) * DAY); if (t0 > now) t0 = now - Math.floor(rnd() * 5 * DAY);
        const e = { id: `${u.id}:${m.id}`, user: u.id, tenant: code, facility: f.id, course: m.id, lessons: done ? [0, 1, 2].slice(0, starter.modules[m.id].lessons.length).map((_, x) => x) : [0], activity: done, status: done ? 'completed' : 'in_progress', best: done ? Math.round(70 + rnd() * 30) : null, fails: done && rnd() < .15 ? 1 : 0, startedAt: t0 - 2 * DAY, lastAt: t0, completedAt: done ? t0 : null };
        if (!done && rnd() < .6) e.lastAt = now - Math.floor(rnd() * 25 * DAY); db.put('enrol', e);
        if (done) db.put('ceu', { id: `${u.id}:${m.id}`, user: u.id, tenant: code, ref: m.id, kind: 'module', title: m.title, ceu: m.ceu, at: t0, status: 'approved' });
      }
      const ctx = { db, env: { ...env, now: () => t0 }, user: u };
      for (const lv of [1, 2, 3, 4]) { const ids = mods.filter(m => m.level === lv).map(m => m.n - 1); if (ids.every(ix => ix < k)) { const lvl = cur.levels[lv - 1]; issueCert(ctx, u, { scope: `level-${lv}`, type: 'member_state', title: { en: `Digital Literacy — ${lvl.title.en}`, fr: `Littératie numérique — ${lvl.title.fr}` }, ceu: mods.filter(m => m.level === lv).reduce((a, m) => a + m.ceu, 0) }); } }
      if (k === 21 && rnd() < .8) { db.put('enrol', { id: `${u.id}:final`, user: u.id, tenant: code, facility: f.id, course: 'final', lessons: [], status: 'completed', best: Math.round(72 + rnd() * 25), fails: 0, startedAt: t0, lastAt: t0, completedAt: t0 }); db.put('ceu', { id: `${u.id}:final`, user: u.id, tenant: code, ref: 'final', kind: 'exam', title: cur.exam.title, ceu: cur.exam.ceu, at: t0, status: 'approved' }); issueCert(ctx, u, { scope: 'full', type: 'accredited', title: { en: 'Africa CDC Digital Literacy Certification — Primary Health Care', fr: 'Certification Africa CDC en littératie numérique — Soins de santé primaires' }, ceu: 30 }); }
    }
    db.put('cohorts', cohort); out.tenants[code] = { learners: n, facilities: nf };
  }
  // training-track activity for the three pilot cohorts (separate RNG so the core-curriculum numbers above stay stable)
  const rt = mulberry32(20261221), rs = mulberry32(20261222), tracks = cur.tracks || [], share = { literacy: 0.7, dhis2: 0.6, echis: 0.4, emr: 0.3, opensrp: 0.2 };
  for (const code of tracks.length ? ['MR', 'CF', 'BI'] : []) {
    for (const u of db.all('users').filter((x) => x.tenant === code && x.role === 'learner' && x.demo)) {
      if (rt() > 0.55) continue;
      let t0 = now - Math.floor((15 + rt() * 90) * DAY);
      for (const tr of tracks.filter((x) => rt() < (share[x.id] || 0.3))) {
        const k = Math.floor(rt() * (tr.modules.length + 1));
        tr.modules.slice(0, Math.min(tr.modules.length, k + 1)).forEach((id, j) => {
          const m = starter.modules[id], done = j < k; if (!m) return; t0 = Math.min(now, t0 + Math.floor((1 + rt() * 4) * DAY));
          // simulator skills checks passed alongside completed modules (separate RNG keeps the track numbers above stable)
          const skills = done && (m.sims || []).length ? Object.fromEntries(m.sims.map((sim) => [sim, { passed: true, attempts: 1 + Math.floor(rs() * 2), best: Math.floor(rs() * 3), seconds: 150 + Math.floor(rs() * 300), at: t0 }])) : null;
          db.put('enrol', { id: `${u.id}:${id}`, user: u.id, tenant: code, facility: u.facility, course: id, lessons: done ? m.lessons.map((_, x) => x) : [0], activity: done, status: done ? 'completed' : 'in_progress', best: done ? Math.round(70 + rt() * 30) : null, fails: 0, startedAt: t0 - DAY, lastAt: t0, completedAt: done ? t0 : null, ...(skills ? { skills } : {}) });
          if (done) db.put('ceu', { id: `${u.id}:${id}`, user: u.id, tenant: code, ref: id, kind: 'module', title: m.title, ceu: m.ceu, at: t0, status: 'approved' });
        });
        if (k === tr.modules.length) {
          issueCert({ db, env: { ...env, now: () => t0 }, user: u }, u, { scope: `track-${tr.id}`, type: 'member_state', title: tr.cert, ceu: tr.ceu });
          // about half of them have already been observed and signed off by their supervisor on the real system
          if (rs() < 0.5 && (tr.practical || []).length) { const at = Math.min(now, t0 + Math.floor((3 + rs() * 10) * DAY)); db.put('practicals', { id: `${u.id}:${tr.id}:${at}`, user: u.id, tenant: code, facility: u.facility, track: tr.id, by: null, byName: 'Supervisor (demo)', items: tr.practical.map((p) => p.id), total: tr.practical.length, passed: true, notes: '', system: '', at });
            issueCert({ db, env: { ...env, now: () => at }, user: u }, u, { scope: `practical-${tr.id}`, type: 'member_state', title: { en: `Practical sign-off — ${tr.title.en}: ready for independent work`, fr: `Validation pratique — ${tr.title.fr} : prêt à travailler seul` }, ceu: 0 }); }
        }
      }
    }
  }
  // two hand-held demo learners
  const mr = db.all('facilities').filter(f => f.tenant === 'MR'); const fresh = mk({ tenant: 'MR', role: 'learner', facility: mr[0].id, name: 'Aminetou Demo (new learner)', email: 'learner@demo.africacdc.example', sex: 'F', ageBand: '25-34', profession: 'nurse', lang: 'en' });
  const near = mk({ tenant: 'MR', role: 'learner', facility: mr[1].id, name: 'Seydou Demo (ready for exam)', email: 'exam@demo.africacdc.example', sex: 'M', ageBand: '35-44', profession: 'clinical_officer', lang: 'en' });
  mods.forEach((m) => { const t = now - (30 - m.n) * DAY; db.put('enrol', { id: `${near.id}:${m.id}`, user: near.id, tenant: 'MR', facility: mr[1].id, course: m.id, lessons: starter.modules[m.id].lessons.map((_, i) => i), activity: true, status: 'completed', best: 88, fails: 0, startedAt: t - DAY, lastAt: t, completedAt: t }); db.put('ceu', { id: `${near.id}:${m.id}`, user: near.id, tenant: 'MR', ref: m.id, kind: 'module', title: m.title, ceu: m.ceu, at: t, status: 'approved' }); });
  audit({ db, env, user: sa }, 'system.demo_seed', 'demo', { learners: db.all('users').filter(u => u.role === 'learner').length });
  return out;
}

/** Demo account of a Data / HMIS officer, half-way through the data use pathway. It is added on its own, also to demonstration
 *  data that a browser stored before the account existed (called after seedAcademy, does nothing the second time). */
export function seedHmis(db, env, catalog) {
  const em = 'hmis@demo.africacdc.example'; if (db.all('users').some((u) => u.email === em) || !db.get('meta', 'academy_demo')) return;
  const near = db.all('users').find((u) => u.email === 'learner@demo.africacdc.example'); if (!near) return; const now = env.now(), rnd = mulberry32(20261230), by = Object.fromEntries(catalog.courses.map((c) => [c.id, c]));
  const u = { id: env.uid('u'), tenant: near.tenant, facility: near.facility, institution: near.institution || null, role: 'learner', name: 'Oumar Demo (data officer)', email: em, phone: '', sex: 'M', ageBand: '35-44', profession: 'data_officer', lang: 'en', pw: env.hashPassword('Demo#2026'), mustChange: false, createdAt: now - 120 * DAY, disabled: false, demo: true }; db.put('users', u);
  const plan = [['dhis2-101', 1, 96], ['dhis2-110', 1, 52], ['dhis2-210', 0.45, 9]].filter(([id]) => by[id]);
  for (const [id, part, ago] of plan) {
    const c = by[id], L = c.modules.flatMap((m) => m.lessons), k = Math.floor(L.length * part), done = part === 1; let t0 = now - ago * DAY; const step = () => { t0 = Math.min(now - 3600000, t0 + (0.3 + rnd() * (done ? 2 : 0.8)) * DAY); return Math.round(t0); };
    const e = { id: `${u.id}:${id}`, user: u.id, tenant: u.tenant, institution: u.institution, course: id, lessons: {}, checks: {}, quizzes: {}, exam: { best: null, passed: false, fails: 0 }, labs: {}, last: null, status: 'in_progress', startedAt: Math.round(t0), lastAt: Math.round(t0), completedAt: null, by: null };
    const at = (kind, module, score) => db.put('aattempt', { id: env.uid('q'), user: u.id, tenant: u.tenant, institution: u.institution, course: id, kind, module, seed: 'demo', items: [], state: 'graded', score, passed: true, points: 0, total: 0, startedAt: Math.round(t0) - 900000, submittedAt: Math.round(t0) });
    let n = 0; for (const m of c.modules) { for (const l of m.lessons) { if (n >= k) break; n++; e.lessons[l.id] = step(); e.last = { lesson: l.id, at: Math.round(t0) }; } if (m.quiz && m.lessons.every((l) => e.lessons[l.id])) { const s = Math.round(78 + rnd() * 20); step(); e.quizzes[m.id] = { best: s, attempts: 1, passed: true, at: Math.round(t0) }; at('quiz', m.id, s); } }
    if (done) { (c.labs || []).forEach((lab) => { e.labs[lab] = { done: true, tries: 1, score: Math.round(80 + rnd() * 18), at: step() }; }); step(); const s = Math.round(82 + rnd() * 14); at('exam', null, s); Object.assign(e.exam, { best: s, passed: true, at: Math.round(t0) }); e.status = 'completed'; e.completedAt = Math.round(t0); const title = { en: `${c.code} ${c.title}` }; db.put('ceu', { id: `${u.id}:academy:${id}`, user: u.id, tenant: u.tenant, ref: 'academy:' + id, kind: 'academy', title, ceu: c.ceu, at: e.completedAt, status: 'approved' }); issueCert({ db, env: { ...env, now: () => e.completedAt }, user: u }, u, { scope: `academy:${id}`, type: 'academy_course', title, ceu: c.ceu }); }
    e.lastAt = Math.round(t0); db.put('aenrol', e);
  }
}

/** Demo data for the Digital Health Academy: staff accounts, institutions, cohorts, assignments, calendar, progress,
 *  results and certificates. SYNTHETIC. Uses only the catalogue summary, so no full course file is needed. */
export function seedAcademy(db, env, catalog) {
  if (db.get('meta', 'academy_demo')) return; const rnd = mulberry32(20261227), now = env.now(), pw = env.hashPassword('Demo#2026'), cs = catalog.courses.filter((c) => c.status === 'published'), by = Object.fromEntries(cs.map((c) => [c.id, c]));
  const mk = (o) => { const u = { id: env.uid('u'), facility: null, institution: null, phone: '', sex: 'X', ageBand: null, profession: 'public_health', lang: 'en', pw, mustChange: false, createdAt: now - 200 * DAY, disabled: false, demo: true, ...o }; db.put('users', u); return u; }; const em = (x) => x + '@demo.africacdc.example';
  mk({ tenant: CONTINENTAL, role: 'academy_admin', name: 'Demo Academy Administrator', email: em('academy') }); mk({ tenant: CONTINENTAL, role: 'course_manager', name: 'Demo Course Manager', email: em('course.manager') }); mk({ tenant: CONTINENTAL, role: 'designer', name: 'Demo Instructional Designer', email: em('designer') });
  const I = [['MR', 'National Public Health Institute (demo)', 'public_health_institute', 40], ['MR', 'Regional Teaching Hospital (demo)', 'hospital', 26], ['CF', 'District Health Office (demo)', 'district', 24], ['BI', 'School of Public Health (demo)', 'university', 28], ['BI', 'Nursing and Midwifery College (demo)', 'training_college', 22]].map(([tenant, name, type, size]) => { const x = { id: env.uid('i'), tenant, name, type, region: '', contact: 'Training office', email: '', phone: '', size, note: 'Synthetic demo institution', status: 'active', createdAt: now - 180 * DAY }; db.put('institutions', x); return x; });
  db.put('institutions', { id: env.uid('i'), tenant: 'SN', name: 'Provincial Hospital (demo request)', type: 'hospital', region: '', contact: 'Hospital director', email: 'director@hospital.example', phone: '', size: 120, note: 'Would like to train 60 staff on OpenClinic GA and DHIS2.', status: 'pending', createdAt: now - 2 * DAY });
  mk({ tenant: 'MR', role: 'coordinator', institution: I[0].id, name: 'Demo Training Coordinator', email: em('coordinator') }); const PLAN = { nurse: ['dhis2-101', 'omrs-101', 'opensrp-101'], midwife: ['opensrp-101', 'dhis2-101', 'commcare-101'], clinical_officer: ['omrs-101', 'ocga-201', 'dhis2-101'], physician: ['omrs-101', 'adv-lead', 'dhis2-201'], chw: ['opensrp-101', 'commcare-101'], pharmacist: ['ocga-101', 'dhis2-101'], lab_tech: ['ocga-201', 'omrs-101'], data_officer: ['dhis2-101', 'dhis2-201', 'dhis2-301', 'adv-data'], public_health: ['dhis2-201', 'dhis2-501', 'adv-lead', 'adv-interop'], other: ['dhis2-101', 'dhis2-401', 'adv-infra'] };
  for (const x of I) {
    const free = db.all('users').filter((u) => u.tenant === x.tenant && u.role === 'learner' && u.demo && !u.institution && !/^(learner|exam)@/.test(u.email)).slice(0, x.size); const tr = db.all('users').find((u) => u.tenant === x.tenant && u.role === 'trainer'); if (!tr) continue; if (!tr.institution) { tr.institution = x.id; db.put('users', tr); } free.forEach((u) => { u.institution = x.id; db.put('users', u); });
    const h = { id: env.uid('h'), tenant: x.tenant, institution: x.id, facility: null, name: 'Digital health cohort A', trainer: tr.id, members: free.slice(0, Math.min(18, free.length)).map((u) => u.id), start: new Date(now - 120 * DAY).toISOString().slice(0, 10), end: new Date(now + 60 * DAY).toISOString().slice(0, 10), createdAt: now - 120 * DAY }; db.put('cohorts', h);
    const base = ['dhis2-101', x.type === 'hospital' ? 'ocga-101' : x.type === 'training_college' ? 'opensrp-101' : 'dhis2-201'].filter((id) => by[id]); const asg = base.length ? { id: env.uid('g'), institution: x.id, tenant: x.tenant, cohort: h.id, users: null, courses: base, due: now + (x === I[0] ? 21 : -10) * DAY, note: 'Complete before the practical week', by: tr.id, byName: tr.name, at: now - 110 * DAY } : null; if (asg) db.put('aassign', asg);
    [['Opening session', 'webinar', -100, 1.5, ''], ['Practical week: data entry and analysis', 'practical', 12, 6, 'Training room 2'], ['Final assessment day', 'assessment', 26, 3, 'Computer lab']].forEach(([title, type, d, hr, location]) => { const s = new Date(now + d * DAY); s.setUTCHours(8, 0, 0, 0); db.put('aevents', { id: env.uid('v'), title, type, start: +s, end: +s + hr * 3600000, location, link: '', note: '', course: base[0] || null, cohort: h.id, institution: x.id, tenant: x.tenant, by: tr.id, at: now - 110 * DAY }); });
    free.forEach((u) => { const list = [...new Set([...(h.members.includes(u.id) ? base : []), ...(PLAN[u.profession] || [])])].filter((id) => by[id]).slice(0, 3); let t0 = now - (30 + rnd() * 150) * DAY;
      list.forEach((id, i) => { if (i && rnd() < 0.35) return; const c = by[id], L = c.modules.flatMap((m) => m.lessons), r = rnd(), full = r < 0.42, k = full ? L.length : Math.floor(rnd() * L.length), e = { id: `${u.id}:${id}`, user: u.id, tenant: u.tenant, institution: x.id, course: id, lessons: {}, checks: {}, quizzes: {}, exam: { best: null, passed: false, fails: 0 }, labs: {}, last: null, status: 'in_progress', startedAt: Math.round(t0), lastAt: Math.round(t0), completedAt: null, by: asg && base.includes(id) && h.members.includes(u.id) ? asg.id : null }; const step = () => { t0 = Math.min(now - 3600000, t0 + (0.2 + rnd() * 2.2) * DAY); return Math.round(t0); };
        const at = (kind, module, score, passed) => db.put('aattempt', { id: env.uid('q'), user: u.id, tenant: u.tenant, institution: x.id, course: id, kind, module, seed: 'demo', items: [], state: 'graded', score, passed, points: 0, total: 0, startedAt: Math.round(t0) - 900000, submittedAt: Math.round(t0) });
        let n = 0; for (const m of c.modules) { for (const l of m.lessons) { if (n >= k) break; n++; e.lessons[l.id] = step(); e.last = { lesson: l.id, at: Math.round(t0) }; } if (m.quiz && m.lessons.every((l) => e.lessons[l.id])) { const s = Math.round(72 + rnd() * 28); step(); e.quizzes[m.id] = { best: s, attempts: 1 + (rnd() < 0.2 ? 1 : 0), passed: true, at: Math.round(t0) }; at('quiz', m.id, s, true); } }
        if (full) { (c.labs || []).forEach((lab) => { e.labs[lab] = { done: true, tries: 1, score: Math.round(70 + rnd() * 30), at: step() }; }); if (rnd() < 0.22) { step(); const s = Math.round(48 + rnd() * 24); at('exam', null, s, false); e.exam.fails = 1; e.exam.best = s; } if (rnd() < 0.9) { step(); const s = Math.round(76 + rnd() * 23); at('exam', null, s, true); Object.assign(e.exam, { best: Math.max(s, e.exam.best || 0), passed: true, at: Math.round(t0) }); e.status = 'completed'; e.completedAt = Math.round(t0); db.put('ceu', { id: `${u.id}:academy:${id}`, user: u.id, tenant: u.tenant, ref: 'academy:' + id, kind: 'academy', title: { en: `${c.code} ${c.title}` }, ceu: c.ceu, at: Math.round(t0), status: 'approved' }); issueCert({ db, env: { ...env, now: () => e.completedAt }, user: u }, u, { scope: `academy:${id}`, type: 'academy_course', title: { en: `${c.code} ${c.title}` }, ceu: c.ceu }); } }
        e.lastAt = Math.round(t0); db.put('aenrol', e);
        if (e.status === 'completed' && c.assignment && rnd() < 0.6) { const g = rnd() < 0.62, total = Math.round(68 + rnd() * 30), rub = [{ crit: 'Demo rubric', pts: 100, desc: '' }]; db.put('asub', { id: env.uid('s'), user: u.id, name: u.name, tenant: u.tenant, institution: x.id, facility: u.facility, course: id, title: `${c.code} ${c.assignment.title}`, points: 100, rubric: rub, text: 'Synthetic demo submission. The learner describes how the task was carried out on the training system, what was checked, which problems were found and how they were corrected.', link: '', files: [], status: g ? 'graded' : 'submitted', at: Math.round(t0) + DAY / 2, attempt: 1, ...(g ? { scores: [total], total, passed: total >= 70, feedback: 'Clear work. Add the date range you analysed next time.', by: tr.id, byName: tr.name, gradedAt: Math.min(now, Math.round(t0) + 3 * DAY) } : {}) }); }
      }); });
  }
  // certification pathways already completed in the demo data
  for (const p of catalog.pathways) for (const u of db.all('users').filter((x) => x.role === 'learner' && x.institution)) { const E = p.courses.map((id) => db.get('aenrol', `${u.id}:${id}`)); if (!E.every((e) => e && e.status === 'completed') || !(p.practical || []).every((id) => db.all('asub').some((s) => s.user === u.id && s.course === id && s.passed))) continue; if (rnd() < 0.5) issueCert({ db, env, user: u }, u, { scope: 'pathway:' + p.id, type: 'academy', title: { en: p.title }, ceu: p.courses.reduce((a, id) => a + by[id].ceu, 0) }); }
  // the hand-held demo learner has just started one course
  const me = db.all('users').find((u) => u.email === em('learner')); if (me && by['dhis2-101']) { const c = by['dhis2-101'], L = c.modules.flatMap((m) => m.lessons); me.institution = I[0].id; db.put('users', me); const e = { id: `${me.id}:dhis2-101`, user: me.id, tenant: me.tenant, institution: I[0].id, course: 'dhis2-101', lessons: Object.fromEntries(L.slice(0, 2).map((l, i) => [l.id, now - (4 - i) * DAY])), checks: {}, quizzes: {}, exam: { best: null, passed: false, fails: 0 }, labs: {}, last: { lesson: L[1].id, at: now - 3 * DAY }, status: 'in_progress', startedAt: now - 5 * DAY, lastAt: now - 3 * DAY, completedAt: null, by: null }; db.put('aenrol', e); }
  db.put('meta', { id: 'academy_demo', at: now }); audit({ db, env, user: null }, 'system.academy_demo_seed', 'demo', { institutions: I.length });
}

/** What the demonstration needs for its first page and its synthetic data: descriptions instead of whole modules, and the short
 *  list of labs. The lessons themselves are fetched later (api.js). */
export const lightStarter = (cur, catalog) => ({ cur, modules: Object.fromEntries([...cur.modules, ...(cur.trackModules || [])].map((m) => [m.id, { ...m, lessons: Array.from({ length: m.lessonCount }, () => ({})) }])), pool: [], academy: { catalog, labs: catalog.labs, courses: {} } });
/** A complete new demonstration: countries, synthetic people, academy. */
export function newDemo(db, env, starter) { seedBase(db, env); seedDemo(db, env, starter); return addAcademy(db, env, starter.academy.catalog); }
/** The academy part, also for demonstration data that a browser stored earlier. */
export function addAcademy(db, env, catalog) { migrate(db, env); seedAcademy(db, env, catalog); seedHmis(db, env, catalog); return db; }
