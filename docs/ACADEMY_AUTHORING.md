# Writing and changing courses

There are two ways. Both use the same text format, and neither needs a change of source code.

| | Content studio (on the screen) | Course files |
|---|---|---|
| For | Designers and course managers | Teams that work with Git, and larger courses |
| Where | *Content studio* in the menu | `content/academy/<academy>/<file>.md` |
| Goes live | After review by a second person and *Publish* | With the next release of the platform |
| Documents (manuals, slides …) | Uploaded by hand, or built after export | Built by a script |

A course written in the studio can be downloaded as text (*Download as text*) and stored as a course file, and the other way round (*Import from a text file*).

## 1. From idea to publication in the studio

1. *Content studio → New course*, or open a course. Your changes are a new version; learners keep the published one.
2. Fill in *Details*: title, summary, description, introduction, outcomes, competencies, audience, software version, date of the last check, glossary, checklist, trainer notes.
3. *Modules and lessons*: add modules, then lessons. The editor shows what is still missing in a lesson.
4. Write the questions of each module quiz and of the final assessment, and the practical assignment with its rubric.
5. *Submit for review*. A course manager who did not edit the version approves it or returns it with a comment.
6. *Publish*. The old version is archived.

Status: `Draft → In development → Under review → Ready for publication → Published`. A course cannot be submitted or published while a check fails.

## 2. The format

A course file has a head and parts that begin with `@`.

```
@course ocga-101
academy: openclinic
code: OCG 101
level: 1
levelname: Level 1 · Introduction
title: Introduction to OpenClinic GA
difficulty: Beginner
version: OpenClinic GA 5 (release …)
reviewed: December 2026
tags: registration, patient record
professions: nurse, midwife, data_officer
summary: One or two sentences for the card in the catalogue.
description: At least 30 words for the course page.
audience: Who should take it.
prereq: First condition; second condition
icon: 🏥

@intro
At least 60 words. Begin with a real situation.

@outcomes
- Explain …

@competencies
- Uses the system safely …

@module The system
One or two sentences about the module.

@lesson Electronic records | 30 | EMR Concepts; Hospital Information Systems
obj:
- Explain …
- Follow …

### A heading
Text with **bold**, `code`, lists, tables and links.

@quiz
? A question of the module quiz

@exam
? A question that appears only in the final assessment

@assignment Title | 100 | 8
What to do, what to submit, which data to use.

@rubric
- Criterion | 25 | What good work shows

@checklist Implementation checklist
- One item per line

@trainer
Notes for trainers: timetable, preparation, typical mistakes.

@glossary
- Term: explanation
```

`difficulty` is Beginner, Intermediate, Advanced or Expert. `professions` are nurse, midwife, clinical_officer, physician, chw, pharmacist, lab_tech, data_officer, public_health and other. `@lesson` has title, minutes and the topics of the curriculum.

### Blocks in a lesson

| Block | Use |
|---|---|
| `::steps Title` … `::` | Step-by-step procedure (numbered list) |
| `::example Title` … `::` | Worked example or case |
| `::exercise Title` … `::answer` … `::` | Exercise; the answer opens on a click |
| `::more Title` … `::` | Details for interested readers |
| `::diagram kind \| Caption` … `::` | Diagram, see below |
| `::check` … `::` | Knowledge check with questions |
| `::summary` … `::` | Key points as a list |
| `::lab id`, `::sim id`, `::video id` | Practice lab, simulator, animated video |
| `::read key, key` | Further reading; the keys are in the register of external resources |
| `::note`, `::tip`, `::warning`, `::version` + text | Short remark in one line. Use `::version` for statements that depend on the software version |

### Questions

```
? Which name is best for a data element?
* Malaria confirmed cases
- Malaria
- Malaria report March
> It counts one clear thing and contains no period.
```

`*` is a right answer, `-` a wrong one, `>` the explanation. Two or more `*` make a question with several answers. `= true` or `= false` makes a statement. `left == right` in several lines makes a matching question. `# 281 | two hundred eighty-one` accepts a typed answer.

### Diagrams

| Kind | Lines |
|---|---|
| `flow` | `Facility > District > Ministry`, with text on the arrow: `Facility > District: monthly report` |
| `layers` | `Users: clerk \| nurse \| manager` |
| `tree` | One box per line, children indented by two spaces |
| `cycle` | One box per line |
| `sequence` | `actors: App \| Gateway \| Server`, then `App > Gateway: request` |
| `line`, `bar`, `score`, `map` | Charts, see below |
| `picture` | Labelled drawing, see below |

A line `* Box: text` adds a note to a box. Learners open it with a click, and the manual prints it as a list. Box names must not contain a colon followed by a space.

### Charts

Charts are written as text and drawn by the platform, on the screen, in the manual and on the slides. Learners can open the numbers as a table.

```
::diagram line | Penta 3 doses since January, with the target (invented data)
x: Jan | Feb | Mar | Apr
Doses given: 96 | 181 | 262 | -
line Target: 102 | 204 | 306 | 408
note Mar: Stock-out
unit: doses
::

::diagram score | A score card for two health centres (invented data)
cols: Penta 3 coverage | Drop-out
Kora: 92% + | 6% +
Wote: 71% ! | 18% -
::

::diagram map | Penta 3 coverage by area
title: Penta 3 coverage (%)
classes: 0-49 | 50-79 | 80-100
Kora: 91
Wote: 47
::
```

| Kind | Rules |
|---|---|
| `line`, `bar` | `x:` lists the categories, every other line is one series, `-` means no value. Up to four series. `line Name:` draws a reference line, `note Category:` a remark. Options: `unit:`, `percent: yes`, `max:`, `stack: yes`, `horizontal: yes`, `highlight: Category`, `min:` (only to show the effect of a cut axis) |
| `score` | `cols:` names the columns. Behind each value: `+` good, `!` watch, `-` act |
| `map` | The four areas of the training country: Kora, Lako, Wote and Tamba. `classes:` gives the limits; `bubble: yes` draws circles for numbers instead of colours for rates |

`format: fr` writes the numbers of a chart in the French way: 18,5 and 25 %. Say in the caption when data are invented.

### Drawings

```
::diagram picture | The parts of a browser
scene: browser
1: Tab: every page has its own tab
2: Address line
::
```

One line of text belongs to each number of the drawing, so a translation needs no new picture. Scenes: `phone`, `gestures`, `icons`, `photo`, `computer`, `ports`, `keyboard` (with `layout: AZERTY` for French keyboards), `window`, `browser` and `posture`. A new scene is a short piece of code in `public/js/pictures.js`. All drawings are original and generic: no logos and no copies of real products.

## 3. What a course needs before publication

Every lesson: two objectives, 320 words of explanation, a procedure, an example, practice (exercise, lab or simulator), a knowledge check, key points, further reading.
Every course: introduction, description, four outcomes, three competencies, two modules, five lessons, five questions in each module quiz, six own questions and at least 25 questions in the pool of the final assessment, an assignment with four criteria, trainer notes, a checklist, a glossary with eight terms, no question twice, and all documents.

## 4. Practice labs

Labs are entries in `content/academy/labs/*.json`:

| Type | What the learner does | Checked by |
|---|---|---|
| `sim` | Works in a simulated system | The steps of the simulator |
| `sql` | Writes queries on a synthetic database | Comparing the result with the result of the solution |
| `json` | Completes a JSON or FHIR document | Rules per task and a simple FHIR validator |
| `api` | Sends requests to a simulated server | Status and content of the answer |
| `terminal` | Types commands | Accepted commands per task |
| `expr` | Writes conditions and calculations | Test cases |
| `scenario` | Takes decisions in a story | A path to the good end |
| `sheet` | Writes formulas in a small spreadsheet | The formula is calculated again with other numbers; a typed result is refused |
| `worksheet` | Writes a plan in sections | Minimum length, self-review; graded as an assignment |
| `local` | Follows instructions on the own computer | The learner's own statement; voluntary |

A `sheet` lab has `cols`, `rows`, `cells` (texts, numbers and given formulas), `fmt` and `tasks`. Each task names the `cell` (or a range such as `E2:E6`), the `solution`, a `hint` and the remark `good`. English and French function names work: `=SUM(B2:B7)` and `=SOMME(B2:B7)`.

A lab in a second language gets a part `fr` with the same keys: `title`, `intro`, `debrief`, and in `spec` only what contains text. A translated course uses the same lab, and learners see it in the language of the course.

All data must be synthetic. Host names end with `.example`. Copy an existing entry of the same type and change it; `npm test` proves that every lab can be solved with its own solution.

## 5. Build and check

```bash
node scripts/build-academy.js --strict   # checks and builds public/data/academy
npm test                                 # rules, content, labs, security
node test/ui/labs-flows.mjs http://127.0.0.1:8099/ [folder] [lab,lab] [--lang=fr]   # solves the labs on the screen
python3 scripts/report-completeness.py   # independent count
```

Documents (development computer only; needs Python with weasyprint, python-docx, pypdf and Pillow, and Node with sharp, playwright, pptxgenjs and jszip):

```bash
export NODE_PATH=$(npm root -g)
node scripts/doc-assets.mjs /tmp/assets           # diagrams, pictures of the simulators
python3 scripts/build-docs.py /tmp/assets         # PDF and Word, only for changed courses
node scripts/build-pptx.mjs /tmp/assets           # slides
node scripts/build-academy.js --strict            # lists the new files in the catalogue
```

Answer keys are written to `restricted/academy/<course>/`. This folder is not in the repository.

Documents of a translated course get their headings and fixed sentences from `scripts/docs-fr.json`. The file holds pairs: a pattern in English and the French text. Add a line there when a new fixed sentence appears in the document builders.

## 6. Another language

The interface: see [ADDING_A_LANGUAGE.md](ADDING_A_LANGUAGE.md).

A translated course is a course of its own that names the original:

```
@course dhis2-101-fr
language: fr
translates: dhis2-101
…
```

The catalogue then offers a language filter, both course pages link to each other, and the translated course counts for the certification pathways like the original. Translate the text, not the codes, commands and names on the screens, unless the software itself is used in this language. Keep the structure: the same modules, lessons, questions, diagrams and labs in the same order. `scripts/report-completeness.py` compares every translation with its original. Learners who take a course in two languages get the credit points once.

## 7. Academies and pathways

`content/academy/academies.json` holds the academies and the certification pathways. A pathway lists its `courses`, the `practical` assignments that must be passed, a text in English and in `fr`. `"featured": true` shows it on the start page. Name the original courses only; translated courses count automatically.

## 8. Rules for content

- Write original text. Use official documentation to check facts, name it under `::read`, and do not copy it.
- Name the software version. When a menu changes between versions, say so with `::version`.
- Use invented people, places and numbers. Never use real patient data, real passwords or real servers.
- For clinical content, the national guideline comes first. Every clinical limit in a lesson is an example, and a clinician must review it.
- Short sentences, simple words, one idea per paragraph. Many learners read English as a second or third language.
- Say what a product can do itself, and what needs another product or own development.
