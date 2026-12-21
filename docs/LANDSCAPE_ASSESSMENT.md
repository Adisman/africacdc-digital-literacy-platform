# Landscape assessment: global capacity-building platforms for health information systems

*Desk review, December 2026 · prepared to design the training tracks for the Mauritania · Central African Republic · Burundi cohort (DHIS2, EMR/EHR, eCHIS, OpenSRP and digital literacy).*

## 1. Purpose and method

**Question.** What do existing self-paced and official training offers already provide for health workers and implementers who use DHIS2, EMR/EHR systems, community health information systems (eCHIS) and OpenSRP? Where are the gaps for francophone Member States with weak connectivity? How should this platform fill those gaps instead of duplicating good resources?

**Method.** A desk review of each platform's official website, documentation and course catalogue. We did not run user interviews, create accounts on every platform or test courses end to end. Findings should be validated with Ministry of Health focal points, HISP groups and implementing partners in each country.

## 2. What exists today

| Offer (owner) | What it teaches | Format and cost | Languages | Hands-on practice | Certification | Fit for the MR / CAR / BI cohort |
|---|---|---|---|---|---|---|
| **DHIS2 Online Academy** and **DHIS2 Academy** (HISP Centre, University of Oslo, and the HISP network) | DHIS2 Fundamentals: Introduction to DHIS2 (~3 h), Aggregate Data Capture & Validation (~5 h), Aggregate Data Analysis (~6 h), Event Data Capture & Analysis. Tracker, configuration, Android and data-use topics run mainly as live academies | Self-paced courses are free. Live in-person or online academies charge fees that vary with local costs | Fundamentals series translated into French and Spanish. Some live academies are francophone, run with HISP West & Central Africa | Public demo servers (play.dhis2.org, shared admin/district login). Course demos were recorded on older versions (Aggregate Data Analysis used 2.36) | Academy certificates | **Strong for DHIS2 basics; keep using it.** Advanced Tracker and configuration skills depend on live academies with limited seats. No link to EMR, eCHIS or national workflows |
| **OpenMRS academies and O3 courses** (OpenMRS community) | Fundamentals, implementer and developer tracks; O3 form-building course | Academies are designed mainly as face-to-face events with some distance materials. A virtual O3 form-building course with certificate exists (English) | Mostly English | Public O3 demo (o3.openmrs.org); Bahmni demo environments | For some courses | Useful for implementers. Little for clinicians' day-to-day EMR use, and limited French |
| **Community Health Toolkit (CHT) documentation and training resources** (Medic) | How to plan and run CHT user training (hardware, app training, ToT), in-app Training Cards, keeping training and production data apart; developer tutorials | Free documentation and guides | Mainly English | Demo app available on request; local developer setup | None | Excellent implementation guidance. Not a learner pathway for CHWs, supervisors or MoH managers |
| **OpenSRP documentation** (OpenSRP project / Ona) | OpenSRP 2 (FHIR Core) architecture and configuration; the older wiki is no longer maintained | Free documentation and source code on GitHub | English | Build from source; project-specific APKs | None | Technical implementers only. No structured course or French content |
| **WHO Academy** (launched December 2024) | Broad health workforce learning, including **Digital Health: Planning National Systems** (about 12 h self-paced plus 12 live sessions, with a francophone cohort for the AFRO and EMRO regions) | Free; learning platform plus cohort programmes | Multilingual | Limited simulation for information systems | Yes | Strong for planners and leaders. Does not teach hands-on DHIS2, EMR or eCHIS operations |
| **OpenWHO** (WHO) | Hundreds of self-paced public health courses, low-bandwidth friendly | Free | Many languages (OpenWHO has reported 79 courses in French) | No system practice | Record of Achievement | Good for public health topics, but not information-systems operations |
| **Africa CDC Learning Management System** (Institute for Workforce Development) | Public health workforce e-learning (for example the Transforming Public Health Surveillance course on Canvas) | Free for the workforce | English/French varies | — | Varies | The natural home for continental reporting. No information-systems operations content identified |
| Others reviewed: Amref **Jibu** (35+ courses, micro-courses), **HarvardX / Last Mile Health** “Strengthening CHW Programs” (6 weeks; paid certificate), **UNICEF Agora** (short DHIS2 nutrition-in-emergencies module), **MSF Tembo** (DHIS2 data collection for MSF staff) | Health topics, CHW programme leadership, organisation-specific DHIS2 use | Mixed | Mixed | — | Mixed | Complementary; none covers the full HMIS–EMR–community chain |

## 3. Gaps found

1. **Training is siloed by product.** Each community trains on its own tool. No offer teaches how DHIS2, the EMR, the eCHIS and OpenSRP fit together, even though countries need them to exchange data (EMR → DHIS2 reporting, eCHIS referrals, registries, FHIR).
2. **French coverage is partial; advanced content is English-only or live-only.** DHIS2 Fundamentals exist in French, but Tracker, configuration, OpenMRS, CHT and OpenSRP learning is mostly English, or depends on scarce live academy seats.
3. **Hands-on practice needs internet and shared public servers.** Public demos reset regularly and share credentials (the DHIS2 community reports cases where someone changed the shared admin password). Learners in low-connectivity districts cannot practise, and the risk of typing real patient data into a public server is real.
4. **Courses lag software versions.** For example, the DHIS2 Aggregate Data Analysis course was recorded on version 2.36, while countries now run v41–v43 and the Capture app has replaced Tracker Capture (from v42).
5. **Digital competency frameworks are fragmented.** WHO's own workshops on a global digital health competency framework note that existing frameworks are often fragmented or narrowly focused on specific professional groups. There is no common ladder from basic digital literacy to system administration.
6. **Little Ministry ownership of learner data.** Vendor academies issue their own certificates, so Ministries cannot see completion by district, cadre, sex or facility type, or link training to CEU and licensure.
7. **Blended learning works but is rarely packaged.** WHO's digital health course combines about 12 hours of self-paced learning with 12 live sessions and a country project. Countries need ready-made workshop agendas, job aids and practicum checklists to reproduce this locally.

## 4. How this platform responds

| Gap | Design response in this release |
|---|---|
| Siloed training | **Five linked tracks** (Digital literacy, DHIS2, EMR/EHR, eCHIS, OpenSRP), 26 modules from basic to advanced, with interoperability lessons in each (EMR → DHIS2, eCHIS → DHIS2, OpenSRP analytics → DHIS2, OpenHIE registries) and **six role-based paths** across tracks |
| French and advanced content | Every lesson, quiz item, lab and job aid in **English and French**, including advanced modules (Maintenance app configuration, Web API, FHIR, FHIRPath, PlanDefinition, deployment). The interface supports right-to-left text for a future Arabic version (Mauritania) |
| Practice without connectivity | Five **offline practice labs**: DHIS2 data entry with validation rules, EMR search-before-create, eCHIS sick-child visit, FHIR resource reading, and spreadsheet indicators. Each track also lists official sandboxes, with safety notes |
| Version lag | Content written against current releases (DHIS2 v42+, Android Capture 3.x, OpenMRS O3, OpenSRP 2 FHIR Core), with "check your national version" prompts. Content goes through the platform's review workflow so it can be updated quickly |
| Fragmented competencies | Five tiers per track (basic → intermediate → advanced) on top of the 21-module core digital literacy curriculum, mapped to roles (clerk, district officer, clinician, community supervisor, implementer, manager) |
| Ministry ownership | Member State tenants, cohorts, bulk user import, dashboards by sex, age, profession and facility type (with small-cell suppression), a **per-track funnel**, CEU ledger and **QR-verifiable track certificates** |
| Blended delivery | Each track has a **5-day workshop agenda**, printable job aids and a programme page with the six phases of the cohort (see [TRAINING_PLAN.md](TRAINING_PLAN.md)) |

## 5. Use the global resources, do not replace them

- **DHIS2**: encourage learners to also take the free DHIS2 Online Academy Fundamentals courses (with certificates) after modules D1–D3, and nominate advanced staff to HISP West & Central Africa live academies after D4–D6.
- **EMR**: implementers should follow the OpenMRS implementer track and practise on the O3 or Bahmni demos.
- **eCHIS**: programme teams should use the CHT training guidance (ToT, training apps, training cards) and the DHIS2 community health package documentation.
- **OpenSRP**: implementers should read the FHIR Core docs and code, and join the community channels.
- **Leadership**: national planners should join the WHO Academy *Digital Health: Planning National Systems* francophone cohort.

Each track page in the platform links to these resources.

## 6. Limitations and next steps

- Desk review only; validate with users in each country, especially CHWs and district officers.
- **Subject-matter review** of all tracks by HISP, OpenMRS, CHT/OpenSRP experts and clinicians, and **native-speaker French review**, before the first cohort.
- **Arabic** translation of the literacy and DHIS2 tracks for Mauritania; glossaries in **Sango** and **Kirundi** for community modules.
- Short **video demonstrations** for key steps (for example recorded on each country's training instance), kept small for low bandwidth.
- Connect each country's **DHIS2 training instance** to the workshop agendas, and consider LTI/xAPI links to the Africa CDC LMS.
- Pilot with one cohort per country, then measure learning gains, practicum completion and dashboard use (see the training plan).

## 7. Sources

- DHIS2 Academy course catalogue and schedule: https://dhis2.org/academy/schedule · DHIS2 Online Academy: https://academy.dhis2.org/ · Academy impact (Fundamentals in French and Spanish): https://dhis2.org/academy/impact/
- DHIS2 Aggregate Data Analysis Fundamentals (demos on 2.36): https://docs.dhis2.org/en/topics/training-docs/fundamentals-courses/aggregate-data-analysis-fundamentals.html
- DHIS2 v42 overview and community notes on Capture app replacing Tracker Capture: https://dhis2.org/releases/version-42/ · https://community.dhis2.org/c/implementation/app-transition-platform-adaptations/90
- DHIS2 Play demo servers: https://play.dhis2.org · community report on shared credentials: https://community.dhis2.org/t/someone-on-play-instances-changed-the-admin-district-credentials/60174
- HISP West & Central Africa: https://dhis2.org/hisp-wca-interview-2024/
- OpenMRS academies: https://openmrs.atlassian.net/wiki/spaces/RES/pages/26258567/OpenMRS+Academies · O3 links (demo): https://openmrs.atlassian.net/wiki/x/d-SbAQ
- Bahmni online demo: https://bahmni.atlassian.net/wiki/spaces/BAH/pages/61997323
- CHT training resources: https://docs.communityhealthtoolkit.org/building/training/
- OpenSRP FHIR Core: https://github.com/opensrp/fhircore · OpenSRP wiki notice: https://smartregister.atlassian.net/wiki/x/CwBl
- WHO Academy learning strategy: https://www.who.int/about/who-academy/learning-strategy · Digital Health: Planning National Systems: https://www.who.int/initiatives/gidh/digital-health--planning-national-systems · Blended digital health course (March 2026): https://www.who.int/news/item/24-03-2026-strengthening-digital-health-capacities-through-blended-learning · Francophone AFRO/EMRO cohort: https://www.who.int/news-room/events/detail/2025/09/30/default-calendar/planning-for-tomorrow-s-digital-health-strategic-training-for-francophone-countries-in-the-who-african-and-eastern-mediterranean-regions
- OpenWHO: https://openwho.org/courses?locale=en · French courses: https://openwho.org/news
- WHO digital health competency framework workshops: https://www.who.int/news-room/events/detail/2025/03/03/default-calendar/invitation-to-participate-in-virtual-workshops-on-the-global-digital-health-competency-framework · Competency frameworks landscape analysis: https://www.who.int/publications/i/item/9789240119765
- Africa CDC e-learning: https://etd.library.emory.edu/concern/etds/br86b4818 · https://www.ecdc.europa.eu/en/news-events/e-learning-africa-2024-advances-digital-workforce-development
- Amref Jibu: https://icd.amref.org/?p=8745 · HarvardX CHW course: https://www.harvardonline.harvard.edu/course/strengthening-community-health-worker-programs · UNICEF Agora DHIS2 module: https://agora.unicef.org/course/info.php?id=36162
- Country context: Mauritania SNIS and DHIS2 (https://beta.mr/files/appls/6734.pdf; https://www.afro.who.int/node/19820; https://www.wvi.org/publications/2020-digital-health-factsheet-mauritania) · CAR (https://files.aho.afro.who.int/afahobckpcontainer/production/files/Rapport_DQR_2019_VF.pdf; https://media.path.org/documents/Country_brief_CENTRAL_AFRICAN_REPUBLIC_1.pdf) · Burundi (https://medrxiv.org/content/10.1101/2024.01.03.24300804v1.full; https://www.unicef.org/burundi/stories/single-register-decrease-workload-community-health-workers; https://www.unicef.org/burundi/stories/strengthening-community-health-information-system-contributes-reduction-child-mortality)
