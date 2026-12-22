# Job-readiness audit: is the training enough to start working on the tools?

**Question asked:** can frontline health workers take this training and start working on DHIS2, EMR/EHR, eCHIS and OpenSRP with no additional training?

**Short answer.** Not with the previous version (v1.0, knowledge only). With this update (v1.1) the online training takes a frontline worker to **ready for supervised practice** with no classroom course: every critical day-one task is now explained, shown in an animated video, practised on a simulated screen and passed in a scored skills check. Working **alone** still needs one more step that is not a training course: a supervisor watches the person do real work on the real national system during the first weeks and signs a short practical checklist in the platform. That sign-off is built in now (role-scoped, audited, with its own certificate).

Also needed on site, whatever the training: a working account and device, and a short orientation to the country's own configuration (its forms, codes and programme rules), which a country can publish as a 30–60 minute local module with the platform's authoring tool.

## How it was tested

1. **Task analysis.** For each tool we listed what a frontline user must do on day one (27 critical tasks: digital basics 4, DHIS2 7, EMR/EHR 7, eCHIS 5, OpenSRP 2 4), following the tools' standard user workflows. Configuration and administration tasks (modules d5–d6, e4–e5, c5, o3–o5) are for data managers and implementers and are outside this frontline standard.
2. **Five layers per task.** A task counts as covered only when it is **E**xplained (module lessons), **D**emonstrated (animated video), **P**ractised (guided simulator), **A**ssessed (scored skills check, no hints, critical errors fail it) and **V**erified on the job (item on the supervisor's practical checklist).
3. **Automated checks that fail the build on any gap.** `scripts/build-content.js` rejects a task without all five layers or with a broken reference; `test/readiness.test.js` runs every simulator end to end in English and French, checks that each of the 11 harmful actions fails the skills check (and is explained and undone in practice), checks the explainers and tests the sign-off permissions and certificate.
4. **Browser runs.** Every simulator, video and course step was run in Chromium on desktop and on a 390 px phone screen (`test/ui/flows.mjs`).
5. **Not possible from here: testing with real health workers.** The pilot evaluation below is how to measure whether people actually perform on the job.

## Results

| Layer | v1.0 (before) | v1.1 (now) |
|---|---|---|
| E — explained in lessons | 27 / 27 | 27 / 27 |
| D — demonstrated in a video | 0 / 27 | 27 / 27 (11 tool walkthroughs + 7 concept explainers, EN + FR, captioned, MP4 download) |
| P — practised on the tool's screens | 0 / 27 (5 tasks had a table-based lab, not the tool's screens) | 27 / 27 (11 simulators) |
| A — skills assessed | 0 / 27 (quizzes test knowledge, not skills) | 27 / 27 (skills checks; required for the track certificate) |
| V — verified on the job | 0 / 27 | 27 / 27 (30-item supervisor checklists in 5 tracks) |

Critical errors that could harm a patient or lose data were not trained in v1.0. Now 11 are trained in practice mode (explained and undone) and fail the skills check outright — listed in the simulators table below.

### What "ready" means now

| Level | Evidence in the platform | What the person may do |
|---|---|---|
| 1. Knows | Module quizzes passed (pass mark 70%) | Nothing on live systems yet |
| 2. Can do it in simulation | Every skills check of the track passed (no hints, at most 3 errors, no critical error) → track certificate | Work on the real system **under supervision** |
| 3. Does it correctly on the job | Supervisor's practical checklist fully signed on the real system → practical certificate "ready for independent work" | Work **alone** |

## Task-by-task matrix

| # | Tool | Critical day-one task | E — lessons | D — video | P/A — simulator (practice + skills check) | V — supervisor checklist | v1.0 (before) |
|---|---|---|---|---|---|---|---|
| 1 | Digital basics | Prepare the work device each day (data, date and time, battery, storage). | G1 | `v-lit-phone` | `lit-phone` | lit-p1 | E only |
| 2 | Digital basics | Free up storage and fix problems without deleting unsynced health data. | G1, G5 | `v-lit-phone`, `x-offline` | `lit-phone` | lit-p4, lit-p5 | E only |
| 3 | Digital basics | Recognise phishing and social-engineering requests and report them. | G4 | `v-lit-phish` | `lit-phish` | lit-p3 | E only |
| 4 | Digital basics | Protect accounts and patient data: own account, strong passphrase, locked screen. | G4 | `x-privacy`, `v-lit-phish` | `lit-phish` | lit-p2 | E only |
| 5 | DHIS2 | Open the right form: organisation unit, data set and period. | D1, D2 | `x-dataflow`, `v-d-entry` | `d-entry` | dhis2-p1 | E only |
| 6 | DHIS2 | Enter aggregate values accurately from the register. | D2 | `v-d-entry` | `d-entry` | dhis2-p2 | E + lab (table, not the tool screen) |
| 7 | DHIS2 | Run validation, fix violations from the source and complete on time. | D2 | `v-d-entry` | `d-entry` | dhis2-p3 | E + lab (table, not the tool screen) |
| 8 | DHIS2 | Search before enrolling a person in a tracker program; enrol and record an event. | D4 | `x-tracker`, `v-d-tracker` | `d-tracker` | dhis2-p4 | E only |
| 9 | DHIS2 | Act on program rule warnings and record the action. | D4 | `v-d-tracker` | `d-tracker` | dhis2-p5 | E only |
| 10 | DHIS2 | Work offline in Android Capture, sync, and fix sync errors without losing data. | D4, C3 | `x-offline`, `v-d-android` | `d-android` | dhis2-p6 | E only |
| 11 | DHIS2 | Read a dashboard (lowest, highest, trend, completeness) and propose an action. | D3 | `v-d-dash` | `d-dash` | dhis2-p7 | E only |
| 12 | EMR/EHR | Search for the patient before registering and recognise a match despite spelling differences. | E2 | `x-emr`, `v-e-reg` | `e-reg` | emr-p1 | E + lab (table, not the tool screen) |
| 13 | EMR/EHR | Register a new patient with all mandatory identifiers and route the visit. | E2 | `v-e-reg` | `e-reg` | emr-p2 | E only |
| 14 | EMR/EHR | Record vital signs with correct units. | E3 | `v-e-consult` | `e-consult` | emr-p3 | E only |
| 15 | EMR/EHR | Order a lab test and read the result in the record. | E3 | `v-e-consult` | `e-consult` | emr-p4 | E only |
| 16 | EMR/EHR | Record specific coded diagnoses. | E3 | `v-e-consult` | `e-consult` | emr-p5 | E only |
| 17 | EMR/EHR | Prescribe safely and respond correctly to allergy alerts. | E3 | `v-e-consult` | `e-consult` | emr-p6 | E only |
| 18 | EMR/EHR | Sign and close the visit the same day; protect the record. | E1, E3 | `x-emr`, `v-e-consult` | `e-consult` | emr-p7 | E only |
| 19 | eCHIS | Register a household with consent, location and members (search first). | C2 | `x-echis`, `v-c-household` | `c-household` | echis-p1 | E only |
| 20 | eCHIS | Assess a sick child, recording danger signs exactly as reported. | C2 | `v-c-sickchild` | `c-sickchild` | echis-p2 | E + lab (table, not the tool screen) |
| 21 | eCHIS | Refer urgently when the app shows a danger sign. | C2 | `x-echis`, `v-c-sickchild` | `c-sickchild` | echis-p3 | E + lab (table, not the tool screen) |
| 22 | eCHIS | Use the task list: follow-ups are planned and completed on time. | C2 | `v-c-sickchild`, `v-c-household` | `c-sickchild`, `c-household` | echis-p4 | E only |
| 23 | eCHIS | Sync daily and keep the device ready and secure. | C3, G1 | `x-offline`, `v-lit-phone` | `c-household`, `lit-phone` | echis-p5, echis-p6 | E only |
| 24 | OpenSRP 2 | Sync at the start of the day so registers and due lists are current. | O2 | `x-opensrp`, `v-o-visit` | `o-visit` | opensrp-p1 | E only |
| 25 | OpenSRP 2 | Find the client from the register using the due list and search. | O2 | `v-o-visit` | `o-visit` | opensrp-p2 | E only |
| 26 | OpenSRP 2 | Record services given truthfully, with reasons for services not given. | O2 | `v-o-visit` | `o-visit` | opensrp-p3, opensrp-p4 | E only |
| 27 | OpenSRP 2 | Upload the day's work and confirm nothing is waiting. | O2, O1 | `x-opensrp`, `v-o-visit` | `o-visit` | opensrp-p5 | E only |


### Simulators

| Simulator | Tool · module | Steps | Video length | Critical error it catches |
|---|---|---|---|---|
| `lit-phone` Get your work phone ready for the day | Digital basics · G1 | 6 | 0.8 min | Clearing the health app's storage while records are not synced |
| `lit-phish` Spot phishing and protect your account | Digital basics · G4 | 5 | 0.6 min | Opening the link in a phishing message; Sending a PIN in reply to a scam; Sharing your password with a colleague |
| `d-entry` DHIS2: enter, validate and complete a monthly report | DHIS2 · D2 | 8 | 0.9 min | Completing a report whose values do not match the register |
| `d-tracker` DHIS2 Capture: search, enrol and record an ANC visit | DHIS2 · D4 | 7 | 1.0 min | Completing a visit without acting on a severe-anaemia warning |
| `d-android` DHIS2 Android: sync offline records and fix a sync error | DHIS2 · D4 | 6 | 0.7 min | Deleting local data while records are not synced |
| `d-dash` DHIS2 dashboard: read the data and decide | DHIS2 · D3 | 4 | 0.5 min | — (errors only) |
| `e-reg` EMR registration: search before you create | EMR/EHR · E2 | 6 | 1.0 min | Creating a duplicate record for a patient who already has one |
| `e-consult` EMR consultation: vitals, lab, diagnosis and safe prescribing | EMR/EHR · E3 | 8 | 1.3 min | Overriding a penicillin-allergy alert |
| `c-household` eCHIS: register a household and its members | eCHIS · C2 | 7 | 1.1 min | — (errors only) |
| `c-sickchild` eCHIS: sick child visit with a danger sign | eCHIS · C2 | 7 | 0.9 min | Treating a child with a danger sign at home instead of referring |
| `o-visit` OpenSRP 2: complete a due immunisation visit | OpenSRP 2 · O2 | 6 | 0.8 min | Recording a vaccine that was not given |

### Concept explainers

| Video | Tool | Length |
|---|---|---|
| `x-dataflow` From register to dashboard: how routine health data travels | DHIS2 | 1.0 min |
| `x-tracker` Aggregate or tracker? Counting events or following people | DHIS2 | 0.9 min |
| `x-offline` Working offline and syncing safely | Digital basics | 0.9 min |
| `x-emr` One patient, one record: the EMR visit journey | EMR/EHR | 1.0 min |
| `x-echis` eCHIS: from household visit to referral and supervision | eCHIS | 1.0 min |
| `x-opensrp` OpenSRP 2: registers, due tasks and FHIR | OpenSRP 2 | 0.9 min |
| `x-privacy` Protecting patient data every day | Digital basics | 0.9 min |


## Remaining gaps and limits

- **National configuration.** Simulators are deliberately generic (fictional places, people and data; simplified screens; no logos). Each country's forms, data sets, programme rules and app versions differ. Mitigation: a short local module per country in the library, and the practical sign-off on the real system.
- **Skills checks are formative.** They run in the browser so they work offline; a determined user could fake a result. Certification for independent work therefore rests on the supervisor's observed sign-off, which is server-side, role-scoped and audited.
- **Languages and literacy.** Videos are captioned (EN/FR) without voice-over. Arabic/Hassaniya, Sango and Kirundi versions, and spoken narration for low-literacy users, are the next content priority (the locale framework supports new languages).
- **Clinical content** in the EMR and eCHIS simulators is illustrative (doses come from an order set; iCCM danger signs as commonly taught). National programme experts should review it before rollout.
- **Advanced roles** (data managers, system administrators, implementers) still need hands-on work on real training instances (DHIS2 Play, OpenSRP and EMR demo servers) in addition to the modules and labs.
- **Prerequisites outside training:** a device, an account, connectivity for sync, and a named supervisor with time to observe.

## Pilot evaluation (to test it with real users)

- **Who:** 20–30 frontline workers per pilot country and tool, self-paced, no classroom session.
- **Measure:** (1) quiz scores; (2) skills-check pass rate, first-attempt pass, errors and time (recorded per learner); (3) share signed off within 2 weeks of the track certificate, and checklist items most often missed; (4) on-the-job data quality at 30 and 60 days — DHIS2 completeness, timeliness and validation violations; Android records stuck in sync; EMR duplicate-record rate, share of coded diagnoses and alert overrides; eCHIS referral adherence for danger signs and follow-ups done on time; OpenSRP services recorded vs. given (spot check) and upload delay; (5) helpdesk tickets per user; (6) learner and supervisor feedback.
- **Compare** with a group trained in the usual classroom way, where possible.
- **Success:** at least 80% pass every skills check of their track; at least 80% signed off within 2 weeks; data-quality indicators no worse than the comparison group. If a tool misses these, add targeted short blended sessions for that tool and re-test.

## Reproduce the checks

```bash
node scripts/build-content.js        # rejects any critical task without E/D/P/A/V
node --test "test/*.test.js"         # includes test/readiness.test.js
NODE_PATH=$(npm root -g) node test/ui/flows.mjs http://127.0.0.1:8099/   # browser run (python3 -m http.server 8099 in public/)
NODE_PATH=$(npm root -g) node scripts/render-videos.mjs                  # re-render the MP4 videos
```

## Sources

- WHO (2019). *Recommendations on digital interventions for health system strengthening* — digital provision of training to health workers is recommended to complement, not replace, traditional methods. https://www.who.int/publications/i/item/9789241550505 (summary: https://pmc.ncbi.nlm.nih.gov/articles/PMC6952850)
- WHO (2018). *Guideline on health policy and system support to optimize community health worker programmes* — recommendations cover CHW selection, pre-service education and certification. https://www.who.int/publications/i/item/who-guideline-on-health-policy-and-system-support-to-optimize-community-health-worker-programmes
