// Verifies locale coverage: every key used in the UI exists in en.json, and every other locale has the same keys.
// Usage: node scripts/check-i18n.js
import { readFileSync, readdirSync } from 'node:fs';
const dir = new URL('../public/', import.meta.url), read = (p) => readFileSync(new URL(p, dir), 'utf8');
const src = readdirSync(new URL('js/', dir)).filter((f) => f.endsWith('.js')).map((f) => read('js/' + f)).join('\n');
const used = new Set([...src.matchAll(/\bt\('([a-zA-Z_][a-zA-Z0-9_.]*)'/g)].map((m) => m[1]).filter((k) => k.includes('.') && !k.endsWith('.') && !k.endsWith('_')));
// keys built dynamically: prefix + enumeration
const dyn = { 'ceu.kind_': ['module', 'course', 'exam', 'external', 'academy'], 'ceu.st_': ['approved', 'pending', 'rejected'], 'status.t_': ['provisioned', 'pilot', 'live', 'suspended'], 'dash.m_': ['coverage', 'enrolRate', 'utilization'],
  'exp.c_': ['users', 'ceu', 'enrolments', 'certificates'], 'verify.': ['valid', 'revoked', 'expired', 'tampered', 'unknown'], 'wf.': ['draft', 'in_review', 'approved', 'published'], 'vis.': ['private', 'shared', 'continental'],
  'check.': ['competency', 'accuracy', 'accessibility', 'branding'], 'ft.': ['health_post', 'health_centre', 'district_hospital', 'referral_hospital', 'community', 'admin_office', 'laboratory'],
  'prof.': ['nurse', 'midwife', 'clinical_officer', 'physician', 'chw', 'pharmacist', 'lab_tech', 'data_officer', 'public_health', 'other'], 'sex.': ['F', 'M', 'X'],
  'role.': ['super_admin', 'academy_admin', 'course_manager', 'designer', 'ms_admin', 'coordinator', 'facility_admin', 'trainer', 'learner'], 'nav.': ['academy', 'catalogue', 'pathways', 'labs', 'library', 'calendar', 'mylearning', 'teach', 'grading', 'institutions', 'workforce', 'studio', 'completeness', 'resources', 'g_academy', 'g_frontline', 'g_teach', 'g_manage', 'g_content', 'home', 'learn', 'programme', 'tools', 'exam', 'ceu', 'certs', 'offline', 'dash', 'users', 'facilities', 'cohorts', 'tenants', 'author', 'audit', 'exports', 'verify', 'account'],
  'tier.': ['basic', 'intermediate', 'advanced'], 'auth.as_': ['learner', 'exam', 'trainer', 'coord', 'facility', 'designer', 'coursem', 'academy', 'ms', 'super'], 'auth.desc_': ['learner', 'exam', 'trainer', 'coord', 'facility', 'designer', 'coursem', 'academy', 'ms', 'super'],
  // academy
  'aca.': ['courses_n', 'lessons_n', 'labs_n', 'questions_n', 'pages'].flatMap((k) => [k, k + '_1']),
  'aca.d_': ['beginner', 'intermediate', 'advanced'], 'aca.len_': ['s', 'm', 'l'], 'aca.sort_': ['level', 'title', 'short'], 'aca.why_': ['next', 'pathway', 'profession', 'start'], 'aca.s_': ['submitted', 'graded', 'returned', 'none', 'passed'], 'aca.lib_': ['doc', 'lab', 'data', 'ext'], 'aca.k_': ['current', 'done', 'certs', 'due'],
  'doc.': ['manual_pdf', 'manual_docx', 'workbook_pdf', 'exercises_pdf', 'slides_pptx', 'assessment_pdf', 'trainer_pdf', 'quickref_pdf', 'config_pdf', 'checklist_pdf', 'guide_pdf', 'lab_pdf'], 'lab.t_': ['sim', 'sql', 'json', 'api', 'terminal', 'expr', 'scenario', 'worksheet', 'local'], 'land.h_': ['1', '1t', '2', '2t', '3', '3t', '4', '4t'],
  'cal.': ['session', 'webinar', 'practical', 'assessment', 'deadline'], 'hist.': ['enrol', 'lesson', 'lab', 'quiz', 'exam', 'completed', 'submit', 'graded', 'returned'], 'st.': ['draft', 'in_development', 'under_review', 'ready', 'published'], 'sth.': ['create', 'edit', 'submit', 'approve', 'return', 'publish', 'withdraw', 'restore', 'discard'],
  'inst.t_': ['ministry', 'public_health_institute', 'hospital', 'district', 'university', 'training_college', 'ngo', 'partner', 'other'], 'inst.tab_': ['overview', 'learners', 'cohorts', 'assign', 'calendar', 'competency', 'results', 'certs', 'reports'], 'rep.': ['learners', 'completions', 'assessments', 'competencies', 'certificates', 'assignments'].flatMap((k) => [k, k + '_t']),
  'comp.': ['academies', 'courses', 'modules', 'lessons', 'lessons_done', 'exercises', 'steps', 'labs', 'questions', 'checks', 'manuals', 'trainer', 'slides', 'workbooks', 'documents', 'published', 'ready', 'needs'], 'chk.': ['intro', 'description', 'audience', 'prereq', 'outcomes', 'competencies', 'duration', 'difficulty', 'modules', 'lessons', 'quizzes', 'exam', 'assignment', 'trainer', 'checklist', 'glossary', 'unique', 'documents'], 'gap.': ['objectives', 'explanation', 'steps', 'example', 'exercise', 'check', 'summary', 'reading'],
  'studio.a_': ['submit', 'approve', 'return', 'publish', 'discard', 'withdraw', 'restore'], 'studio.h_': ['submit', 'approve', 'return', 'publish', 'discard', 'withdraw', 'restore'], 'cert.': ['academy', 'academy_course', 'academy_note'] };
for (const [p, vs] of Object.entries(dyn)) vs.forEach((v) => used.add(p + v));
const locales = JSON.parse(read('locales/index.json')); const dicts = Object.fromEntries(Object.keys(locales).map((c) => [c, JSON.parse(read(`locales/${c}.json`))]));
let bad = 0; const en = dicts.en;
for (const k of used) if (!(k in en)) { console.log('MISSING in en:', k); bad++; }
// Partial locales (index.json: "partial": true) fall back to English for missing texts; only wrong keys are errors.
for (const [c, d] of Object.entries(dicts)) { if (c === 'en') continue;
  for (const k of Object.keys(en)) { if (!(k in d) && locales[c].partial) continue; if (!(k in d)) { console.log(`MISSING in ${c}:`, k); bad++; } else { const a = (en[k].match(/\{\w+\}/g) || []).sort().join(), b = (d[k].match(/\{\w+\}/g) || []).sort().join(); if (a !== b) { console.log(`PLACEHOLDER mismatch in ${c}:`, k); bad++; } } }
  for (const k of Object.keys(d)) if (!(k in en)) { console.log(`EXTRA in ${c}:`, k); bad++; } }
const unused = Object.keys(en).filter((k) => !used.has(k) && !/^err\./.test(k)); if (unused.length && process.argv.includes('--unused')) console.log('unused:', unused.join(' '));
console.log(bad ? `FAIL: ${bad} problem(s)` : `OK: ${used.size} keys used, ${Object.keys(en).length} defined, locales: ${Object.keys(dicts).join(', ')}`); process.exit(bad ? 1 : 0);
