# Africa CDC Digital Literacy Learning Platform

An open-source, self-hosted, multi-tenant learning platform for the African public health workforce, built from the Africa CDC / PHAS Terms of Reference (V2.0 Draft). It ships **ready to use**:

- a core digital literacy curriculum of **21 modules (30 CEU)** with a 40-question certification exam;
- **five training tracks from basic to advanced**: Digital literacy, **DHIS2**, **EMR/EHR**, **eCHIS** (community health information systems) and **OpenSRP 2** — 26 modules, 104 step-by-step lessons, 208 quiz items and 5 offline **practice labs**;
- a **job-readiness layer** so frontline workers can learn each tool without a classroom course: **11 tool simulators** (practice with hints, then a scored **skills check** where any action that could harm a patient or lose data fails), **18 short animated videos** (EN + FR, captioned, playable offline and downloadable as MP4), a **showcase page per tool** with an interactive screen tour and troubleshooting, and a **supervisor practical sign-off** on the real system before independent work — see [docs/READINESS_AUDIT.md](docs/READINESS_AUDIT.md);
- a **training programme** for the Mauritania · Central African Republic · Burundi cohort, with role-based paths, 5-day workshop agendas and country notes;
- QR-verifiable certificates, a CEU ledger, an authoring and review workflow, and continental and Member-State dashboards.

Everything is in **English and French**.

**Live demo:** https://adisman.github.io/africacdc-digital-literacy-platform/ (synthetic data, stored only in your browser).

- **Licence:** Apache-2.0 — no per-user fees, no lock-in, full open-format export.
- **Zero runtime dependencies:** Node.js ≥ 22.5 only (uses built-in SQLite). No `npm install` needed.
- **Two ways to run it** (read this — they are not the same thing):

| | **Demo mode** | **Server mode (real deployment)** |
|---|---|---|
| How | Open the GitHub Pages site or any static host | `node server/index.js` or Docker |
| Data | Synthetic, stored **only in your browser** | Real, in an encrypted SQLite database on your server |
| Sign-in | Choose a role from a list (learner, trainer/facilitator, administrators) | Email + password (+ MFA for administrators) |
| Shared between users | No | Yes |
| Use for | Presentations, evaluation, training the trainers | Pilot and production |

> **Demo mode is not a production system.** Anyone using a demo site only sees their own browser's data.

## Quick start (server)

```bash
node scripts/build-content.js            # (optional) regenerate curriculum JSON from /content
ADMIN_EMAIL=you@africacdc.org ADMIN_PASSWORD='ChangeMe-2026!' ALLOW_LOCAL_KEYS=1 node server/index.js
# open http://localhost:8080 — you must enrol an authenticator app and change the password at first sign-in
```

Add `DEMO_DATA=1` to preload synthetic Member States and learners for a staging/training server. For production use Docker and real secrets: see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## What is in the box

| Area | Details |
|---|---|
| **Core curriculum** | 4 levels, 21 modules, 65+ lessons, activities, job aids, 150 quiz items, final exam — EN + FR. See [docs/CURRICULUM.md](docs/CURRICULUM.md) |
| **Training tracks** | Digital literacy (5 modules) · DHIS2 (6) · EMR/EHR (5) · eCHIS (5) · OpenSRP 2 (5): basic → intermediate → advanced, 4 detailed lessons per module with numbered step-by-step guides, activity, 8-item quiz with explanations, job aid; **track certificate** when all modules are passed; official sandboxes and resources plus a 5-day workshop agenda per track |
| **Job readiness** | 27 critical day-one tasks across the five tools, each **E**xplained (lessons), **D**emonstrated (video), **P**ractised (simulator), **A**ssessed (skills check) and **V**erified on the job (supervisor checklist); the build fails if any task misses a layer. Track certificate = all modules + all skills checks; practical certificate = supervisor sign-off of the whole checklist. See [docs/READINESS_AUDIT.md](docs/READINESS_AUDIT.md) |
| **Simulators** | DHIS2 data entry + validation, Capture tracker enrolment with a programme-rule warning, Android offline sync errors, dashboard reading; EMR registration with duplicate detection and a consultation with lab results, ICD-10 coding and an allergy alert; eCHIS household registration and a sick-child visit with danger signs and referral; OpenSRP 2 due-list immunisation visit with a stock-out; phone readiness and phishing. Guided mode (highlight, hint, "Show me", harmful actions explained and undone) and skills-check mode (no hints, ≤3 errors, critical errors fail). Simplified mock-ups, no product logos, fictional data |
| **Videos** | 11 tool walkthroughs generated from the simulators and 7 concept explainers (data flow, aggregate vs tracker, offline sync, EMR visit journey, eCHIS referral loop, OpenSRP + FHIR, data protection), drawn live in the browser with captions, chapters, transcript and speed control; MP4 copies in `public/media/videos/` (`npm run render:videos` re-renders them) |
| **Practice labs** | Offline simulators with a source document, entry form, DHIS2-style validation rules and answer check: DHIS2 monthly report, EMR search-before-create, eCHIS sick-child visit, FHIR Patient reading, spreadsheet coverage and completeness |
| **Programme** | Cohort page for Mauritania, CAR and Burundi: six phases (enrol → self-paced → workshop → practicum → certify → mentor), six role-based learning paths, country notes, and a benchmark of gaps in existing global training. See [docs/TRAINING_PLAN.md](docs/TRAINING_PLAN.md) and [docs/LANDSCAPE_ASSESSMENT.md](docs/LANDSCAPE_ASSESSMENT.md) |
| **Multi-tenant** | 55 Member State spaces + the Africa CDC space, strictly isolated; pilots flagged (Mauritania, CAR, Burundi) |
| **Roles** | Africa CDC super admin · Member State admin · facility admin · trainer/author · learner |
| **Assessment** | Per-module quiz (pass 70%, 3 attempts then trainer unlock), 40-question final exam (60 min), server-side marking, answer keys never sent to the browser |
| **Certificates** | `ACDC-XXXX-XXXX-XXXX` codes, HMAC-signed, QR to a public verification page, accredited vs Member-State-issued, 2-year validity, masked holder name |
| **CEU ledger** | Automatic awards, external-learning claims with approval, renewal target 6 CEU / 2 years |
| **Authoring** | Bilingual editor → Draft → Review (four-eyes, 4-point checklist) → Publish → private / share with named partners / submit to Africa CDC library; SCORM 1.2 export; xAPI statements |
| **Dashboards** | Member-State ranking (enrolment + utilization), coverage map (continental tile map + facility GPS map), demographics by sex / age / facility type / profession with small-cell suppression, per-track funnel (started / completed) |
| **Offline / mobile** | Mobile-first UI, installable PWA, offline course download, outbox sync with idempotent replay |
| **Security** | scrypt password hashing, TOTP MFA + recovery codes, rate-limiting/lockout, AES-256-GCM encryption of personal fields, hash-chained audit log, CSP without inline scripts, CSRF header + Origin checks |
| **Languages** | EN, FR now; add PT/AR by dropping a JSON file ([docs/ADDING_A_LANGUAGE.md](docs/ADDING_A_LANGUAGE.md)); RTL supported |

## Documentation

- [Job-readiness audit](docs/READINESS_AUDIT.md) — can frontline workers start using the tools after this training alone? Method, task-by-task results, remaining gaps and a pilot evaluation plan
- [Compliance matrix vs the ToR](docs/COMPLIANCE_MATRIX.md) — requirement-by-requirement status, **including honest gaps**
- [Landscape assessment of global capacity-building platforms](docs/LANDSCAPE_ASSESSMENT.md) — what DHIS2 Academy, OpenMRS, CHT, OpenSRP, WHO Academy and OpenWHO offer, the gaps, and how this platform responds
- [Training plan for the Mauritania · CAR · Burundi cohort](docs/TRAINING_PLAN.md)
- [Deployment guide](docs/DEPLOYMENT.md) · [Security notes](docs/SECURITY.md) · [Adding a language](docs/ADDING_A_LANGUAGE.md) · [Curriculum and tracks](docs/CURRICULUM.md)

## Develop and test

```bash
npm test                 # 36 backend/unit/integration tests (node:test): tracks, certificates, job readiness, every simulator in EN + FR, sign-off
npm run check:i18n       # locale key coverage (EN/FR)
npm run ui:test          # Playwright UI flows (needs Playwright + a static server on :8099 for flows.mjs)
npm run render:videos    # re-render the MP4 copies of the videos (needs Playwright + ffmpeg; NODE_PATH=$(npm root -g))
```

## Honest status

This is a complete, tested, working platform — **not** an independently audited production system. The online training alone brings frontline workers to *ready for supervised practice*; working alone requires the supervisor's practical sign-off on the country's real system (see the readiness audit). The track content was written from official documentation current in December 2026 and must be reviewed by subject-matter experts (HISP, OpenMRS, CHT/OpenSRP, clinicians) and native French speakers before the first cohort, and checked against the system versions and protocols each country actually uses. Before go-live with real learners, Africa CDC should commission: a penetration test, load testing at expected scale, a data-protection impact assessment, subject-matter expert review of curriculum content (especially clinical-adjacent and DHIS2/REDCap modules), and native-speaker review of the French text. See the gaps listed in the compliance matrix.

## Publishing on capacitybuilding.github.io

GitHub gives the address `<name>.github.io` only to the account or organisation called `<name>`. To serve this platform at **https://capacitybuilding.github.io/**:

1. Create a GitHub organisation (or account) named `capacitybuilding`, if the name is still free.
2. In it, create an empty public repository named exactly `capacitybuilding.github.io`.
3. Push this repository's `main` branch there, then in *Settings → Pages* choose **Source: GitHub Actions**. The included `pages.yml` workflow builds and publishes the site.

If the name is taken, use another organisation name (for example `africacdc-capacitybuilding.github.io`) or a custom domain such as `capacitybuilding.<your-domain>` (*Settings → Pages → Custom domain*).
