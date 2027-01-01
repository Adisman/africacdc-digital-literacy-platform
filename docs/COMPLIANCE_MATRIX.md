# Compliance matrix — ToR V2.0 (Draft) vs this release

This page compares the platform with the terms of reference of the original project. The Digital Health Academy (since version 2.0.0) has its own acceptance criteria: see the [QA report](QA_REPORT.md).

Legend: ✅ delivered and tested · 🟡 partly delivered / needs deployment action · ❌ not delivered

| ID | Requirement (summary) | Status | How it is met / what is missing |
|---|---|---|---|
| FRS01 | Self-hosted open-source LMS, no per-user licence fees | ✅ | Apache-2.0, Node + SQLite, no external services. **Deviation:** the ToR *recommends* Moodle "or an equivalent"; this is a purpose-built platform, not Moodle. Africa CDC must accept this as the "equivalent" or treat it as a deviation |
| FRS02 | Multi-tenant Member State spaces, isolated | ✅ | 55 tenants + Africa CDC; tenant checks on every route (tested in `core.test.js`, `server.test.js`) |
| FRS03 | RBAC: Africa CDC super admins, MS admins, facility/sub-national admins, trainers/authors, learners | ✅ | The five roles, server-enforced, plus four roles for the academy (academy administrator, course manager, instructional designer, institutional training coordinator); facilities/regions modelled; CSV user import; cohorts |
| FRS04 | Authoring workflow Draft→Review→Publish; private / share with named partners / submit to continental library | ✅ | Four-eyes rule and 4-point review checklist; super-admin promote/return; versioning via "new version" |
| FRS05 | Quiz engine, SCORM/xAPI, QR-verifiable certificates (accredited vs Member State), CEU ledger | ✅ | Native quiz engine; SCORM 1.2 **export**; xAPI statements + inbound endpoint. **Not done:** SCORM *import/player* for third-party packages; xAPI forwarding to an external LRS is documented, not automated |
| FRS06 | Mobile-first, offline lesson download and sync | 🟡 | Responsive PWA, offline course packages, outbox sync with idempotent replay, tested with a simulated offline mode. **Not tested** on low-end Android devices or real 2G networks; exam requires connectivity by design |
| FRS07 | TLS 1.3, encryption at rest, WAF, audit logging, least privilege, MFA for admins | 🟡 | TLS 1.3 via supplied Caddy config; field-level AES-256-GCM at rest (+ disk encryption advised); hash-chained audit log; MFA enforced for admins; least privilege. **WAF is not included** — must be provided by the data centre or added. No penetration test performed |
| FRS08 | EN/FR now, PT/AR (RTL) later, WCAG 2.1 AA | 🟡 | EN + FR complete; Portuguese and Arabic drafts of the learner screens, RTL layout tested on every page. WCAG: semantic landmarks, skip link, focus management, labelled controls, text equivalents for charts/maps, colour-independent status, reduced-motion support — automatic rules (axe-core, WCAG 2.1 A and AA) pass on 74 pages; **no formal WCAG audit or screen-reader test with people was performed** |
| — | Data ownership, portability, no lock-in | ✅ | Full JSON export per tenant, CSV exports, learner self-export, SCORM export |
| — | Pilot Mauritania, CAR, Burundi | 🟡 | Tenants flagged as pilots and seeded with synthetic demo data only. Actual pilot onboarding, training and support are people-activities outside this software |
| — | Hosting at Africa CDC data centre | 🟡 | Docker/compose provided; deployment and operations are Africa CDC's |
| — | Integrations (DHIS2, REDCap, etc.) | n/a | Out of scope per ToR; training modules on these tools teach concepts only |
| — | Other languages | 🟡 | Out of scope per ToR; an Amharic draft of the interface exists but is not offered |
| — | Starter content "ready for Member States" | 🟡 | 21 modules, 150 quiz items, exam, EN+FR delivered. Requires Africa CDC subject-matter and native-speaker review before use with learners |
| — | Documentation and training materials | ✅ | Deployment, administrator, authoring, security and language guides; trainer guides, slides and answer keys for the 38 academy courses, seven of them also in French; videos |
| — | Performance / scalability / availability SLAs | 🟡 | Measured on one machine up to 20,000 learners and 400 active users (`docs/DEPLOYMENT.md`, section 6); single-node design, no measurement over a real network |

## Verification performed

- 89 automated tests, including the original ones (core logic, secured HTTP server, training tracks, job readiness — every simulator end to end in EN and FR, critical errors, practical sign-off): isolation, scoring, lockout, exam expiry, certificate signing and tamper detection, CEU idempotency, authoring workflow, audit-chain tamper detection, offline sync replay, MFA, session expiry.
- Browser flows (Playwright): learner completes a module and passes the quiz; trainer→admin authoring and sharing across Member States; FR switch; mobile layout; offline mode; public certificate verification; real-server login with MFA enrolment and forced password change.
- i18n key coverage check (`npm run check:i18n`).

## Extensions beyond the ToR (December 2026 release)

| Item | Status | Notes |
|---|---|---|
| Basic digital literacy courses for frontline health workers, in English and French, and three detailed courses on data use with DHIS2 (version 2.1.0) | ✅ | Digital Literacy Academy with six courses; DHIS2 110, 210 and 220. Lessons and labs are listed in `docs/CURRICULUM_COVERAGE.md`; proposed order for each role in `docs/TRAINING_PLAN.md`, section 3a |
| Role-specific training tracks for DHIS2, EMR/EHR, eCHIS, OpenSRP and practical digital literacy (basic → advanced) | ✅ | 26 bilingual modules, track certificates, CEUs; tested in `core.test.js` (tracks) and `test/ui/flows.mjs` (section 5) |
| Offline practice labs (frontline curriculum) | ✅ | 5 labs; answer keys are formative and ship with the lesson so they work offline; they do not affect certification, which uses server-graded quizzes |
| Cohort programme for Mauritania, CAR and Burundi | 🟡 | Programme page, role paths and training plan delivered; country notes are from public sources and **must be validated with MoH focal points** |
| Landscape assessment of global platforms | ✅ | `docs/LANDSCAPE_ASSESSMENT.md` (desk review; no user research yet) |
| Arabic content for Mauritania | ❌ | Interface supports RTL; content translation not done |
| Job readiness for frontline roles (no classroom course needed to start supervised work) | ✅ | 27 critical tasks each explained, demonstrated, practised, assessed and verified; enforced by `scripts/build-content.js` and `test/readiness.test.js`; method and limits in `docs/READINESS_AUDIT.md` |
| Tool simulators with skills checks | ✅ | 11 simulators (guided + scored), 11 critical errors that fail the check; results recorded per learner and required for the track certificate. Client-side and formative: independent-work status rests on the supervisor sign-off |
| Animated videos | ✅ | 18 videos (11 walkthroughs + 7 explainers), EN + FR captions, transcript, offline in the app, MP4 download (17.5 MB for all 36 files). **No voice-over**; local-language narration not done |
| Tool showcase pages | ✅ | Per tool: uses, interactive screen tour, videos, simulators, troubleshooting FAQ, supervisor checklist, official resources |
| Supervisor practical sign-off | ✅ | Trainer (own cohorts), facility and national admins (in scope) and super admin; needs the online part done; partial saves; audited; issues a "ready for independent work" certificate; tested in `test/readiness.test.js` and UI flows |
| Clinical review of simulator content | ❌ | EMR and eCHIS scenarios are illustrative; national programme experts must review before rollout |
