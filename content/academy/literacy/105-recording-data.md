@course dl-105
academy: literacy
code: DL 105
level: 2
levelname: Level 2 · Health data skills
title: Recording Health Data Correctly
difficulty: Beginner
version: Independent of the software; the forms are simplified examples, checked in December 2026
reviewed: December 2026
tags: registers, forms, data entry, data quality, offline, reporting, downtime
professions: chw, nurse, midwife, clinical_officer, pharmacist, lab_tech, data_officer, public_health, physician, other
summary: From the paper card to the digital form without mistakes: the right person, the right field, the right date, and data that others can trust.
description: Good care needs good data, and good data is made at the bed, at the door of a house and at the registration desk. In this course you learn why data is recorded, how to find the right person and avoid double records, how to fill in each type of field, what a warning means, how to work without a network, how to count for the monthly report, and how to check your own work. You also learn what to do when the system is down and the patients are waiting.
audience: Everybody who writes in a register, fills in a form on a phone or prepares the monthly report.
prereq: You can use a phone or tablet, for example after DL 101; You know the registers of your own service
icon: 📝

@intro
Ibrahim is nine months old and weighs 7.4 kilograms. A tired health worker types 74. The form accepts it, because nobody has set a limit, and the growth chart of Ibrahim shoots up like a rocket. The next colleague looks at the chart, thinks that the child is far too heavy, and does not notice that he has lost weight for two months.

One small point, one missing comma: this is how most mistakes in health data begin. They do not happen because people are careless. They happen because the room is full, the light is bad, and nobody has shown them the tricks that prevent mistakes. This course shows these tricks. You work with an invented mother, invented children and a training form. At the end you can say about your own data what every good craftsman says about his work: "I have checked it."

@outcomes
- Explain who uses the data that you record, and for what
- Fill in a register and a form completely, and mark what is not known
- Search before you register, and avoid double records
- Use the right field, date, unit and code
- Tell a warning from an error, and correct a mistake without hiding it
- Work without a network, and make sure that everything has been sent
- Count for a report, check the total and find your own mistakes
- Keep caring and recording when the system is down

@competencies
- Records complete and correct data at the moment and place of care
- Registers each person only once
- Corrects mistakes openly and traceably
- Delivers reports that agree with the register

@module Why and what we record
Before the first letter there are three questions: what is the data for, where does it belong, and who is this person?

@lesson Why we record, and where the data goes | 30 | Purpose of data; Data flow; Data quality
obj:
- Name four users of your data
- Describe the way of a number from the patient to the ministry
- Explain the four signs of good data

### Four people need your data
**The patient.** The next nurse reads what you have written, and decides about a dose or a referral.
**You and your team.** You see who has not come back, how many vaccines you need on Friday, and whether your work has an effect.
**The district.** It distributes medicine, staff and money, and it notices an outbreak.
**The country.** It plans clinics, orders vaccines, and reports to the public.

If a number is missing, somebody decides without it. A health centre that does not report is not "without malaria". It is invisible.

### The way of a number
::diagram flow | From one child to the plan of the country
Child is vaccinated > Register or form > Tally at the end of the day > Monthly report > District in DHIS2 > National plan and supply > Vaccines arrive
* Register or form: Here the data is made. A mistake at this place travels all the way.
* Monthly report: The sum of all entries of the month.
* District in DHIS2: Here the numbers of all facilities come together.
* Vaccines arrive: The number that you wrote decides how many doses you get.
::

If your service uses a digital form, the tally and the sum are often made by the program. Then your entry travels even faster, and the mistake as well.

### Four signs of good data
| Sign | Question | Bad example |
|---|---|---|
| **Complete** | Is every person there, and every field that belongs to the visit? | The column "Weight" is empty on Mondays |
| **Correct** | Does it say what really was? | 74 kg instead of 7.4 kg |
| **On time** | Was it written during or directly after the visit? | On Friday from memory for the whole week |
| **Consistent** | Does it fit with the rest? | A man in the antenatal register; Penta 3 before Penta 1 |

The best moment to write is **during the visit**, with the patient in front of you. After an hour you remember half of it, and in the evening almost only what was unusual.

### Never invent
An empty field is a small problem. An invented value is a big one, because nobody can see that it is invented. If you did not measure it, write "not done". If you do not know, write "not known". This is honest, and it is good data.

::video x-dataflow

::steps Follow one of your numbers
1. Take the last monthly report, and choose one number, for example the first antenatal visits.
2. Look for the page of the register from which it was counted.
3. Count again. Is it the same?
4. Ask the person who sends the report where it goes.
5. Ask the district which decision was made with it.
6. Tell your team in the next meeting what you have found out.
::

::example 60 doses for 90 children
In September Bira Health Post forgot to report one outreach day with 30 vaccinated children. The report said 60 instead of 90. For the next session the district sent 60 doses plus a reserve of six. Twenty-four mothers went home without a vaccine, some of them after two hours of walking. Nobody was unkind, and nobody was lazy. A page was missing.
::

::exercise Which sign is missing?
(a) The register of Saturday was written on Monday. (b) A child received Penta 3, and Penta 1 is not recorded anywhere. (c) In 12 of 40 lines the age is missing. (d) The temperature is 389 degrees.
::answer
(a) On time. (b) Consistent; perhaps the first dose was given at another place: look at the card. (c) Complete. (d) Correct: probably 38.9.
::

::check
? You did not measure the blood pressure, because the device was broken. What do you write?
* "Not done", with the reason if there is room
- 120/80, because this is normal
- Nothing at all
> An empty field raises a question, and an invented value hides the problem.

? Who uses your data first?
* The next health worker who treats the patient
- Only the ministry
- Only the computer
> Good data is first of all good care.
::

::summary
- Your data serves the patient, your team, the district and the country.
- A mistake at the beginning travels all the way.
- Good data is complete, correct, on time and consistent.
- Write "not done" or "not known", and never invent.
::

::read who-rhis, path-dl

@lesson Registers, tally sheets and digital forms | 30 | Data tools; Registers; Digital forms
obj:
- Choose the right tool for a purpose
- Fill in a register line without gaps
- Compare paper and digital forms fairly

### Three tools
| Tool | What it holds | Good for |
|---|---|---|
| **Register** | One line for each person or visit | Care, follow-up, counting |
| **Tally sheet** | One stroke for each event | Quick counting on a busy day |
| **Monthly report** | Only totals | District and country |

A tally sheet alone is not enough. It says that 38 children were vaccinated, and not which ones. If you have only a tally sheet, you cannot visit the child who is missing.

### A good line in the register
- One line per visit, in the right order, without empty lines
- Read the heading of the column every time. "Age in months" is not "age in years"
- Letters that others can read, numbers that cannot be confused: 1 and 7, 4 and 9
- A dash or "ND" (not done) where nothing was done. An empty box can mean many things
- Use only the codes that are printed in the register, and no own abbreviations
- **Correct openly:** one line through the wrong value, the right one next to it, date and initials. No white paint, no scratching

### What a digital form does better
A form on the phone can say: "This date is in the future." It shows a question only when it is needed. It adds up by itself, and it reminds you of a visit. And it needs a battery, light, practice, and somebody who helps when something does not work.

In many places both exist for a while: paper **and** phone. This is double work, and it needs a clear rule: which one is the original? Ask your supervisor. Then always enter from the original into the copy, and never from memory into both.

::diagram layers | From the single person to the total
Country: Totals of all districts
District: Totals of all facilities in DHIS2
Facility: Monthly report with totals
Service: Register or health app with one entry for each visit
Person: Card in the hand of the mother
* Service: The source. All the totals above come from here.
* Person: The card belongs to the family. Write on it first, because it travels with the child.
::

### The card of the family
The vaccination card or the maternal health book belongs to the family. It travels with them, also to a facility without a computer. So write on the card **and** in the register. A mother with a complete card can be helped everywhere.

::steps Write a complete line
1. Read the card of the patient first.
2. Write the date of today and the serial number.
3. Ask for the name and let the person spell it, or copy it from the card.
4. Fill in each column from left to right.
5. Write a dash or "ND" where nothing was done.
6. Lay a ruler under the line and check: no gap, no column shifted.
7. Write the date of the next visit on the card and say it aloud.
::

::example One column too far to the right
On a busy morning a nurse skips an empty box in line 14. From this line on, everything stands one column too far to the right. The weights stand under "Height", and the vaccines of measles stand under "yellow fever". A trainee with a ruler finds it at noon. They correct 11 lines, with a line through the wrong values, the date and the initials. In the evening everything would have been much harder.
::

::exercise Paper, tally or form?
Which tool do you need? (a) You want to know which children missed the second dose. (b) You count people at a mass campaign with 600 vaccinations per day. (c) The district wants to know how many deliveries you had. (d) A child moves to another town.
::answer
(a) Register or app with one entry per child. (b) Tally sheet, together with a mark on the card. (c) Monthly report. (d) The card of the family; in a common app also the record.
::

::check
? You notice a wrong age in the register. How do you correct it?
* One line through it, the right value next to it, date and initials
- With white paint, so that it looks tidy
- You tear out the page
> Everybody must be able to see what was changed, when, and by whom.

? Why is a tally sheet alone not enough for the care of children?
* It does not say which child is missing
- It has too many columns
- It needs electricity
> Follow-up needs names, or a number for each child.
::

::summary
- Register: one line per visit. Tally: one stroke per event. Report: only totals.
- No empty boxes; use a dash or "ND".
- Correct openly, with date and initials.
- One tool is the original; the card belongs to the family.
::

::read who-rhis, path-dl, digital-principles

@lesson The right person: search first, then explain | 35 | Patient identification; Duplicates; Communication
obj:
- Find a person with a few letters and a second question
- Recognise and avoid double records
- Explain to clients why you write something down

### Two records for one child
When a child is registered twice, half of the vaccines stand in one record and half in the other. The program sends reminders for doses that were given long ago, and the child counts twice in the report. Double records are one of the most frequent problems of electronic registers. It takes seconds to prevent them, and hours to repair them.

### Search first, always
1. **Ask for the card or the number.** A number or a code to scan is the safest way.
2. **Search with few letters.** "Mam" finds Mamadou, Mamadu and Mamoudou. If you type the whole name, one different letter is enough to find nothing.
3. **Compare a second thing:** date of birth, name of the mother, village, telephone number. Two things that agree are the minimum.
4. **Ask open questions.** "What is your date of birth?" and not "Were you born on 3 May?" Tired or shy people say yes to everything.
5. **Only then register a new person.**

If you find two records of the same person, do not delete either of them. Report it to the person who may join records.

### Names
A name can be written in many ways. Agree on rules in your team: first the family name or first the given name? With or without a second name? Copy the spelling from the identity card or the vaccination card. For a newborn baby without a name write "Baby of Sira Kamara", and add the name later **in the same record**.

### The age
If somebody does not know the date of birth, help with events: "Was it before or after the big flood? In the time of the mango harvest?" Choose the option "estimated" in the form. An honest estimate is better than 1 January for everybody.

### Explain what you do
People see you looking at a screen and typing. For some of them this is strange, and they fear for their secrets. Say in your own words: **what** you write, **why** it helps them, **who** may read it, and that they may **ask questions and say no**. Look at the person first, and at the screen second. Turn the screen so that the person can see it, and not the neighbours.

::steps Find or register a person
1. Greet the person, look at him or her, and say what you will do.
2. Ask for the card and scan or type the number.
3. No number? Search with three letters of the name and the village.
4. Compare the date of birth and the name of the mother with an open question.
5. Found: open the record and check the telephone number and the address.
6. Not found: search once more with another spelling. Then register.
7. Read the data aloud and ask: "Is this right?"
::

::lab dl-mother-asks

::example Three Mamadous
On Tuesday a mother brings Mamadou Diallo. The search for "Diallo" shows three children: born on 3 May, 5 May and 3 March. The health worker asks: "When was he born, and what is your name?" The mother says: "In the week of the festival, and I am Kadiatou." The record of 5 May has the mother Kadiatou. A look at the card confirms it. Without the second question the measles vaccine would now stand in the record of another child.
::

::exercise Same person or not?
(a) Fatou Camara, 12 June 2025, mother Aissata, Mandi; and Fatoumata Camara, 12 June 2025, mother Aissata, Mandi. (b) Ali Traoré, 1 January 2024, mother Mariam, Kora; and Ali Traoré, 1 January 2024, mother Safiatou, Lako. (c) What do you do with the two records in (a)?
::answer
(a) Very probably the same child: birthday, mother and village agree, and Fatou is a short form of Fatoumata. (b) Probably two children: another mother and another village. 1 January is often an estimated date. (c) Compare with the card, use the record with more entries, and report the double one to the person who may join them. Do not delete anything.
::

::check
? You search for "Mamadou Souleymane Bah" and find nothing. What next?
* You search again with fewer letters, for example "Mam" and the village
- You register him at once
- You type the same name in large letters
> The more letters you type, the more chances there are for a different spelling.

? Which question is better to check a person?
* "What is your date of birth?"
- "You were born on 3 May, weren't you?"
- "Are you the same as last time?"
> An open question cannot be answered with a tired "yes".
::

::summary
- Search with few letters, compare a second thing, then register.
- Open questions prevent mistakes.
- Mark estimated ages as estimated.
- Say what you write, why, and who may read it.
::

::read who-rhis, digital-principles, path-dl

@quiz
? Why does a health centre that does not report not appear as "zero cases" to the district?
* A missing report means "not known" and not "none"
- The district always estimates the number
- Zero cases are forbidden
- The computer adds the number of last month
> Zero is a counted value. A missing report is a gap.

? Match the sign of good data with an example.
Complete == No column of the visit is empty
Correct == The weight on paper is the weight on the scale
On time == The line was written during the visit
Consistent == The date of the third dose is after the first one
> These four signs help you to check your own work.

? A baby has no name yet. How do you register it?
* As "Baby of" with the name of the mother, and later you add the name in the same record
- Not at all
- With an invented name
- Now without a name, and after the naming day as a new child
> A second record would separate the first vaccines from the later ones.

? You find two records of the same woman. What is right?
* Report it to the person who is allowed to join records
- Delete the older one
- Delete the shorter one
- Use both in turns
> Deleting can destroy vaccines, results and dates.

? Which three points belong to a good explanation for a client?
* What you write
* Why it helps
* Who may read it
- How the server works
- How much the tablet cost
> Three short sentences in the language of the client are enough.

? Where do you write a vaccination first, if there is a card and a register?
* On both, directly during the visit, and the card goes home with the mother
- Only in the register
- Only on the card
- On a loose piece of paper for the evening
> The card travels with the child, and the register stays with you.

@module Enter correct data
Now you type. A few rules for fields, warnings and sending prevent most mistakes.

@lesson Fields, dates, units and codes | 35 | Data entry; Units; Dates; Validation
obj:
- Use the right type of field
- Avoid the typical mistakes with dates and units
- Tell zero, empty and "not known" apart

### Each field has its own language
| Type of field | You | Typical mistake |
|---|---|---|
| **Text** | Write a name or a remark | Name and village in one field |
| **Number** | Write only digits | "7.4 kg" instead of 7.4 |
| **Date** | Choose from the calendar | Day and month exchanged |
| **One choice** (round button ○) | Choose exactly one answer | Choosing the first one, because it stands at the top |
| **Several choices** (square box □) | Tick everything that is true | Stopping after the first tick |
| **Yes / No / Not known** | Choose honestly | "No", although nobody asked |

A star * or a red sign means that you must fill in this field. Do not write "xx" or "0" to be able to go on. If the answer is not known, choose "not known".

### Dates
04/05/2026: is this 4 May or 5 April? It depends on the country. So use the calendar of the form, or write the month as a word: 4 May 2026. Three dates are often confused:

- the date **of the visit**, that is, when it happened;
- the date **of entry**, that is, when you type it;
- the date **of birth**.

If you enter paper cards in the evening, the date of the visit is the day of the visit.

### Units and points
A number without a unit has no meaning. Read the unit that stands next to the field:

- weight in **kg** or in **g**? 3,200 g are 3.2 kg
- height in **cm** or in **m**? 71 cm are 0.71 m
- age in **months** or in **years**?
- haemoglobin in **g/dL** or in **g/L**? 11.2 g/dL are 112 g/L

In English a **point** separates the decimals, and in French it is a **comma**. The form accepts only one of them. Look at the number once more after typing: is it 7.4 or 74?

### Zero, empty, not known
These are three different things. **0** means: I counted or measured, and there was nothing. **Empty** means: nobody has written anything. **Not known** means: I asked, and there is no answer. Whoever writes 0 for "not counted" makes a health centre with no malaria out of one without a report.

::video v-lit-form

::steps Enter a card without mistakes
1. Lay the card next to the screen, with the light from the side.
2. Open the right record. Compare the name and the date of birth.
3. Read the question to the end, also the small text with the unit.
4. Type the value.
5. Look: card, screen, card. Do they agree?
6. Go to the next field. Do not jump.
7. Before you save: read the summary, and compare the date of the visit.
::

::lab dl-form-sim

::example 180 or 18.0?
A form asks for the weight in kilograms. A trainee reads "18.0" on the scale and types 180, because the point key did not work. The form shows a yellow warning: "Weight of 180 kg is unusual for 5 years." She looks at the scale, laughs, and corrects it. Another colleague had always tapped "Continue" at such warnings. In his file there were four children who weighed as much as a cow.
::

::exercise Find the mistakes
A card says: Awa, born 12 February 2026, visit on 14 October 2026, weight 7.1 kg, height 68 cm, fever: no. The form says: Awa, born 2 December 2026, visit 15 October 2026, weight 71, height 0.68, fever: not known. Find five differences.
::answer
1. Date of birth: day and month were exchanged (12/02 became 02/12). 2. Date of the visit: the day of entry instead of the day of the visit. 3. Weight: 71 instead of 7.1. 4. Height: metres instead of centimetres. 5. Fever: "no" is known, so "not known" is wrong.
::

::check
? The form asks "Number of malaria tests today". The testing room was closed, and nobody was tested. What do you enter?
* 0, because you know that there were none
- Nothing
- The number of yesterday
> Zero is a real value when you know it. If you do not know the number, leave it out or choose "not known".

? A newborn baby weighs 2,950 g. The field says "kg". What do you type?
* 2.95
- 2950
- 29.5
> 1,000 g are 1 kg.
::

::summary
- Read the question, the type of field and the unit.
- Choose dates from the calendar; the date of the visit is not the date of entry.
- Look again at the point or comma after every number.
- Zero, empty and "not known" are three different answers.
::

::read who-rhis, path-dl, dhis2-android

@lesson Warnings, errors and corrections | 30 | Validation; Correction; Audit trail
obj:
- Tell a warning from an error
- React to a warning by looking, and not by clicking it away
- Correct a saved entry openly

### Two kinds of messages
An **error** stops you: "The date of birth is in the future." The form does not let you go on, because this can never be true. A **warning** asks you: "The weight is unusual for this age. Is this right?" It can be true, and you decide.

People who see twenty warnings a day begin to click them away. This is dangerous, because the one important warning then disappears as well. Take three seconds for each warning, and use them always in the same way: **look at the patient, look at the source, look at the unit.**

| Warning | Possible reason | What you do |
|---|---|---|
| Weight is very low for the age | Typing mistake, wrong birthday, or a very ill child | Weigh again, check the age. If it is true: act now |
| Next visit is before today | Wrong year | Correct the date |
| Vaccine was given earlier than allowed | Date of an older dose is wrong, or it really was too early | Look at the card, ask the supervisor |
| This number was already used | Second record or wrong number | Search for the person |

**A warning that is true is a medical message.** A child who really weighs 5.1 kg at ten months does not need a corrected number. The child needs help today.

### Correct a saved entry
Mistakes happen to everybody. What counts is that they are corrected in the open:

1. **Correct at the source.** If the register is wrong, correct it first there, and then in the app.
2. **Do not delete the record**, change the value. The program stores who changed what and when. This is good and protects you.
3. **Write a short reason** if there is a field for it: "Typing mistake, 74 instead of 7.4, compared with card".
4. **Has the wrong value already had an effect?** A dose, a referral, a report? Then tell your supervisor at once.
5. **Is the report already closed?** Ask the district how it is changed. Do not "balance" the number in the next month.

::diagram flow | A yellow warning appears
Warning > Look at the patient, the source and the unit
Look at the patient, the source and the unit > Typing mistake: correct it
Look at the patient, the source and the unit > Value is true
Value is true > Danger for the patient?
Danger for the patient? > Act now, then save: yes
Danger for the patient? > Confirm and add a remark: no
::

::steps React to a warning
1. Read it to the end, aloud if you like.
2. Look at the patient: can this be true?
3. Look at the scale, the card or the register.
4. Look at the unit and the point.
5. Measure again if you are not sure.
6. Correct it, or confirm it and write a remark.
7. If the value is dangerous for the patient, act before you type on.
::

::example The warning that was right
The form says: "MUAC 108 mm: severe acute malnutrition. Refer." The health worker is sure that she has made a mistake, because the girl is wearing thick clothes and looks round. She measures again: 109 mm. She lifts the sleeve and sees the thin arm, and swollen feet as well. Forty minutes later the child is on her way to the health centre. The form had looked more closely than the eye.
::

::exercise Error, warning or right?
What would a good form do with these values? (a) Date of birth: 31 February 2026. (b) Age of a pregnant woman: 47 years. (c) Temperature: 36.8 °C. (d) Sex: male, and "number of antenatal visits: 2".
::answer
(a) Error: this day does not exist. (b) Warning: rare but possible, look again. (c) Nothing, the value is normal. (d) Error, or the question should not appear at all.
::

::check
? A warning says that the weight is unusual. You have checked it twice, and it is true. What do you do?
* Confirm it, write a remark, and act on what it means for the child
- Change the number until the warning disappears
- Delete the record
> The data must describe the child, and not please the form.

? In November you find a mistake in the report of September. What is right?
* Tell the district and correct September in the way that is planned for it
- Subtract the difference from November
- Say nothing, because it was long ago
> If you balance it, two months are wrong.
::

::summary
- An error stops you, a warning asks you.
- Look at the patient, the source and the unit, and only then tap.
- A warning that is true calls for action.
- Correct openly, at the source, with a reason.
::

::read who-dqa, path-dl, dhis2-use

@lesson Work without a network and send later | 30 | Offline work; Synchronisation; Data loss
obj:
- Explain the difference between "saved" and "sent"
- Use the signs for records that are waiting
- Prevent the loss of data on the device

### Saved is not sent
Most health apps work without a network. The data stands first in the memory of the phone. When there is a network, the app sends it to the server. This is called **synchronisation**, or "sync". Until then the record exists only once in the whole world: in your hand.

| State | Meaning | Danger |
|---|---|---|
| **Saved** | On this phone | Lost when the phone is lost, broken or reset |
| **Waiting** | In the queue, not sent yet | Same danger |
| **Sent** ✔ | On the server | Safe, other people can see it |
| **Error** ! | The server has refused it | Somebody must look at it |

Every app shows these states with other signs, often a cloud, an arrow or a number such as "12 not sent". Find this sign in your own app today.

### Before, during, after
**Before outreach:** sync while you still have a network, so that the newest lists and forms are on the phone. Charge it. Check the date.
**During the day:** save each record completely. Do not keep half-finished forms open. Use flight mode where there is no network.
**In the evening:** go to a place with a network, open the app, tap "Sync", and wait until it says that everything has been sent. Keep the app open and the screen on.

### When the server says no
An error is not lost data. Open the record and read the message. Often a field is missing, or the person already exists. Correct it and send it again. If you do not understand the message, take a photo without the name of the patient, and ask support. **Do not delete the record, and do not type it a second time.**

### What destroys unsent data
Uninstalling the app, "Clear data", resetting the phone, and signing out in some apps. So before every update, every repair and every change of the device: **first look at the number of records that have not been sent. It must be zero.**

::video x-offline

::steps The evening routine
1. Go to a place with a good network or Wi-Fi.
2. Switch off flight mode.
3. Open the health app and look at the number of waiting records.
4. Tap **Sync**, and leave the app open.
5. Wait for the message that everything has been sent. Is the number zero?
6. Open the records with an error, correct them, and send them again.
7. Compare: how many people did you see today, and how many records are there?
::

::example Eleven days in one pocket
A community health worker visits villages without a network for eleven days. On the twelfth day the phone falls into the river. 146 visits are gone. Since then the team has a rule: every second evening somebody walks to the hill with a network, with all the phones of the group. It takes an hour, and it is a nice walk.
::

::exercise What do you do?
(a) The app says "Sent: 9, waiting: 3, error: 1". (b) The district exchanges your tablet for a new one tomorrow. (c) After syncing the number stays at 3, although the network is good.
::answer
(a) Wait until the three have been sent, then open the record with the error and read the message. (b) Sync today, check that the number is zero, and only then give the tablet away. (c) Restart the app and try once more. If it does not help, call support and tell them the number and the message. Do not clear the data.
::

::check
? The app shows a cloud with an arrow and "7". What does that probably mean?
* Seven records are waiting to be sent
- Seven patients have died
- Seven per cent of the battery are left
> Learn the sign in your own app, because every app draws it differently.

? When may the tablet be reset?
* When all records have been sent, and support agrees
- When it is slow
- Every Friday
> A reset deletes everything that is only on this device.
::

::summary
- "Saved" is on the phone, "sent" is on the server.
- Sync before outreach and every evening.
- An error message is a question, not a loss.
- Before a reset, an update or a new device: zero waiting records.
::

::read dhis2-android, path-dl, android-help

@quiz
? The form asks for "Age (months)". The child is two years and three months old. What do you enter?
# 27 | 27 months | twenty-seven | twenty seven
> 2 × 12 + 3 = 27.

? Which date is the most important for the next vaccine?
* The day on which the last vaccine was given
- The day on which the card was typed into the phone
- The birthday of the mother
- The day on which the report is sent
> If you enter old cards, choose the date of the visit and not today.

? Match the message with the meaning.
Error == This cannot be true; the form does not go on
Warning == This is unusual; please look again
Waiting == The record is not on the server yet
Sent == The record is safe on the server
> These words look different in each app, and the ideas are the same.

? A round button and a square box: what is the difference?
* Round: one answer. Square: several answers are possible
- Round: yes. Square: no
- Round: for women. Square: for men
- There is no difference
> The shape tells you how many answers the form expects.

? You typed 380 instead of 38.0 for the temperature, and the record is saved. What do you do?
* Open the record, correct the value, and write the reason
- Delete the whole visit and enter it again
- Leave it, because everybody will understand
- Correct only the paper
> The program stores the change, and this protects you.

? Why should you send your data every evening, even if there are only three records?
* As long as they are only on the phone, a loss or a defect destroys them
- The server is empty at night
- The phone becomes lighter
- Otherwise the app forgets the password
> Three records are three people.

@module Count, check and keep going
You make a report from single entries, find your own mistakes, and stay able to work when the technology fails.

@lesson Count and report | 30 | Reporting; Aggregation; Definitions
obj:
- Count events with a tally, without missing or doubling any
- Use definitions, for example "new case"
- Check a total in two ways

### First the definition, then the counting
"How many malaria cases did we have?" sounds simple. Do you count all with fever, or only those with a positive test? Do you count a child who came twice for the same illness once or twice? The report form or its guide tells you. Read the definition before you count, and write it next to the column. If everybody counts something different, the total means nothing.

| Word | Usual meaning (look in your own guide) |
|---|---|
| **New case** | A new illness, or the same illness after recovery |
| **Return visit** | The same episode of illness, seen again |
| **ANC 1** | The first antenatal visit in this pregnancy, wherever it took place |
| **Confirmed malaria** | Positive test, and not only fever |

### Tally
Make one stroke for each event, and every fifth stroke crosses the four before: groups of five are easy to count. Work in pairs if you can: one person reads aloud, and the other one makes the strokes. Put a small mark at the line that you have counted, so that you know where to continue after an interruption. Count each service on its own.

### Two ways to the same total
A table with rows and columns checks itself. Add up the rows, and add up the columns. Both ways must give the same total.

| | Under 5 | 5 and older | Total |
|---|---|---|---|
| Female | 23 | 31 | **54** |
| Male | 19 | 23 | **42** |
| **Total** | **42** | **54** | **96** |

54 + 42 = 96, and 42 + 54 = 96. If the two totals differ, there is a mistake, and you find it today and not in the district office.

### Send on time
Every report has a day on which it must arrive, often the fifth or the tenth of the next month. A complete report that comes too late does not help the meeting. A report that is on time but has a gap is better if you write a remark: "Outreach of 28 October is missing, it follows on 7 November."

Digital systems count for you. They count what is in them: forgotten forms and double records are counted wrongly, too. So the check stays your job.

::steps Prepare the monthly report
1. Choose a quiet hour on the first working day of the month.
2. Read the definitions on the back of the form.
3. Draw a line in the register under the last entry of the month.
4. Count in pairs, one service after the other, with a tally.
5. Add up the rows and the columns.
6. Compare with last month: is something more than twice or less than half as high? Find out why.
7. Let a second person check three numbers against the register.
8. Sign it, keep a copy, and send it on time.
::

::example 96 or 118?
In the first count Kora has 118 cases of malaria. The nurse in charge compares: last month there were 48. She looks at the register. The trainee has counted 22 people who had a fever and a **negative** test, because the column is called "Malaria test done". After reading the definition the number is 96. This is still twice as many as in September, and it is true. If they had not checked, the district would have asked the wrong question.
::

::exercise Count and check
A register shows for one week: Monday 6 girls and 4 boys, Tuesday 3 and 5, Wednesday 7 and 7, Thursday 2 and 4, Friday 5 and 3. Calculate the totals of the days, of the girls, of the boys, and check in two ways.
::answer
Days: 10, 8, 14, 6, 8 = 46. Girls: 6 + 3 + 7 + 2 + 5 = 23. Boys: 4 + 5 + 7 + 4 + 3 = 23. 23 + 23 = 46. Both ways agree.
::

::check
? A woman comes for her first antenatal visit to your health centre. She had already been to a visit in another health centre during this pregnancy. Is this an ANC 1?
* No, according to the usual definition it is a later visit
- Yes, because she is new to us
- It does not matter
> Look at her card. If it counts as first in both places, one pregnancy becomes two.

? The sum of the rows is 214 and the sum of the columns is 211. What do you do?
* Look for the mistake before you send the report
- Write the mean value
- Write the higher one
> The two sums must be the same. The difference of 3 shows that a number was added or copied wrongly.
::

::summary
- Read the definition first, then count.
- Tally in groups of five, in pairs, with a mark at the last line.
- Rows and columns must give the same total.
- Compare with last month before you send, and send on time.
::

::read who-rhis, dhis2-use, path-dl

@lesson Check your own data | 30 | Data quality; Self-assessment; Digit preference
obj:
- Check a page of the register in five minutes
- Recognise typical patterns of guessed data
- Compare the register with the report

### Five minutes a week
Do not wait for the supervisor. Take one page of the register, or twenty records in the app, once a week, and ask five questions:

1. **Gaps:** how many boxes are empty without a dash?
2. **Impossible:** is there something that cannot be, for example a visit in the future?
3. **Unusual:** the highest and the lowest weight, the oldest and the youngest: are they true?
4. **Order:** is the first dose before the second one?
5. **Double:** does the same name appear twice on one day?

Write the number of mistakes on a small sheet. A line that falls over the weeks makes a team proud.

### What guessed numbers look like
People who guess like round numbers. If you measure honestly, the last digit of a blood pressure or a weight can be anything from 0 to 9, and every digit comes about equally often. In this example more than half of the values end in 0:

::diagram bar | Last digit of 100 blood pressure values in one register (invented example)
x: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
Number of values: 58 | 2 | 7 | 2 | 6 | 13 | 5 | 1 | 5 | 1
line Expected: 10
highlight: 0
::

This does not mean that somebody lies. Often the scale is hard to read, or people have learned to round. But 140 is a limit in many guidelines: whoever rounds 142 to 140 or 138 to 140 changes the treatment of a person. Other patterns that deserve a look: the same weight for ten children in a row, exactly 100% attendance, or every visit on the same day of the month.

### Register and report
Once a quarter compare a number: count it again in the register and look into the report. If you count 41 and the report says 41, you can be proud. If it says 53, look for the reason together: another definition, a page that was counted twice, a report from memory. The question is always **"What happened?"** and never "Who was it?".

### What helps against mistakes
Good light, a table, a ruler, a scale that is easy to read, enough time, and somebody who praises correct work. Many mistakes are mistakes of the workplace. If the same mistake happens three times, change the workplace and not the person.

::steps Check twenty records
1. Choose twenty records by chance, for example every fifth one of the week.
2. Count the empty fields.
3. Look for the highest and the lowest value of weight and age.
4. Compare five records with the paper card or the register.
5. Write down: number of records, gaps, wrong values.
6. Correct what you can correct openly.
7. Look for the most frequent mistake, and agree on one change with your team.
::

::example The scale in the dark corner
In Lako nearly all children weigh "8.0" or "9.0" kilograms. The supervisor does not ask who guesses. She stands at the scale herself: it stands in a dark corner, and the small lines cannot be read. They move it to the window and paint the lines. In the next month the weights are 8.3, 7.9, 9.4 … and two children with poor growth are found who had been "8.0" for months.
::

::exercise What catches your eye?
Ten blood pressures of one morning: 120/80, 130/80, 120/80, 140/90, 120/80, 120/80, 130/80, 120/80, 150/90, 120/80. What do you notice, and what would you do?
::answer
All of them end in 0, and six of the ten are exactly 120/80. Probably they were rounded or guessed. Look at the device, measure three people together with the colleague, and explain why 138 and 142 are not the same. Say it in a friendly way and without an accusation.
::

::check
? In a register 60% of all the weights end in ".0". What is the most likely reason?
* The values were rounded or guessed, or the scale is hard to read
- The children all weigh whole kilograms
- The computer has a virus
> With honest measuring, about 10% would end in .0.

? The same mistake happens to three different people in one month. What do you change first?
* The workplace or the form
- The people
- Nothing
> A mistake that everybody makes has a common cause.
::

::summary
- Check a page or twenty records every week with five questions.
- Too many round numbers point to guessing.
- Compare register and report once a quarter.
- Ask "What happened?" and improve the workplace.
::

::read who-dqa, who-dqa-2, path-dl

@lesson When the system is down | 30 | Downtime; Paper backup; Recovery
obj:
- Go on working within five minutes when the system fails
- Record on paper everything that the system needs later
- Enter the paper records without doubling or losing any

### It will happen
No network, no electricity, a broken tablet, an update that failed: every digital system stops at some time. Patients do not stop. **Care comes first, always.** A good team knows its plan before it needs it.

### The downtime folder
Put a folder in a place that everybody knows. In it there are:

- 50 empty paper forms **with the same fields** as the app
- the most important lists, for example today's appointments, printed every morning in places with frequent power cuts
- the doses and limits that the app usually calculates
- the telephone number of support
- two pens, and a sheet for the time of the failure

### Five minutes, then paper
1. **Look for simple causes** for a few minutes: battery, network, date, other devices.
2. **Decide:** if it does not work after five minutes, work on paper. Do not let 40 people wait for a server.
3. **Tell** the team and support.
4. **Write everything** that the app needs: identity, date and **time** of the visit, values with units, batch number, your initials.
5. **Take care:** without the app there is no automatic warning. Check doses, allergies and dates with your own eyes.

### Afterwards
When the system is back, first send the records that were already on the device. Then enter the paper forms, on the same day if possible:

- with the **real date of the visit**, and not with today
- after a search, because some people may already be registered
- with a mark on each paper form: "entered, date, initials"
- at the end with a count: the number of forms is the number of new records

Keep the paper forms locked, as long as your rule says. They are health records.

::steps Prepare your downtime folder this week
1. Print the form with the same fields as your app.
2. Put 50 copies, two pens and the support number into a folder.
3. Add a sheet with the doses that you use most, copied from the guideline.
4. Write on the cover: "System down? After 5 minutes: paper."
5. Show everybody the place, also the night shift.
6. Practise once for 15 minutes with three invented patients.
7. After each failure, fill up the folder again.
::

::lab dl-downtime

::example The day that nobody noticed
In Tamba the power fails at 09:20. At 09:26 the maternity ward works on paper. At 13:00 the power returns, and at 15:00 all 27 forms have been entered and marked. The visitors of the day did not notice anything. The doctor writes one sentence in the logbook: "3 hours 40 minutes without a system, 27 forms, 27 records." Before the first exercise, a year earlier, the same thing had cost two days and the data of 16 women.
::

::check
? The app has not worked for five minutes, and 40 people are waiting. What do you do?
* Work on paper with the same fields as the app
- Send the people home
- Keep trying until it works
> Care does not wait for the technology.

? Which date do you choose when you enter the paper forms in the evening?
* The day and time of the visit
- The moment of entry
- The first day of the month
> Otherwise the next appointments and the ages are calculated wrongly.
::

::summary
- Care comes first; after five minutes, paper.
- The downtime folder has the same fields as the app.
- Without the app there are no automatic warnings: check with your own eyes.
- Afterwards: search, real date, mark, count.
::

::read digital-principles, who-rhis, path-dl

@quiz
? You are counting the register, and somebody interrupts you. How do you avoid mistakes afterwards?
* You have put a mark at the last line that you counted
- You guess where you were
- You begin with the next page
- You add ten per cent
> The mark costs a second and saves a second count.

? The number of malaria cases is three times as high as last month. What do you do before you send the report?
* Check the count and the definition, ask about the reason, and report it at once if it is true
- Divide it by three
- Send it without a word
- Write the number of last month
> It can be a mistake or an outbreak. Both are important.

? Which three signs can point to guessed data?
* Nearly all values end in 0 or 5
* The same weight for ten children in a row
* 120/80 for almost every person
- Different values every day
- A few values with a remark
> Real measurements look irregular.

? What belongs in a downtime folder? Choose all that are right.
* Empty forms with the same fields as the app
* The telephone number of support
* The doses that are used most, copied from the guideline
- The passwords of all colleagues
- The register of last year
> Passwords never lie in a folder.

? After a failure you have 27 paper forms and 25 new records in the app. What do you do?
* Look for the two forms without a mark, and check whether these people were already registered
- Invent two records
- Throw away two forms
- Leave it, because 25 is almost 27
> Two people are missing. The marks on the forms help to find them.

? Match the word with its meaning.
Tally == One stroke for each event
Definition == What exactly is counted
Total == The sum of all values
Remark == Explains a gap or an unusual value
> Before counting everybody should know the definition.

@exam
? A health worker writes the visits of the whole day in the evening from memory. Which sign of good data suffers most?
* Correct, because memory loses and changes details
- The colour of the ink
- The number of columns
- Nothing, because all visits are there
> Write during the visit, or directly after it.

? A child is called "Aminata" on the vaccination card, and her mother says "Mina". How do you register her?
* As on the card, and you may note the short name
- As the mother says it
- With both names as two children
- With a new name that is easier to write
> The same spelling everywhere helps the search.

? The scale shows 6.85 kg, and the form accepts only one decimal. What do you enter?
* 6.9, rounded as the rule of your programme says
- 685
- 6
- 68.5
> Usually one rounds to the nearest value. Never leave out the point.

? In the register of a health post, the box "HIV test" is empty for eight women. What can the reader conclude?
* Nothing for certain: perhaps it was not offered, refused, or not written down
- All eight are negative
- All eight are positive
- The test was done twice
> Therefore write "not done", "refused" or the result.

? You exchange an old tablet for a new one. The app on the old one shows "4 waiting". What is the first step?
* Connect the old tablet to a network and send the four records
- Reset the old tablet
- Type the four records into the new tablet from memory
- Give the old tablet to the children
> Only when nothing is waiting, may the old device be emptied.

? The column "Yellow fever" shows the same numbers as the column "Measles", but one line lower. What probably happened?
* Somebody slipped by one line while copying
- Yellow fever always comes one day after measles
- The vaccine was mixed
- The computer has a wrong date
> A ruler under the line prevents this mistake.

? How do you call it when an app sends its stored records to the server and receives new ones?
# synchronisation | synchronization | sync | syncing | synchronise | synchronize
> Until then the records are only on the device.

? The daughter of a client asks you to delete a wrong entry, because "it looks bad". The entry is really wrong. What do you do?
* You correct the value with a reason, and explain that the old value stays visible in the history
- You delete the whole record
- You refuse every change
- You ask her to pay for it
> Correct openly. Data about a person must be right, and the change must be traceable.

@assignment Improve the data of your own service | 100 | 3
Choose one register or one digital form of your service. Agree on it with your supervisor. **Write no names, numbers or photos of patients in your work.** Only counts and invented examples are allowed.

1. **Check.** Look at twenty records with the five questions of lesson 8. Submit a table with the number of gaps, impossible values, unusual values, wrong order and double entries.
2. **Compare.** Count one number of the last month again in the register, and compare it with the report. Explain the difference, or write that they agree.
3. **Improve.** Describe the most frequent mistake, its probable cause at the workplace, and one change that you have tried for a week. What was the result?
4. **Explain.** Write the words with which you tell a client, in at most five sentences, what you record, why, and who may read it. Add them in the language that your clients speak, if you like.

@rubric
- Check of twenty records | 30 | Complete table with sensible counts, and no patient data
- Comparison of register and report | 25 | Counted again, difference calculated and explained
- Improvement | 25 | Cause at the workplace and not only at a person, one change, one result
- Explanation for clients | 20 | Simple, true, at most five sentences, mentions the right to ask

@checklist Good data at my workplace
- The definitions stand next to the register or in the app
- Empty boxes are marked with a dash or "ND"
- We search before we register, with few letters and a second question
- The units stand next to the scale, the height board and the form
- We correct with one line, the date and initials
- All records are sent every evening, and the number of waiting records is zero
- A page is checked every week, and the result hangs on the wall
- The downtime folder is complete, and everybody knows where it is

@trainer
Plan two days, or six sessions of about two hours. The course works with real tools: bring empty registers, tally sheets, vaccination cards with invented children, a scale, and one device for two people. Never use real patient records in the training.

Module 1: play the scene at the door from the lab first as a role play, and then on the screen. Let the participants say the explanation in their own language; this is the most important language of the course. Module 2: give everybody the same five invented cards with traps, for example 04/05/2026, 3,200 g and a height in metres. Compare the results on a board: people learn most from the mistakes of the whole group. Nobody is named.

Module 3: count a real register page with the names covered, in pairs, and compare the totals. In most groups there are three different results, and the discussion about the definition begins by itself. End the course with a downtime exercise: "The app does not work. You have five minutes." Take the time.

Typical mistakes: 1 January as the birthday of everybody, zero for "not counted", clicking away warnings, and entering paper cards with the date of today. Praise honest gaps. People who may write "not known" do not need to invent anything.

@glossary
- Aggregate data: totals without information about single persons
- Consistent: the parts fit together, for example the order of the dates
- Decimal point: the sign before the parts of a whole number; in French a comma
- Definition: the exact description of what is counted
- Downtime: the time in which a system does not work
- Duplicate: a second record of the same person
- ND: "not done"
- Offline: without a connection to the internet
- Register: a book or list with one line for each person or visit
- Synchronisation: sending stored records to the server and receiving new ones
- Tally: a stroke for each event, in groups of five
- Validation: automatic check while you enter data
