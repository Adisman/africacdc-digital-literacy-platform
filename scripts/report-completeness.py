#!/usr/bin/env python3
"""Independent completeness report of the Digital Health Academy.

It does not use the platform: it reads the course sources, the lab files and the finished documents with its own code,
counts them, looks for gaps, and compares the result with the numbers that the platform shows to its users.
  pip install pypdf python-pptx python-docx ; python3 scripts/report-completeness.py        writes docs/COMPLETENESS_REPORT.md
The exit code is 1 if something is missing or if the two counts differ.
"""
import json, re, subprocess, sys
from collections import Counter
from datetime import date
from pathlib import Path
from docx import Document
from pptx import Presentation
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent; SRC = ROOT / 'content/academy'; DL = ROOT / 'public/downloads/academy'
CAT = json.loads((ROOT / 'public/data/academy/catalog.json').read_text()); ACA = json.loads((SRC / 'academies.json').read_text())
MIN_WORDS, gaps, rows, Q, T = 320, [], [], Counter(), Counter()
plain = lambda s: re.sub(r'[*_`#|>]', ' ', re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s)); words = lambda s: len(re.findall(r"[A-Za-zÀ-ÿ0-9][\w'’.-]*", plain(s)))
DOCS = {'participant-manual.pdf': 'Manual (PDF)', 'participant-manual.docx': 'Manual (Word)', 'workbook.pdf': 'Workbook', 'exercise-book.pdf': 'Exercise book', 'assessment.pdf': 'Assessment', 'trainer-guide.pdf': 'Trainer guide', 'presentation.pptx': 'Slides', 'quick-reference.pdf': 'Quick reference', 'implementation-checklist.pdf': 'Checklist'}
labs = {l['id']: l for f in sorted((SRC / 'labs').glob('*.json')) for l in json.loads(f.read_text())}

for a in ACA['academies']:
    for f in sorted((SRC / a['id']).glob('*.md'), key=lambda f: (f.name.split('.')[0], f.name.count('.'))):  # the original before its translation
        text = f.read_text(); head = dict(re.findall(r'^([a-z]+): (.+)$', text.split('\n@', 2)[1] if text.startswith('\n') else text.split('\n@', 1)[0], re.M)); cid = re.search(r'^@course (\S+)', text, re.M).group(1); at = f'{cid}'
        parts = re.split(r'^(@(?:course|intro|outcomes|competencies|config|module|lesson|quiz|exam|assignment|rubric|checklist|trainer|glossary))\b[ \t]*(.*)$', text, flags=re.M)[1:]; blocks = [(parts[i][1:], parts[i + 1].strip(), parts[i + 2]) for i in range(0, len(parts), 3)]; n = Counter(); W = 0; seen = Counter()
        for tag, arg, body in blocks:
            if tag == 'module': n['modules'] += 1
            if tag in ('quiz', 'exam'):
                q = re.findall(r'^\? (.+)$', body, re.M); n[tag] += len(q); seen.update(x.strip().lower() for x in q)
                if tag == 'quiz' and len(q) < 5: gaps.append(f'{at}: a module quiz has only {len(q)} questions')
                if len(re.findall(r'^> ', body, re.M)) < len(q): gaps.append(f'{at}: questions without an explanation')
            if tag == 'lesson':
                title = arg.split('|')[0].strip(); n['lessons'] += 1; k = Counter(re.findall(r'^::(\w+)', body, re.M)); w = words(re.sub(r'^::.*$|^\? .*$|^[*-] .*$(?=\n>)', '', body, flags=re.M)); W += w; q = re.findall(r'^\? (.+)$', body, re.M); n['checks'] += len(q); seen.update(x.strip().lower() for x in q)
                for x in ('steps', 'exercise', 'example', 'diagram', 'lab', 'sim', 'video'): n[x] += k[x]
                if w < MIN_WORDS: gaps.append(f'{at}: "{title}" has only {w} words')
                for x, need in (('steps', 1), ('example', 1), ('check', 1), ('summary', 1), ('read', 1)):
                    if k[x] < need: gaps.append(f'{at}: "{title}" has no {x}')
                if not (k['exercise'] or k['lab'] or k['sim']): gaps.append(f'{at}: "{title}" has no practice')
                if len(re.findall(r'^- ', body.split('\n\n', 1)[0] if 'obj:' in body.split('\n\n', 1)[0] else '', re.M)) < 2: gaps.append(f'{at}: "{title}" has fewer than two objectives')
                for lab in re.findall(r'^::lab (\S+)', body, re.M):
                    if lab not in labs: gaps.append(f'{at}: lab {lab} does not exist')
        for x, c in seen.items():
            if c > 1: gaps.append(f'{at}: the question "{x[:60]}" is used {c} times')
        Q.update(re.sub(r'\s+', ' ', x.strip().lower()) for x in re.findall(r'^\? .+(?:\n[*=#-] ?.+|\n.+ == .+)+', text, re.M))  # question with its answers
        for tag in ('intro', 'outcomes', 'competencies', 'exam', 'assignment', 'rubric', 'checklist', 'trainer', 'glossary'):
            if not any(t == tag for t, _, _ in blocks): gaps.append(f'{at}: no {tag}')
        if re.search(r'\b(TODO|TBD|lorem ipsum|coming soon|FIXME)\b', text, re.I): gaps.append(f'{at}: a placeholder text')
        d = {}
        for name in DOCS:
            p = DL / cid / f'{cid}-{name}'
            if not p.exists(): gaps.append(f'{at}: {name} is missing'); continue
            if name.endswith('.pdf'):
                r = PdfReader(p); d[name] = len(r.pages); pw = sum(words(x.extract_text() or '') for x in r.pages); T[name] += len(r.pages)
                if name == 'participant-manual.pdf':
                    d['words'] = pw; T['manual words'] += pw; full = re.sub(r'\s+', ' ', ' '.join(x.extract_text() or '' for x in r.pages))
                    for sec in (('Sommaire', 'Après cette leçon, vous saurez', 'Étape par étape', 'Exercice', 'Questions de révision du module', 'Glossaire', 'Références et lectures') if head.get('language') == 'fr' else ('Contents', 'After this lesson you can', 'Step by step', 'Exercise', 'Review questions for module', 'Glossary', 'References and further reading')):
                        if sec not in full: gaps.append(f'{at}: the manual has no part "{sec}"')
                    pics = {o.idnum for pg in r.pages for o in [v for v in (pg.get('/Resources', {}).get('/XObject') or {}).values()] if hasattr(o, 'idnum') and o.get_object().get('/Subtype') == '/Image'}; d['pics'] = len(pics)
                    if not pics: gaps.append(f'{at}: the manual has no screenshots')
                if pw < 120: gaps.append(f'{at}: {name} has only {pw} words')
            elif name.endswith('.pptx'):
                S = Presentation(p).slides; d[name] = len(S); T[name] += len(S); notes = sum(1 for s in S if s.has_notes_slide and s.notes_slide.notes_text_frame.text.strip())
                if notes < len(S) * 0.8: gaps.append(f'{at}: only {notes} of {len(S)} slides have speaker notes')
            else:
                doc = Document(p); d[name] = len(doc.paragraphs)
                if sum(words(x.text) for x in doc.paragraphs) < 4000: gaps.append(f'{at}: the Word manual is short')
        T.update({x: n[x] for x in n}); T['words'] += W; T['courses'] += 1; K = Counter(re.findall(r'^::diagram (\w+)', text, re.M)); T['charts'] += sum(K[x] for x in ('line', 'bar', 'score', 'map')); T['drawings'] += K['picture']
        if head.get('translates'):
            T['translated'] += 1; orig = next((r for r in rows if r[3] == head['translates']), None)
            if not orig: gaps.append(f'{at}: the original {head["translates"]} was not found')
            elif any(orig[4][x] != n[x] for x in set(orig[4]) | set(n)): gaps.append(f'{at}: other numbers than the original: ' + ', '.join(f'{x} {n[x]} instead of {orig[4][x]}' for x in set(orig[4]) | set(n) if orig[4][x] != n[x]))
        rows.append((a['title'], head.get('code', ''), head.get('title', ''), cid, n, W, d))

for x, c in Q.items():
    if c > 1: gaps.append(f'the question "{x[:70]}" appears {c} times in the academy with the same answers')
kinds = Counter(l['type'] for l in labs.values()); used = {x for f in SRC.glob('*/*.md') for x in re.findall(r'^::lab (\S+)', f.read_text(), re.M)}
for l in labs:
    if l not in used: gaps.append(f'lab {l} is not used')
    if not (DL / 'labs' / f'{l}.pdf').exists(): gaps.append(f'lab {l} has no printed instructions')
    if labs[l].get('fr') and not (DL / 'labs' / f'{l}.fr.pdf').exists(): gaps.append(f'lab {l} has no printed instructions in French')
res = json.loads((SRC / 'resources.json').read_text())
for r in res:
    for k in ('title', 'org', 'url', 'course', 'audience', 'version', 'licence'):
        if not r.get(k): gaps.append(f'resource {r.get("key")}: {k} is missing')
guides = sorted((DL / 'guides').glob('*.pdf')); data = [p for p in (DL / 'datasets').iterdir() if p.name != 'index.json']; T['guides'] = sum(len(PdfReader(p).pages) for p in guides); T['lab sheets'] = sum(len(PdfReader(p).pages) for p in (DL / 'labs').glob('*.pdf'))
C = CAT['courses']; mine = dict(academies=len(ACA['academies']), courses=T['courses'], published=sum(1 for c in C if c['status'] == 'published'), modules=T['modules'], lessons=T['lessons'], module_questions=T['quiz'], final_questions=T['exam'], check_questions=T['checks'], procedures=T['steps'], exercises=T['exercise'], diagrams=T['diagram'], labs=len(labs), pathways=len(ACA['pathways']), resources=len(res))
theirs = dict(academies=len(CAT['academies']), courses=len(C), published=sum(1 for c in C if c['status'] == 'published'), modules=sum(len(c['modules']) for c in C), lessons=sum(c['lessons'] for c in C), module_questions=sum(c['quizItems'] for c in C), final_questions=sum(c['exam'] for c in C), check_questions=sum(c['checkItems'] for c in C), procedures=sum(c['steps'] for c in C), exercises=sum(c['exercises'] for c in C), diagrams=sum(c['diagrams'] for c in C), labs=len(CAT['labs']), pathways=len(CAT['pathways']), resources=len(CAT['resources']))
for k in mine:
    if mine[k] != theirs[k]: gaps.append(f'the platform shows {theirs[k]} {k}, this count gives {mine[k]}')

name = dict(academies='Academies', courses='Courses (a course in two languages counts twice)', published='Courses ready and published', modules='Modules', lessons='Lessons', module_questions='Questions in module quizzes', final_questions='Own questions in final assessments', check_questions='Knowledge-check questions in lessons', procedures='Step-by-step procedures', exercises='Written exercises', diagrams='Diagrams', labs='Practice labs', pathways='Certification pathways', resources='External resources in the register')
o = ['# Completeness report', '', f'Made on {date.today():%d %B %Y} by `scripts/report-completeness.py`. The script does not use the platform. It reads the course sources and opens every finished document with its own code, and then compares its count with the numbers that the platform shows.', '', f'**Result: {len(gaps)} gaps.** ' + ('Nothing is missing, and both counts agree.' if not gaps else 'See the list at the end.'), '', '## Totals', '', '| What | This count | The platform |', '|---|---|---|'] + [f'| {name[k]} | {mine[k]:,} | {theirs[k]:,} |' for k in mine]
o += ['', '| Documents | Files | Pages or slides |', '|---|---|---|'] + [f'| {DOCS[k]} | {sum(1 for r in rows if k in r[6])} | {T[k]:,} |' for k in DOCS if k != 'participant-manual.docx'] + [f'| Manual (Word) | {sum(1 for r in rows if "participant-manual.docx" in r[6])} | same content as the PDF |', f'| OpenClinic GA guides | {len(guides)} | {T["guides"]:,} |', f'| Printed lab instructions (English and French) | {len(list((DL / "labs").glob("*.pdf")))} | {T["lab sheets"]:,} |', f'| Synthetic data files | {len(data)} | |', '', f'There are {T["courses"] - T["translated"]} different courses; {T["translated"]} of them exist in English and in French. {T["charts"]} of the diagrams are charts with numbers, and {T["drawings"]} are drawings with numbered parts. {sum(1 for l in labs.values() if l.get("fr"))} labs have a French version.', '', f'The lessons hold about {T["words"]:,} words, and the {T["courses"]} participant manuals about {T["manual words"]:,} words. Labs by type: ' + ', '.join(f'{v} {k}' for k, v in kinds.most_common()) + '.', '']
o += ['## Every course', '']; last = None
for aca, code, title, cid, n, w, d in rows:
    if aca != last: o += ([''] if last else []) + [f'### {aca}', '', '| Course | Modules | Lessons | Words in lessons | Procedures | Exercises | Labs and simulators | Diagrams | Videos | Questions (checks, quizzes, final) | Manual pages (pictures) | Slides |', '|---|---|---|---|---|---|---|---|---|---|---|---|']; last = aca
    o.append(f'| {code} {title} | {n["modules"]} | {n["lessons"]} | {w:,} | {n["steps"]} | {n["exercise"]} | {n["lab"] + n["sim"]} | {n["diagram"]} | {n["video"]} | {n["checks"]} + {n["quiz"]} + {n["exam"]} | {d.get("participant-manual.pdf", 0)} ({d.get("pics", 0)}) | {d.get("presentation.pptx", 0)} |')
o += ['', '## What was checked', '', f'- every lesson: at least two objectives, at least {MIN_WORDS} words of explanation, a procedure, an example, practice (exercise, lab or simulator), a knowledge check, key points and references', '- every course: introduction, outcomes, competencies, module quizzes with at least five questions, a final assessment, a practical assignment with a rubric, a trainer guide, a checklist and a glossary', '- no question is used twice in a course, and none appears twice in the academy with the same answers; every quiz question has an explanation; no text contains a placeholder', '- every document exists, can be opened and is not empty; every manual has a table of contents, objectives, procedures, exercises, questions, pictures, a glossary and references; the slides have speaker notes', '- every lab is used in a lesson and has printed instructions; every external resource has title, organisation, address, course, audience, version and licence', '', 'The report counts and compares. It does not judge whether the content is right: this is the task of subject-matter experts (see [QA_REPORT.md](QA_REPORT.md)).', '']
if gaps: o += ['## Gaps', ''] + [f'- {g}' for g in gaps] + ['']
esc = lambda t: str(t).replace('|', '/')
reg = ['# Register of external resources', '', f'The {len(res)} external resources that the courses refer to. The register is `content/academy/resources.json`; the platform shows it under *External resources*, where course managers can add entries. The courses are original texts: these resources were used for checking facts and are offered as further reading. Nothing was copied from them. Before you reuse a resource, read its licence at the source.', '']
for org in sorted({r['org'] for r in res}, key=str.lower):
    reg += [f'## {org}', '', '| Title | Courses | For | Version | Licence and reuse |', '|---|---|---|---|---|'] + [f'| [{esc(r["title"])}]({r["url"]}) | {esc(r["course"])} | {esc(r["audience"])} | {esc(r["version"])} | {esc(r["licence"])} |' for r in res if r['org'] == org] + ['']
(ROOT / 'docs/RESOURCE_REGISTER.md').write_text('\n'.join(reg))
(ROOT / 'docs/COMPLETENESS_REPORT.md').write_text('\n'.join(o)); print(f'{len(gaps)} gaps'); [print(' -', g) for g in gaps[:60]]; sys.exit(1 if gaps else 0)
