# Branding

The interface follows the *Africa CDC Communication Style Guide* of the Directorate of Information and Communication of the African Union Commission (ICD). This page says which rules were applied, where the files are, and what ICD should still confirm.

## 1. Rules of the guide and how the platform follows them

| Rule | Page | In the platform |
|---|---|---|
| Primary colours: AU Corporate Green `#1A5632`, AU Green `#348F41`, AU Red `#9F2241`, AU Gold `#B4A269`, white. Text in grey `#53575A` | 7, 21 | Defined once at the top of `public/css/app.css`. Green carries the page, gold the menu bar, red the headings and the main button |
| Arial for all text on the web | 21, 22 | Arial everywhere. Amharic uses the font of the device, because Arial has no Ethiopic letters |
| Logo in the language of the text, at least 100 pixels wide, never distorted, with free space around it | 10, 13, 15 | Top left on white, vector artwork in English, French, Portuguese and Arabic. Amharic has no official version and shows the English one |
| Logo and tagline always together; the tagline stands on the right and is never typed again | 14, 18, 19 | Official artwork of the tagline, top right. On screens below 1,080 pixels it stands at the foot of the page, on the right |
| Sign-off "An entity of the African Union", bottom left | 11 | Foot of every page |
| Seal only where the space is small | 12 | Icon of the app and of the browser tab |
| Three-colour bar and gradient backgrounds | 28, 29 | Green background on the first page and on course headers; the bar as a fine line |
| Entity website: gold line at the top, white header, gold menu bar with the active item in green, red headings with a short line | 63 | Page frame of all public and internal pages |

The design has no rounded cards and no shadows. Every pair of text and background reaches the contrast of WCAG AA. White text on gold would only reach 2.5 : 1, so text on gold is dark (6.7 : 1).

## 2. What ICD should confirm

According to the guide, the logo on a material stands for the endorsement of its contents by the African Union. Before the platform is used outside the project team, please ask ICD (DIC@africa-union.org) for:

1. **Approval** of the platform and its address.
2. **The original files** of logo, tagline, sign-off, seal and backgrounds. The files in `public/brand/` were taken from the PDF of the guide.
3. **The web template.** The guide asks entities not to build their own website but to use the template of ICD. This platform is a learning application, not a website of the entity. It follows the look of the template. ICD decides whether that is enough.
4. **Photographs.** The platform contains none: the photos in the guide are licensed and may not be copied. Approved photos can be added later.

The Agenda 2063 background is not used, because the guide keeps it for communication about Agenda 2063.

## 3. Where to change something

| To change | File |
|---|---|
| Logo, tagline, sign-off, seal, backgrounds | `public/brand/`, same names. Sizes in `public/js/brand.js` |
| Logos of the tools, their websites, symbols of courses without a tool | `public/brand/tools/` and `public/js/marks.js` |
| Colours, buttons, tables, forms | `public/css/app.css` |
| Header, menu bar, side menu, foot, first page | `public/css/site.css` |
| Academy, course and lesson pages | `public/css/academy.css` |
| Imitated systems and video stage. They keep the look of the original systems on purpose | `public/css/sims.css` |
| Printing and certificates | `public/css/print.css` |
| Icons: 136 line icons of the Carbon set | `scripts/build-icons.mjs`, then `public/js/icon-set.js` |
| App icons 192 and 512 pixels | `public/icons/` |
| Slogan and texts of the first page | keys `land.*` in `public/locales/*.json` |

Nothing else is needed after a change: every published version gets a folder of its own (`server/version-folder.js`), so all devices load the new files at once.

## 4. First page

- Every tool has its own line, eight in all. The official logo stands still at the start of the line. All courses of the tool float out from there, from left to right, in Arabic from right to left. The course in the middle of the line is highlighted. The lines are made from the catalogue: a new published course appears by itself.
- All eight lines fit on the first screen of a laptop (from 1,024 × 768 and 1,366 × 625 pixels).
- A line waits under the pointer and can be pushed by hand. A button stops all lines. On devices with the setting "less motion", the lines wait until the visitor starts them.
- Below the lines, a button opens the list of all courses, and a live search finds one by its title. Nothing depends on the movement.
- The page names roles and no countries.
- The list of roles is `DEMO_ROLES` in `public/js/app.js`: health worker, data / HMIS officer, trainer or facilitator, facility administrator, instructional designer, course manager, academy administrator, national administrator, Africa CDC administrator. On a real server this list does not exist; people sign in with their account.
- The first page is kept light for slow connections. It loads its own program files and the catalogue; simulators, videos, labs and lessons follow in the background. The list of files at the top of `public/index.html` is checked by `test/start.test.js`.

## 5. Logos of the tools

Every course shows the official logo of the tool that it teaches: on the first page, in the catalogue, on the pages of academies, courses, frontline tracks and tools, and beside the progress of the learner. Eleven courses teach no single tool (digital literacy, advanced digital health). They show a symbol of their subject, and so do the frontline tracks on EMR and eCHIS in general.

| Tool | File from | Rule of the owner | In the platform |
|---|---|---|---|
| DHIS2 | [dhis2/dhis2-identity](https://github.com/dhis2/dhis2-identity), `web/Logo/Default/dhis2-logo-rgb-positive.svg` | Use the official file in full colour on a light ground, change nothing, add no effects, leave free space | Unaltered vector file on white |
| OpenMRS | [openmrs/openmrs-esm-core](https://github.com/openmrs/openmrs-esm-core), `packages/framework/esm-styleguide/logo/openmrs_logo.png` | [Trademark policy](https://openmrs.atlassian.net/wiki/spaces/Archives/pages/26312438/OpenMRS+Trademark+Policy): on another website without asking only as a link to openmrs.org, and in slides only to refer to OpenMRS itself. [Logo policy](https://openmrs.atlassian.net/wiki/x/E66QAQ): at most 25% of the size of the own main logo, not altered. Other uses need approval in writing | A link to openmrs.org, below 25% of the area of the Africa CDC logo in every language and on every screen |
| Bahmni | [Bahmni/openmrs-module-bahmniapps](https://github.com/Bahmni/openmrs-module-bahmniapps), `ui/app/images/bahmniLogoFull.png` | The marks belong to OpenMRS, and [similar rules](https://digitalpublicgoods.net/registry/bahmni.html) apply | The same, link to bahmni.org |
| OpenSRP | [opensrp/fhircore](https://github.com/opensrp/fhircore), `static/img/opensrp-logo.png` | None found | Link to opensrp.io |
| CommCare | [Press toolkit of Dimagi](https://dimagi.com/press/toolkit/) | [Brand guidelines](https://dimagi.com/press-kit/documents/dimagi-brand-guidelines.pdf): only the artwork as provided, not altered, with *by dimagi* when it stands alone, free space of the size of its pinwheel | Unaltered, with *by dimagi*, link to the CommCare website |
| OpenClinic GA | [freemed/openclinicga](https://github.com/freemed/openclinicga), `web/_img/themes/default/logo.png` | None found | Link to the project page |

- Every logo is a link to the website of its tool and opens in a new tab, marked with an arrow. The rest of a card opens the course or the academy.
- The foot of every page says that the logos belong to their owners and that the academy is independent of them.
- The logos of HL7 and FHIR are not used: their owner wants to be asked first.
- `test/ui/brand-flows.mjs` checks file, proportion, white ground, link and size of every logo in four languages and at five widths.

**Still to be asked.** (1) OpenMRS (community@openmrs.org), before its logo or the logo of Bahmni is printed in manuals or certificates, where it is not a link. In slides the policy allows it to stand for OpenMRS itself. (2) The HISP Centre at the University of Oslo (academy@dhis2.org): *DHIS2 Academy* is also the name of its own official training programme. Beside the logo, visitors may take the academy of this platform for that programme. Either the HISP Centre agrees, or the title is changed in `content/academy/academies.json`, for example to *DHIS2 courses*.

## 6. Documents and videos

Manuals, workbooks, slides and downloadable videos were made before this design. They have the same logo and a slightly different green and gold. The colours of manuals and workbooks stand in `scripts/build-docs.py`, those of the slides in `scripts/build-pptx.mjs`. The videos take their colours from the interface, so `npm run render:videos` is enough. A complete new run replaces about 210 MB of files.
