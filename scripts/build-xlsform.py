#!/usr/bin/env python3
"""Builds the practice XLSForm of the course ADH 650 (ODK / KoboToolbox).

Output: public/downloads/academy/datasets/water-point-visit.xlsx
The file is committed, so the platform does not need Python at run time.
Needs openpyxl. If pyxform is installed, the form is converted as a check.
"""
import sys
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill

OUT = Path(__file__).resolve().parent.parent / 'public/downloads/academy/datasets/water-point-visit.xlsx'
EN, FR = 'label::English (en)', 'label::Français (fr)'
HE, HF = 'hint::English (en)', 'hint::Français (fr)'
ME, MF = 'constraint_message::English (en)', 'constraint_message::Français (fr)'
COLS = ['type', 'name', EN, FR, HE, HF, 'required', 'relevant', 'constraint', ME, MF, 'calculation', 'appearance', 'parameters']


def q(type_, name, en='', fr='', **k):
    row = {'type': type_, 'name': name, EN: en, FR: fr}
    names = {'hint': (HE, HF), 'msg': (ME, MF)}
    for key, v in k.items():
        if key in names:
            row[names[key][0]], row[names[key][1]] = v
        else:
            row[key] = v
    return row


SURVEY = [
    q('start', 'start'),
    q('end', 'end'),
    q('today', 'today'),
    q('begin_group', 'place', 'The water point', 'Le point d’eau'),
    q('select_one village', 'village', 'In which village is the water point?', 'Dans quel village se trouve le point d’eau ?', required='yes'),
    q('text', 'wp_code', 'Code on the water point', 'Code inscrit sur le point d’eau', required='yes',
      hint=('WP- and four digits', 'WP- et quatre chiffres'), constraint="regex(., '^WP-[0-9]{4}$')",
      msg=('Write WP- and four digits, for example WP-0147.', 'Écrivez WP- et quatre chiffres, par exemple WP-0147.')),
    q('integer', 'households', 'How many households use this water point?', 'Combien de ménages utilisent ce point d’eau ?', required='yes',
      hint=('Ask the caretaker. Count households, not persons.', 'Demandez au responsable. Comptez les ménages, pas les personnes.'),
      constraint='. >= 1 and . <= 500', msg=('The number must be between 1 and 500.', 'Le nombre doit être compris entre 1 et 500.')),
    q('end_group', 'place_end'),
    q('begin_group', 'water', 'The water', 'L’eau'),
    q('select_one yes_no', 'treated', 'Is the water treated with chlorine?', 'L’eau est-elle traitée au chlore ?', required='yes'),
    q('decimal', 'chlorine', 'Free chlorine in mg per litre', 'Chlore libre en mg par litre', required='yes', relevant="${treated} = 'yes'",
      hint=('Use the test kit, and follow its waiting time.', 'Utilisez le kit et respectez le temps d’attente.'),
      constraint='. >= 0 and . <= 5', msg=('This test kit shows values from 0 to 5.', 'Ce kit indique des valeurs de 0 à 5.')),
    q('calculate', 'low_chlorine', calculation="if(${treated} = 'no' or ${chlorine} < 0.2, 'yes', 'no')"),
    q('select_multiple problem', 'problems', 'What do you see within 10 metres?', 'Que voyez-vous dans un rayon de 10 mètres ?', required='yes',
      hint=('Choose everything that you see.', 'Choisissez tout ce que vous voyez.'),
      constraint="not(selected(., 'none') and count-selected(.) > 1)",
      msg=('"Nothing" cannot be combined with a problem.', '« Rien » ne peut pas être combiné avec un problème.')),
    q('end_group', 'water_end'),
    q('begin_group', 'action', 'Action today', 'Action du jour', relevant="${low_chlorine} = 'yes' or not(selected(${problems}, 'none'))"),
    q('select_one action', 'first_action', 'What did you do today?', 'Qu’avez-vous fait aujourd’hui ?', required='yes'),
    q('text', 'action_note', 'Describe it in one sentence, without names of people', 'Décrivez-le en une phrase, sans nom de personne'),
    q('end_group', 'action_end'),
    q('geopoint', 'gps', 'Position of the water point', 'Position du point d’eau', parameters='capture-accuracy=10 warning-accuracy=50'),
    q('image', 'photo', 'Photo of the water point, without people', 'Photo du point d’eau, sans personnes', parameters='max-pixels=1024'),
    q('note', 'thanks', 'Thank you. Check the answers before you finalise the form.', 'Merci. Vérifiez les réponses avant de finaliser le formulaire.'),
]
for r in SURVEY:  # end rows need no name
    if r['type'] == 'end_group':
        r['name'] = ''
CHOICES = [
    ('yes_no', 'yes', 'Yes', 'Oui'), ('yes_no', 'no', 'No', 'Non'),
    ('village', 'kora', 'Kora', 'Kora'), ('village', 'mandi', 'Mandi', 'Mandi'), ('village', 'lako', 'Lako', 'Lako'), ('village', 'sefa', 'Sefa', 'Sefa'),
    ('problem', 'crack', 'Cracks in the concrete', 'Fissures dans le béton'), ('problem', 'animals', 'Animals near the water', 'Animaux près de l’eau'),
    ('problem', 'waste', 'Waste or a latrine', 'Déchets ou latrine'), ('problem', 'none', 'Nothing', 'Rien'),
    ('action', 'chlorinated', 'Chlorine added with the caretaker', 'Chlore ajouté avec le responsable'), ('action', 'closed', 'Water point closed for drinking', 'Point d’eau fermé pour la boisson'),
    ('action', 'reported', 'Reported to the district team', 'Signalé à l’équipe du district'), ('action', 'advice', 'Advice for the households', 'Conseils aux ménages'),
]
SETTINGS = {'form_title': 'Water point visit (training)', 'form_id': 'water_point_visit', 'version': '2026120101', 'default_language': 'English (en)', 'instance_name': "concat(${wp_code}, ' ', ${today})"}
README = [
    'Practice form of the course ADH 650, Digital Health Academy. All places are invented.',
    'How to use it: upload this file to ODK Central or KoboToolbox, open the draft or the preview, and test it with the cases of the lab.',
    'Sheet "survey": one row for each question. Sheet "choices": the answers of the lists. Sheet "settings": title, identifier and version of the form.',
    'The limit of 0.2 mg per litre is an example. Use the limit of your national guideline.',
    'Raise the version with each change, for example 2026120102.',
    'Never put names, telephone numbers or patient data into a practice form.',
]


def sheet(wb, title, cols, rows, widths):
    ws = wb.create_sheet(title)
    ws.append(cols)
    for r in rows:
        ws.append([r.get(c, '') if isinstance(r, dict) else r[i] for i, c in enumerate(cols)])
    for i, w in enumerate(widths):
        ws.column_dimensions[ws.cell(1, i + 1).column_letter].width = w
    for c in ws[1]:
        c.font, c.fill, c.alignment = Font(name='Arial', size=10, bold=True, color='FFFFFF'), PatternFill('solid', fgColor='1B7A3D'), Alignment(vertical='center')
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.font, c.alignment = Font(name='Arial', size=10), Alignment(wrap_text=True, vertical='top')
            if isinstance(c.value, str):
                c.number_format = '@'
    ws.freeze_panes = 'C2' if title != 'settings' else 'A2'
    return ws


def main():
    wb = Workbook()
    wb.remove(wb.active)
    s = sheet(wb, 'survey', COLS, SURVEY, [24, 16, 36, 36, 32, 32, 9, 34, 38, 34, 34, 44, 14, 36])
    for row in s.iter_rows(min_row=2):
        if str(row[0].value).startswith(('begin', 'end_')):
            for c in row:
                c.fill = PatternFill('solid', fgColor='E8F3EC')
    sheet(wb, 'choices', ['list_name', 'name', EN, FR], CHOICES, [14, 16, 38, 38])
    sheet(wb, 'settings', list(SETTINGS), [SETTINGS], [34, 22, 14, 20, 34])
    ws = wb.create_sheet('about this form')
    ws.column_dimensions['A'].width = 110
    for t in README:
        ws.append([t])
        ws.cell(ws.max_row, 1).font, ws.cell(ws.max_row, 1).alignment = Font(name='Arial', size=10), Alignment(wrap_text=True, vertical='top')
    wb.properties.title, wb.properties.creator = SETTINGS['form_title'], 'Digital Health Academy'
    wb.save(OUT)
    print(f'{OUT.name}: {len(SURVEY)} rows, {len(CHOICES)} choices, {OUT.stat().st_size / 1024:.0f} KB')
    try:
        from pyxform.xls2xform import convert
    except ImportError:
        print('pyxform is not installed: the form was not converted as a check')
        return
    r = convert(str(OUT), validate=False)
    print('pyxform: converted without errors;', len(r.xform), 'characters of XForm')
    for w in r.warnings:
        print('  warning:', w)


if __name__ == '__main__':
    sys.exit(main())
