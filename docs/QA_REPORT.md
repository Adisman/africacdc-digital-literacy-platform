# Final quality assurance report

Version 2.0.0, 27 December 2026. This report says what was tested, how, with which result, and what was **not** tested.

## 1. Result

| Test | Command | Result |
|---|---|---|
| Rules, server, content, labs, security | `npm test` | 81 of 81 passed |
| Original platform in a real browser | `test/ui/flows.mjs` | 61 of 61 passed |
| Academy in a real browser | `test/ui/academy-flows.mjs` | 79 of 79 passed |
| Every practice lab solved through the screen | `test/ui/labs-flows.mjs` | 91 of 91 solved |
| Every page and dialog, all roles | `test/ui/crawl.mjs` | 768 pages and 17 dialogs, 0 problems, in each of the five languages (Arabic from right to left) |
| Real server: first sign-in, two-step verification, new password | `test/ui/server-flow.mjs` | 9 of 9 passed |
| Texts of the interface | `npm run check:i18n` | 1,299 texts, no wrong or missing key |
| Completeness, counted without the platform | `scripts/report-completeness.py` | 0 gaps, same numbers as the platform |
| Accessibility rules WCAG 2.1 A and AA | axe-core 4.14 on 74 pages and dialogs | no violation left, except one notice without effect: labels in diagrams that are broken into two lines |
| Slides | Check of the file format of all 29 files | 29 of 29 valid |
| Load | `test/load.mjs` | 5,000 learners, 200 active: 522 requests per second, slowest answer 0.04 seconds, no failure |

The browser tests use Chromium. The tests of the server and the content also run in GitHub Actions after every push.

## 2. Acceptance criteria

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Existing application upgraded | ✅ | Same code base and technology. All tests of version 1.1.0 still pass. See [ACADEMY_AUDIT.md](ACADEMY_AUDIT.md) |
| 2 | Six flagship academies accessible | ✅ | Crawler, `academy-flows.mjs` |
| 3 | Course catalogue functional | ✅ | Search, filters for academy, level and duration, sorting |
| 4 | Courses contain substantial content | ✅ | About 218,000 words in the lessons, 281 procedures, 281 exercises, 262 diagrams. See [COMPLETENESS_REPORT.md](COMPLETENESS_REPORT.md) and [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md) |
| 5 | Modules and lessons work | ✅ | All 281 lessons opened in a browser |
| 6 | Interactive exercises work | ✅ | All 91 labs solved through their real controls |
| 7 | Assessments work | ✅ | Marking on the server, five question types, limits, time, unlocking |
| 8 | Progress tracking works | ✅ | Learner, trainer, institution and workforce views |
| 9 | Manuals downloadable | ✅ | 29 manuals as PDF and Word, 8 OpenClinic GA guides; every link checked |
| 10 | Trainer guides downloadable | ✅ | 29 guides |
| 11 | Certificates generated correctly | ✅ | Course and pathway certificates, signature, QR code, public check, revoking |
| 12 | Administrative functions | ✅ | `flows.mjs`, `academy-flows.mjs`, tests of the studio |
| 13 | Institutional training management | ✅ | Request, approval, import, cohorts, assignment, calendar, six reports |
| 14 | Search and filtering | ✅ | Catalogue and library |
| 15 | Mobile responsiveness | ✅ | Every page at 390 pixels without sideways scrolling. Not tested on real devices |
| 16 | User permissions | ✅ | All 96 routes called as every role, limits between institutions and countries |
| 17 | Database migrations | ✅ | Version 1 data upgraded with automatic backup; backup and restore drill. Demonstration data that a browser kept from version 1 is taken over too |
| 18 | Major features end to end | ✅ | 240 checks in the browser |
| 19 | Deployment documentation | ✅ | [DEPLOYMENT.md](DEPLOYMENT.md) |
| 20 | Completeness independently reported | ✅ | Own script with own counting |

## 3. How the content was checked

- Facts were checked against official documentation. For DHIS2, OpenMRS 3, Bahmni, OpenSRP 2 and OpenClinic GA, the source code was read as well: names of menus, settings, permissions, interfaces and versions come from there.
- All queries, JSON documents, requests, expressions and commands in the labs run in the automated tests.
- Examples were tried with the real tools where possible: Nginx, logrotate, Docker Compose files, Python, SQLite, and the form converter for ODK and KoboToolbox.
- Every course names the software version it was written for and the date of the last check.

## 4. What was found and corrected in the last round

| Finding | Found by |
|---|---|
| The prepared headers of the ten labs about interfaces were shown as `[object Object]` | Visual check in Arabic, then a test for all labs |
| The level *Expert* was missing in the catalogue filter and in the studio. Saving details in the studio would have changed such a course to *Beginner* | Review |
| Professions in courses and accounts had different names, so recommendations did not work for laboratory, pharmacy and data staff | Review |
| 31st sign-in from one address was refused | Review of the limits |
| Slow answers with thousands of learners | Load measurement |
| Nine strange requests made the server answer with an error | 21,000 random requests |
| Contrast, names and roles for screen readers | axe-core |
| Answer keys as PDF were not found with the standard settings | Trial on a server |
| No button to revoke a certificate | Comparison with the requirements |
| Visitors of the earlier demonstration would have lost their progress | Upgrade trial with the old version |
| The health check still gave the version 1.0.0 | Upgrade trial with the old version |

## 5. What was not tested, and limits

| Topic | State |
|---|---|
| Correctness of the content | Checked by the author against sources, **not by experts of each system or by clinicians** |
| Real devices, slow networks, other browsers | Not tested. Only Chromium with small windows |
| Screen readers | Only automatic rules, no test with people |
| Security by independent people | No penetration test |
| Load over a real network | Only on one machine |
| Containers | The Docker files were checked for syntax, and the server was started from exactly the files that the container holds. The container itself was not started, because the test machine has no Docker service |
| Translations | French by the author; Portuguese, Arabic and Amharic are drafts. No native speaker has checked them. Course texts are in English |
| Links to other websites | Collected during the work. Not checked again automatically |
| Simulators | Simplified copies of the systems. Names and order of screens can differ from a national installation |
| Learning effect | No pilot yet. The duration of the courses is an estimate |

## 6. Before real training

1. Let an expert of each system and a clinician review the courses. Each course shows its version, sources and checklist.
2. Run a pilot with one institution and 20 to 30 learners. Measure time, results and problems.
3. Order a penetration test and a data protection assessment.
4. Install the server version. The public site is a demonstration: its answers can be found by people with technical knowledge.
5. Write an own set of final questions in the content studio of your server if certificates have consequences, because the packaged questions are public.
