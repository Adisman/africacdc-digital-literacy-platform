# Final quality assurance report

Version 2.3.1, 1 January 2027. This report says what was tested, how, with which result, and what was **not** tested.

## 1. Result

| Test | Command | Result |
|---|---|---|
| Rules, server, content, labs, security, start of the application | `npm test` | 97 of 97 passed |
| Africa CDC look, first page with the moving courses, logos of the tools, sign-in roles, light start | `test/ui/brand-flows.mjs` | 78 of 78 passed |
| Original platform in a real browser | `test/ui/flows.mjs` | 61 of 61 passed |
| Academy in a real browser | `test/ui/academy-flows.mjs` | 103 of 103 passed |
| Every practice lab solved through the screen | `test/ui/labs-flows.mjs` | 117 of 117 solved; the 25 labs with a French version also in French |
| Every page and dialog, all roles | `test/ui/crawl.mjs` | 1,048 pages and 17 dialogs, 0 problems, in each of the four languages (Arabic from right to left), checked with version 2.3.0 |
| Real server: first sign-in, two-step verification, new password | `test/ui/server-flow.mjs` | 9 of 9 passed |
| Texts of the interface | `npm run check:i18n` | 1,333 texts, no wrong or missing key |
| Completeness, counted without the platform | `scripts/report-completeness.py` | 0 gaps, same numbers as the platform |
| Accessibility rules WCAG 2.1 A and AA | axe-core on 134 views of the new design: computer and phone, English and Arabic. Earlier: 74 pages and dialogs of version 2.0.0, 224 pages with the new courses | no violation left, except one notice without effect: labels in diagrams that are broken into two lines. Two hints beyond the rules are open: some headings skip a level, some table columns with buttons have no title |
| Slides | Check of the file format of all 45 files | 45 of 45 valid |
| Weak connection: lost files, no connection, update while a page is open | Own server that drops connections, in Chromium | 12 of 12 passed: courses open after two failures, all courses open without a connection after the first visit, no mixture of versions |
| Load | `test/load.mjs` | 5,000 learners, 200 active: 516 requests per second, slowest answer 0.07 seconds, no failure |
| First visit on a slow phone (1.6 Mbit/s, delay 0.15 seconds, processor four times slower) | measured in Chromium | first page after 3.1 seconds, in version 2.1.0 after 10.3 seconds. Second visit 1.5 seconds |

The browser tests use Chromium. The tests of the server and the content also run in GitHub Actions after every push.

## 2. Acceptance criteria

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Existing application upgraded | ✅ | Same code base and technology. All tests of version 1.1.0 still pass. See [ACADEMY_AUDIT.md](ACADEMY_AUDIT.md) |
| 2 | Six flagship academies accessible, and the Digital Literacy Academy | ✅ | Crawler, `academy-flows.mjs` |
| 3 | Course catalogue functional | ✅ | Search, filters for academy, level and duration, sorting |
| 4 | Courses contain substantial content | ✅ | About 324,000 words in the lessons of both languages, 431 procedures, 415 exercises, 359 diagrams, charts and drawings. See [COMPLETENESS_REPORT.md](COMPLETENESS_REPORT.md) and [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md) |
| 5 | Modules and lessons work | ✅ | All 431 lessons opened in a browser |
| 6 | Interactive exercises work | ✅ | All 117 labs solved through their real controls |
| 7 | Assessments work | ✅ | Marking on the server, five question types, limits, time, unlocking |
| 8 | Progress tracking works | ✅ | Learner, trainer, institution and workforce views |
| 9 | Manuals downloadable | ✅ | 45 manuals as PDF and Word (38 courses, 7 of them also in French), 8 OpenClinic GA guides; every link checked |
| 10 | Trainer guides downloadable | ✅ | 45 guides |
| 11 | Certificates generated correctly | ✅ | Course and pathway certificates, signature, QR code, public check, revoking |
| 12 | Administrative functions | ✅ | `flows.mjs`, `academy-flows.mjs`, tests of the studio |
| 13 | Institutional training management | ✅ | Request, approval, import, cohorts, assignment, calendar, six reports |
| 14 | Search and filtering | ✅ | Catalogue and library |
| 15 | Mobile responsiveness | ✅ | Every page at 390 pixels without sideways scrolling. Not tested on real devices |
| 16 | User permissions | ✅ | All 96 routes called as every role, limits between institutions and countries |
| 17 | Database migrations | ✅ | Version 1 data upgraded with automatic backup; backup and restore drill. Demonstration data that a browser kept from version 1 is taken over too. A server of version 2.0.0 was replaced by 2.1.0: progress, notes, credits and open sessions stayed |
| 18 | Major features end to end | ✅ | 393 checks in the browser |
| 19 | Deployment documentation | ✅ | [DEPLOYMENT.md](DEPLOYMENT.md) |
| 20 | Completeness independently reported | ✅ | Own script with own counting |

## 3. How the content was checked

- Facts were checked against official documentation. For DHIS2, OpenMRS 3, Bahmni, OpenSRP 2 and OpenClinic GA, the source code was read as well: names of menus, settings, permissions, interfaces and versions come from there.
- All queries, JSON documents, requests, expressions and commands in the labs run in the automated tests.
- Examples were tried with the real tools where possible: Nginx, logrotate, Docker Compose files, Python, SQLite, and the form converter for ODK and KoboToolbox.
- **New in 2.1.0:** a script calculated all 176 calculations that are written out in the courses again (for example "47 ÷ 53 = 89%"). No mistake was left. The formulas of the spreadsheet labs run in the automated tests with several sets of numbers.
- **French versions:** a script compares each French course with the English one: same modules, lessons, questions, right answers, charts, drawings and labs. Another script looks for different numbers and for English words that were left over.
- Every course names the software version it was written for and the date of the last check.

## 4. What was found and corrected

### Versions 2.2.1 and 2.3.0 (weak connections, logos of the tools)

| Finding | Found by |
|---|---|
| A course answered with "404, this page does not exist" when the connection was lost for a moment. Now the file is asked for again, the page says that the connection is weak, and a button tries again. After the first visit all courses are stored on the device | A user |
| For up to ten minutes after an update, a browser could mix files of the old and the new version. Now each version has a folder of its own | Looking at the published site |
| The logo of OpenClinic GA stood on black, because its file marks the ground with a colour | Looking at the page |
| The eight lines of courses were higher than the screen of a small laptop | Measuring at six sizes |
| Between two courses no course was highlighted for a moment | A browser test that failed once |
| Screen readers read another name for a logo than the text beside it | axe-core |

### Version 2.2.0 (new design)

| Finding | Found by |
|---|---|
| A first visit on a slow phone took more than 10 seconds, because all simulators, labs and lessons were loaded before the first page. Now the first page loads only its own parts, the rest follows in the background, and the synthetic people are made in a second thread | Measurement with a slowed connection and processor |
| Certificates were printed on two pages. Now they fill exactly one A4 page | Printing as PDF |
| The imitated systems in the simulators took over parts of the new design. They now have their own style file | Looking at the screens |
| French and Portuguese texts made the header and the course list wider than a small phone | Measuring in five languages at 320 to 390 pixels |
| Arrow buttons lost their name for screen readers when the arrows became drawn icons | Crawler |
| Labels on the darkest countries of the map had too little contrast | Looking at the dashboards |
| On screens below 1,080 pixels the tagline was missing, although the style guide wants it together with the logo | Comparison with the guide |
| Registering an institution in the demonstration loaded all course files first | A browser test that failed once |

### Version 2.1.0

| Finding | Found by |
|---|---|
| The screens in 13 downloadable videos of version 2.0.0 (OpenMRS 3, Bahmni, CommCare, OpenClinic GA) had lost their design, because the video maker did not load one style file. The videos inside the lessons were not affected. All 13 were made again in both languages | Looking at the finished files |
| One spreadsheet task accepted a fixed text instead of a formula | Trying wrong answers |
| Numbered titles were printed twice in worksheets ("1. 1. …") | Reading the printed manual |
| Wide tables of spreadsheet labs were cut on the right side | Looking at the screen and the manual |
| French documents contained some English headings, and French spaces before : ? ! were lost in slides and Word files | Search for English words in the finished files |
| In the French interface a question mark or colon could stand alone at the start of a line. Corrected in the pages, simulators and all 50 French videos | Looking at the finished videos |
| Charts were cut on the right side of a small phone. They now have an own narrow drawing, and wide diagrams say that they can be moved sideways | Looking at lessons at 390 pixels |
| The download link for the video file was nearly invisible, one kind of switch did not tell screen readers its state, and two buttons had too little contrast | axe-core on every new lesson |
| French course pages did not name their certification pathway | Looking at the page |
| Two maps on one page used the same internal name | Crawler |
| The number of French and English courses was compared in the wrong order, which gave 7 false gaps | Reading the report |

### Version 2.0.0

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
| Correctness of the content | Checked by the author against sources, **not by experts of each system or by clinicians**. All clinical limits, targets and thresholds in the data courses are examples; the national guideline comes first |
| Real devices, other browsers | Not tested. Only Chromium with small windows and a slowed connection |
| Screen readers | Only automatic rules, no test with people |
| Security by independent people | No penetration test |
| Load over a real network | Only on one machine |
| Containers | The Docker files were checked for syntax, and the server was started from exactly the files that the container holds. The container itself was not started, because the test machine has no Docker service |
| Translations | French by the author; Portuguese and Arabic are drafts. No native speaker has checked them. Course texts are in English; seven courses (all six of digital literacy and DHIS2 110) are also in French |
| Look of manuals, slides and downloadable videos | Not renewed since version 2.1.0. They keep the earlier green and gold, see [BRANDING.md](BRANDING.md), section 6 |
| Use of the logos of the tools | Used as links to the websites of the tools, under the published rules of their owners. Two questions are open, see [BRANDING.md](BRANDING.md), section 5 |
| Use of the marks of Africa CDC and the African Union | Taken from the PDF of the style guide. The original files and the approval must come from ICD, see [BRANDING.md](BRANDING.md), section 2 |
| Links to other websites | Collected during the work. Not checked again automatically |
| Simulators | Simplified copies of the systems. Names and order of screens can differ from a national installation |
| Learning effect | No pilot yet. The duration of the courses is an estimate. The basic courses were not yet tried with health workers who have little experience with a phone or computer |

## 6. Before real training

1. Let an expert of each system and a clinician review the courses. Each course shows its version, sources and checklist.
2. Run a pilot with one institution and 20 to 30 learners. Measure time, results and problems.
3. Order a penetration test and a data protection assessment.
4. Install the server version. The public site is a demonstration: its answers can be found by people with technical knowledge.
5. Write an own set of final questions in the content studio of your server if certificates have consequences, because the packaged questions are public.
