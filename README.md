# Africa CDC Digital Health Academy

An open-source learning platform for the African public health workforce: digital literacy basics for frontline health workers, professional courses on the systems that run health services, practical labs with synthetic data, assessments, certificates, and the management of institutional training.

**Demonstration:** https://adisman.github.io/africacdc-digital-literacy-platform/ (synthetic data, stored only in your browser)

| Seven academies | Courses | For |
|---|---|---|
| Digital literacy | 6, in English and French | Frontline health workers without previous knowledge: phone, computer, internet and messages, safety and privacy, correct records, numbers and charts |
| DHIS2 | 8 | From the first data entry to a national system, with three courses on data use: health facility (also in French), district team, health programmes |
| OpenMRS 3 and Bahmni | 7 | Clinical users, implementers, administrators, developers |
| OpenSRP | 3 | Community health workers, implementers, technical teams |
| CommCare | 3 | Mobile workers, application builders, administrators |
| OpenClinic GA | 6 | Hospital staff, hospital administrators, system administrators, implementers |
| Advanced digital health | 5 | Interoperability, infrastructure, health data, leadership, global goods |

**38 courses, 137 modules, 369 lessons, 117 practice labs, 1,269 assessment questions, 30 certification pathways, about 650 hours of learning.** Seven of the courses exist in English and in French. Every course has a participant manual (PDF and Word), workbook, exercise book, slides, knowledge assessment, trainer guide, quick reference and checklist: together about 6,000 pages and 4,300 slides in both languages. The numbers are counted independently in the [completeness report](docs/COMPLETENESS_REPORT.md).

The original **frontline curriculum** stays complete, in English and French: 21 core modules with a final exam, five tracks with 26 modules (digital literacy, DHIS2, EMR, eCHIS, OpenSRP), 11 simulators with skills checks, and the supervisor's practical sign-off.

## What it can do

| For | Functions |
|---|---|
| Learners | Catalogue with search and filters, lessons with procedures, examples, exercises, diagrams, charts, videos and knowledge checks, labs in the browser (SQL, FHIR and JSON, HTTP interfaces, command line, expressions, spreadsheets, scenarios, planning, 35 simulated systems), notes and bookmarks, calendar, quizzes, final assessment, practical assignment, certificates with QR code, work without a connection |
| Trainers | Cohorts, progress by learner, trainer guides, slides, answer keys, grading with a rubric, unlocking, practical sign-off |
| Institutions | Registration, import of staff, cohorts, assigned courses with a due date, calendar, competencies, six reports as CSV |
| Decision makers | Workforce dashboard by institution, profession and month; coverage of Member States |
| Content teams | Content studio with five publication statuses, automatic checks, review by a second person, versions, import and export, register of external resources |
| Administrators | Nine roles, separate spaces for Member States, two-step verification, audit log, backups, open exports |

Certificates are issued by the academy. They are not certifications by the owners of the software.

The first page shows all academies and courses. The interface follows the Africa CDC Communication Style Guide in English, French, Portuguese and Arabic: see [Branding](docs/BRANDING.md).

## Two ways to run it

| | Demonstration | Server |
|---|---|---|
| How | The page above, or the folder `public/` on any web space | `docker compose up -d` or Node.js |
| Data | Synthetic, only in the own browser | Real, in one encrypted database |
| Sign-in | Choose a role from a list | Email, password, two-step verification for administrators |
| For | Showing and testing | Training |

The demonstration is not a system for real training: nobody shares data there, and the answers of the quizzes can be found by people with technical knowledge.

### Start a server

```bash
ADMIN_EMAIL=you@example.org ADMIN_PASSWORD='ChangeMe-2026!' ALLOW_LOCAL_KEYS=1 node server/index.js
# open http://localhost:8080
```

Node.js 22.5 or newer is enough: the platform uses no other packages. `DEMO_DATA=1` adds synthetic people. For real use, follow the [deployment guide](docs/DEPLOYMENT.md).

## Documentation

| Document | Content |
|---|---|
| [Administrator guide](docs/ADMIN_GUIDE.md) | Roles, institutions, courses, certificates, routine |
| [Deployment guide](docs/DEPLOYMENT.md) | Installation, settings, backup, upgrade, performance, what must come from outside |
| [Writing courses](docs/ACADEMY_AUTHORING.md) | Studio, text format, charts and drawings, labs, documents, translations |
| [Branding](docs/BRANDING.md) | Rules of the style guide, logos of Africa CDC and of the tools, colours, first page, what should still be confirmed |
| [QA report](docs/QA_REPORT.md) | What was tested, results, limits |
| [Completeness report](docs/COMPLETENESS_REPORT.md) · [Curriculum coverage](docs/CURRICULUM_COVERAGE.md) | Independent count; every topic and its lesson |
| [Register of external resources](docs/RESOURCE_REGISTER.md) | Owner, version, address, licence |
| [Security notes](docs/SECURITY.md) · [Audit before the upgrade](docs/ACADEMY_AUDIT.md) | Controls and decisions |
| [Adding a language](docs/ADDING_A_LANGUAGE.md) | English and French complete, Portuguese, Arabic and Amharic as drafts |
| [Frontline curriculum](docs/CURRICULUM.md) · [Job readiness](docs/READINESS_AUDIT.md) · [Training plan with the basic courses for each role](docs/TRAINING_PLAN.md) · [Landscape](docs/LANDSCAPE_ASSESSMENT.md) · [Terms of reference](docs/COMPLIANCE_MATRIX.md) | The original platform |

## Structure

```
content/            frontline curriculum (JSON, English and French)
content/academy/    38 courses as text files (7 also in French), labs, pathways, resources
public/             web application, built content, documents, videos
public/brand/       official marks of Africa CDC and the African Union, logos of the tools (see NOTICE)
server/             server without external packages
scripts/            build, documents, videos, backup, migration, reports
test/               rules, security, content, browser tests, load measurement
```

## Develop and test

```bash
npm run build                 # checks and builds all content
npm test                      # 97 tests: rules, server, security, start, every lab and simulator
npm run check:i18n            # languages
npm run ui:test               # browser tests (needs Playwright and public/ on port 8099)
node test/load.mjs            # load measurement
```

## Honest status

The platform works and is tested, see the [QA report](docs/QA_REPORT.md). Before real training, Africa CDC should arrange:

- **Review of the content by experts** of each system and by clinicians. The courses were written from official documentation and source code of 2026; menus differ between versions, and all clinical values are examples.
- **Native speakers** for the French, Portuguese, Arabic and Amharic texts. The seven French courses were translated by the author.
- **An independent penetration test and a data protection assessment.**
- **A pilot** with one institution.

## Licence

Apache-2.0 for the platform and its original content. The licence does **not** cover the logos, tagline, seal and backgrounds of Africa CDC and the African Union in `public/brand` and `public/icons`, and not the logos of the tools in `public/brand/tools`: see [NOTICE](NOTICE). The line icons are from the Carbon Design System (Apache-2.0). External resources keep their own licences. DHIS2, OpenMRS, Bahmni, OpenSRP, CommCare, OpenClinic GA and other names belong to their owners, who did not take part in this project.

## Publishing on another address

GitHub gives the address `<name>.github.io` only to the account or organisation with this name. For https://capacitybuilding.github.io/ create an organisation `capacitybuilding` (if the name is free), an empty public repository `capacitybuilding.github.io`, push the branch `main` there and choose *Settings → Pages → Source: GitHub Actions*. An own domain works as well (*Settings → Pages → Custom domain*).
