#!/usr/bin/env python3
"""Builds the PDF and Word training documents of every academy course from the same content the platform uses.

Needs (development machine only): pip install weasyprint python-docx pypdf ; plus the output of scripts/doc-assets.mjs.
  NODE_PATH=$(npm root -g) node scripts/doc-assets.mjs /tmp/assets
  python3 scripts/build-docs.py /tmp/assets [--only course-id ...] [--force]
Output: public/downloads/academy/<course>/*.pdf, *.docx and manifest.json; answer keys go to restricted/academy/<course>/
(git-ignored: they are for trainers only). Unchanged courses are skipped (content hash in the manifest).
"""
import hashlib, html, json, os, re, sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/downloads/academy'
RES = ROOT / 'restricted/academy'
MEDIA = ROOT / 'content/academy/media/sims'
LABPIC = ROOT / 'content/academy/media/labs'
GEN = '2026.12-13'  # raise when the layout changes, so that every document is rebuilt
ACADEMY = 'Digital Health Academy'
E = html.escape
CAT = json.loads((ROOT / 'public/data/academy/catalog.json').read_text())
RESRC = {r['key']: r for r in CAT['resources']}
ACA = {a['id']: a for a in CAT['academies']}
SIM = json.loads((ROOT / 'content/academy/media/sims.json').read_text()) if (ROOT / 'content/academy/media/sims.json').exists() else {}
VID = json.loads((ROOT / 'content/academy/media/videos.json').read_text()) if (ROOT / 'content/academy/media/videos.json').exists() else {}
MOMENT = {1: 'start of the task', 2: 'during the task', 3: 'after the last step'}

# Courses in a second language: the builder writes its fixed phrases in English, and tr() replaces them in the finished
# text with the rules of scripts/docs-<language>.json. LG is the language of the document that is being built.
LG = 'en'
names = lambda kind, lang: json.loads(f.read_text()) if (f := ROOT / f'content/academy/media/{kind}.{lang}.json').exists() else {}
NAMES = {'fr': (names('sims', 'fr'), names('videos', 'fr'))}
RULES = {x: [(re.compile(a, re.S), b) for a, b in json.loads((ROOT / f'scripts/docs-{x}.json').read_text())] for x in ('fr',)}
MARK = {'en': '', **{x: hashlib.sha256((ROOT / f'scripts/docs-{x}.json').read_bytes()).hexdigest()[:8] for x in RULES}}  # a changed phrase rebuilds the documents of its language only
def fill(m, b): return re.sub(r'\$(\d)', lambda g: re.sub(r'^(\d+)\.(\d+)$', r'\1,\2', m.group(int(g.group(1))) or ''), b)
def tr(x):
    """One piece of text in the language of the document; a text without a rule (the course content) stays as it is."""
    if LG == 'en' or not x.strip(): return x
    a, t, z = x[:len(x) - len(x.lstrip())], x.strip(), x[len(x.rstrip()):]
    for rule, b in RULES[LG]:
        if m := rule.match(t): return a + fill(m, b) + z
    parts = t.split(' · ')
    if len(parts) > 1: return a + ' · '.join(tr(y) for y in parts) + z
    return x
def tr_html(x): return re.sub(r'(?<=>)([^<>]+)(?=<)', lambda m: tr(m.group(1)), x)
def name_of(kind, i): return (NAMES[LG][kind].get(i) if LG in NAMES else None) or (SIM, VID)[kind].get(i, i)
def simpic(sim, i): f = MEDIA / f'{sim}-{i}.{LG}.jpg'; return f if LG != 'en' and f.exists() else MEDIA / f'{sim}-{i}.jpg'
def aca(k): a = ACA[k['academy']]; return (a.get(LG) or {}).get('title') or a['title']

CSS = """
@page { size: A4; margin: 22mm 18mm 20mm 18mm; @top-left { content: string(doc); font: 8.5pt 'Liberation Sans', Arial; color: #595959 } @top-right { content: string(chap); font: 8.5pt 'Liberation Sans', Arial; color: #595959 }
  @bottom-left { content: 'Digital Health Academy'; font: 8.5pt 'Liberation Sans', Arial; color: #595959 } @bottom-right { content: 'Page ' counter(page) ' of ' counter(pages); font: 8.5pt 'Liberation Sans', Arial; color: #595959 } }
@page cover { margin: 0; @top-left { content: none } @top-right { content: none } @bottom-left { content: none } @bottom-right { content: none } }
* { box-sizing: border-box } body { font: 10.5pt/1.5 'Liberation Sans', Arial, sans-serif; color: #1a1a1a; margin: 0 }
h1, h2, h3, h4 { color: #0F4D26; line-height: 1.2; break-after: avoid } h1 { font-size: 21pt; margin: 0 0 8pt; break-before: page; string-set: chap content() } h1.first { break-before: auto } h2 { font-size: 15.5pt; margin: 20pt 0 6pt } h3 { font-size: 12.5pt; margin: 14pt 0 4pt } h4 { font-size: 11pt; margin: 10pt 0 3pt }
p { margin: 0 0 7pt } ul, ol { margin: 0 0 8pt; padding-left: 17pt } li { margin: 2pt 0 } a { color: #14602f; text-decoration: none }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 9.5pt; break-inside: auto } tr { break-inside: avoid } th, td { border: .6pt solid #B9CFC0; padding: 4pt 6pt; text-align: left; vertical-align: top } th { background: #EEF5EF; color: #0F4D26 }
pre { background: #F3F6F4; border: .6pt solid #C9D8CE; border-radius: 4pt; padding: 7pt 9pt; font: 8.4pt/1.42 'Liberation Mono', monospace; white-space: pre-wrap; overflow-wrap: anywhere; margin: 6pt 0 10pt } code { font: 9pt 'Liberation Mono', monospace; background: #F3F6F4; padding: 0 2pt; overflow-wrap: anywhere } pre code { background: none; padding: 0; font-size: 8.4pt }
blockquote { margin: 6pt 0; padding: 1pt 10pt; border-left: 3pt solid #C9A227 }
.cover { page: cover; height: 297mm; background: #0F4D26; color: #fff; padding: 26mm 22mm 20mm; position: relative; break-after: page } .cover .logo { background: #fff; border-radius: 10pt; padding: 8pt 12pt; display: inline-block } .cover .logo img { height: 19mm; display: block } .cover .kind { color: #E3C766; font-weight: 700; font-size: 14pt; margin-top: 44mm } .cover .title { font-size: 33pt; line-height: 1.1; font-weight: 700; margin: 5mm 0 6mm } .cover .sum { font-size: 13pt; line-height: 1.45; max-width: 135mm; color: #E3EFE6 } .cover .foot { position: absolute; left: 22mm; right: 22mm; bottom: 18mm; font-size: 9.5pt; color: #D3E6D9; border-top: 1pt solid #C9A227; padding-top: 5mm }
.docname { string-set: doc content(); position: absolute; left: -999mm } .toc { list-style: none; padding: 0 } .toc li { margin: 3pt 0 } .toc a { color: #1a1a1a; display: block } .toc a::after { content: leader(dotted) target-counter(attr(href), page); color: #595959 } .toc .l2 { padding-left: 14pt; font-size: 9.8pt } .toc .l1 { font-weight: 700; margin-top: 7pt }
.facts th { width: 34mm } .box { border: .8pt solid #A9C9B0; border-radius: 6pt; padding: 8pt 11pt; margin: 9pt 0; background: #F6FAF7 } .box > h3, .box > h4 { margin-top: 0 } .box.gold { background: #FFFBEA; border-color: #E0CB83 } .box.red { background: #FBEDF1; border-color: #DDB1BF } .box.blue { background: #EEF2FB; border-color: #B5C3E3 } .box.ex { border: 1.3pt solid #C9A227; background: #fff } .keep { break-inside: avoid }
.steps ol { list-style: none; padding: 0; counter-reset: s } .steps ol > li { counter-increment: s; position: relative; padding: 3pt 0 3pt 24pt } .steps ol > li::before { content: counter(s); position: absolute; left: 0; top: 3pt; width: 15pt; height: 15pt; border-radius: 50%; background: #1B7A3D; color: #fff; font-weight: 700; font-size: 8.5pt; text-align: center; line-height: 15pt } .steps li ol { counter-reset: s } .steps ul { padding-left: 15pt }
.fig { margin: 10pt 0; text-align: center; break-inside: avoid } .fig img { max-width: 100%; max-height: 118mm } .fig.shot img { border: .8pt solid #B9CFC0; border-radius: 5pt; max-height: 96mm } .cap { font-size: 9pt; color: #444; margin-top: 3pt }
.muted { color: #595959 } .small { font-size: 9pt } .q { margin: 8pt 0 11pt; break-inside: avoid } .q p { margin: 0 0 3pt } .q .o { padding-left: 14pt; margin: 2pt 0 } .q .o span { display: inline-block; width: 9pt; height: 9pt; border: .9pt solid #444; border-radius: 50%; margin-right: 6pt; vertical-align: -1pt } .q .o span.sq { border-radius: 2pt } .lines div { border-bottom: .6pt solid #9FB5A6; height: 19pt } .ok { color: #1B7A3D; font-weight: 700 } .two { columns: 2; column-gap: 9mm } .tick li { list-style: none; margin-left: -14pt; padding-left: 16pt; position: relative; break-inside: avoid; margin-bottom: 5pt } .tick li::before { content: ''; position: absolute; left: 0; top: 2pt; width: 9pt; height: 9pt; border: .9pt solid #444 }
.grid td { text-align: right } .grid td:nth-child(2), .grid tr:nth-child(2) td { text-align: left } .grid th { text-align: center; width: auto } .grid th:first-child { width: 8mm }
"""


def words(x): return len(re.sub('<[^>]+>', ' ', x or '').split())
def md_text(x): return re.sub(r'[ \t\r\n]+', ' ', html.unescape(re.sub('<[^>]+>', ' ', x or ''))).strip()
def cover(k, kind, note=''):
    return f"""<div class="cover"><div class="logo"><img src="{(ROOT / 'public/icons/logo.png').as_uri()}"></div><div class="kind">{E(kind)}</div><div class="title">{E(k['title'])}</div><div class="sum">{E(k['summary'])}</div>
<div class="foot"><b>{E(k['code'])}</b> · {E(aca(k))} · {E(k.get('levelname') or '')}<br>{E(k.get('version') or '')} · Content checked: {E(k.get('reviewed') or '')}<br>{E(note or 'Issued by the Digital Health Academy. Original training material under the Apache License 2.0. This is not an official publication or certification of the software owner.')}</div></div><span class="docname">{E(k['code'])} · {E(kind)}</span>"""


def mdi(x): return re.sub(r'`([^`]+)`', r'<code>\1</code>', re.sub(r'(^|[\s("])\*([^\s*][^*\n]*?)\*(?=[\s).,;:!?"]|$)', r'\1<i>\2</i>', re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', E(x, quote=False))))
def sentences(x, n): # whole sentences up to about n characters
    o = ''
    for y in re.split(r'(?<=[.!?])\s+', x):
        if o and len(o) + len(y) > n: break
        o += (' ' if o else '') + y
    return o
def quoted(t): t = t.strip(); return t if t[:1] in '"“«' else f'«\u00a0{t}\u00a0»' if LG == 'fr' else f'“{t}”'
def page(body):
    body = re.sub(r'(<table[^>]*>)(<tr>(?:<th[^>]*>(?:(?!</th>).)*</th>)+</tr>)', r'\1<thead>\2</thead>', body, flags=re.S)  # a real header row repeats on the next page and never stands alone
    if LG != 'en': return f'<!doctype html><html lang="{LG}"><head><meta charset="utf-8"><style>{CSS.replace(ACADEMY, tr(ACADEMY)).replace(chr(39) + " of " + chr(39), chr(39) + " sur " + chr(39))}</style></head><body>{tr_html(body)}</body></html>'
    return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>'


def facts(k):
    rows = [('Academy', E(aca(k))), ('Level', E(f"{k.get('levelname') or k['level']} · {k['difficulty']}")), ('Time needed', f"about {round(k['minutes'] / 60)} hours, including the practical assignment"), ('For', E(k['audience'])), ('Before you start', '<br>'.join(E(x) for x in k['prereq'])), ('Software version', E(k['version'])), ('Last checked', E(k['reviewed']))]
    return '<table class="facts">' + ''.join(f'<tr><th>{a}</th><td>{b}</td></tr>' for a, b in rows) + '</table>'


def question(q, n, key=False, prefix='', ctx='x'):
    """One printed question. key=True marks the right answers and prints the explanation."""
    out = [f'<div class="q"><p><b>{prefix}{n}.</b> {q["qh"]}</p>']
    if q['type'] in ('mcq', 'multi'):
        opts = [(x, True) for x in q['okh']] + [(x, False) for x in q['noh']]; opts.sort(key=lambda o: hashlib.sha256((ctx + q['id'] + o[0]).encode()).hexdigest()); sq = ' class="sq"' if q['type'] == 'multi' else ''
        if q['type'] == 'multi': out.append(f'<p class="small muted">Choose {len(q["okh"])} answers.</p>')
        for i, (x, good) in enumerate(opts): out.append(f'<div class="o">{"<b class=ok>✔</b> " if key and good else f"<span{sq}></span>"}{chr(65 + i)}. {x}</div>')
    elif q['type'] == 'tf': out.append(f'<div class="o">{"<b class=ok>" + ("True" if q["a"] else "False") + "</b>" if key else "<span></span>True &nbsp;&nbsp;&nbsp; <span></span>False"}</div>')
    elif q['type'] == 'match':
        right = sorted((p[1] for p in q['pairs']), key=lambda o: hashlib.sha256((ctx + o).encode()).hexdigest())
        out.append('<table>' + ''.join(f'<tr><td style="width:45%">{E(p[0])}</td><td>{E(p[1]) if key else "______"}</td></tr>' for p in q['pairs']) + '</table>' + ('' if key else '<p class="small">Choose from: ' + ' · '.join(E(x) for x in right) + '</p>'))
    else: out.append(f'<div class="o">{"<b class=ok>" + E(" / ".join(q["accept"])) + "</b>" if key else "Answer: ______________________________"}</div>')
    if key and q.get('whyh'): out.append(f'<p class="small muted">{q["whyh"]}</p>')
    return ''.join(out) + '</div>'


def lines(n): return '<div class="lines">' + '<div></div>' * n + '</div>'
def figure(k, b, A): return f'<div class="fig"><img src="{(A / k["id"] / (b["img"] + ".svg")).as_uri()}"><div class="cap">{E(b["caption"])}</div></div>' + (f'<ul class="small">' + ''.join(f'<li><b>{E(n)}</b>: {E(t)}</li>' for n, t in notes(b)) + '</ul>' if notes(b) else '')
def notes(b): return [(m.group(1), m.group(2)) for m in (re.match(r'^\* (.+?): (.+)$', l) for l in b['spec'].split('\n')) if m]
def shots(sim, which=(1, 3)):
    S = [(i, simpic(sim, i)) for i in which]; name = name_of(0, sim)
    return ''.join(f'<div class="fig shot"><img src="{s.as_uri()}"><div class="cap">Simulated training screen: {E(name)} ({MOMENT[i]}). It is a simplified copy, not the real product.</div></div>' for i, s in S if s.exists())
def lab_picture(l): f = LABPIC / f'{l["id"]}.{LG}.jpg'; f = f if LG != 'en' and f.exists() else LABPIC / f'{l["id"]}.jpg'; return f if l['type'] != 'sim' and f.exists() else None
def lab_caption(l): return f'The lab "{l["title"]}" on the platform. Simulated environment with synthetic data.'
def video_line(i): return f'This lesson has an animated video on the platform: {name_of(1, i)}. It can also be downloaded for use without internet.'
def resource(key):
    r = RESRC[key]; return f'<li><b>{E(r["title"])}</b>. {E(r["org"])}. {E(r["version"])}. <a href="{E(r["url"])}">{E(r["url"])}</a> <span class="muted">({E(r["licence"])})</span></li>'


def lab_html(l, solutions=False, spaces=False):
    o = [f'<div class="small muted">{"Simulated environment with synthetic data" if l["type"] != "local" else "For your own computer"} · about {l["minutes"]} minutes</div>', l['introH']]
    if l['type'] == 'sim': o.append(shots(l['spec']['sim'], (1, 2, 3)))
    if lab_picture(l): o.append(f'<div class="fig shot"><img src="{lab_picture(l).as_uri()}"><div class="cap">{E(lab_caption(l))}</div></div>')
    if l.get('gridH'): o.append(f'<div class="keep"><p class="small"><b>The table at the start</b></p>{l["gridH"]}</div>')
    for i, t in enumerate(l['tasksH'], 1):
        o.append(f'<div class="box keep"><h4>Task {i}</h4>{t["task"]}' + (f'<p class="small"><b>Hint.</b> {re.sub("^<p>|</p>$", "", t["hint"])}</p>' if t['hint'] else '') + (f'<p class="small"><b>One solution</b></p><pre>{E(t["solution"])}</pre>' if solutions and t['solution'] else lines(3) if spaces else '') + '</div>')
    for s in l['sectionsH']: o.append(f'<div class="box"><h4>{E(s["title"])}</h4>{s["prompt"]}' + (lines(7) if spaces else '') + (f'<div class="small"><b>Example</b>{s["example"]}</div>' if s['example'] and not spaces else '') + '</div>')
    if l['type'] == 'scenario':
        N = l['spec']['nodes']; o.append('<p class="small muted">On the platform you take the decisions one after another and see their effect. On paper, discuss each situation in the group, choose an answer and give your reason.</p>')
        for i, (nid, n) in enumerate([x for x in N.items() if not x[1].get('end')], 1): o.append(f'<div class="box keep"><h4>Situation {i}</h4><p>{mdi(n["text"])}</p>' + ''.join(f'<div class="q o" style="margin:3pt 0"><span class="sq" style="display:inline-block;width:9pt;height:9pt;border:.9pt solid #444;margin-right:6pt"></span>{"<b class=ok>Good choice.</b> " if solutions and x.get("ok", True) else ""}{mdi(x["t"])}' + (f'<br><span class="small muted">{mdi(x["fb"])}</span>' if solutions else '') + '</div>' for x in n['options']) + (lines(2) if spaces else '') + '</div>')
    if l.get('localH'): o.append(l['localH'])
    if solutions and l.get('debriefH'): o.append('<h4>What to remember</h4>' + l['debriefH'])
    return ''.join(o)


def lesson_html(k, l, A, LABS):
    o = [f'<div class="box"><b>After this lesson you can</b><ul>' + ''.join(f'<li>{x}</li>' for x in l['objH']) + f'</ul><span class="small muted">About {l["minutes"]} minutes' + (f' · Topics: {E(", ".join(l["topics"]))}' if l['topics'] else '') + '</span></div>']
    for b in l['blocks']:
        t = b['t']
        if t == 'md': o.append(b['html'])
        elif t == 'steps': o.append(f'<div class="box steps"><h3>Step by step: {E(b["title"])}</h3>{b["html"]}</div>')
        elif t == 'example': o.append(f'<div class="box gold"><h3>Example: {E(b["title"])}</h3>{b["html"]}</div>')
        elif t == 'more': o.append(f'<div class="box"><h4>{E(b["title"])}</h4>{b["html"]}</div>')
        elif t == 'exercise': o.append(f'<div class="box ex"><h3>Exercise: {E(b["title"])}</h3>{b["html"]}<p class="small muted">The answer is at the end of this manual.</p></div>')
        elif t == 'check': o.append('<div class="box"><h3>Check your understanding</h3>' + ''.join(question(q, i + 1) for i, q in enumerate(b['qs'])) + '</div>')
        elif t == 'summary': o.append('<div class="box gold keep"><h3>Key points</h3><ul>' + ''.join(f'<li>{x}</li>' for x in b['itemsH']) + '</ul></div>')
        elif t == 'callout': o.append(f'<div class="box {dict(warning="red", version="blue", tip="gold").get(b["kind"], "")} keep"><b>{dict(note="Note", tip="Tip", warning="Take care", version="Version note")[b["kind"]]}.</b> {b["html"]}</div>')
        elif t == 'diagram': o.append(figure(k, b, A))
        elif t == 'sim': o.append(f'<div class="box"><b>Practise on the platform.</b> This lesson includes a system simulation: {E(name_of(0, b["id"]))}.</div>' + shots(b['id']))
        elif t == 'video': o.append(f'<div class="box small"><b>Video.</b> {E(video_line(b["id"]))}</div>')
        elif t == 'lab' and b['id'] in LABS: o.append(f'<div class="box"><b>Practice lab.</b> {E(LABS[b["id"]]["title"])}. The instructions are in the section "Practice labs".</div>')
    return ''.join(o)


def all_lessons(k): return [(m, l) for m in k['modules'] for l in m['lessons']]
def printed(k): return {a: b for a, b in k.items() if a != 'professions'}  # this field is used for recommendations only, a change needs no new documents
def labs_of(k, LABS): return [LABS[i] for i in dict.fromkeys(b['id'] for _, l in all_lessons(k) for b in l['blocks'] if b['t'] == 'lab') if i in LABS]
def criteria(k, LABS):
    n = len([x for x in labs_of(k, LABS) if x['type'] != 'local']); return '<ul>' + ''.join(f'<li>{x}</li>' for x in [f'Finish all {len(all_lessons(k))} lessons.', f'Score at least 70% in the {len(k["modules"])} module quizzes.'] + ([f'Complete the {n} practice labs on the platform.'] if n else []) + ['Score at least 75% in the final assessment.', 'For a certification pathway: pass the practical assignment with at least 70%.']) + '</ul>'


class Toc:
    def __init__(self): self.i = []
    def add(self, lvl, title): n = f's{len(self.i)}'; self.i.append((lvl, title, n)); return n
    def html(self): return '<h1>Contents</h1><ul class="toc">' + ''.join(f'<li class="l{v}"><a href="#{n}">{E(t)}</a></li>' for v, t, n in self.i) + '</ul>'


def manual(k, A, LABS):
    T = Toc(); B = []; h1 = lambda t: B.append(f'<h1 id="{T.add(1, t)}">{E(t)}</h1>'); h2 = lambda t: B.append(f'<h2 id="{T.add(2, t)}">{E(t)}</h2>')
    h1('About this course'); B += [k['descriptionH'], k['introH'], facts(k), '<h3>What you will be able to do</h3><ul>' + ''.join(f'<li>{E(x)}</li>' for x in k['outcomes']) + '</ul><h3>Competencies</h3><ul>' + ''.join(f'<li>{E(x)}</li>' for x in k['competencies']) + '</ul><h3>To complete the course</h3>' + criteria(k, LABS), '<h3>How to use this manual</h3><p>Read one lesson at a time and do the exercise before you look at the answer. Coloured boxes show what kind of text you are reading: steps to follow, an example, an exercise or the key points. If you study in class, bring the participant workbook as well. If you study online, the platform shows the same lessons with interactive diagrams, simulations and quizzes.</p>']
    for i, m in enumerate(k['modules'], 1):
        h1(f'Module {i}: {m["title"]}'); B.append(m['introH'])
        for j, l in enumerate(m['lessons'], 1): h2(f'{i}.{j} {l["title"]}'); B.append(lesson_html(k, l, A, LABS))
        h2(f'Review questions for module {i}'); B.append('<p class="small muted">The same questions, in another order, form the module quiz on the platform. Your trainer has the answers.</p>' + ''.join(question(q, n + 1, ctx=m['id']) for n, q in enumerate(m['quiz'])))
    L = labs_of(k, LABS)
    if L:
        h1('Practice labs'); B.append('<p>Do these labs on the platform, where each step is checked. Simulated environments contain synthetic data only.</p>')
        for l in L: h2(l['title']); B.append(lab_html(l))
    if k.get('assignment'):
        a = k['assignment']; h1('Practical assignment'); B.append(f'<h2>{E(a["title"])}</h2><p class="muted">About {a["hours"]} hours. The pass mark is 70%.</p>{a["html"]}' + rubric(a))
    h1('Answers to the exercises and checks')
    for m, l in all_lessons(k):
        ex = [b for b in l['blocks'] if b['t'] == 'exercise' and b['answerH']]; ck = [q for b in l['blocks'] if b['t'] == 'check' for q in b['qs']]
        if ex or ck: B.append(f'<h3>{E(l["title"])}</h3>' + ''.join(f'<p><b>{E(b["title"])}</b></p>{b["answerH"]}' for b in ex) + ('<p class="small"><b>Check your understanding:</b></p><ol class="small">' + ''.join(f'<li>{answer(q)}</li>' for q in ck) + '</ol>' if ck else ''))
    if k.get('checklists'):
        for c in k['checklists']: h1(c['title']); B.append('<ul class="tick">' + ''.join(f'<li>{E(x)}</li>' for x in c['items']) + '</ul>')
    h1('Glossary'); B.append('<table>' + ''.join(f'<tr><th style="width:42mm">{E(a)}</th><td>{E(b)}</td></tr>' for a, b in k['glossary']) + '</table>')
    h1('References and further reading'); keys = dict.fromkeys(x for _, l in all_lessons(k) for b in l['blocks'] if b['t'] == 'read' for x in b['keys']); B.append('<ul>' + ''.join(resource(x) for x in keys) + '</ul><p class="small muted">This manual is original text. The sources above were used to check facts and are the place to look for changes after the date on the cover.</p>')
    return page(cover(k, 'Participant manual') + T.html() + ''.join(B))


def answer(q):
    if q['type'] == 'tf': return tr('True' if q['a'] else 'False')
    if q['type'] == 'match': return '; '.join(f'{E(a)} → {E(b)}' for a, b in q['pairs'])
    if q['type'] == 'short': return E((' ou ' if LG == 'fr' else ' or ').join(q['accept'][:2]))
    return '; '.join(q['okh'])
def rubric(a): return '<h3>How the work is graded</h3><table><tr><th>Criterion</th><th>Points</th><th>What good work shows</th></tr>' + ''.join(f'<tr><td><b>{E(r["crit"])}</b></td><td>{r["pts"]:g}</td><td>{E(r["desc"])}</td></tr>' for r in a['rubric']) + '</table>'


def workbook(k, A, LABS):
    B = ['<h1>My learning record</h1><p>Name: ______________________________ &nbsp; Institution: ______________________________</p><p>Start date: ______________ &nbsp; Planned end date: ______________</p><table><tr><th>Module and lesson</th><th style="width:24mm">Date done</th><th style="width:24mm">Quiz score</th></tr>']
    for i, m in enumerate(k['modules'], 1): B.append(f'<tr><td><b>Module {i}: {E(m["title"])}</b></td><td></td><td></td></tr>' + ''.join(f'<tr><td>{i}.{j} {E(l["title"])}</td><td></td><td style="background:#eee"></td></tr>' for j, l in enumerate(m['lessons'], 1)))
    B.append('<tr><td><b>Final assessment</b></td><td></td><td></td></tr><tr><td><b>Practical assignment</b></td><td></td><td></td></tr></table><h3>My goals</h3><p>What do you want to do better at work after this course? Write two goals.</p>' + lines(5))
    for i, m in enumerate(k['modules'], 1):
        B.append(f'<h1>Module {i}: {E(m["title"])}</h1>{m["introH"]}<p><b>Before you start:</b> what do you already know about this subject, and what is unclear?</p>{lines(3)}')
        for j, l in enumerate(m['lessons'], 1):
            B.append(f'<h2>{i}.{j} {E(l["title"])}</h2><ul class="tick small">' + ''.join(f'<li>{x}</li>' for x in l['objH']) + '</ul><p class="small muted">Tick each objective when you can do it without help.</p>')
            sm = next((b for b in l['blocks'] if b['t'] == 'summary'), None)
            if sm: B.append('<div class="box keep"><h4>Key points in my own words</h4><p class="small">Write one sentence from your own workplace next to each point.</p><table>' + ''.join(f'<tr><td style="width:52%">{x}</td><td style="height:26pt"></td></tr>' for x in sm['itemsH']) + '</table></div>')
            for b in l['blocks']:
                if b['t'] == 'steps': B.append(f'<div class="box steps"><h4>Do it: {E(b["title"])}</h4>{b["html"]}<p class="small"><b>What happened? What was difficult?</b></p>{lines(3)}</div>')
                if b['t'] == 'exercise': B.append(f'<div class="box ex"><h4>Exercise: {E(b["title"])}</h4>{b["html"]}{lines(6)}</div>')
                if b['t'] == 'check': B.append('<div class="box"><h4>Check your understanding</h4>' + ''.join(question(q, n + 1, ctx='wb') for n, q in enumerate(b['qs'])) + '</div>')
            B.append(f'<p><b>How will you use this lesson at work?</b></p>{lines(3)}')
    if k.get('assignment'): a = k['assignment']; B.append(f'<h1>Planning my practical assignment</h1><h3>{E(a["title"])}</h3>{a["html"]}<table><tr><th>Part</th><th>What I will do</th><th style="width:26mm">By when</th></tr>' + ''.join(f'<tr><td>{E(r["crit"])}</td><td style="height:40pt"></td><td></td></tr>' for r in a['rubric']) + '</table>')
    B.append('<h1>My action plan</h1><p>Choose three things from this course that you will do in the next four weeks. Share the plan with your supervisor.</p><table><tr><th>What I will do</th><th style="width:34mm">With whom</th><th style="width:26mm">By when</th><th style="width:26mm">Done</th></tr>' + '<tr><td style="height:58pt"></td><td></td><td></td><td></td></tr>' * 3 + '</table><p>Supervisor: ______________________________ &nbsp; Date: ______________</p><h3>Notes</h3>' + lines(14))
    return page(cover(k, 'Participant workbook') + ''.join(B))


def exercises(k, A, LABS):
    T = Toc(); B = []
    for i, m in enumerate(k['modules'], 1):
        t = f'Module {i}: {m["title"]}'; B.append(f'<h1 id="{T.add(1, t)}">{E(t)}</h1>')
        for j, l in enumerate(m['lessons'], 1):
            P = [b for b in l['blocks'] if b['t'] in ('steps', 'exercise')]
            if P: t = f'{i}.{j} {l["title"]}'; B.append(f'<h2 id="{T.add(2, t)}">{E(t)}</h2>' + ''.join(f'<div class="box steps"><h3>Procedure: {E(b["title"])}</h3>{b["html"]}</div>' if b['t'] == 'steps' else f'<div class="box ex"><h3>Exercise: {E(b["title"])}</h3>{b["html"]}{lines(5)}</div>' for b in P))
    L = labs_of(k, LABS)
    if L:
        B.append(f'<h1 id="{T.add(1, "Practice labs")}">Practice labs</h1>')
        for l in L: B.append(f'<h2 id="{T.add(2, l["title"])}">{E(l["title"])}</h2>' + lab_html(l, spaces=l['type'] in ('worksheet', 'scenario')))
    B.append(f'<h1 id="{T.add(1, "Solutions")}">Solutions</h1>')
    for m, l in all_lessons(k):
        ex = [b for b in l['blocks'] if b['t'] == 'exercise' and b['answerH']]
        if ex: B.append(f'<h3>{E(l["title"])}</h3>' + ''.join(f'<p><b>{E(b["title"])}</b></p>{b["answerH"]}' for b in ex))
    for l in L:
        if any(t['solution'] for t in l['tasksH']): B.append(f'<h3>Lab: {E(l["title"])}</h3>' + ''.join(f'<p class="small"><b>Task {n}</b></p><pre>{E(t["solution"])}</pre>' for n, t in enumerate(l['tasksH'], 1) if t['solution']))
    return page(cover(k, 'Practical exercise book') + T.html() + ''.join(B))


def assessment(k, key=False):
    B = [] if key else ['<h1 class="first">Knowledge assessment</h1><p>Name: ______________________________ &nbsp; Date: ______________ &nbsp; Score: ______ / ______</p><p class="small">Part A follows the modules. The pass mark for each module is 70%. Part B is the final assessment: 60 minutes, pass mark 75%. Work alone and without notes.</p>']
    B.insert(0, '')
    for i, m in enumerate(k['modules'], 1): B.append(f'<h2>{"Part A · " if not key else ""}Module {i}: {E(m["title"])}</h2>' + ''.join(question(q, n + 1, key, ctx='as' + m['id']) for n, q in enumerate(m['quiz'])))
    B.append(f'<h1>{"Part B · " if not key else ""}Final assessment</h1>' + ''.join(question(q, n + 1, key, ctx='asx') for n, q in enumerate(k['exam'])) + ('' if key else '<p class="small muted">On the platform the final assessment also draws questions from Part A, in a random order.</p>'))
    if key:
        B.append('<h1>Answers to the exercises</h1>' + ''.join(f'<h3>{E(l["title"])}</h3>' + ''.join(f'<p><b>{E(b["title"])}</b></p>{b["answerH"]}' for b in l['blocks'] if b['t'] == 'exercise' and b['answerH']) for _, l in all_lessons(k)))
        if k.get('assignment'): B.append('<h1>Practical assignment: grading</h1>' + k['assignment']['html'] + rubric(k['assignment']))
        return page(cover(k, 'Answer key · trainers only', 'Confidential: for trainers and assessors. Do not print for participants, publish or store in a shared folder.') + '<div class="box red"><b>For trainers only.</b> Keep this document away from participants.</div>' + ''.join(B))
    return page(cover(k, 'Knowledge assessment') + ''.join(B))


def trainer(k, A, LABS):
    T = Toc(); B = []; h1 = lambda t: B.append(f'<h1 id="{T.add(1, t)}">{E(t)}</h1>'); h2 = lambda t: B.append(f'<h2 id="{T.add(2, t)}">{E(t)}</h2>'); hours = sum(l['minutes'] for _, l in all_lessons(k))
    h1('Before the course'); B += [facts(k), k['trainerH'], '<h3>Competencies you will assess</h3><ul>' + ''.join(f'<li>{E(x)}</li>' for x in k['competencies']) + '</ul>', '<h3>Materials</h3><ul class="tick"><li>Participant manual and workbook, one for each participant</li><li>Training presentation with speaker notes</li><li>Practical exercise book</li><li>One account per participant on the platform, tested before day 1</li><li>Projector, flip chart, markers and spare printed pages in case of a power cut</li>' + ''.join(f'<li>Lab: {E(l["title"])}</li>' for l in labs_of(k, LABS)) + '</ul>']
    h1('Session plan'); B.append(f'<p>The lessons need about {round(hours / 60, 1):g} hours of guided time. Add breaks and time for the labs and the assignment.</p><table><tr><th>Lesson</th><th style="width:16mm">Minutes</th><th>Objective to reach</th><th>Main activity</th></tr>')
    for i, m in enumerate(k['modules'], 1):
        B.append(f'<tr style="break-after:avoid"><th colspan="4">Module {i}: {E(m["title"])}</th></tr>')
        for j, l in enumerate(m['lessons'], 1):
            a = next((b for b in l['blocks'] if b['t'] in ('sim', 'lab')), None) or next((b for b in l['blocks'] if b['t'] == 'exercise'), None); act = '' if not a else ('Simulation: ' + name_of(0, a['id']) if a['t'] == 'sim' else 'Lab: ' + LABS[a['id']]['title'] if a['t'] == 'lab' and a['id'] in LABS else 'Exercise: ' + a.get('title', '')); B.append(f'<tr><td>{i}.{j} {E(l["title"])}</td><td>{l["minutes"]}</td><td>{l["objH"][0] if l["objH"] else ""}</td><td>{E(act)}</td></tr>')
    B.append('</table>')
    for i, m in enumerate(k['modules'], 1):
        h1(f'Module {i}: {m["title"]}'); B.append(m['introH'])
        for j, l in enumerate(m['lessons'], 1):
            h2(f'{i}.{j} {l["title"]}'); mins = l['minutes']; ex = [b for b in l['blocks'] if b['t'] == 'exercise']; eg = next((b for b in l['blocks'] if b['t'] == 'example'), None); st = next((b for b in l['blocks'] if b['t'] == 'steps'), None); ck = [q for b in l['blocks'] if b['t'] == 'check' for q in b['qs']]; sm = next((b for b in l['blocks'] if b['t'] == 'summary'), None); heads = [md_text(x) for b in l['blocks'] if b['t'] == 'md' for x in re.findall(r'<h3>(.*?)</h3>', b['html'])]
            B.append('<p><b>Objectives.</b> ' + '; '.join(l['objH']) + '.</p><table><tr><th style="width:18mm">Minutes</th><th style="width:26mm">Activity</th><th>What to do</th></tr>')
            parts = [(0.12, 'Start', f'Tell the story of the example {E(quoted(eg["title"]), quote=False)} or ask who has seen a similar situation. Collect two or three answers.' if eg else 'Ask what participants already do in this area.'), (0.33, 'Explain', 'Use the slides. Cover: ' + E('; '.join(heads)) + '.' if heads else 'Use the slides for this lesson.'), (0.25, 'Show', f'Demonstrate {E(quoted(st["title"]), quote=False)} step by step. Then let a participant repeat it while the group gives the instructions.' if st else 'Demonstrate the procedure.'), (0.2, 'Practise', ('Exercise ' + E(quoted(ex[0]['title']), quote=False) + ' in pairs. Walk around and look at the work before you show the answer.') if ex else 'Start the simulation or lab in pairs.'), (0.1, 'Close', 'Ask the check questions. Repeat the key points and let each participant write one use at work.')]
            for share, a, what in parts: B.append(f'<tr><td>{max(3, round(mins * share))}</td><td><b>{a}</b></td><td>{what}</td></tr>')
            B.append('</table>')
            if ex: B.append(''.join(f'<div class="box gold"><h4>Answer: {E(b["title"])}</h4>{b["answerH"]}</div>' for b in ex if b['answerH']))
            wrong = [q for q in ck if q['type'] == 'mcq' and q.get('whyh')]
            if wrong: B.append('<div class="box"><h4>Check questions and what to say</h4>' + ''.join(f'<p>{q["qh"]}<br><b class="ok">{answer(q)}</b> <span class="small muted">{q["whyh"]}</span></p>' for q in wrong) + '</div>')
            if sm: B.append('<p class="small"><b>End with these points:</b> ' + ' '.join(sm['itemsH']) + '</p>')
    if labs_of(k, LABS):
        h1('Leading the practice labs'); B.append('<p>Let participants work in pairs: one reads the task, the other types, and they change roles after each task. Give a hint before you show a solution.</p>')
        for l in labs_of(k, LABS): h2(l['title']); B.append(lab_html(l, solutions=True))
    if k.get('assignment'): a = k['assignment']; h1('Practical assignment and grading'); B.append(f'<h3>{E(a["title"])}</h3>{a["html"]}{rubric(a)}<h3>Grading well</h3><ul><li>Read the whole work once before you give points.</li><li>Give points for each criterion separately and write one sentence for each.</li><li>Name one strength and one thing to improve. Be specific.</li><li>Below 70%, return the work with clear instructions and a date.</li><li>Check that the work contains no real patient data. If it does, delete it and speak with the participant.</li></ul>')
    h1('After the course'); B.append('<h3>Participant feedback form</h3><table><tr><th>Statement</th><th>Disagree</th><th>Partly</th><th>Agree</th></tr>' + ''.join(f'<tr><td>{x}</td><td></td><td></td><td></td></tr>' for x in ['I can do the tasks listed in the objectives.', 'The examples match my work.', 'There was enough time to practise.', 'The trainer answered my questions.', 'I know what I will do differently next week.']) + '</table><p>What should we change?</p>' + lines(4) + '<h3>Report of the trainer</h3><table>' + ''.join(f'<tr><th style="width:62mm">{x}</th><td style="height:24pt"></td></tr>' for x in ['Dates and place', 'Participants enrolled / completed', 'Average score of the final assessment', 'Assignments passed', 'Technical problems', 'Participants who need follow-up', 'Changes proposed for the course']) + '</table>')
    return page(cover(k, 'Trainer and facilitator guide') + T.html() + ''.join(B))


def quickref(k):
    B = [f'<h1 class="first">{E(k["title"])} at a glance</h1><p class="small muted">{E(k["version"])}</p>']
    for i, m in enumerate(k['modules'], 1):
        B.append(f'<h2>{i}. {E(m["title"])}</h2>')
        for l in m['lessons']:
            sm = next((b for b in l['blocks'] if b['t'] == 'summary'), None); st = [b for b in l['blocks'] if b['t'] == 'steps']; tb = next((x for b in l['blocks'] if b['t'] == 'md' for x in re.findall(r'<table.*?</table>', b['html'], re.S)), ''); pre = [x for b in l['blocks'] if b['t'] in ('md', 'steps') for x in re.findall(r'<pre.*?</pre>', b['html'], re.S)]
            B.append(f'<div class="box"><h4>{E(l["title"])}</h4>' + ('<ul>' + ''.join(f'<li>{x}</li>' for x in sm['itemsH']) + '</ul>' if sm else '') + ''.join(f'<p class="small"><b>{E(b["title"])}{chr(160) if LG == "fr" else ""}:</b></p><div class="small steps">{b["html"]}</div>' for b in st[:1]) + (tb if len(tb) < 1600 else '') + ''.join(x for x in pre[:1] if len(x) < 700) + '</div>')
    B.append('<h2>Terms</h2><table>' + ''.join(f'<tr><th style="width:42mm">{E(a)}</th><td>{E(b)}</td></tr>' for a, b in k['glossary']) + '</table>')
    return page(cover(k, 'Quick reference guide') + ''.join(B))


def config(k, A, LABS):
    lessons = [(m, l) for m, l in all_lessons(k) if any(b['t'] == 'steps' or (b['t'] == 'md' and '<pre' in b['html']) for b in l['blocks'])]
    B = [f'<h1 class="first">{E(k.get("configTitle") or "Technical configuration guide")}</h1>', k['configH'], '<h1>Procedures from the course</h1><p>Each procedure is explained in the participant manual. Test every change on a system that is not in use before you apply it to the live system.</p>']
    for m, l in lessons: B.append(f'<h2>{E(l["title"])}</h2>' + ''.join(f'<div class="box steps"><h3>{E(b["title"])}</h3>{b["html"]}</div>' if b['t'] == 'steps' else ''.join(re.findall(r'<pre.*?</pre>', b['html'], re.S)) if b['t'] == 'md' else f'<div class="box red"><b>Take care.</b> {b["html"]}</div>' if b['t'] == 'callout' and b['kind'] == 'warning' else '' for b in l['blocks']))
    return page(cover(k, 'Technical configuration guide') + ''.join(B))


def checklist(k):
    a = ''.join(f'<h1 class="first">{E(c["title"])}</h1><p>Site: ______________________________ &nbsp; Responsible: ______________________________ &nbsp; Date: ______________</p><table><tr><th style="width:8mm"></th><th>Item</th><th style="width:34mm">Responsible</th><th style="width:26mm">Date</th><th style="width:36mm">Remarks</th></tr>' + ''.join(f'<tr><td style="font-size:14pt;text-align:center">☐</td><td>{E(x)}</td><td></td><td></td><td></td></tr>' for x in c['items']) + '</table>' for c in k['checklists'])
    return page(cover(k, 'Implementation checklist') + a + '<h2>Open problems</h2><table><tr><th>Problem</th><th style="width:34mm">Action by</th><th style="width:26mm">Due</th></tr>' + '<tr><td style="height:34pt"></td><td></td><td></td></tr>' * 5 + '</table><p>Signature: ______________________________</p>')


# ───────── Word (.docx) participant manual ─────────
class H2D(HTMLParser):
    """Small HTML → python-docx converter for the platform's own Markdown output."""
    def __init__(self, D, doc, target=None): super().__init__(); self.D, self.doc, self.t = D, doc, target or doc; self.p = None; self.st = []; self.fmt = []; self.pre = False; self.tb = None; self.new = False; self.url = None
    def para(self, style=None): self.p = self.t.add_paragraph(style=style); return self.p
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('ul', 'ol'): self.st.append(tag); self.p = None; self.num = self.D.new_num(self.doc) if tag == 'ol' else getattr(self, 'num', None)
        elif tag == 'li': lvl = len(self.st); self.para('List Bullet' if self.st[-1] == 'ul' else 'List Number') if lvl == 1 else self.para('List Bullet 2' if self.st[-1] == 'ul' else 'List Number 2'); self.D.set_num(self.p, self.num) if self.st[-1] == 'ol' else None; self.new = True
        elif tag == 'p': self.para() if self.p is None or not self.st else None
        elif tag in ('h3', 'h4'): self.para('Heading 3' if tag == 'h3' else 'Heading 4')
        elif tag == 'pre': self.pre = True; self.para('Code')
        elif tag in ('b', 'i', 'code', 'a'):
            if tag == 'code' and self.pre: return
            self.fmt.append(tag)
        elif tag == 'blockquote': self.quote = True
        elif tag == 'table': self.tb = []
        elif tag == 'tr' and self.tb is not None: self.tb.append([])
        elif tag in ('td', 'th') and self.tb is not None: self.tb[-1].append(['', tag == 'th'])
        elif tag == 'br' and self.p is not None: self.p.add_run().add_break()
    def handle_endtag(self, tag):
        if tag in ('ul', 'ol'): self.st.pop(); self.p = None
        elif tag in ('p', 'h3', 'h4'): self.p = None if not self.st else self.p
        elif tag == 'li': self.p = None
        elif tag == 'pre': self.pre = False; self.p = None
        elif tag in ('b', 'i', 'code', 'a') and self.fmt and self.fmt[-1] == tag: self.fmt.pop()
        elif tag == 'table' and self.tb: self.D.table(self.t, self.tb); self.tb = None; self.p = None
    def handle_data(self, d):
        if self.tb is not None:
            if self.tb and self.tb[-1]: self.tb[-1][-1][0] += d
            return
        if not d.strip() and self.p is None: return
        if self.p is None: self.para()
        r = self.p.add_run(d if self.pre else re.sub(r'[ \t\r\n]+', ' ', d)); r.bold = 'b' in self.fmt or None; r.italic = 'i' in self.fmt or None
        if 'code' in self.fmt: r.style = 'Code Char'


class Docx:
    def __init__(self, k, A, LABS): self.k, self.A, self.L = k, A, LABS
    def build(self, path):
        from docx import Document
        from docx.enum.style import WD_STYLE_TYPE
        from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
        from docx.oxml import OxmlElement
        from docx.oxml.ns import qn
        from docx.shared import Pt, RGBColor, Mm
        self.qn, self.Ox, self.Pt, self.Mm, self.RGB, self.AL = qn, OxmlElement, Pt, Mm, RGBColor, WD_ALIGN_PARAGRAPH
        k = self.k; d = Document(); s = d.sections[0]; s.page_width, s.page_height = Mm(210), Mm(297); s.left_margin = s.right_margin = Mm(22); s.top_margin = Mm(22); s.bottom_margin = Mm(20); s.different_first_page_header_footer = True
        d.core_properties.title = tr(f"{k['code']} {k['title']}: participant manual"); d.core_properties.author = tr(ACADEMY); d.core_properties.subject = k['summary'][:250]; d.core_properties.language = 'fr-FR' if LG == 'fr' else 'en-GB'
        g, dk = RGBColor(0x1B, 0x7A, 0x3D), RGBColor(0x0F, 0x4D, 0x26); st = d.styles; st['Normal'].font.name = 'Arial'; st['Normal'].font.size = Pt(11); st['Normal'].paragraph_format.space_after = Pt(7); st['Normal'].paragraph_format.line_spacing = 1.15; st['Normal'].element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial')
        for n, z, b in [('Heading 1', 20, 18), ('Heading 2', 15, 16), ('Heading 3', 12.5, 12), ('Heading 4', 11.5, 8)]: h = st[n]; h.font.name = 'Arial'; h.font.size = Pt(z); h.font.bold = True; h.font.italic = False; h.font.color.rgb = dk; h.paragraph_format.space_before = Pt(b); h.paragraph_format.space_after = Pt(5); h.paragraph_format.keep_with_next = True; rf = h.element.get_or_add_rPr().get_or_add_rFonts(); [rf.attrib.pop(qn('w:' + x), None) for x in ('asciiTheme', 'hAnsiTheme', 'eastAsiaTheme', 'cstheme')]; rf.set(qn('w:ascii'), 'Arial'); rf.set(qn('w:hAnsi'), 'Arial')
        st['Heading 1'].paragraph_format.page_break_before = True
        c = st.add_style('Code', WD_STYLE_TYPE.PARAGRAPH); c.base_style = st['Normal']; c.font.name = 'Courier New'; c.font.size = Pt(9); c.paragraph_format.line_spacing = 1.0; c.paragraph_format.left_indent = Mm(3); self.shade(c.element.get_or_add_pPr(), 'F3F6F4'); cc = st.add_style('Code Char', WD_STYLE_TYPE.CHARACTER); cc.font.name = 'Courier New'; cc.font.size = Pt(9.5); cap = st['Caption']; cap.font.name = 'Arial'; cap.font.size = Pt(9); cap.font.bold = False; cap.font.italic = False; cap.font.color.rgb = RGBColor(0x59, 0x59, 0x59)
        # cover
        p = d.add_paragraph(); p.add_run().add_picture(str(ROOT / 'public/icons/logo.png'), width=Mm(58)); p.paragraph_format.space_after = Pt(110); p = d.add_paragraph(); r = p.add_run('Participant manual'); r.bold = True; r.font.size = Pt(15); r.font.color.rgb = RGBColor(0x8A, 0x6D, 0x0E); p = d.add_paragraph(style='Title'); r = p.add_run(k['title']); t = st['Title']; t.font.name = 'Arial'; t.font.size = Pt(32); t.font.bold = True; t.font.color.rgb = dk; rf = t.element.get_or_add_rPr().get_or_add_rFonts(); [rf.attrib.pop(qn('w:' + x), None) for x in ('asciiTheme', 'hAnsiTheme', 'eastAsiaTheme', 'cstheme')]; rf.set(qn('w:ascii'), 'Arial'); rf.set(qn('w:hAnsi'), 'Arial'); b = t.element.pPr.find(qn('w:pBdr')); t.element.pPr.remove(b) if b is not None else None
        d.add_paragraph(k['summary']).runs[0].font.size = Pt(13); p = d.add_paragraph(f"{k['code']} · {aca(k)} · {k.get('levelname') or ''}\n{k['version']} · Content checked: {k['reviewed']}"); p.paragraph_format.space_before = Pt(120); d.add_paragraph('Issued by the Digital Health Academy. Original training material under the Apache License 2.0. This is not an official publication or certification of the software owner.').runs[0].font.size = Pt(9)
        # header, footer, contents
        hp = s.header.paragraphs[0]; hp.text = f"{k['code']} · Participant manual"; hp.runs[0].font.size = Pt(9); fp = s.footer.paragraphs[0]; fp.add_run('Digital Health Academy · Page ').font.size = Pt(9); self.field(fp, 'PAGE'); self.H(d, 'Contents', 1); self.toc(d)
        self.H(d, 'About this course', 1); self.h(d, k['descriptionH'] + k['introH']); self.table(d, [[['Academy', 1], [aca(k), 0]], [['Level', 1], [f"{k.get('levelname')} · {k['difficulty']}", 0]], [['Time needed', 1], [f"about {round(k['minutes'] / 60)} hours, including the practical assignment", 0]], [['For', 1], [k['audience'], 0]], [['Before you start', 1], ['; '.join(k['prereq']), 0]], [['Software version', 1], [k['version'], 0]]], head=False)
        self.H(d, 'What you will be able to do', 3); [d.add_paragraph(x, style='List Bullet') for x in k['outcomes']]; self.H(d, 'Competencies', 3); [d.add_paragraph(x, style='List Bullet') for x in k['competencies']]; self.H(d, 'To complete the course', 3); self.h(d, criteria(k, self.L))
        for i, m in enumerate(k['modules'], 1):
            self.H(d, f'Module {i}: {m["title"]}', 1); self.h(d, m['introH'])
            for j, l in enumerate(m['lessons'], 1): self.H(d, f'{i}.{j} {l["title"]}', 2); self.lesson(d, l)
            self.H(d, f'Review questions for module {i}', 2); [self.q(d, q, n + 1) for n, q in enumerate(m['quiz'])]
        L = labs_of(k, self.L)
        if L:
            self.H(d, 'Practice labs', 1); d.add_paragraph('Do these labs on the platform, where each step is checked. Simulated environments contain synthetic data only.')
            for l in L:
                self.H(d, l['title'], 2); self.h(d, l['introH'])
                if l['type'] == 'sim': [self.img(d, f, f'Simulated training screen: {name_of(0, l["spec"]["sim"])} ({MOMENT[i]}). It is a simplified copy, not the real product.') for i in (1, 2, 3) for f in [simpic(l["spec"]["sim"], i)] if f.exists()]
                elif lab_picture(l): self.img(d, lab_picture(l), lab_caption(l))
                if l.get('gridH'): self.H(d, 'The table at the start', 4); self.h(d, l['gridH'])
                for n, t in enumerate(l['tasksH'], 1): self.H(d, f'Task {n}', 4); self.h(d, t['task'])
                for x in l['sectionsH']: self.H(d, x['title'], 4); self.h(d, x['prompt'])
                if l.get('localH'): self.h(d, l['localH'])
        if k.get('assignment'): a = k['assignment']; self.H(d, 'Practical assignment', 1); self.H(d, a['title'], 2); self.h(d, a['html']); self.H(d, 'How the work is graded', 3); self.table(d, [[['Criterion', 1], ['Points', 1], ['What good work shows', 1]]] + [[[r['crit'], 0], [f"{r['pts']:g}", 0], [r['desc'], 0]] for r in a['rubric']], widths=[45, 18, 103])
        self.H(d, 'Answers to the exercises and checks', 1)
        for m, l in all_lessons(k):
            ex = [b for b in l['blocks'] if b['t'] == 'exercise' and b['answerH']]; ck = [q for b in l['blocks'] if b['t'] == 'check' for q in b['qs']]; self.H(d, l['title'], 3) if ex or ck else None
            for b in ex: d.add_paragraph().add_run(b['title']).bold = True; self.h(d, b['answerH'])
            if ck: d.add_paragraph('Check your understanding: ' + ' | '.join(f'{n}. {md_text(answer(q))}' for n, q in enumerate(ck, 1)))
        for c in k.get('checklists') or []: self.H(d, c['title'], 1); [d.add_paragraph('☐ ' + x) for x in c['items']]
        self.H(d, 'Glossary', 1); self.table(d, [[[a, 1], [b, 0]] for a, b in k['glossary']], head=False); self.H(d, 'References and further reading', 1)
        for x in dict.fromkeys(x for _, l in all_lessons(k) for b in l['blocks'] if b['t'] == 'read' for x in b['keys']): r = RESRC[x]; d.add_paragraph(f"{r['title']}. {r['org']}. {r['version']}. {r['url']} ({r['licence']})", style='List Bullet')
        self.translate(d) if LG != 'en' else None
        d.save(path)
    def translate(self, d): # the fixed phrases, picture descriptions and the language of the spelling check
        s = d.sections[0]
        for part in (d.element, s.header._element, s.footer._element):
            for t in part.iter(self.qn('w:t')):
                if t.text and (y := tr(t.text)) != t.text: t.text = y; t.set('{http://www.w3.org/XML/1998/namespace}space', 'preserve')
            for e in part.iter('{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}docPr'): e.set('descr', tr(e.get('descr') or ''))
        for e in d.styles.element.iter(self.qn('w:lang')): e.set(self.qn('w:val'), 'fr-FR')
    def H(self, d, t, n): return d.add_heading(t, n)
    def h(self, t, x): c = H2D(self, self.doc_of(t), t); c.feed(x); c.close()
    def doc_of(self, t): return t if hasattr(t, 'styles') else t.part.document
    def shade(self, el, fill): x = self.Ox('w:shd'); x.set(self.qn('w:val'), 'clear'); x.set(self.qn('w:color'), 'auto'); x.set(self.qn('w:fill'), fill); el.append(x)
    def field(self, p, code):
        for t, v in (('begin', None), (None, code), ('end', None)):
            r = p.add_run(); r.font.size = self.Pt(9)
            if t: e = self.Ox('w:fldChar'); e.set(self.qn('w:fldCharType'), t)
            else: e = self.Ox('w:instrText'); e.set(self.qn('xml:space'), 'preserve'); e.text = v
            r._r.append(e)
    def toc(self, d): # a real contents field; Word fills in the page numbers when the file is opened and the field is updated
        k = self.k; p = d.add_paragraph(); r = p.add_run(); e = self.Ox('w:fldChar'); e.set(self.qn('w:fldCharType'), 'begin'); e.set(self.qn('w:dirty'), 'true'); r._r.append(e); r = p.add_run(); e = self.Ox('w:instrText'); e.set(self.qn('xml:space'), 'preserve'); e.text = 'TOC \\o "1-2" \\h \\z \\u'; r._r.append(e); r = p.add_run(); e = self.Ox('w:fldChar'); e.set(self.qn('w:fldCharType'), 'separate'); r._r.append(e)
        items = ['About this course'] + [x for i, m in enumerate(k['modules'], 1) for x in [f'Module {i}: {m["title"]}'] + [f'    {i}.{j} {l["title"]}' for j, l in enumerate(m['lessons'], 1)]] + ['Practical assignment', 'Answers to the exercises and checks', 'Glossary', 'References and further reading']
        for n, x in enumerate(items): q = p if n == 0 else d.add_paragraph(); q.paragraph_format.space_after = self.Pt(2); q.add_run(x)
        r = q.add_run(); e = self.Ox('w:fldChar'); e.set(self.qn('w:fldCharType'), 'end'); r._r.append(e)
    def new_num(self, d): # a fresh numbering instance, so every procedure starts at 1
        num = d.part.numbering_part.element; sid = d.styles['List Number'].element.pPr.numPr.numId.val; ab = next(n.abstractNumId.val for n in num.num_lst if n.numId == sid); n = num.add_num(ab); o = n.add_lvlOverride(ilvl=0); o.add_startOverride(1); return n.numId
    def set_num(self, p, nid): pr = p._p.get_or_add_pPr().get_or_add_numPr(); pr.get_or_add_numId().val = nid; pr.get_or_add_ilvl().val = 0
    def gap(self, t, z=5): p = t.add_paragraph(); f = p.paragraph_format; f.space_after = f.space_before = self.Pt(0); f.line_spacing = 1.0; p.paragraph_format.keep_with_next = False; r = p.add_run(' '); r.font.size = self.Pt(z)
    def grid(self, tb, colour, pad): # light borders and inner margins, in the order the Word schema asks for
        pr = tb._tbl.tblPr; bd = self.Ox('w:tblBorders'); mar = self.Ox('w:tblCellMar')
        for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'): e = self.Ox('w:' + side); [e.set(self.qn('w:' + a), v) for a, v in (('val', 'single'), ('sz', '6'), ('space', '0'), ('color', colour))]; bd.append(e)
        for side, w in (('top', pad), ('left', 120), ('bottom', pad), ('right', 120)): e = self.Ox('w:' + side); e.set(self.qn('w:w'), str(w)); e.set(self.qn('w:type'), 'dxa'); mar.append(e)
        for el, after in ((bd, ('w:shd', 'w:tblLayout', 'w:tblCellMar', 'w:tblLook')), (mar, ('w:tblLook',))): nx = next((c for c in pr if c.tag in [self.qn(a) for a in after]), None); nx.addprevious(el) if nx is not None else pr.append(el)
    def table(self, t, rows, head=True, widths=None):
        n = max(len(r) for r in rows); tb = t.add_table(rows=0, cols=n); tb.style = 'Table Grid'; self.grid(tb, 'B9CFC0', 50); W = widths or ([44, 122] if n == 2 and not head else [166 / n] * n)
        for ri, r in enumerate(rows):
            row = tb.add_row(); tp = row._tr.get_or_add_trPr(); cs = self.Ox('w:cantSplit'); tp.append(cs)
            if head and ri == 0: th = self.Ox('w:tblHeader'); tp.append(th)
            for i, (x, hd) in enumerate(r): c = row.cells[i]; c.width = self.Mm(W[i]); p = c.paragraphs[0]; p.paragraph_format.space_after = self.Pt(0); p.paragraph_format.line_spacing = 1.05; p.paragraph_format.keep_with_next = bool(head and ri == 0); ru = p.add_run(re.sub(r'[ \t\r\n]+', ' ', x).strip()); ru.font.size = self.Pt(9.5); ru.bold = True if hd else None; self.shade(c._tc.get_or_add_tcPr(), 'EEF5EF') if hd else None
        self.gap(t)
    def box(self, d, title, x, fill): # a one-cell table keeps the box editable in Word
        tb = d.add_table(rows=1, cols=1); tb.style = 'Table Grid'; self.grid(tb, dict(FBEDF1='DDB1BF', EEF2FB='B5C3E3', FFFBEA='E0CB83', FFFFFF='C9A227').get(fill, 'A9C9B0'), 110); tb.rows[0]._tr.get_or_add_trPr().append(self.Ox('w:cantSplit')); c = tb.rows[0].cells[0]; self.shade(c._tc.get_or_add_tcPr(), fill); p = c.paragraphs[0]; r = p.add_run(title); r.bold = True; r.font.color.rgb = self.RGB(0x0F, 0x4D, 0x26); r.font.size = self.Pt(12); p.paragraph_format.space_after = self.Pt(4); p.paragraph_format.keep_with_next = True; self.h_cell(d, c, x); c.paragraphs[-1].paragraph_format.space_after = self.Pt(0); self.gap(d)
    def h_cell(self, d, c, x): conv = H2D(self, d, c); conv.feed(x); conv.close()
    def img(self, d, path, cap, w=158):
        import io
        from PIL import Image
        src = str(path)
        with Image.open(path) as im:
            iw, ih = im.size
            if src.endswith('.jpg'): src = io.BytesIO(); im.convert('RGB').save(src, 'JPEG', quality=82); src.seek(0)  # python-docx needs a JFIF header
        w = min(w, iw * 25.4 / 170); h = w * ih / iw
        if h > 112: w = w * 112 / h
        p = d.add_paragraph(); p.alignment = self.AL.CENTER; p.paragraph_format.keep_with_next = True; pic = p.add_run().add_picture(src, width=self.Mm(w)); pic._inline.docPr.set('descr', cap); q = d.add_paragraph(cap, style='Caption'); q.alignment = self.AL.CENTER
    def lesson(self, d, l):
        self.box(d, 'After this lesson you can', '<ul>' + ''.join(f'<li>{x}</li>' for x in l['objH']) + '</ul>', 'EEF5EF')
        for b in l['blocks']:
            t = b['t']
            if t == 'md': self.h(d, b['html'])
            elif t == 'steps': self.box(d, 'Step by step: ' + b['title'], b['html'], 'F6FAF7')
            elif t == 'example': self.box(d, 'Example: ' + b['title'], b['html'], 'FFFBEA')
            elif t == 'more': self.H(d, b['title'], 4); self.h(d, b['html'])
            elif t == 'exercise': self.box(d, 'Exercise: ' + b['title'], b['html'] + '<p>The answer is at the end of this manual.</p>', 'FFFFFF')
            elif t == 'check': self.H(d, 'Check your understanding', 3); [self.q(d, q, n + 1) for n, q in enumerate(b['qs'])]
            elif t == 'summary': self.box(d, 'Key points', '<ul>' + ''.join(f'<li>{x}</li>' for x in b['itemsH']) + '</ul>', 'FFFBEA')
            elif t == 'callout': self.box(d, dict(note='Note', tip='Tip', warning='Take care', version='Version note')[b['kind']], f'<p>{b["html"]}</p>', dict(warning='FBEDF1', version='EEF2FB', tip='FFFBEA').get(b['kind'], 'EEF5EF'))
            elif t == 'diagram': self.img(d, self.A / self.k['id'] / (b['img'] + '.png'), b['caption']); [d.add_paragraph(style='List Bullet').add_run(f'{n}: {x}') for n, x in notes(b)]
            elif t == 'sim':
                for i, w in ((1, 'start of the task'), (3, 'after the last step')):
                    f = simpic(b['id'], i)
                    if f.exists(): self.img(d, f, f'Simulated training screen: {name_of(0, b["id"])} ({w}). It is a simplified copy, not the real product.')
            elif t == 'video': d.add_paragraph().add_run('Video. ' + video_line(b['id'])).italic = True
            elif t == 'lab' and b['id'] in self.L: d.add_paragraph().add_run(f'Practice lab: {self.L[b["id"]]["title"]}. See the section "Practice labs".').italic = True
    def q(self, d, q, n):
        p = d.add_paragraph(); p.paragraph_format.keep_with_next = True; p.paragraph_format.space_before = self.Pt(6); p.add_run(f'{n}. {md_text(q["qh"])}').bold = True
        if q['type'] in ('mcq', 'multi'):
            o = [md_text(x) for x in q['okh'] + q['noh']]; o.sort(key=lambda x: hashlib.sha256(('docx' + q['id'] + x).encode()).hexdigest())
            for i, x in enumerate(o): z = d.add_paragraph(f'{"☐" if q["type"] == "multi" else "○"} {chr(65 + i)}. {x}'); z.paragraph_format.left_indent = self.Mm(6); z.paragraph_format.space_after = self.Pt(2)
        elif q['type'] == 'tf': d.add_paragraph('○ True     ○ False').paragraph_format.left_indent = self.Mm(6)
        elif q['type'] == 'match': self.table(d, [[[a, 0], ['', 0]] for a, _ in q['pairs']], head=False, widths=[83, 83]); d.add_paragraph('Choose from: ' + ' · '.join(sorted(b for _, b in q['pairs'])))
        else: d.add_paragraph('Answer: ______________________________').paragraph_format.left_indent = self.Mm(6)


def pdf(src, path):
    import logging
    from weasyprint import HTML
    logging.getLogger('weasyprint').setLevel(logging.ERROR); logging.getLogger('fontTools').setLevel(logging.ERROR)
    d = HTML(string=src, base_url=str(ROOT)).render(); d.metadata.title = re.sub('<[^>]+>', '', re.search(r'class="docname">(.*?)</span>', src).group(1)) if 'docname' in src else ''; d.metadata.authors = [tr(ACADEMY)]; d.write_pdf(str(path), optimize_images=True, jpeg_quality=80, dpi=150); return len(d.pages)


def build(cid, A, ALL, force):
    global LG
    k = json.loads((A / cid / 'course.json').read_text()); LG = k.get('language') or 'en'; LABS = ALL.get(LG, ALL['en']); o = OUT / cid; o.mkdir(parents=True, exist_ok=True); r = RES / cid; r.mkdir(parents=True, exist_ok=True); used = [LABS[x['id']] for x in labs_of(k, LABS)]; h = hashlib.sha256((GEN + MARK[LG] + json.dumps(printed(k), sort_keys=True) + json.dumps(used, sort_keys=True)).encode()).hexdigest()[:16]; mf = o / 'manifest.json'; old = json.loads(mf.read_text()) if mf.exists() else {}
    if not force and old.get('hash') == h and all((o / x['file']).exists() for x in old['docs']): return 'unchanged'
    docs = []; b = cid; add = lambda kind, f, title, pages=None: docs.append(dict(kind=kind, file=f, title=title, size=(o / f).stat().st_size, pages=pages))
    n = pdf(manual(k, A, LABS), o / f'{b}-participant-manual.pdf'); add('manual_pdf', f'{b}-participant-manual.pdf', 'Participant manual (PDF)', n)
    Docx(k, A, LABS).build(o / f'{b}-participant-manual.docx'); add('manual_docx', f'{b}-participant-manual.docx', 'Participant manual (editable Word)')
    for kind, f, title, src in [('workbook_pdf', 'workbook', 'Participant workbook', workbook(k, A, LABS)), ('exercises_pdf', 'exercise-book', 'Practical exercise book', exercises(k, A, LABS)), ('assessment_pdf', 'assessment', 'Knowledge assessment', assessment(k)), ('trainer_pdf', 'trainer-guide', 'Trainer and facilitator guide', trainer(k, A, LABS)), ('quickref_pdf', 'quick-reference', 'Quick reference guide', quickref(k))] + ([('config_pdf', 'configuration-guide', 'Technical configuration guide', config(k, A, LABS))] if k.get('config') else []) + ([('checklist_pdf', 'implementation-checklist', 'Implementation checklist', checklist(k))] if k.get('checklists') else []): n = pdf(src, o / f'{b}-{f}.pdf'); add(kind, f'{b}-{f}.pdf', title, n)
    pdf(assessment(k, True), r / 'answer-key.pdf'); keep = [x for x in old.get('docs', []) if x['kind'] == 'slides_pptx' and (o / x['file']).exists()]
    mf.write_text(json.dumps(dict(course=cid, hash=h, slides=old.get('slides'), docs=docs + keep), ensure_ascii=False, indent=1)); return f'{len(docs)} documents, manual {docs[0]["pages"]} pages'


def lab_sheets(ALL):
    global LG
    o = OUT / 'labs'; o.mkdir(parents=True, exist_ok=True); n = 0; idx = {}
    for LG, l in [(x, l) for x in ALL for l in ALL[x].values() if x == 'en' or l.get('translated')]:
        name = l['id'] if LG == 'en' else f'{l["id"]}.{LG}'; f = o / f'{name}.pdf'; h = hashlib.sha256((GEN + MARK[LG] + json.dumps(l, sort_keys=True)).encode()).hexdigest()[:12]; mark = o / 'index.json'; old = json.loads(mark.read_text()) if mark.exists() else {}
        if old.get(name) != h or not f.exists(): k = dict(title=l['title'], summary=sentences(md_text(l['introH']), 240), code='Lab', academy=l['academy'], levelname='Practice lab', version='Simulated environment with synthetic data' if l['type'] != 'local' else 'For your own computer', reviewed='December 2026' if LG == 'en' else 'Décembre 2026'); pdf(page(cover(k, 'Lab instructions') + f'<h1 class="first">{E(l["title"])}</h1>' + lab_html(l, spaces=l['type'] in ('worksheet', 'scenario'))), f); n += 1
        idx[name] = h; (o / 'index.json').write_text(json.dumps({**old, **idx}))
    LG = 'en'; return n


def guides(A, LABS):
    """Extra manuals that combine lessons of several courses (content/academy/guides.json), such as an installation manual."""
    p = ROOT / 'content/academy/guides.json'
    if not p.exists(): return 0
    o = OUT / 'guides'; o.mkdir(parents=True, exist_ok=True); out = []; mark = o / 'index.json'; before = {x['file']: x for x in json.loads(mark.read_text())} if mark.exists() else {}
    for g in json.loads(p.read_text()):
        T = Toc(); B = []; keys = {}; ok = all((A / x['course'] / 'course.json').exists() for x in g['parts']) and all(x in LABS for x in g.get('labs', []))
        if not ok: continue
        used = [next(l for _, l in all_lessons(json.loads((A / x['course'] / 'course.json').read_text())) if l['id'] == i) for x in g['parts'] for i in x['lessons']]; h = hashlib.sha256((GEN + json.dumps([g, used, [LABS[x] for x in g.get('labs', [])]], sort_keys=True)).encode()).hexdigest()[:12]; b4 = before.get(f'guides/{g["id"]}.pdf')
        if b4 and b4.get('hash') == h and (o / f'{g["id"]}.pdf').exists(): out.append(b4); continue
        for part in g['parts']:
            f = A / part['course'] / 'course.json'
            if not f.exists(): ok = False; break
            k = json.loads(f.read_text()); L = {l['id']: l for _, l in all_lessons(k)}; B.append(f'<h1 id="{T.add(1, part["title"])}">{E(part["title"])}</h1>')
            for lid in part['lessons']: l = L[lid]; B.append(f'<h2 id="{T.add(2, l["title"])}">{E(l["title"])}</h2>' + lesson_html(k, l, A, LABS)); [keys.setdefault(x) for b in l['blocks'] if b['t'] == 'read' for x in b['keys']]
        if not ok: continue
        for lab in g.get('labs', []): B.append(f'<h1 id="{T.add(1, "Lab: " + LABS[lab]["title"])}">Lab: {E(LABS[lab]["title"])}</h1>' + lab_html(LABS[lab], solutions=True))
        B.append(f'<h1 id="{T.add(1, "References")}">References</h1><ul>' + ''.join(resource(x) for x in keys) + '</ul>'); k0 = dict(title=g['title'], summary=g['summary'], code=g['code'], academy=g['academy'], levelname='Guide', version=g['version'], reviewed='December 2026'); src = page(cover(k0, g['kind']) + T.html() + ''.join(B).replace('The answer is at the end of this manual.', 'The answer is in the participant manual of the course.')); f = o / f'{g["id"]}.pdf'; n = pdf(src, f); out.append(dict(kind='guide_pdf', file=f'guides/{g["id"]}.pdf', title=g['title'], size=f.stat().st_size, pages=n, course=g['course'], hash=h))
    (o / 'index.json').write_text(json.dumps(out, ensure_ascii=False, indent=1)); return len(out)


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; force = '--force' in sys.argv; A = Path(a[0]); only = a[1:] if '--only' in sys.argv else []; ALL = {x: {l['id']: l for l in json.loads(f.read_text())} for x, f in [('en', A / 'labs.json')] + [(f.name[5:-5], f) for f in sorted(A.glob('labs.*.json'))]}
    for d in sorted(p.name for p in A.iterdir() if (p / 'course.json').exists()):
        if only and d not in only: continue
        print(f'{d}: {build(d, A, ALL, force)}', flush=True)
    if not only: LG = 'en'; print(f"lab sheets: {lab_sheets(ALL)} new; guides: {guides(A, ALL['en'])}")
