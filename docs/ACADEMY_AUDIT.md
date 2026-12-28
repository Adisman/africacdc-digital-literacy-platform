# Audit of the platform before the upgrade

The Digital Health Academy (version 2.0.0) was built on the existing platform (version 1.1.0, commit `ac320c3`). This page records what was there, what was missing, and what was decided. The old release stays available on the branch `release-1.1.0`.

## What existed

| Area | Version 1.1.0 |
|---|---|
| Technology | Node.js server without external packages (built-in SQLite), one-page web application without a framework, offline support, demo mode on GitHub Pages. Server and demo run the same rules (`public/js/core.js`) |
| Content | 21 core modules with a final exam, five training tracks with 26 modules, all in English and French |
| Practice | 11 simulators, 18 animated videos, 5 practice sheets |
| Assessment | Module quizzes, final exam, skills checks, practical sign-off by a supervisor, all marked on the server |
| Certificates | Signed, with QR code and public check, credit points (CEU) |
| People | Five roles, separate spaces for each Member State, cohorts, import of users |
| Quality | 36 automated tests, browser tests, checks in GitHub Actions |

## What was missing for a professional academy

| Gap | Decision |
|---|---|
| Courses were written for frontline workers. There was nothing for implementers, administrators, developers or managers | Six academies with 29 courses, next to the frontline curriculum and not instead of it. Version 2.1.0 added a seventh academy with basic courses for frontline workers |
| The content model was a fixed bilingual module of four short lessons | New content model: course, modules, lessons made of blocks (text, procedure, example, exercise, diagram, lab, simulator, video, check, key points, references). Written as plain text files, editable on the screen |
| No long documents | Manuals, workbooks, exercise books, trainer guides, slides, assessments, quick references and checklists are built from the same source as the lessons, so they cannot drift apart |
| Labs were data-entry sheets only | Lab engines for SQL, JSON and FHIR, HTTP interfaces, the command line, expressions, scenarios, planning worksheets and system simulations |
| No academy administrator, course manager, designer or institution coordinator | Four new roles; the five old roles and their rights did not change |
| No institutions, training calendar, assignments with a due date, workforce view | New collections and screens for institutional training |
| Courses could only be changed by editing files or in the small bilingual editor | Content studio with five publication statuses, automatic checks, a second reviewer, versions, import and export |
| No register of external resources | Register with owner, version, address, audience and licence |

## What was kept

- All 47 modules, the exam, the simulators, videos, certificates, credit points, dashboards and settings. Their tests still run and pass.
- All data. The database is upgraded in place from schema 1 to 2, once, after an automatic backup. The migration only adds: a field `institution` on people and cohorts, and new collections.
- The technology: no external packages, the same rules on the server and in the demo, the same deployment.
- The branding: Africa CDC logo, green, gold and maroon.
- The sign-in screen with a role list and without country names.

## Problems found during the work and corrected

| Problem | Correction |
|---|---|
| The current page was not marked in the menus since the first version (a wrongly escaped attribute) | Corrected |
| At most 30 sign-ins in 15 minutes per internet address: a class of 40 people behind one address would have been locked out | Only failed sign-ins count per address, plus a limit per account |
| Every request copied complete collections in memory: with 5,000 learners and 200 active users some answers took 23 seconds | Index per person; the slowest answer is now below 0.1 second (see [QA_REPORT.md](QA_REPORT.md)) |
| Uploaded files would have been kept in memory | They stay in the database file |
| Names in exported tables could contain spreadsheet formulas | They are made harmless |
| Gold text on green did not reach the contrast of WCAG AA (4.1 instead of 4.5) | Lighter gold for text, darker text on gold |

## Data model (schema 2)

| Collection | Content |
|---|---|
| `aenrol` | One learner in one course: lessons, checks, quizzes, final assessment, labs, status |
| `aattempt` | One attempt of a quiz or final assessment, with the drawn questions and the result |
| `asub` | Practical assignment: text, files, grade by criterion, feedback |
| `acontent`, `aversions` | Course versions written in the studio, and archived versions |
| `institutions`, `aassign`, `aevents` | Institutions, assigned courses with due date, calendar |
| `anotes`, `abook` | Personal notes and bookmarks |
| `afiles`, `blobs` | Uploaded documents and files |
| `ares` | Changes to the register of external resources |

The packaged courses are not in the database. They are files (`content/academy`), built to `public/data/academy`. A course that is changed in the studio is stored in the database and replaces the packaged one for the learners.
