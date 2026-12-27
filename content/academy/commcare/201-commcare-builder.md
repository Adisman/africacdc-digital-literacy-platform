@course commcare-201
academy: commcare
code: CC 201
level: 2
levelname: Level 2 · Application building
title: Building CommCare Applications: Logic, Cases, Testing and Reports
difficulty: Intermediate
version: CommCare HQ form builder and case management, checked against the public documentation and the open-source code in December 2026
reviewed: December 2026
tags: CommCare, form logic, calculations, repeat group, case management, case list, multimedia, testing, release, reports, community health application
professions: hmis, ict, chw, nurse, manager, other
summary: Build a complete community health application with form logic, calculations, cases, several languages, careful testing and useful reports.
description: This course turns a user of CommCare into an application builder. You write conditions and calculations, work with repeat groups and lookup tables, register, update and close cases, add pictures, sound and translations, test and release versions, manage the data, and use reports. At the end you complete a practical project: a community health application for mothers and children, with all documents that a real programme needs.
audience: Application builders, digital health officers, data managers, programme staff and nurses who design forms.
prereq: CC 101 or the same experience; Access to a CommCare training project is helpful, and the labs also work without it
icon: 🧱

@intro
Your first form works. Now the questions begin. "Why does the app ask a man whether he is pregnant?" "Why must I calculate the date of birth of the baby by hand?" "Why do I see the women of another village?" "Why did the report lose three children?" Each question of a health worker is a wish for a better application.

This course answers these wishes. You learn the small language of CommCare for conditions and calculations. It is similar to formulas in a spreadsheet. You learn case management, which is the heart of every community health application. And you learn a skill that many builders forget: to test, to release in steps, and to look at the data afterwards. The invented project *training-chw* follows pregnant women and children in the villages Kora, Mandi and Lako. All limits in the examples are for learning. In your work, the national guideline decides.

@outcomes
- Write display, required and validation conditions
- Calculate ages, dates, scores and advice with hidden values
- Use groups, question lists, repeat groups and lookup tables
- Register, update and close cases, and design useful case lists
- Connect households, mothers and children with child cases and case sharing
- Add images, sound and several languages
- Test, release and improve versions in a controlled way
- Export, clean and report data
- Build a complete community health application

@competencies
- Translates a paper guideline into logic that can be tested
- Designs cases so that no person is lost and no person is doubled
- Releases changes without disturbing the work of the health workers
- Turns the collected data into decisions of supervisors

@module Smart forms
The form thinks along: it asks only what is needed, and it calculates.

@lesson Form logic and conditional questions | 45 | Form Logic; Conditional Questions
obj:
- Write display conditions with one and with several rules
- Write validation conditions with clear messages
- Test each condition on both sides of the limit

### Three kinds of conditions

| Property | Question that it answers | Example |
|---|---|---|
| **Display Condition** | When is this question shown? | Only for women from 15 to 49 years |
| **Required Condition** | When must it be answered? | The phone number, if the woman agrees to a call |
| **Validation Condition** | Which answers are possible? | A temperature from 30 to 45 °C |

### The language
CommCare uses expressions. A question is written as `#form/` and its ID. A value of the case is written as `#case/` and the name of the property.

```
#form/sex = 'female' and #form/age >= 15 and #form/age <= 49
```
- Texts and choice values stand in quotation marks: `'female'`.
- Numbers have no quotation marks.
- Compare with `=`, `!=`, `<`, `<=`, `>`, `>=`.
- Connect with `and` and `or`. Use brackets when you mix them.
- `not(…)` turns the result around.

### Checkbox questions are special
A checkbox can contain several answers. The data is a list with spaces, for example `fever bleeding`. So `#form/danger_signs = 'fever'` is wrong as soon as two signs are chosen. Use the function `selected`:

```
selected(#form/danger_signs, 'bleeding') or selected(#form/danger_signs, 'convulsions')
```
`count-selected(#form/danger_signs) > 0` says that at least one is chosen.

### Validation
In a validation condition, the dot `.` means the answer of this question:

```
. >= 30 and . <= 45
```
Always write a **validation message** that helps: "Enter the temperature in °C, between 30 and 45", and not "Wrong value". For the choice "None of these", forbid the combination with other answers:

```
not(selected(., 'none') and count-selected(.) > 1)
```

### Careful with empty answers
An empty answer is the text `''`. The condition `#form/age < 5` can behave in an unexpected way if the age is empty. When a question can be empty, ask first: `#form/age != '' and #form/age < 5`.

### Hidden means empty
If a question is hidden by its display condition, its answer is not saved. This is important when a health worker goes back and changes an earlier answer. The questions behind it disappear, and their answers with them.

### Test the limits
For each number test three values: just below, exactly at, just above. For `age >= 15` these are 14, 15 and 16.

::diagram flow | How the form decides
Sex = female? > Age from 15 to 49?: yes
Sex = female? > Next section: no
Age from 15 to 49? > Pregnant?: yes
Age from 15 to 49? > Next section: no
Pregnant? > Danger signs: yes
Danger signs > Referral advice: one or more
Danger signs > Next section: none
* Danger signs: A checkbox. Use selected() in the conditions.
* Referral advice: A label with a clear instruction.
::

::steps Add a display condition in the form builder
1. Select the question that should appear only sometimes.
2. Open the part **Logic** in its properties.
3. Drag the question on which it depends into the field **Display Condition**, or type `#form/` and choose it.
4. Complete the comparison, for example `= 'yes'`.
5. Save the form and look at the marks for errors in the tree.
6. Open the preview and test the condition with yes and with no.
7. Go back and change the earlier answer. Check that the question disappears.
8. Write the condition into the data dictionary.
::

::lab commcare-logic

::example The man who was pregnant
In the first version, the question "Are you pregnant?" is shown to everybody. The health workers laugh about it, and some choose "yes" for a man by mistake. The report shows 14 pregnant men. The builder adds the condition with sex and age. After the update there are still two: the health workers had changed the sex later, in a new form. So the condition also looks at the case: `#case/sex = 'female'`. Now the report is correct.
::

::exercise Write the conditions
(a) Show the question about the date of delivery only when `outcome` is `live_birth` or `stillbirth`. (b) The weight must be between 1.5 and 200. (c) Show the referral advice if the woman is pregnant and has at least one danger sign other than `none`. (d) The date of the visit may not be in the future.
::answer
(a) `#form/outcome = 'live_birth' or #form/outcome = 'stillbirth'` (b) `. >= 1.5 and . <= 200`, with a message that names the unit kg. (c) `#form/pregnant = 'yes' and count-selected(#form/danger_signs) > 0 and not(selected(#form/danger_signs, 'none'))` (d) `. <= today()`. Test (b) with 1.4, 1.5, 200 and 200.1, and (d) with yesterday, today and tomorrow.
::

::check
? The checkbox `signs` contains "fever cough". Which expression is true?
* selected(#form/signs, 'cough')
- #form/signs = 'cough'
- #form/signs = 'fever'
> With two answers, the comparison with = fails.

? What does the dot mean in a validation condition?
* The answer to this question
- The end of the form
- A decimal number
> `. <= today()` compares this answer with the date of today.
::

::summary
- Display, required and validation conditions guide the health worker.
- Refer to questions with `#form/` and to case values with `#case/`.
- Use `selected()` for checkbox questions.
- Test every limit with three values, and test empty answers.
::

::read commcare-help, commcare-academy, xlsform

@lesson Calculations and hidden values | 45 | Calculations
obj:
- Calculate dates, ages and scores
- Choose advice with if and cond
- Show results in the text of the next question

### The hidden value
A **Hidden Value** is a question without a screen. It has a **Calculate Condition**. CommCare calculates it again whenever one of its parts changes. The result can be shown, used in other conditions, and saved to the case.

A **Default Value** is different. It is set once when the form opens, and the user can change it. Use it for an answer that is usually the same, for example the village.

### Dates
Internally, a date is a number of days. So you can add and subtract:

| Goal | Expression |
|---|---|
| Expected date of delivery | `date(#form/lmp + 280)` |
| Weeks of pregnancy | `int((today() - #form/lmp) div 7)` |
| Age in months, approximately | `int((today() - #form/dob) div 30.4)` |
| Next visit in 28 days | `date(today() + 28)` |

`div` is the division, because `/` is used for paths. `int` cuts off the part after the decimal point, and `date` turns the number back into a date. To show a date in a readable form, use `format-date(date(#form/edd), '%e/%n/%Y')`.

### Decisions
```
if(#form/muac < 11.5, 'refer', if(#form/muac < 12.5, 'enrol', 'ok'))
```
With more than two results, `cond` is easier to read. It checks from left to right:

```
cond(#form/muac < 11.5, 'refer', #form/muac < 12.5, 'enrol', 'ok')
```
Start with the most severe case. If you start with `< 12.5`, a child with 10.9 gets only "enrol".

### Useful functions
`round()`, `coalesce(a, b)` (the first one that is not empty), `concat()`, `min()`, `max()`, `string-length()`, `now()`. The expression editor shows a description of each one.

### Show the result
Drag the hidden value into the display text of a label. The health worker then reads: "The expected date of delivery is 4 March 2027." A calculated value in the middle of the conversation helps to find errors: if the date does not fit, the first day of the last period was wrong.

### Let the phone calculate, let the person decide
The phone never gets tired of calculating. But a wrong limit is multiplied by a thousand. So each calculation needs: a source (the guideline and the page), a test table with expected results, and the signature of a clinician.

::diagram flow | From an answer to the advice
Date of last period > Weeks of pregnancy: today minus date, divided by 7
Date of last period > Expected delivery: date plus 280 days
Weeks of pregnancy > Which contact?: cond with limits
Which contact? > Advice on the screen
Expected delivery > Advice on the screen
Which contact? > Next visit saved to the case
* Advice on the screen: A label that contains the calculated values.
* Next visit saved to the case: The case list can sort by this date.
::

::steps Add a calculated date
1. Add a **Hidden Value** with the ID `edd`.
2. Write into **Calculate Condition**: `date(#form/lmp + 280)`.
3. Add a second hidden value `weeks` with `int((today() - #form/lmp) div 7)`.
4. Add a **Label** and drag both values into its text.
5. Show the label only if the date of the last period is known.
6. Test with three dates: today, 100 days ago, and 300 days ago.
7. Compare the results with a pregnancy wheel or with the table of the guideline.
8. Add a validation: the date may not be in the future and not older than 300 days.
::

::lab commcare-calculations

::example The score that nobody could calculate
A form for tuberculosis screening asks four questions. On paper, health workers added points, and one third of the sums was wrong. In the app, four hidden values give points: `if(#form/cough = 'yes', 2, 0)` and so on. A fifth one adds them, and a label shows "Refer for a test" from 3 points. In the first month the number of referrals rises by 40%. The laboratory confirms that they are correct. The health workers did not learn more about tuberculosis. They were relieved of the adding.
::

::exercise Build the calculation
A child gets advice by weight: below 4 kg "refer", 4 to under 10 kg "half", 10 kg and more "one". Write the expression for `advice` with `cond`. Then write a test table with six weights, including an empty one.
::answer
`cond(#form/weight = '', '', #form/weight < 4, 'refer', #form/weight < 10, 'half', 'one')`. The first pair catches the empty answer. Test table: empty → empty, 3.9 → refer, 4 → half, 9.9 → half, 10 → one, 25 → one. The numbers are only an example of a structure. Doses and limits always come from the national guideline, and a clinician signs the test table.
::

::check
? What is the difference between a default value and a calculation?
* The default is set once at the start and can be changed. The calculation is updated when its parts change
- There is no difference
- The calculation can only be used for text
> Use a hidden value for results that must always be right.

? Why does `cond` begin with the most severe case?
* It stops at the first condition that is true
- It needs less memory
- The order does not matter
> A child with a very low value must not be caught by a milder rule.
::

::summary
- Hidden values calculate and are not shown.
- Dates are numbers of days, so you can add and subtract.
- Use `if` and `cond`, and start with the most severe case.
- Every calculation needs a source, a test table and a signature.
::

::read commcare-help, commcare-academy, smart-guidelines

@lesson The advanced form builder: groups, repeats and lookup tables | 45 | Advanced Form Builder; Repeat Groups
obj:
- Structure long forms with groups and question lists
- Collect several members or children with a repeat group
- Use lookup tables for long lists

### Groups and question lists
A **Group** puts questions together in the tree. You can give one display condition to the whole group. This is easier than ten equal conditions, and it is safer: if the rule changes, you change it once.

A **Question List** shows several questions on one screen. Use it for short questions that belong together, for example weight, height and arm. Do not put more than four or five questions on a small phone.

### Repeat groups
A **Repeat Group** asks the same questions several times, for example for each child under 5. There are two ways:

1. The health worker decides after each round: "Add another child?"
2. The number is fixed by an earlier question, with the property **Repeat Count**, for example `#form/children_under5`.

With a fixed number nobody forgets a child, but a wrong number leads to empty rounds. Functions such as `count()` and `sum()` work over all rounds, for example the number of children with fever.

### Repeat group or child case?
This is the most important design question of this lesson.

- The data is needed **only in this form**, for example the list of foods of yesterday: repeat group.
- The person must be **followed later**, for example each child with vaccinations: own case. A repeat group alone is not enough, because next month nobody finds the child again.

### Lookup tables
A long list, for example 214 villages or 80 medicines, does not belong into the form. Put it into a **lookup table**: a spreadsheet that you upload in the area **Data**. The question then takes its choices from the table. Advantages: you change the list without a new version of the application, and you can filter it. The health worker chooses the district, and the next question shows only the villages of this district.

A table can be visible for everybody or for selected users and groups. Each table is stored on the phone, so it works offline. Very large tables make the synchronisation slow.

### Advanced properties
- **Hint Text** and **Help Text** explain a question.
- **Appearance** changes the display of some types, for example a compact list of images.
- **Data parent** and **choice filter** connect lists.
- **Comment** is a note for the next builder. Write down why a condition exists.

::diagram tree | A household form with a clear structure
Form: Household visit
  Label: consent
  Group: household
    Village (lookup table)
    Number of children under 5
  Repeat Group: children (repeat count)
    Name of the child
    Age in months
    Arm measurement
  Group: water and hygiene
    Source of water
  Hidden values
    Children with a small arm
* Village (lookup table): Filtered by the district.
* Repeat Group: Asks as many times as the number above.
::

::steps Connect a question with a lookup table
1. Prepare a spreadsheet with the columns `village_id`, `village_name` and `district`.
2. Open **Data** and then **Lookup Tables**, and create a table with these fields or upload the file.
3. In the form, add a **Multiple Choice** question with the type *Lookup Table*.
4. Choose the table, the field for the value (`village_id`) and the field for the text (`village_name`).
5. Add a filter: the district of the row equals the answer to the question `district`.
6. Synchronise a test phone, so that it gets the table.
7. Test with two districts and check that the lists are different.
8. Add a village to the table, synchronise, and see it without a new version.
::

::example The seven children of one form
A survey asks for up to seven children with seven copied blocks: `child1_name` to `child7_name`. A family has eight. Another has one, and the health worker presses "next" thirty times. The builder replaces the blocks by a repeat group. The form is shorter, the export has one sheet for the children, and the calculation "children with a small arm" is one line. Then the programme decides to follow these children every month. Now each round creates a child case, and the repeat group was only the first step.
::

::exercise Decide on the structure
What do you use? (a) All medicines that a patient takes today, only for this visit. (b) Newborn twins that will be vaccinated. (c) Four measurements on one screen. (d) A list of 1,200 schools. (e) 12 questions that are only for smokers.
::answer
(a) A repeat group. (b) Two child cases, created from a repeat group or with a form for each baby, because they are followed for years. (c) A question list. (d) A lookup table with a filter by district, and a search field if the list stays long. (e) A group with one display condition.
::

::check
? A list of villages changes every month. Where do you keep it?
* In a lookup table
- In the choices of the question
- In the name of the application
> The table can be updated without a new version.

? You want to visit each child again next month. Is a repeat group enough?
* No, each child needs an own case
- Yes, always
- Yes, if the family has fewer than three children
> The answers in a repeat group are not a list of persons to follow.
::

::summary
- Groups carry one condition for many questions.
- Repeat groups ask the same questions several times.
- People who are followed later need cases.
- Long and changing lists belong into lookup tables.
::

::read commcare-help, xlsform, odk

@quiz
? A question should appear only for children under 12 months. The hidden value `age_months` is available. Which condition is right?
* #form/age_months < 12
- #form/age_months = '12'
- selected(#form/age_months, 12)
- age_months < 12
> A reference needs `#form/`, and "under 12" excludes 12 itself.

? Calculate: the last period began 70 days ago. What is the result of `int((today() - #form/lmp) div 7)`?
# 10 | ten
> 70 divided by 7 is 10 weeks.

? Match the element with its use.
Group == One condition for many questions
Question List == Several questions on one screen
Repeat Group == The same questions for each child
Lookup Table == A long list that changes often
> The structure decides how easy the form is to use and to maintain.

? The choice "None" was selected together with "Fever". How do you prevent it?
* A validation condition with selected() and count-selected()
- A display condition for the whole form
- A longer list of choices
- It cannot be prevented
> The message should tell the health worker what to do.

? A question that is hidden by its display condition keeps its old answer in the saved data.
= false
> Hidden questions are not saved.

? The guideline has three limits for one measurement. What do you prepare before you build?
* A table with test values on both sides of each limit and the expected result
* The signature of the responsible clinician
- A picture of the server
- A second application
> The logic is a clinical content and not only a technical one.

@module Case management
The application remembers people. You learn how it opens, updates and closes their records.

@lesson Case registration and the case list | 50 | Case Management; Case Registration
obj:
- Configure a registration form
- Choose case properties with good names
- Design a case list and a case detail that help in daily work

### Turn a form into a registration
In the settings of the form you decide what it does with cases: nothing, **register a new case**, or **update or close a case**. For a registration you choose:

1. The **question for the name** of the case, for example `full_name`. It is shown in the list.
2. The answers that are **saved to the case** as **case properties**, for example `village`, `edd`, `phone`.

Not every answer belongs into the case. Save what you will need again: for the list, for the next form, for reports. The complete answers stay in the form and can be exported.

### Good property names
- Lower-case letters, digits and underscores: `last_visit_date`.
- The same name in all forms. `edd` in one form and `due_date` in another are two different properties.
- No reserved words. The builder shows a warning.
- Write each property once into a **data dictionary**, with type, meaning and example.

### The case list
The list is the home of the health worker. Configure for the menu:

| Setting | Example |
|---|---|
| Columns | Name, village, next visit |
| Format | *Date*, *Time since or until a date*, *ID mapping* (shows a text or an icon for a value) |
| Sorting | Next visit, the earliest first |
| Filter | Only open pregnancies of my village |
| Mark for overdue | *Late flag* after the planned date |

Three or four columns fit on a small screen. Put the most urgent person at the top.

### The case detail
Between the list and the form, the phone shows the detail page. It answers two questions: "Is this the right person?" and "What must I know before I ask?" Show name, age, village, telephone, last visit, danger signs in the past, allergies. The health worker reads name and age aloud.

### Search before you register
Case lists have a search field. Teach and enforce the order: synchronise, search, register. You can offer the registration from the case list, so that the health worker must see the list first.

### Unique identifiers
The case ID is created by CommCare and is unique, but nobody can read it aloud. If your programme has cards with numbers, add a question for the number with a barcode scan, and save it as a property.

::diagram flow | From the registration to the list
Synchronise and search > Registration form: not found
Synchronise and search > Existing case: found
Registration form > Case opened: name and properties
Case opened > Case list: sorted by next visit
Existing case > Case list
Case list > Case detail: is it the right person?
* Case opened: Only the answers that you need again become properties.
* Case list: Three columns, the most urgent person first.
::

::steps Configure the registration of a pregnancy
1. Give the menu the case type `pregnancy`.
2. Open the settings of the form "New pregnancy" and choose that it registers a new case.
3. Choose `full_name` as the name of the case.
4. Save `village`, `phone`, `lmp`, `edd` and `next_visit` as properties.
5. Open the settings of the menu for the case list, and add name, village and next visit.
6. Sort by `next_visit`, the earliest first, and use the date format of your country.
7. Add age, telephone and past danger signs to the case detail.
8. Test in the preview with three women: one due today, one in the future, one overdue.
::

::example The list with 14 columns
The first case list shows everything: name, father's name, village, district, telephone, dates, weight, and an internal number. On the phone, each column is 5 mm wide, and nobody can read it. Two health workers mark on a printed picture what they really look at: the name, the hamlet and "when". The new list has three columns. The late women have a red mark. Overdue visits fall from 31% to 12% in two months, without one new function.
::

::exercise Choose the properties
The registration form of a child has these questions: consent, name, sex, date of birth, name of the mother, phone, village, photo of the card, birth weight, source of water, language spoken at home. Which ones do you save to the case, and which three do you show in the list?
::answer
Save: name (as the name of the case), sex, date of birth, name of the mother, phone, village, birth weight, language if the visits depend on it. Do not save: consent (it stays in the form, unless you must show it later), photo (large, and personal), source of water (belongs to the household). In the list: name, name of the mother or hamlet (because many children have the same name), date of the next vaccination. The age belongs on the detail page.
::

::check
? Which answers should become case properties?
* Those that are needed again in lists, next forms or reports
- All answers, always
- None
> Too many properties make the application slow and confusing.

? What should the health worker see at the top of the case list?
* The person with the most urgent visit
- The person who was registered first
- The person with the shortest name
> Sort by the date of the next visit.
::

::summary
- A registration form opens a case with a name and properties.
- Property names are the same in all forms and stand in the dictionary.
- The list has three or four columns and puts the most urgent person first.
- The order is: synchronise, search, register.
::

::read commcare-help, commcare-academy, commcare-hq-docs

@lesson Follow-up forms and case updates | 40 | Case Updates; Case Management
obj:
- Load values of the case into a form
- Save new values and calculate the next visit
- Keep a useful history

### Load and save
A follow-up form belongs to a case that the health worker chose from the list. It can do two things with the properties:

- **Load**: show an old value, for example the last weight, or use it in a condition: `#case/last_weight`.
- **Save**: write the new value into the property, for example `last_weight` = today's weight.

The case always contains the **newest** value. The old values stay in the earlier forms.

### Show the past before you ask
"Last visit: 14 November. Weight 58 kg. Blood pressure 118/76." With this label at the beginning, the conversation starts better, and wrong measurements are visible: "61 kg after 58 kg is possible, 16 kg is not." You can calculate the change: `#form/weight - #case/last_weight`.

### The next visit
Every follow-up form should answer: when is the next contact? Calculate it with the rules of the guideline, let the health worker see it, and save it as `next_visit`. If this property is empty, the woman disappears from the sorted list. So make sure that it always gets a value, also when the visit was not possible.

### The visit that did not happen
Add a first question: "Did you meet the woman?" If the answer is no, ask for the reason and set a new date. Without this, the health workers either complete the form with invented answers or leave the woman in the list as "overdue" for ever.

### Counters and history
Useful properties are `visit_count` (`coalesce(#case/visit_count, 0) + 1`), `last_visit_date` and `last_danger_sign_date`. If you need several old values on the phone, for example the last three weights, save them as `weight_1`, `weight_2`, `weight_3` and shift them. For more history use the reports on the website.

### Do not overwrite by accident
If a question about the telephone number is shown empty and saved to the case, an empty answer can delete the old number. Load the old value as a default, or save only if the answer is not empty, for example with a hidden value: `coalesce(#form/new_phone, #case/phone)`.

::diagram flow | One follow-up visit
Case list > Case detail > Visit form: loads the last values
Visit form > Woman met?
Woman met? > Measurements and danger signs: yes
Woman met? > Reason and new date: no
Measurements and danger signs > Case updated: last values, next visit
Reason and new date > Case updated
Case updated > Case list: new position
* Visit form: loads the last values: The health worker sees what changed.
* Case updated: next_visit always gets a value.
::

::steps Build the form "Pregnancy visit"
1. Add the form to the menu, and choose that it updates a case.
2. Load `last_visit_date`, `last_weight` and `edd`, and show them in a label.
3. Add the question "Did you meet the woman?" and the group for the visit.
4. Ask for weight, blood pressure and danger signs, with limits.
5. Calculate `next_visit`: earlier if there is a danger sign, otherwise after the guideline.
6. Save the new values, the counter and the date of today.
7. Test two visits in a row with the same person, and compare the values in the list.
8. Test the case "not met", and check the new date.
::

::sim c-household

::example The number that disappeared
After an update of the form, 230 telephone numbers are empty. The new version asks "Has the phone number changed?" and shows the question for the number only if the answer is yes. But the empty question was saved to the property. The builder corrects it with a hidden value and `coalesce`. The old numbers are still in the forms of the last months. The data officer exports them and imports them into the cases. It takes one day. The test with "nothing changed" would have taken one minute.
::

::exercise Two visits
At the registration: weight 55, visit_count empty, next visit 1 December. First visit on 3 December: weight 57. Second visit on 2 January: the woman was not at home, new date 5 January. Write the values of the properties `last_weight`, `visit_count`, `last_visit_date` and `next_visit` after each visit.
::answer
After the first visit: `last_weight` 57, `visit_count` 1, `last_visit_date` 3 December, `next_visit` as calculated, for example 31 December. After the second visit: `last_weight` stays 57, because nothing was measured. `visit_count` stays 1, if you count only completed contacts, or you use a second counter for attempts. `last_visit_date` stays 3 December. `next_visit` is 5 January. If your form writes an empty weight or a new date for the last visit here, you have found an error.
::

::check
? What does the case contain after five visits?
* The newest values of its properties
- All answers of all visits
- Only the first registration
> The history is in the forms and in the reports.

? Why ask "Did you meet the woman?" at the beginning?
* So that a visit without a contact gets a reason and a new date, without invented answers
- To make the form longer
- To test the network
> Honest data needs an honest way to say "no".
::

::summary
- Follow-up forms load old values and save new ones.
- Show the past first, then ask.
- `next_visit` must always get a value.
- Protect old values against empty answers, and test two visits in a row.
::

::read commcare-help, commcare-academy

@lesson Closing cases, child cases and sharing | 45 | Case Closure; Case Management
obj:
- Close cases with a reason
- Connect mothers and children
- Share cases between health workers and move them

### Every case has an end
A case that is never closed stays on the phone for ever. After two years the list is full of women whose children already walk. So each case type needs a **closing event**:

- In the settings of a form you choose whether the case is closed: always, or **only if** a question has a certain answer, for example `outcome` = `live_birth`.
- Save the **reason** and the **date** before the closing: birth, miscarriage, moved, refused, died. You will need them in the reports.

A closed case disappears from the phone. It stays in the database and in the exports. If it was closed by mistake, a person with the right can open it again on the website by archiving the wrong form.

### Death and loss
Write these forms with special care. The words should be respectful. After a death or a loss, all planned visits and messages must stop at once. Test it: an automatic SMS with "Congratulations on your baby" to a mother who has lost her child is a harm that nobody can repair.

### Child cases
A birth ends the pregnancy and begins the life of a child. The form "Birth" closes the case `pregnancy` and opens one **child case** for each living baby, with the mother as the **parent**. In the forms of the child you can read values of the mother with `#case/parent/`, for example her telephone number.

Typical structures: household → members, mother → children, patient → referrals. Two levels are enough for most programmes. Each additional level makes the application slower and harder to understand.

### Who sees which case?
Every case has an **owner**. Normally it is the user who registered it. With **case sharing**, the owner is a group or a location, and all its members see the case. Use it if a team cares for the same people, for example a health worker and a midwife. Decide before the start, because changing the owner of thousands of cases later is a project of its own. Case sharing depends on the plan.

### Moving cases
If a health worker leaves, use **Reassign Cases** in the area Data. If a woman moves to another village, let a form change the location or the owner, or let a supervisor do it. Never register her a second time.

### Cases that nobody closed
Rules can update or close cases automatically, for example "no activity for 300 days, then close with the reason *lost*". Discuss this with the programme. A silent closing can hide a problem.

::diagram flow | From the pregnancy to the child
Pregnancy open > Birth form: live birth
Pregnancy open > Closed without a birth: moved, loss or death
Birth form > Pregnancy closed: reason and date
Birth form > Child case: each baby
Child case > Vaccination visits: owner is the same team
Vaccination visits > Child case closed: programme completed
* Birth form: Opens the children and closes the pregnancy in one step.
* Closed without a birth: Stops all visits and messages.
::

::steps Build the form "Birth or end"
1. Add the form to the menu "Pregnancies", and choose that it updates or closes a case.
2. Ask first for the outcome, with respectful words and all possible answers.
3. Ask for the date, and check that it is not in the future.
4. For a live birth, ask for the number of babies and for the name and sex of each one.
5. Save the reason and the date, and close the case with the condition for the outcomes that end it.
6. Create a child case of the type `child` for each living baby.
7. Test all outcomes, including twins, a stillbirth and the death of the mother.
8. Check that messages and planned visits stop.
::

::lab commcare-case-incident

::example The ghost list
In Mandi, the lists contain 2,900 open pregnancies. The district expects 700. Nobody had explained the form "Birth or end", and the midwives in the clinic do not use the phones. The programme does three things: a one-day clean-up with the clinic register, a supervisor report "open pregnancies more than 30 days after the expected date", and a question in the visit form: "Has the child been born already?" After two months 760 cases are open, and the phones are fast again.
::

::exercise Design the relationships
A programme follows households, their members, and referrals of sick members to the clinic. The health worker and the nurse of the clinic both work with the referrals. Draw the case types, the relationships and the owners. When is each case closed?
::answer
Case types: `household` (parent), `member` (child of the household), `referral` (child of the member). Owner of household and member: the health worker, or the location of the village if two people share it. Owner of the referral: a location or group that contains the health worker and the clinic, so that the nurse sees it. Closing: household when the family has moved, member when the person moved or died, referral when the nurse has recorded the result and the health worker has seen it. Three levels are the maximum here. If the nurse needs only the referrals, she gets an own menu that shows only this list, with the most important facts of the member copied into the referral.
::

::check
? What happens to a closed case?
* It disappears from the phone and stays in the database
- It is deleted for ever
- It is printed
> Reports and exports still contain it.

? A woman moves to the area of a colleague. What is right?
* Move the existing case to the colleague
- Register her again and forget the old case
- Close the case with the reason birth
> Her history must go with her.
::

::summary
- Each case needs a closing event with a reason and a date.
- After a loss or a death, all visits and messages stop.
- A birth closes the pregnancy and opens child cases.
- Decide about owners and sharing before the start.
::

::read commcare-help, commcare-hq-docs, commcare-academy

@quiz
? A case list should show the overdue women first. What do you configure?
* Sorting by the date of the next visit, the earliest first
- A second application
- A larger font
- A list without dates
> A mark for overdue dates helps in addition.

? Two forms save the due date under the names `edd` and `due_date`. What happens?
* Two different properties exist, and one of them may be old
- CommCare joins them automatically
- The case is closed
- The form cannot be saved
> Use one name everywhere and write it into the dictionary.

? Which events close a pregnancy case?
* Birth
* The woman has moved away for ever
- A normal visit
- A synchronisation
> Save the reason and the date before the closing.

? A form shows the old phone number only as text and saves an empty new answer. What is the risk?
* The old number in the case can be overwritten with nothing
- The phone needs more memory
- The case gets two owners
- There is no risk
> Use `coalesce` or a default value.

? Match the relationship with the example.
Parent case == The mother
Child case == The baby that was born
Owner == The person or team who sees the case
Case property == The date of the next visit
> These four words describe most designs.

? After the birth of twins, how many child cases are opened?
# 2 | two
> Each living baby is followed on its own.

@module Finish and release
You make the application understandable for everybody and bring it to the phones without surprises.

@lesson Multimedia and languages | 35 | Multimedia
obj:
- Use pictures, sound and video where they help
- Prepare files for small phones
- Translate an application with a table

### When multimedia helps
- **Pictures** in choices: a health worker who reads slowly finds the correct answer faster.
- **Sound**: the question is read aloud in the local language. This is useful for sensitive questions, because the person can answer with a gesture.
- **Video**: a short lesson for the family, for example how to prepare an oral rehydration solution.
- **Icons** for menus and forms.

Multimedia is content of your programme. The same rules apply as for text: correct, respectful, tested. Show local people and local objects. Avoid symbols that mean something else in another region.

### Prepare the files

| Type | Recommendation |
|---|---|
| Pictures | Small dimensions, for example 600 pixels wide, below 100 KB each |
| Sound | Short sentences, a quiet room, mono, below 200 KB each |
| Video | Below one minute, small size, only if really needed |

All files are loaded onto every phone during the installation. 60 MB of video for 1,000 phones on mobile data is expensive. The property for loading large videos later can help. Always look at the total size before a release.

### Rights
Use only pictures and sounds that you made yourself or that you may use. For photos of people you need their consent for exactly this purpose. An illustration is often better than a photo.

### Languages
In the settings of the application you add languages. Then you can translate directly in the form builder, or download all texts as a spreadsheet, translate them there and upload the file again. For more than one form, the spreadsheet is better.

1. The IDs and the values of choices are **never** translated.
2. Translate meaning, not words. "Do you feel your baby moving?" may need another sentence.
3. Let a second person translate it back without looking at the original. Compare.
4. Look at every screen in every language. Long texts can break the layout.

The messages of CommCare itself, for example "Sync with Server", have their own translations.

::diagram flow | From the original to a tested translation
Final text > Spreadsheet download
Spreadsheet download > Translation: by a person of the programme
Translation > Back-translation: by a second person
Back-translation > Correction: differences in meaning
Correction > Upload and test: every screen
Upload and test > Correction: too long or unclear
* Back-translation: Finds errors that a normal check does not see.
* Upload and test: On the smallest phone.
::

::steps Add a second language
1. Finish the texts of the first language. Changes later cost double.
2. Add the language in the settings of the application.
3. Download the texts as a spreadsheet, and lock the columns with the IDs.
4. Give the file and the meaning of difficult questions to the translator.
5. Let a second person translate back the ten most important questions.
6. Upload the file and read the message about errors.
7. Test every form on a phone in both languages.
8. Keep the spreadsheet in the project folder with the version number.
::

::example The question about the evening
The English question "Do you have blurred vision?" becomes "Do you see badly in the evening?" in a local language. Many women say yes, because their houses have no electricity. The number of referrals doubles, and the clinic complains. The back-translation shows the reason in ten minutes. The new sentence describes the symptom: "Do you see things unclearly, as through smoke, also in daylight?" Two midwives and five mothers tested it.
::

::exercise Reduce the size
An application has 40 photos of 2 MB each, 90 sound files of 400 KB each and one video of 35 MB. How large is it? What do you change, and what size can you reach?
::answer
Photos 80 MB, sound 36 MB, video 35 MB, together 151 MB. Changes: photos to 600 pixels and about 80 KB each, together 3.2 MB. Sound as mono with a lower bit rate, about 120 KB each, together 10.8 MB. Video replaced by three pictures with sound, or shortened to 30 seconds with 4 MB and loaded later. New size: about 18 MB. For 1,000 phones you save 133 GB of mobile data. Ask also whether all 90 sounds are used.
::

::check
? What must never be translated?
* The IDs and the choice values
- The display text
- The validation message
> Otherwise the data has different values for each language.

? Why should you look at the total size of the multimedia files?
* Every phone must load them, often with expensive mobile data
- The server has no space
- Large files change the answers
> Small files also make the application faster.
::

::summary
- Pictures and sound help when they are correct, respectful and tested.
- Reduce the size of all files before the release.
- Translate with a table and check with a back-translation.
- IDs and choice values stay the same in all languages.
::

::read commcare-help, digital-principles, commcare-academy

@lesson Application testing and publishing | 45 | Application Testing; Publishing
obj:
- Write and use a test plan
- Release versions in steps and with notes
- Know which phone uses which version

### Three levels of testing
1. **You**: after each change, in the preview. Every path, every limit, empty answers, going back.
2. **A colleague**: with a test plan, on a phone, without your help.
3. **Health workers**: with real tasks, on their own type of phone, also offline.

You are the worst tester of your own application, because you know what it should do.

### The test plan
A test plan is a table. Each row is one test:

| No. | Situation | Input | Expected result | Result | Version |
|---|---|---|---|---|---|
| 12 | Woman with a danger sign | bleeding | Red advice "refer today", next visit tomorrow | ok | 17 |
| 13 | No danger sign | none | Next visit after 28 days | next visit empty | 17 |

Include the full life of a case: register, visit, visit without a contact, danger sign, birth, twins, death, move. And include technical situations: no network, date of the phone wrong, form interrupted, two people work on the same case.

### Versions
**Make New Version** saves the state. Add a note: what is new, who tested. Then:

- Install the version on test phones, even if it is not released.
- Correct errors, make another version, and repeat the failed tests **and** some old ones.
- Mark the good version as **Released**.

The page with the versions can show the differences between two versions, and you can go back to an earlier state. This is your way back.

### Release in steps
Do not release a large change for 1,000 people on a Friday. Begin with one group. Depending on your plan, you can give a group its own release, or you use a second application for the pilot. Tell the users what changes and why. A new question without an explanation looks like an error.

### Changes that are dangerous for data
- A new ID for an old question: the export has two columns.
- A new meaning for an old value: `1` was "yes" and is now "no".
- A deleted question that a report uses.
- A new required question for old cases that have no value.

Write a list of all exports and reports that depend on the application, and check them before each release.

### Which phone has which version?
The **User Last Activity Report** (older name: Application Status) shows for each user the version, the last submission and the last synchronisation. After a release, look at it every week, until all phones have the new version.

::diagram flow | A safe release
Change > Preview test: all paths
Preview test > New version: with a note
New version > Test phones: test plan
Test phones > Change: failed
Test phones > Pilot group: passed
Pilot group > Released for all: one week without problems
Released for all > User Last Activity Report: who still has the old one?
* Test phones: Repeat the failed tests and some old ones.
* User Last Activity Report: The release is finished when the phones have it.
::

::video v-cc-builder

::steps Release version 18
1. Finish all changes and save the forms.
2. Run your ten most important tests in the preview.
3. Make a new version and write the note: changes, date, tester.
4. Install it on two different phones and work through the test plan.
5. Check the export: are all columns still there?
6. Release it for a pilot group and inform the group.
7. After one week, look at errors, questions and the time for a form.
8. Release it for all, send a short message, and look at the report with the versions.
::

::example The new question on Friday
On a Friday at 17:00, a builder adds the required question "National ID number" and releases it. On Saturday 300 health workers cannot finish a single visit, because most women have no such number. Nobody answers the phone at the weekend. The builder learned three rules: no release on Friday, no required question without a choice "not available", and no release without a pilot. The list of rules hangs above his desk.
::

::exercise Complete the test plan
Write six tests for the form "Birth or end": situation, input, expected result. Include at least two rare situations and one technical one.
::answer
1. Live birth, one girl, date yesterday: pregnancy closed, one child case, first visit planned. 2. Twins, one living and one stillborn: pregnancy closed, one child case, no message of congratulation for two. 3. Moved away: pregnancy closed or moved with the reason, no visits. 4. Death of the mother: all visits and messages stop, the child case is still opened if the baby lives. 5. Date of birth tomorrow: message, the form does not continue. 6. No network, form finished, phone switched off, network again: the form is sent once, and the child is visible for the colleague of the group. For each test write the version and your name.
::

::check
? Who should test the application besides you?
* A colleague with a test plan and health workers with real tasks
- Nobody, the builder knows it best
- Only the director
> Others find what you do not see any more.

? Which change can destroy the comparison with old data?
* A new ID for a question that is already used
- A better hint text
- A new picture
> The old and the new answers stand in different columns.
::

::summary
- Test alone, with a colleague and with health workers.
- A test plan has situations, inputs and expected results.
- Release in steps, with a note and a pilot, and never on a Friday.
- Check exports and look who still uses the old version.
::

::read commcare-help, commcare-academy

@quiz
? A picture of 3 MB is used in a choice. What do you do?
* Reduce it to a small size before you upload it
- Use it, because phones are fast
- Print it
- Send it by email to all health workers
> Every phone must load the file.

? The French value of a choice is `oui`, and the English value is `yes`. What is the problem?
* The same answer has two values in the data
- French is not allowed
- The phone cannot show accents
- There is no problem
> The values stay the same. Only the display text is translated.

? Which tests belong to a complete plan?
* The full life of a case, from the registration to the closing
* Work without a network
- Only the colours of the menu
- Only the first question
> Rare and technical situations cause most problems.

? You released a version with an error. What is the fastest safe reaction?
* Release the last good version again, tell the users, and correct the error in peace
- Hope that nobody sees it
- Delete the project space
- Ask all users to buy new phones
> The older version is your way back. Plan it before the release.

? A release is finished when the button *Released* was pressed.
= false
> It is finished when the phones have the version and the users understand the change.

@module Use the data
Collected data is worth something only when somebody uses it.

@lesson Offline data and data management | 45 | Offline Data; Data Management
obj:
- Explain what is stored on the phone and how to keep it small
- Export, import and correct data safely
- Organise the monthly data check

### What is on the phone?
After the sign-in, the phone has: the application with its media, the lookup tables, and all **open cases** of this user or team. Everything is stored in encrypted form. With 300 cases this is no problem. With 10,000 cases, an old phone needs minutes for the synchronisation.

Keep it small: close cases on time, filter the lookup tables by district, do not share the cases of a whole region with everybody, and save only the properties that you need.

### Two people, one case, no network
Awa and the midwife change the same case on the same day, both offline. CommCare processes the forms in the order in which they arrive. For each property, the last form that arrives wins. Different properties do not disturb each other. So give each role its own properties, for example `chw_last_visit` and `clinic_last_visit`, and do not let two forms write the same one without a reason.

### Exports
In the area **Data** you find:

- **Export Form Data**: one row for each form, with all answers.
- **Export Case Data**: one row for each case, with the newest values.
- **Daily Saved Exports** and the **Excel Dashboard Integration**: the same export is prepared every day and can be connected with a spreadsheet.

Decide first what you need. "How many visits?" is a question for the forms. "How many women are open today?" is a question for the cases.

### Imports
With **Import Cases from Excel** you create or update many cases, for example the first list of households. The file is powerful, and mistakes are multiplied. So always: test with three rows, keep a copy of the export from before, and import with the case ID when you want to update.

### Corrections
| Problem | Tool |
|---|---|
| Wrong answer in one form | Edit or clean the form data, with the right |
| Form was sent for the wrong person | Archive the form |
| Many wrong values | Export, correct, import, or the tools for cleaning case data |
| Health worker has left | Reassign Cases |
| The same person twice | Compare, keep one, move the forms or note the reference, close the other |

Every correction needs a reason and a name. The history shows who changed what.

### Protect exported data
A spreadsheet on a laptop has no password and no history. Remove names if you do not need them, store the file encrypted, delete it when the work is finished, and never send it to a private address.

::diagram flow | The monthly data check
Export of the month > Automatic checks: missing, impossible, double
Automatic checks > Questions to the health workers: list per person
Questions to the health workers > Corrections with a reason
Corrections with a reason > Second export
Second export > Report of the month
Automatic checks > Change in the form: the same error 20 times
* Change in the form: the same error 20 times: Better than 20 corrections.
::

::video x-offline

::steps Check the data of one month
1. Export the forms and the cases of the month from the project.
2. Count forms for each health worker, and look for zero and for very high numbers.
3. Search impossible values, for example a date of birth in the future or a weight of 0.
4. Search the same name, village and date of birth for possible doubles.
5. List open pregnancies with an expected date more than 30 days ago.
6. Send each health worker a short list with friendly questions.
7. Correct with a reason, and export again.
8. Write the three most frequent errors down, and improve the form or the training.
::

::example The import on Monday morning
A data officer imports 6,000 households. The column for the village has moved by one row, because she had deleted a line for sorting. 6,000 families now live in the wrong village. She has an export from before with all case IDs. The second import with the correct villages takes 20 minutes. Without this file it would have taken weeks. Since then the rule is: three rows first, look at them, then the rest.
::

::exercise Which tool?
(a) You need the number of visits for each week. (b) You need a list of all children who are open today with their village. (c) 45 households were assigned to a person who left. (d) One health worker sent the same visit twice. (e) A donor asks for the raw data with names.
::answer
(a) Form export, or the report *Submissions By Form*. (b) Case export with the filter "open". (c) Reassign Cases. (d) Compare both forms, archive one with a reason, and check whether a counter in the case must be corrected. (e) Do not send names without a legal basis and the approval of the responsible person. Usually an export without names, telephone numbers and exact places answers the question of the donor.
::

::check
? The question is: "How many women are pregnant today in our lists?" Which export do you use?
* Export Case Data, filtered by open cases
- Export Form Data of all years
- The list of mobile workers
> Cases show the present state.

? What do you do before a large import?
* Save an export of the present state and test with three rows
- Close all cases
- Switch off the server
> It is your way back.
::

::summary
- The phone holds the open cases, so close them and keep tables small.
- The last form that arrives wins for each property.
- Forms answer "what happened", and cases answer "what is the state".
- Correct with a reason, and improve the form when an error repeats.
::

::read commcare-help, who-dqa, commcare-hq-docs

@lesson Reports and the complete community health application | 50 | Reporting; Project Management
obj:
- Use the standard reports for supervision
- Define indicators with numerator and denominator
- Plan and complete a community health application

### Reports for supervision
CommCare HQ has standard reports. The most useful ones for a supervisor:

| Report | Question |
|---|---|
| **User Activity** (older name: Worker Activity) | Who worked this month, and how much? |
| **Daily Form Activity** | On which days did forms arrive? |
| **Submissions By Form** | Which forms are used, which are not? |
| **Form Completion Time** | Who needs two minutes and who needs forty? |
| **Case Activity** | How many cases were touched in the last 30, 60, 90 days? |
| **User Last Activity Report** (older name: Application Status) | Who has which version, and who has not synchronised? |

The names of reports and menus change from time to time. If you do not find one, look at its description.

Numbers start a conversation and do not finish it. A health worker with few forms may have a broken phone, a sick child, or a village that is cut off by water. Ask before you judge.

Very short completion times are a sign too. A visit of 25 minutes cannot be documented in 40 seconds. Perhaps the form is completed in the evening for all visits. Talk about the reason: maybe the form is too long for the conversation.

### Your own indicators
With the **Report Builder** (depending on the plan) you make tables and charts from forms and cases. Before you build, write the definition:

- Indicator: pregnant women with a contact in the first 12 weeks
- Numerator: cases opened in the month with less than 12 weeks at the first contact
- Denominator: all pregnancy cases opened in the month
- Source: case properties `weeks_at_registration`, date of opening
- Who uses it, for which decision, how often

An indicator without a decision is decoration.

### The project of this course
You now have all parts for a complete **community health application**. It follows mothers and children:

1. **Households**: registration and members.
2. **Pregnancies**: registration, visits, danger signs, referral, birth or end.
3. **Children**: vaccination reminders, arm measurement, sick child with advice to refer.
4. **Tools**: information on danger signs, monthly stock.
5. **Supervision**: three reports and a monthly check.

Build it in this order, and test each part before the next. A small application that works is better than a large one that is almost finished.

::diagram tree | The Community Health Application
Community Health App
  Households
    Register household
    Update household
  Pregnancies
    New pregnancy
    Pregnancy visit
    Birth or end
  Children
    Child visit
    Sick child
    End of follow-up
  Tools
    Danger signs
    Monthly stock
* Birth or end: Closes the pregnancy and opens the child.
* Sick child: Only assessment and referral, as the guideline allows.
::

::steps Work on the project in eight days
1. Day 1: goal, users, workflow, and the drawing of menus and cases.
2. Day 2: data dictionary and decision tables, checked by a clinician.
3. Day 3: households and members.
4. Day 4: pregnancies with logic and calculations.
5. Day 5: birth, child cases and child visits.
6. Day 6: case lists, second language, media.
7. Day 7: test plan with a colleague, corrections, first version for test phones.
8. Day 8: test with health workers, reports, release note and training plan.
::

::lab commcare-app-project

::example Forty seconds
The report shows that one health worker completes the visit form in 40 seconds, and all forms arrive between 21:00 and 22:00. The supervisor does not write a warning. She goes with him for a day. He explains: "The women are afraid when I type while they speak. So I remember everything and type at home." They try a new way: talk first, then complete the form together and show the woman her next date. The time rises to 9 minutes, and the data of this village becomes the best of the district.
::

::exercise Define two indicators
Write the definitions for (a) "children 12 to 23 months with penta 3" and (b) "referrals that arrived in the clinic". Name the numerator, the denominator, the source and one decision.
::answer
(a) Numerator: open child cases from 12 to 23 months with the property `penta3_date`. Denominator: all open child cases from 12 to 23 months. Source: case export at the end of the month. Decision: in which villages an additional session is planned. Remember that children who were never registered are missing in the denominator. (b) Numerator: referrals of the month with the property `arrived` = yes within 7 days. Denominator: all referrals of the month. Source: referral cases. Decision: the health worker visits all who did not arrive, and the programme looks at transport if the share is low.
::

::check
? A report shows that a health worker sent no form for ten days. What is the first step?
* Call and ask what happened
- Stop the payment
- Delete the account
> There are many possible reasons, and most can be solved.

? What does an indicator need besides a number?
* A clear definition and a decision for which it is used
- A colour
- A second name
> Without a decision, nobody will act on it.
::

::summary
- Standard reports show activity, use and versions.
- Numbers begin a conversation with the health worker.
- Define numerator, denominator, source and decision.
- Build the community health application in small, tested parts.
::

::read commcare-help, cht, digital-principles, who-recs

@quiz
? Which export answers "How many visits took place in week 48"?
* Export Form Data
- Export Case Data
- The list of web users
- The lookup tables
> Each visit is one form.

? Awa and the midwife change different properties of the same case offline. What happens after the synchronisation?
* Both changes are kept
- The complete case of Awa is deleted
- The case is closed
- The phone must be repaired
> The conflict exists only when both change the same property.

? Which actions keep the application fast on old phones?
* Close cases on time
* Filter lookup tables by district
- Save every answer as a case property
- Share all cases of the country with everybody
> The number of cases on the phone decides about the speed.

? A donor wants a list with names and illnesses. What do you do?
* Check the legal basis, and offer data without identifying details
- Send it at once by email
- Put it on the website
- Send only the names
> Health data belongs to the people and is protected by law.

? Calculate: 480 pregnancies were opened, 312 of them before week 12. What is the share in per cent?
# 65 | 65% | 65 %
> 312 divided by 480 is 0.65.

? A very short completion time always proves that the data is invented.
= false
> It is a reason to ask. The person may type the notes later, or the form may be used in another way.

@exam
? Which expression shows a question for women from 15 to 49 years?
* #form/sex = 'female' and #form/age >= 15 and #form/age <= 49
- #form/sex = female or #form/age > 15
- selected(#form/age, 15)
- #form/sex = 'female' and #form/age > 49
> Text values need quotation marks, and both limits are included.

? What does `date(#form/lmp + 280)` calculate?
* The date 280 days after the last period
- The number 280
- The age of the mother
- The date of today
> This is the usual estimate for the date of delivery.

? A child is measured with 11.2 cm. What is the result of `cond(#form/muac < 11.5, 'refer', #form/muac < 12.5, 'enrol', 'ok')`?
* refer
- enrol
- ok
- an error
> The first true condition decides.

? When do you need a child case and not only a repeat group?
* When the person will be followed after this form
- When the form has more than ten questions
- When the phone is new
- Never
> A case can be found again next month.

? Match the setting with the effect.
Case type == Says what is followed
Case name == Is shown in the list
Case property == Keeps a value for the next form
Owner == Decides who sees the case
> These are the four basic decisions of case management.

? Which answers should end a pregnancy case?
* Birth
* Pregnancy loss
- Visit completed
- Phone number changed
> The reason and the date are saved before the closing.

? The case list of a health worker needs four minutes to open. Which causes are likely?
* Thousands of old cases are still open
* All cases of the district are shared with her
- The name of the application is too short
- The phone has a blue cover
> Close old cases and limit the sharing.

? You must change the meaning of the value `1`. What is the best way?
* Create a new question with a new ID and leave the old one unchanged in the data
- Change the label and say nothing
- Delete all old forms
- Use the same ID with a new meaning
> Old and new data must stay distinguishable.

? A translator changes the choice values into the local language. The data stays correct.
= false
> The values must be identical in all languages. Only the texts are translated.

? Which report tells you that 40 phones still use an old version?
* User Last Activity Report
- Daily Form Activity
- Case Activity
- Submissions By Form
> It shows the version and the last synchronisation of each user.

? What is the first step before an import of 6,000 rows?
* A test with three rows and an export of the present state
- A message to the donor
- The deletion of all cases
- A new version of the application
> Mistakes in an import are multiplied.

? A mother has lost her child. What must the application do?
* Stop all planned visits and messages for this pregnancy
- Send the usual reminder for the vaccination
- Keep the case open for the report
- Ask her to register again
> Test this situation before the release. A wrong message hurts people.

@assignment A complete community health application | 100 | 24
Build a community health application in a training project space, alone or in a team of two or three people. It must contain households or persons, at least one case type that is followed over time, and at least six forms: registration, two kinds of visits, one form that closes the case, one form that opens a child case, and one tool or survey. Use invented people only.

Hand in: (1) the plan with the goal, users, workflow, menus and cases, (2) the data dictionary with all questions, properties, types and choices, (3) a decision table for one clinical topic, signed by a clinician, and its conditions and calculations, (4) the test plan with at least 20 tests and the results, (5) screenshots of the case list, one visit and one advice in two languages, (6) an export with at least 15 invented cases, and a short analysis of its quality, (7) three indicators with definitions and one report or chart, (8) the release note, the list of versions and the plan for the pilot, and (9) a two-page guide for health workers. If you have no access to CommCare HQ, hand in the complete design with the expressions, and show the logic with the labs of this course.

@rubric
- Design and cases | 25 | Case types, relationships, owners and closing events fit the real work
- Logic and calculations | 20 | Conditions are correct at the limits, and the decision table is signed
- Usability | 15 | Lists are short, words are clear, and two languages work on a small phone
- Testing and release | 20 | The plan covers the full life of a case, errors are documented and corrected
- Data and reports | 20 | The export is clean, and the indicators have definitions and decisions

@checklist Before you release a CommCare application
- Each question has a reason, an ID and a suitable type
- All conditions were tested below, at and above each limit, and with empty answers
- The decision tables are signed by a clinician
- Every case type has a closing event with reason and date
- After a loss or a death, visits and messages stop
- Case lists show three or four columns, the most urgent person first
- IDs and choice values are the same in all languages
- The total size of the media files is known and small
- The test plan was completed by another person on the cheapest phone
- The version has a note, and the pilot group is informed
- Exports and reports that depend on the application were checked
- The way back to the last good version is known

@trainer
Plan six to eight days, or two blocks of four days with a real task between them. The participants need a computer each, and one phone for two people. Create one training project space per team, so that nobody destroys the work of another team.

Start each module with the paper guideline and not with the software. Let the teams write the decision table, exchange it with another team, and find open questions. Then build. The logic labs work without a CommCare account and are a good preparation for the evening before.

Watch three points where most teams fail: they use a repeat group for people who must be followed, they forget to close cases, and they save too many properties. Do not correct at once. Let them enter 20 invented people and look at the list. On the day of the test, invite two or three real health workers, and forbid the builders to speak while they use the application. For the assessment, each team shows the full life of one mother and her child, and another team tries to break it. Reserve half a day for the topic loss and death. It needs a respectful conversation, and it is the best example of why tests matter.

@glossary
- Back-translation: A translation into the first language by a second person, to find errors in meaning
- Calculate Condition: The formula of a hidden value
- Case property: A named value that is stored in the case
- Case sharing: Several users see and update the same cases
- Child case: A case that belongs to another case, its parent
- Display Condition: The rule that decides whether a question is shown
- Late flag: A mark for a date that has passed
- Lookup table: A list that is stored outside the form and can be updated on its own
- Owner: The user, group or location to which a case belongs
- Repeat group: A group of questions that is asked several times
- Report Builder: The tool for own tables and charts, depending on the plan
- Test plan: A table with situations, inputs and expected results
- Validation Condition: The rule that decides which answers are possible
