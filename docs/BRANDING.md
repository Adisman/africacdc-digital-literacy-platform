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
4. **Photographs.** The platform contains none: the photos in the guide are licensed and may not be copied. The first page and the courses use woven patterns made by the platform itself. Approved photos can be added later.

The Agenda 2063 background is not used, because the guide keeps it for communication about Agenda 2063.

## 3. Where to change something

| To change | File |
|---|---|
| Logo, tagline, sign-off, seal, backgrounds | `public/brand/`, same names. Sizes in `public/js/brand.js` |
| Colours, buttons, tables, forms | `public/css/app.css` |
| Header, menu bar, side menu, foot, first page | `public/css/site.css` |
| Academy, course and lesson pages | `public/css/academy.css` |
| Imitated systems and video stage. They keep the look of the original systems on purpose | `public/css/sims.css` |
| Printing and certificates | `public/css/print.css` |
| Icons: 136 line icons of the Carbon set | `scripts/build-icons.mjs`, then `public/js/icon-set.js` |
| App icons 192 and 512 pixels | `public/icons/` |
| Slogan and texts of the first page | keys `land.*` in `public/locales/*.json` |

After a change of files in `public/`, raise the number of the cache in `public/sw.js`. Otherwise devices keep the old version for offline work.

## 4. First page

- All academies and all courses move from left to right in four rows, in Arabic from right to left. The tile in the middle of each row is highlighted. The rows are made from the catalogue: a new published course appears by itself.
- A row waits under the pointer and can be pushed by hand. A button stops all rows, and the choice is remembered. On devices with the setting "less motion", the rows stand still and can be scrolled.
- Below the rows, the same courses stand in a list with a live search. Nothing depends on the movement.
- The page names roles and no countries.
- The list of roles is `DEMO_ROLES` in `public/js/app.js`: health worker, data / HMIS officer, trainer or facilitator, facility administrator, instructional designer, course manager, academy administrator, national administrator, Africa CDC administrator. On a real server this list does not exist; people sign in with their account.
- The first page is kept light for slow connections. It loads its own program files and the catalogue; simulators, videos, labs and lessons follow in the background. The list of files at the top of `public/index.html` is checked by `test/start.test.js`.

## 5. Course covers

`public/js/covers.js` draws the cover of each academy and course as a woven pattern in the four colours: one weave for each academy, one variant for each course, denser for higher levels. The patterns are original drawings, not copies of existing textiles.

## 6. Documents and videos

Manuals, workbooks, slides and downloadable videos were made before this design. They have the same logo and a slightly different green and gold. The colours of manuals and workbooks stand in `scripts/build-docs.py`, those of the slides in `scripts/build-pptx.mjs`. The videos take their colours from the interface, so `npm run render:videos` is enough. A complete new run replaces about 210 MB of files.
