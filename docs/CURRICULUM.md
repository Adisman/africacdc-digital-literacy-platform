# Starter curriculum

21 modules · 65 lessons · 150 quiz items · 30 CEU · English and French. Every module has lessons, one interactive activity, a quiz (7–9 items) and a printable job aid. Passing all 21 unlocks the 40-question final exam (3.5 CEU, accredited certificate). Completing a level issues a Member-State certificate.

## Level 1 · Foundations

Everyday digital skills for every health worker.

| # | Module | Minutes | CEU |
|---|---|---|---|
| 1 | Introduction to Digital Health / Introduction à la santé numérique | 45 | 1 |
| 2 | Basic Computer Skills / Compétences informatiques de base | 60 | 1 |
| 3 | Internet and Connectivity / Internet et connectivité | 45 | 1 |
| 4 | Mobile Devices / Appareils mobiles | 45 | 1 |
| 5 | Email and Communication / Courriel et communication | 45 | 1 |
| 6 | Microsoft Office Essentials / Notions essentielles de Microsoft Office | 60 | 1 |
| 7 | Cloud Storage / Stockage dans le cloud | 30 | 0.75 |

## Level 2 · Safe & Responsible Use

Protect people, data and systems.

| # | Module | Minutes | CEU |
|---|---|---|---|
| 8 | Cybersecurity / Cybersécurité | 90 | 1.5 |
| 9 | Password Management / Gestion des mots de passe | 45 | 0.75 |
| 10 | Data Privacy / Confidentialité des données | 60 | 1 |
| 11 | Digital Ethics / Éthique numérique | 45 | 1 |

## Level 3 · Health Information Systems

EMR, DHIS2, REDCap, data quality and reporting.

| # | Module | Minutes | CEU |
|---|---|---|---|
| 12 | Electronic Medical Records / Dossiers médicaux électroniques | 120 | 2 |
| 13 | DHIS2 Basics / Notions de base de DHIS2 | 120 | 2 |
| 14 | REDCap Basics / Notions de base de REDCap | 90 | 1.5 |
| 15 | Data Quality / Qualité des données | 90 | 1.5 |
| 16 | Digital Reporting / Rapportage numérique | 90 | 1.5 |

## Level 4 · Advanced & Emerging

AI, telemedicine, standards and problem solving.

| # | Module | Minutes | CEU |
|---|---|---|---|
| 17 | AI Fundamentals for Health Workers / Fondamentaux de l’IA pour les agents de santé | 90 | 1.5 |
| 18 | Responsible AI / IA responsable | 90 | 1.5 |
| 19 | Telemedicine / Télémédecine | 90 | 1.5 |
| 20 | Digital Health Standards / Normes de santé numérique | 90 | 1.5 |
| 21 | Troubleshooting Common Issues / Dépannage des problèmes courants | 60 | 1 |

Content source lives in `content/` (plain JavaScript data, bilingual). Edit it and run `node scripts/build-content.js`, which validates EN/FR parity, quiz structure and the CEU total before writing `public/data/`.

> **Review note:** content was authored for this release and must be reviewed by Africa CDC subject-matter experts and native French speakers before use with learners. Modules on DHIS2 and REDCap teach concepts and workflows only; the platform has no integration with those systems (out of ToR scope).

# Training tracks (basic → advanced)

5 tracks · 26 modules · 104 lessons · 208 quiz items · 5 offline practice labs · 57.5 CEU · English and French.

Prepared for the Mauritania · Central African Republic · Burundi capacity-building cohort (DHIS2, EMR/EHR, eCHIS and OpenSRP). Each module has 4 detailed lessons with numbered step-by-step guides, key points, one interactive activity, a quiz of 8 items with explanations and a printable job aid. Five modules also include a **practice lab**: an offline simulator with a source document, an entry form, DHIS2-style validation rules and an answer check.

How tracks relate to the core curriculum:

- Track modules are separate courses. They do **not** count towards the 21-module core path, the final exam pool, level certificates or the 30-CEU core total.
- Passing every module of a track issues a **track certificate** (Member-State type, QR-verifiable) worth the sum of the track's CEUs.
- Each track page lists official practice environments and resources, and a suggested 5-day hands-on workshop agenda.

## 💻 Digital literacy for health workers / Littératie numérique pour les agents de santé

Practical, step-by-step skills every health worker needs before using health information systems: devices, internet and email, spreadsheets, cyber hygiene and troubleshooting.

**Audience:** All health workers, data clerks, CHW supervisors and managers

| Code | Tier | Module | Minutes | CEU | Lab |
|---|---|---|---|---|---|
| G1 | Basic | Using computers and smartphones with confidence / Utiliser ordinateurs et smartphones avec assurance | 90 | 1.5 |  |
| G2 | Basic | Internet, email, cloud and online meetings / Internet, e-mail, cloud et réunions en ligne | 90 | 1.5 |  |
| G3 | Intermediate | Spreadsheets for health data / Les tableurs pour les données de santé | 150 | 2.5 | 🧪 |
| G4 | Intermediate | Cyber hygiene and data protection in practice / Hygiène numérique et protection des données en pratique | 120 | 2 |  |
| G5 | Advanced | Troubleshooting and supporting colleagues / Dépannage et appui aux collègues | 120 | 2 |  |

Lessons: **G1** Step by step: getting started on a computer · Keyboard skills and shortcuts · Step by step: files and folders · Step by step: smartphone essentials (Android); **G2** Browsing and searching well · Step by step: a professional email · Cloud storage and sharing safely · Step by step: online meetings and training; **G3** Organise data so it can be analysed · Step by step: formulas for health indicators · Step by step: sort, filter, pivot tables and charts · Working with DHIS2 exports and checking quality; **G4** Step by step: passwords and two-factor authentication · Recognising phishing and social engineering · Protecting devices and backups · Data protection principles in everyday health work; **G5** A structured troubleshooting method · Step by step: common problems and quick fixes · Power and connectivity resilience · Being a digital champion and first-level support.

Official resources: [OpenWHO](https://openwho.org/courses?locale=en) · [WHO Academy — Digital Health: Planning National Systems](https://www.who.int/initiatives/gidh/digital-health--planning-national-systems) · [WHO Classification of digital interventions, services and applications in health (2023)](https://www.who.int/publications-detail-redirect/9789240081949) · [WHO — Competency frameworks and standards for digital health](https://www.who.int/publications/i/item/9789240119765)

## 📊 DHIS2: from data entry to national administration / DHIS2 : de la saisie à l’administration nationale

Six modules from first login to running a national instance: data entry and validation, analytics and dashboards, Tracker and Android, configuration, data quality, integration and operations.

**Audience:** Data clerks, HMIS officers, district and national data managers, DHIS2 administrators

| Code | Tier | Module | Minutes | CEU | Lab |
|---|---|---|---|---|---|
| D1 | Basic | DHIS2 foundations: concepts and navigation / Fondations de DHIS2 : concepts et navigation | 90 | 1.5 |  |
| D2 | Basic | Data entry, validation and completeness / Saisie, validation et complétude des données | 120 | 2 | 🧪 |
| D3 | Intermediate | Analytics: charts, pivot tables, maps and dashboards / Analyse : graphiques, tableaux croisés, cartes et tableaux de bord | 150 | 2.5 |  |
| D4 | Intermediate | Tracker and the Capture app: following individuals / Tracker et l’application Capture : suivre les individus | 150 | 2.5 |  |
| D5 | Advanced | Configuring DHIS2 with the Maintenance app / Configurer DHIS2 avec l’application Maintenance | 180 | 3 |  |
| D6 | Advanced | Data quality, integration and running a DHIS2 instance / Qualité des données, intégration et exploitation d’une instance DHIS2 | 180 | 3 |  |

Lessons: **D1** What DHIS2 is and what it is for · The data model: what, where, when, how, value · Step by step: logging in and finding your way · Good habits from day one; **D2** Step by step: entering a monthly report · Validation rules and outlier warnings · Completeness, timeliness and approval · Step by step: importing data from a file; **D3** Choosing what to analyse · Step by step: a trend chart in the Data Visualizer · Pivot tables, line lists and maps · Dashboards and the monthly data review; **D4** Tracker concepts in plain words · Step by step: search, register and enrol in the Capture app · Working lists, follow-up and tracker analysis · Step by step: the Android Capture app and offline work; **D5** Before you click: design principles · Step by step: organisation units, data elements and categories · Step by step: data sets, indicators and validation rules · Users, roles, groups and sharing; **D6** A monthly data quality routine · Analytics tables, scheduled jobs and performance · Interoperability and the Web API · Running a secure and reliable national instance.

Official resources: [DHIS2 Online Academy](https://academy.dhis2.org/) · [DHIS2 Academy schedule (incl. francophone live academies)](https://dhis2.org/academy/schedule) · [DHIS2 Play demo servers](https://play.dhis2.org) · [DHIS2 documentation](https://docs.dhis2.org/) · [DHIS2 Health Data Toolkit (WHO-aligned metadata packages)](https://dhis2.org/who-dq/) · [DHIS2 Community of Practice](https://community.dhis2.org)

## 🩺 EMR/EHR: electronic records for safer care / DME/DSE : des dossiers électroniques pour des soins plus sûrs

From navigating an EMR and managing patient identity to clinical documentation, standards and interoperability, and implementing an EMR in primary care.

**Audience:** Clinicians, nurses, records officers, EMR super-users and implementers

| Code | Tier | Module | Minutes | CEU | Lab |
|---|---|---|---|---|---|
| E1 | Basic | EMR and EHR fundamentals / Fondamentaux des DME et DSE | 90 | 1.5 |  |
| E2 | Basic | Patient registration and identity management / Enregistrement des patients et gestion de l’identité | 120 | 2 | 🧪 |
| E3 | Intermediate | Clinical documentation, orders, results and prescribing / Documentation clinique, demandes, résultats et prescription | 150 | 2.5 |  |
| E4 | Advanced | Standards and interoperability: from the EMR to national systems / Normes et interopérabilité : du DME aux systèmes nationaux | 150 | 2.5 |  |
| E5 | Advanced | Implementing and sustaining an EMR / Mettre en œuvre et pérenniser un DME | 180 | 3 |  |

Lessons: **E1** EMR, EHR, PHR and HMIS: who does what · What an EMR does at the point of care · Step by step: a first tour of an EMR · The EMR is a legal record: your responsibilities; **E2** Why identity is the foundation · Step by step: search before you create · Step by step: registering a new patient well · Managing duplicates and corrections; **E3** Structured clinical documentation · Step by step: laboratory orders and results · Step by step: prescribing and dispensing safely · Decision support, referrals and continuity of care; **E4** Interoperability in layers · Terminologies and code systems · HL7 FHIR for EMR teams · OpenHIE and EMR-to-DHIS2 reporting, step by step; **E5** Readiness and planning · Configure, migrate and test · Go-live, training and change management · Operate, protect and improve.

Official resources: [OpenMRS O3 live demo](https://o3.openmrs.org) · [OpenMRS Knowledge & Professional Development Center](https://openmrs.atlassian.net/wiki/spaces/RES/pages/26277446/OpenMRS+Knowledge+Professional+Development+Center) · [Bahmni online demo](https://bahmni.atlassian.net/wiki/spaces/BAH/pages/61997323) · [WHO SMART Guidelines](https://smart.who.int/) · [WHO ICD-11](https://icd.who.int) · [HL7 FHIR R4 specification](https://hl7.org/fhir/R4/)

## 🏘️ eCHIS: community health information systems / eCHIS : systèmes d’information sanitaire communautaires

How CHWs and supervisors use digital community systems: registration, guided visits and iCCM, referrals, offline sync, supervision and data use, and national scale-up.

**Audience:** CHWs, CHW supervisors, health centre staff, community health programme managers

| Code | Tier | Module | Minutes | CEU | Lab |
|---|---|---|---|---|---|
| C1 | Basic | Community health information systems and eCHIS / Systèmes d’information sanitaire communautaires et eCHIS | 90 | 1.5 |  |
| C2 | Basic | CHW workflows in an eCHIS app / Flux de travail de l’ASC dans une application eCHIS | 120 | 2 | 🧪 |
| C3 | Intermediate | Working offline: devices, synchronisation and troubleshooting / Travailler hors ligne : appareils, synchronisation et dépannage | 90 | 1.5 |  |
| C4 | Intermediate | Supervision, performance and data use / Supervision, performance et utilisation des données | 120 | 2 |  |
| C5 | Advanced | Planning, scaling and governing an eCHIS / Planifier, étendre et gouverner un eCHIS | 180 | 3 |  |

Lessons: **C1** Community health work and its information · What an eCHIS does · National examples and platforms · Principles for a good eCHIS; **C2** Step by step: registering a household · Step by step: a guided home visit · Step by step: assessing a sick child (iCCM) · Referrals, follow-up tasks and community events; **C3** How offline work and synchronisation work · Step by step: the daily sync routine and fixing failures · Device care and security · Training data, updates and asking for help; **C4** What supervisors see: dashboards and targets · Step by step: a monthly supervision using eCHIS data · Data quality in the community · From eCHIS to HMIS and decisions; **C5** National foundations before technology · Step by step: choosing a platform · Interoperability and data governance · Rollout, support and sustainability.

Official resources: [Community Health Toolkit — training resources](https://docs.communityhealthtoolkit.org/building/training/) · [DHIS2 Community Health Information System package](https://docs.dhis2.org/en/implement/health/chis-community-health-information-system/design/chis-general-design.html) · [Ethiopia’s eCHIS: a tool to achieve UHC (Gavi, 2024)](https://gavi.org/news/document-library/ethiopias-electronic-community-health-information-system-tool-achieve-uhc) · [Kenya’s eCHIS (Exemplars in Global Health)](https://www.exemplars.health/stories/kenyas-echis) · [Strengthening Community Health Worker Programs (HarvardX)](https://www.harvardonline.harvard.edu/course/strengthening-community-health-worker-programs)

## 📱 OpenSRP 2: FHIR-native frontline care / OpenSRP 2 : soins de première ligne natifs FHIR

From using the app in the field to FHIR essentials, configuration with WHO SMART Guidelines content, and deploying and operating the platform with DHIS2 reporting.

**Audience:** Health workers and supervisors (o1–o2); implementers, configuration authors and system administrators (o3–o5)

| Code | Tier | Module | Minutes | CEU | Lab |
|---|---|---|---|---|---|
| O1 | Basic | OpenSRP 2 overview and architecture / Présentation et architecture d’OpenSRP 2 | 90 | 1.5 |  |
| O2 | Basic | Using OpenSRP 2 in the field / Utiliser OpenSRP 2 sur le terrain | 120 | 2 |  |
| O3 | Intermediate | FHIR essentials for OpenSRP implementers / L’essentiel de FHIR pour les implémenteurs OpenSRP | 150 | 2.5 | 🧪 |
| O4 | Advanced | Configuring OpenSRP 2 workflows / Configurer les flux de travail d’OpenSRP 2 | 180 | 3 |  |
| O5 | Advanced | Deploying and operating OpenSRP 2 / Déployer et exploiter OpenSRP 2 | 180 | 3 |  |

Lessons: **O1** What OpenSRP is · The components of an OpenSRP 2 deployment · Why a FHIR-native design matters · Who does what in an OpenSRP programme; **O2** Step by step: first login and synchronisation · Registers, profiles and tasks · Step by step: completing a visit form · Sync, offline work and good practice; **O3** Resources and references · Step by step: REST searches on a test server · Questionnaires, responses and extraction · FHIRPath basics; **O4** Configuration as FHIR resources · Designing registers and profiles · Care plans and tasks from WHO SMART Guidelines · Step by step: a controlled configuration change; **O5** The server stack and environments · Step by step: users, locations and care teams · Analytics and reporting to DHIS2 · Operations, security and support.

Official resources: [OpenSRP FHIR Core (source code and docs)](https://github.com/opensrp/fhircore) · [OpenSRP documentation](https://docs.opensrp.io) · [fhir-web (OpenSRP Web)](https://github.com/onaio/fhir-web) · [Android FHIR SDK (Open Health Stack)](https://developers.google.com/open-health-stack/android-fhir) · [WHO SMART Guidelines](https://smart.who.int/) · [HL7 FHIR R4 specification](https://hl7.org/fhir/R4/)

## Videos, simulators and skills checks per module

Frontline modules carry short animated videos (*watch*), a guided simulator (*practise*) and a scored skills check; the course player shows them between the lessons and the quiz: intro → lessons → watch → practise → activity → lab → skills check → quiz. Passing every skills check of a track is required for its certificate. Critical day-one tasks and their coverage are listed in [READINESS_AUDIT.md](READINESS_AUDIT.md).

| Module | Videos | Simulators (practice + skills check) |
|---|---|---|
| G1 | v-lit-phone, x-offline | lit-phone |
| G4 | x-privacy, v-lit-phish | lit-phish |
| D1 | x-dataflow | — |
| D2 | v-d-entry | d-entry |
| D3 | v-d-dash | d-dash |
| D4 | x-tracker, v-d-tracker, v-d-android | d-tracker, d-android |
| E1 | x-emr | — |
| E2 | v-e-reg | e-reg |
| E3 | v-e-consult | e-consult |
| C1 | x-echis | — |
| C2 | v-c-household, v-c-sickchild | c-household, c-sickchild |
| C3 | x-offline | — |
| O1 | x-opensrp | — |
| O2 | v-o-visit | o-visit |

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

## Role-based learning paths

| Path | Modules |
|---|---|
| 🧾 Facility data clerk / HMIS focal point | G1, G2, G3, D1, D2, D3, M15 |
| 🗺️ District HMIS officer / data manager | G3, D1, D2, D3, D4, D6, C4, E4 |
| 🩺 Clinician, nurse or midwife using an EMR | G1, G4, E1, E2, E3, M10 |
| 🏘️ CHW supervisor / community health focal point | G1, C1, C2, C3, C4, O2 |
| 🛠️ Implementer / system administrator | G5, D5, D6, E4, E5, C5, O1, O3, O4, O5 |
| 🎯 Programme manager / decision-maker | G4, D3, C1, C5, E5, O1, M20 |

Paths mix track modules with core modules (for example M15 Data Quality, M10 Data Privacy, M20 Digital Health Standards).

## Content review before each cohort

The track content was written from official documentation current in December 2026 (for example DHIS2 v42+, where the Capture app replaces Tracker Capture). Before each cohort, subject-matter experts should check it against the versions each country actually runs, national protocols (iCCM thresholds, referral rules), the national data protection law, and native-speaker French. Clinical steps always defer to the national protocol.
