@course opensrp-201
academy: opensrp
code: SRP 201
level: 2
levelname: Level 2 · Community health workflows
title: Community Health Workflows with OpenSRP
difficulty: Intermediate
version: OpenSRP 2 (FHIR Core). Clinical examples follow WHO recommendations, and the national guideline always comes first
reviewed: December 2026
tags: antenatal care, postnatal care, immunization, child health, care plan, tasks, forms, offline, synchronisation, reporting
professions: chw, nurse, midwife, public_health, data_officer, other
summary: Follow mothers and children with OpenSRP through pregnancy, birth, vaccination and illness, manage tasks, work offline and report.
description: This course connects clinical workflows with the functions of OpenSRP. You follow one woman and her child from the first pregnancy contact to the second birthday, and you learn which forms, tasks and alerts support each step. You also learn how care plans produce tasks, how dynamic forms react to answers, how to work offline for days, how to solve synchronisation problems, and how to use reports for the next month.
audience: Community health workers, nurses, midwives, supervisors and programme staff who use OpenSRP for maternal and child health, and implementers who design the workflows.
prereq: SRP 101 or practical experience with the OpenSRP app; Basic training in community health or primary care; The national guidelines for maternal and child health at hand
icon: 🤱

@intro
Technology does not visit a mother. A health worker does. But technology can make sure that the visit happens on the right day, that the right questions are asked, and that nobody disappears between the community and the clinic.

This course follows Aminata, an invented woman from Sefa village, and later her daughter Kadi. You will see the first pregnancy contact, a headache that becomes an emergency, a birth, the first week, the vaccines and a night with fast breathing. At each step you learn what the health worker does, what OpenSRP does, and where the limits are. The clinical examples follow the recommendations of the World Health Organization in a simplified form. They do not replace your national guideline or your professional training. When they differ, the national guideline is right.

@outcomes
- Describe community workflows from identification to closure
- Follow a pregnancy with contacts, danger signs and referral
- Plan and record postnatal contacts for mother and newborn
- Manage vaccination schedules, delays and refusals
- Assess and follow a sick or malnourished child
- Explain how care plans create, update and close tasks
- Use dynamic forms correctly, also without a connection
- Find and solve synchronisation problems
- Read and use the reports of the app

@competencies
- Combines the guidance of the app with clinical judgement
- Refers in time and closes the loop after a referral
- Keeps the record complete, honest and up to date
- Works safely with data on a mobile device for several days offline
- Turns a report into an action for the next month

@module Mothers and newborns
You follow a woman through pregnancy and the first weeks after birth.

@lesson Community health workflows and patient tracking | 35 | Community Health Workflows; Patient Tracking
obj:
- Name the steps of a community workflow
- Track a person between home, health post and hospital
- Close the loop after a referral

### The five steps
Almost every programme in the community has the same skeleton:

1. **Identify**: find the people who need a service, through household visits, the birth of a child or a sign of illness.
2. **Enrol**: record the status. The app creates a care plan.
3. **Follow**: visit when a task is due, record the service, look for danger signs.
4. **Refer**: send the person to a facility when the community is not enough.
5. **Close**: end the care plan when the pregnancy is over, the child has completed the schedule, or the person has moved or died.

If you know this skeleton, you understand a new programme in OpenSRP quickly.

### Tracking means that somebody knows
**Patient tracking** answers three questions at any time: Where is the person in the plan? What is next? Who is responsible? In OpenSRP the answers are in the profile and in the task list. The tracking works only if everybody uses the same record. The nurse in the clinic must find the same Kadi that the community health worker has registered. For this reason, use the identifier on the card and search before you register.

### A referral has two ends
Many programmes send people away and never learn what happened. A good referral in the app has four entries: the reason, the urgency, the place, and the result. After an urgent referral, the app can create a follow-up task for the next day. If your app does not do this, write it down yourself.

At the follow-up, ask: Did you go? What did they say? Did you get the medicine? What was difficult? If the person did not go, find the reason. "No money for transport" needs another answer than "my husband said no".

### People who disappear
A person who does not come is not "a defaulter". Find out what happened. Moved away, travelled, ill, afraid, lost trust? Record the reason in the app if there is a field for it. After three attempts, tell the supervisor. Close the record only according to the rules of the programme. A record that stays open forever makes the overdue list useless.

::diagram flow | The skeleton of a community workflow
Identify > Enrol: status recorded
Enrol > Follow: tasks are due
Follow > Refer: danger sign or need
Refer > Follow: result recorded
Follow > Close: completed, moved or died
* Refer: Has two ends. The second one is the result.
* Close: A clear end keeps the lists useful.
::

::steps Close the loop after a referral
1. Record the referral with reason, urgency and place, and give the person a note.
2. Ask how the person will travel, and help to solve problems.
3. Call the facility if it is urgent, and say who is coming.
4. Look at your task list the next morning.
5. Visit or call: did the person arrive, and what was done?
6. Record the result, and copy important information from the discharge note.
7. Plan the next contact.
::

::example The note in the pocket
A boy with a high fever is referred on Tuesday. On Thursday the health worker comes to the house for another reason. The boy still has fever. The referral note is in the pocket of the father. He had waited for the market day to sell a goat. The health worker calls the ambulance. Since then, the team asks at every referral: "How do you get there, and when?". And the follow-up task for the next day is never skipped.
::

::exercise Draw your workflow
Take one service that you know, for example nutrition or malaria. Write the five steps, and for each step who does it, what is recorded in the app and what can go wrong.
::answer
Example nutrition: (1) Identify: the health worker measures the MUAC of all children at the household visit. Risk: children who are absent. (2) Enrol: MUAC below 125 mm is recorded, and the app creates a plan. Risk: a wrong tape or a wrong reading. (3) Follow: weekly measurement, supply of food, questions about appetite and illness. Risk: the mother works in the field. (4) Refer: MUAC below 115 mm, swollen feet or danger signs, to the health centre on the same day. Risk: no transport. (5) Close: two measurements of 125 mm or more, or as in the guideline. Risk: closed without a result. The names of steps and limits come from your national protocol.
::

::check
? Which entry is often missing in a referral?
* The result: what happened at the facility
- The name of the village
- The date of birth
> Without the result, nobody knows whether the person got help.

? A person does not come to three planned contacts. What is the right attitude?
* Find out the reason and look for a solution
- Remove the person from the list
- Tell the village that the person is careless
> The reason decides what kind of help is needed.
::

::summary
- Identify, enrol, follow, refer and close are the five steps.
- Tracking needs one record for one person in all places.
- A referral is complete when the result is recorded.
- Look for reasons, not for guilt.
::

::read opensrp-docs, who-dh, digital-principles

@lesson Pregnancy: antenatal contacts and danger signs | 45 | Maternal Health; Antenatal Care
obj:
- Enrol a pregnancy with a correct gestational age
- Follow the antenatal contacts and prepare for birth
- React to danger signs with the help of the app

### Enrol early
WHO recommends at least **eight antenatal contacts**: the first until week 12, and then in the weeks 20, 26, 30, 34, 36, 38 and 40. Your country may use another number. Some of these contacts are at the facility, and the community health worker supports them with home visits. The app creates the tasks from the date of the last menstrual period (LMP) or from the expected date of delivery.

Ask for the **first day** of the last period. Use events to help: "Was it before or after the harvest?". If an ultrasound was done early in pregnancy, use its date, as your guideline says. When a better date is known later, correct it in the app and check that the tasks move.

A woman may not want to talk about her pregnancy in front of others. Find a quiet place. Do not say "pregnant" loudly in the yard.

### What happens at a contact
The form guides you: How do you feel? Is the baby moving? Any danger signs? Did you go to the facility contact? Do you take the iron and folic acid tablets? Do you sleep under a net? Did you receive the medicine against malaria, where it is recommended? Then you talk about nutrition, about HIV and syphilis tests, and about the plan for the birth.

### Danger signs in pregnancy
Act at once if the woman has one of these: **bleeding**, **severe headache** or **blurred vision**, **convulsions**, **fever**, **severe pain** in the belly, **difficult breathing**, water that breaks before labour, swelling of face and hands, or a baby that **moves less** or not at all.

When you record a danger sign, the app shows a warning and usually opens the referral. The warning is a support. If the woman looks very ill and the app shows nothing, refer her anyway. Your eyes are more important than the software.

### Prepare for the birth
Together with the family, decide: Where will the birth take place? Who goes with her? How does she travel, also at night? How much money is needed, and who has it? Who gives blood if it is needed? Who looks after the other children? Write the plan into the app if it has a form for it, and repeat it in week 36.

::diagram flow | One pregnancy in the app
LMP recorded > Tasks for all contacts: dates calculated
Tasks for all contacts > Contact form: due this week
Contact form > No danger sign: advice and next date
Contact form > Danger sign: warning
Danger sign > Referral now: call the facility
Referral now > Follow-up next day
No danger sign > Birth plan in week 36
* LMP recorded: One wrong month moves every task.
* Danger sign: Refer even if the app shows no warning but the woman is very ill.
::

::steps Do an antenatal home contact
1. Greet the woman and find a place where nobody listens.
2. Open her profile and read the last contact and the gestational age.
3. Ask how she feels, and about the movements of the baby.
4. Ask for each danger sign one by one, in simple words.
5. Look at her card: facility contacts, blood pressure, tests, tablets.
6. Complete the form while you talk, and read warnings immediately.
7. Agree on one topic for today, for example food or the birth plan.
8. Tell her the date of the next contact and write it on her card.
::

::lab opensrp-visit-sim

::example Aminata's headache
Aminata is in week 34. She says "only a headache, it is the heat". The health worker asks the next question: "Do you see normally?". "There are little lights." The app shows a red warning: severe headache with vision problems. The health worker calls the health centre, and the family finds a motorcycle in ten minutes. The blood pressure is 170/115. Aminata gets treatment in time. In the paper book, the page had a box "Problems: yes / no". She would have said no.
::

::exercise Calculate and plan
Today is 14 December. A woman says that her last period began on 20 September. How many weeks is she pregnant? Which contact is next according to the eight-contact schedule? What do you do with her today?
::answer
From 20 September to 14 December are 85 days, that is 12 weeks and 1 day. The first contact should take place until week 12, so it is due now. Enrol her in the app today, refer her to the facility for the first contact this week (blood pressure, blood and urine tests, HIV and syphilis test, tablets, tetanus vaccine as needed), and ask for the danger signs. The next contact after that is planned for week 20, about 7 February. Tell her this date and write it on the card.
::

::check
? Which date does the app need to plan the antenatal contacts?
* The first day of the last menstrual period or the expected date of delivery
- The date of the marriage
- The date of the last market
> All tasks are calculated from this date.

? The woman has severe headache and sees flashes of light. The app has no network. What do you do?
* Refer her immediately and complete the record afterwards
- Wait until the network is back
- Tell her to drink water and come back next week
> These are signs of a dangerous condition. Care comes before data.
::

::summary
- Enrol early and record the correct date of the last period.
- WHO recommends eight contacts, and your national guideline decides.
- Ask for every danger sign one by one.
- The birth plan is made with the family before week 36.
::

::read opensrp-docs, smart-guidelines, who-recs, who-dh

@lesson After the birth: postnatal care for mother and newborn | 40 | Postnatal Care; Maternal Health
obj:
- Record the outcome of a pregnancy and register the newborn
- Follow the postnatal contacts
- Recognise danger signs in mother and newborn

### The most dangerous days
Most deaths of mothers and newborns happen in the first days after birth. WHO recommends care in the first **24 hours**, and at least three more contacts: between **48 and 72 hours**, between **7 and 14 days**, and in **week six**. Home visits in the first week are especially important after a birth at home.

### Record the outcome first
When you record the birth, the app closes the pregnancy plan and opens two new ones: one for the mother and one for the newborn. Record the date, the place, the person who helped, and the outcome. Register the baby as a new person with the mother as caregiver.

A pregnancy can also end with a miscarriage, a stillbirth or the death of the mother or the child. Record the outcome gently and correctly. If you forget it, the app continues to remind you of antenatal contacts, and a colleague may congratulate a grieving mother. Take time for the family. The form can wait, but do it on the same day.

### The mother
Ask about: heavy **bleeding** (more than two pads in one hour), **fever**, bad-smelling discharge, severe headache, **convulsions**, pain in the leg or chest, difficult breathing, problems with the breasts, and sadness that does not go away. Talk about rest, food, family planning and the next contact.

### The newborn
Look at the baby without clothes, in a warm place. Danger signs are:

- Does not feed well or stops feeding
- Convulsions
- Fast breathing, 60 or more breaths in one minute, or the chest is drawn in
- Moves only when touched or not at all
- Fever (37.5 °C or more) or too cold (below 35.5 °C)
- Yellow skin in the first 24 hours, or yellow palms and soles at any age
- Red or draining umbilical cord

One sign is enough for an urgent referral. Keep the baby warm, skin to skin, and let the mother feed the baby on the way.

Support breastfeeding: start in the first hour, give only breast milk for six months, and look at how the baby is attached.

### Small babies
A baby with less than 2,500 g needs more contacts, warmth and help with feeding. If your app has a plan for small babies, it starts from the birth weight. Record this weight correctly in **grams**. 2.4 instead of 2400 can confuse the plan.

::diagram flow | What the app does after a birth
Birth recorded > Pregnancy plan closed
Birth recorded > Plan for the mother: contacts until week six
Birth recorded > Newborn registered: mother as caregiver
Newborn registered > Plan for the newborn: first week
Newborn registered > Vaccination schedule
Plan for the newborn > Urgent referral: one danger sign
* Pregnancy plan closed: Otherwise the app continues to remind you of antenatal contacts.
* Vaccination schedule: Starts from the date of birth.
::

::steps Visit a mother and baby on day two
1. Wash your hands and congratulate the family.
2. Ask the mother how she feels, and ask for each danger sign.
3. Look at the baby without clothes, close to the mother and warm.
4. Count the breaths for one full minute while the baby is calm.
5. Measure the temperature and look at skin, eyes and cord.
6. Watch one feeding and help with the position.
7. Complete both forms, one for the mother and one for the baby.
8. Tell the family the danger signs and the date of the next visit.
::

::example Sixty-eight breaths
On day three, Kadi is "very quiet, a good baby", says the grandmother. The health worker counts 68 breaths in one minute, waits and counts again: 66. The app shows an urgent referral. The hospital treats an infection of the blood, and Kadi goes home after eight days. "Very quiet" was not good behaviour. It was a danger sign. The health worker now asks: "Does she wake up for feeding?".
::

::exercise Decide for two people
Day 9 after birth. Mother: feels well, a little bleeding, temperature 36.8 °C, says that she cries every day and does not want to see anybody. Baby: feeds well, temperature 36.9 °C, 44 breaths, yellow palms and soles. What do you do for each of them?
::answer
The baby has yellow palms and soles. This is a danger sign at any age, so refer urgently today, although everything else is good. The mother travels with the baby. Her bleeding and temperature are normal. The daily crying and the wish to be alone for more than a few days can be signs of depression after birth. Speak with her kindly and without judgement, ask whether she has thoughts of harming herself or the baby, involve a person she trusts, and refer her for support according to your guideline. Record both assessments and plan a follow-up for the next day.
::

::check
? How many breaths per minute are a danger sign in a newborn?
* 60 or more
- 30
- 40
> Count for a full minute and repeat the count.

? A pregnancy ended with a stillbirth. Why must you record this on the same day?
* The app closes the pregnancy plan, and nobody reminds or congratulates the mother by mistake
- The report must be printed
- The phone needs the storage
> The correct outcome protects the mother and gives the right follow-up.
::

::summary
- Contacts after birth: 24 hours, 48 to 72 hours, day 7 to 14, week six.
- Record the outcome, because it closes one plan and opens two new ones.
- One danger sign in a newborn needs an urgent referral.
- Look at the mother as carefully as at the baby.
::

::read opensrp-docs, who-recs, smart-guidelines

@quiz
? A woman is in week 28 and says that the baby has not moved since yesterday. What do you do?
* Refer her at once
- Plan a visit for next week
- Tell her that this is normal
- Wait for the next contact in week 30
> Reduced or missing movements are a danger sign.

? According to WHO, how many antenatal contacts should a woman have at least?
# 8 | eight
> The national number can be different and has priority.

? Which events does the recorded birth cause in the app?
* The pregnancy plan ends
* A plan for the mother begins
* A plan for the newborn begins
- The household is deleted
- The phone sends a letter
> One entry changes several plans.

? A referral is finished when the person has left the house.
= false
> It is finished when the result is known and recorded.

? Match the contact with its time.
First postnatal contact == Within 24 hours
Second postnatal contact == 48 to 72 hours
Third postnatal contact == Day 7 to 14
Fourth postnatal contact == Week six
> The first week is the most dangerous time.

? The app shows no warning, but the pregnant woman can hardly breathe. What is right?
* Refer her, because your judgement is more important than the app
- Trust the app and go home
- Restart the phone
- Enter another answer until a warning appears
> The app supports you and does not replace you.

? A baby weighed 2,350 g at birth. Which entry is correct if the unit is grams?
# 2350 | 2,350
> A wrong unit changes the plan for small babies.

@module Children
You continue with Kadi: vaccines, growth and illness.

@lesson Immunization: schedules, delays and refusals | 40 | Immunization
obj:
- Read the vaccination schedule in the profile
- Plan late vaccines with correct intervals
- Record vaccines, refusals and reactions

### The schedule
Every country has its own schedule. A typical one contains BCG, polio and hepatitis B at birth, pentavalent, pneumococcal, rotavirus and polio vaccines at 6, 10 and 14 weeks, and measles vaccines at 9 months and in the second year. In some countries malaria, yellow fever, meningitis or HPV vaccines are added. The app contains the schedule of your country and calculates the dates from the date of birth.

### Three rules
1. **Not too early.** A vaccine that is given before the minimum age or interval may not protect. Most injections of the same vaccine need at least **four weeks** between the doses.
2. **Late is better than never.** A delayed series is continued and not started again, for most vaccines. Look into your guideline for age limits, for example for rotavirus.
3. **Together is possible.** Several vaccines can be given on the same day at different places.

### What you see in the app
The vaccines appear as due, overdue, given or not possible. When you record a dose, the app calculates the next date from the **real date** and not from the planned one. So a dose that was given two weeks late moves the next one.

If the child was vaccinated elsewhere, for example during a campaign or in another district, record it with the date from the card and mark it as given at another place, if the app has this option. Never guess a date.

### Record honestly
Record a vaccine only after it was given. Enter the date, the batch number and the expiry date if they are asked. The batch number is important if a problem with a batch is found.

If a family **refuses**, record the refusal and the reason. Listen. Fear of side effects, a bad experience, a rumour or the opinion of a relative need different answers. Do not threaten. Offer to come back with the nurse or a respected person.

A reaction after a vaccine, such as high fever, swelling or convulsions, is recorded and reported as an **adverse event following immunization**. A serious one is reported on the same day.

::diagram flow | A late child gets back on the way
Date of birth and card > App shows due and overdue
App shows due and overdue > Check the minimum interval
Check the minimum interval > Vaccinate today: long enough
Check the minimum interval > Give the exact date: too early
Vaccinate today > Next date from today
Next date from today > Write on the card
* Check the minimum interval: Most repeated doses need at least four weeks.
* Next date from today: The app uses the real date.
::

::steps Prepare an outreach session with the app
1. Synchronise, and open the list of children with due and overdue vaccines.
2. Filter by the village, and count the doses for each vaccine.
3. Order the vaccines, syringes and the cold box with a small reserve.
4. Inform the families of the overdue children one day before.
5. During the session, find the child in the app and compare it with the card.
6. Vaccinate, record at once, and write on the card.
7. At the end, look at the list again: who did not come?
8. Visit or call these families in the same week.
::

::example Sixteen became twenty-nine
The nurse of Sefa expects "about 16 children" at the outreach, as every month. This time she counts in the app: 29 children in three villages have at least one vaccine due or overdue. She takes 60 doses instead of 35. All 29 families were informed. 26 children come, and three are visited the next day. In the past, the vaccines were often finished at eleven o'clock, and mothers walked home for nothing.
::

::exercise Plan Kadi's vaccines
Kadi was born on 1 March. She got BCG and polio at birth, and pentavalent 1 on 26 April (8 weeks). It is 20 May. May she get pentavalent 2 today? When, and when is the earliest date for pentavalent 3?
::answer
From 26 April to 20 May are 24 days. The minimum interval is 4 weeks, 28 days. So today is too early. The earliest date for pentavalent 2 is 24 May. If it is really given on 24 May, pentavalent 3 can be given from 21 June. Tell the mother both dates, explain why today is too early, and do not send her away without the exact date on the card. If the next session is on 7 June, pentavalent 2 is given then, and pentavalent 3 from 5 July.
::

::check
? A child has missed pentavalent 2 for three months. What is correct?
* Continue the series with dose 2 now
- Start again with dose 1
- Give doses 2 and 3 on the same day
> A delayed series is continued, with the minimum interval before the next dose.

? The family says that a vaccine was given in another district, but the card is lost. What do you do?
* Ask the other facility or look in the system, and follow the guideline for missing evidence
- Enter any date
- Record the vaccine as given today
> A guessed entry can leave the child without protection.
::

::summary
- The app calculates the schedule, and you check the interval.
- Late vaccines are continued and not started again.
- Record only what was really given, with date and batch.
- Refusals need listening and a second visit.
::

::read opensrp-docs, who-recs, smart-guidelines

@lesson Child health: growth, illness and referral | 45 | Child Health
obj:
- Measure MUAC and follow growth
- Assess a sick child with danger signs and breathing
- Use the app for treatment, referral and follow-up

### Growth
At the household visit you measure the **MUAC** of children from 6 to 59 months on the left upper arm.

| MUAC | Colour | Meaning | Action |
|---|---|---|---|
| Below 115 mm | Red | Severe acute malnutrition | Refer today |
| 115 to 124 mm | Yellow | Moderate acute malnutrition | Enrol and follow, as in the guideline |
| 125 mm or more | Green | Not acutely malnourished | Advice, measure again next month |

Press both feet with your thumbs for three seconds. If a dent remains on both feet, this is **oedema**, a sign of severe malnutrition, whatever the tape shows. Where weight and height are measured, the app can calculate the z-score and draw the curve. One measurement is a point. Only several points show whether the child grows.

### The sick child
Many countries let trained community health workers treat malaria, pneumonia and diarrhoea. This is called integrated community case management. The form of the app follows the order of the guideline. Do not jump.

**First, general danger signs.** Refer urgently if the child cannot drink or feed, vomits everything, has had convulsions, or is very sleepy or unconscious.

**Then the breathing.** Count for one full minute when the child is calm. Fast breathing means:

- 2 to 11 months: **50** or more
- 12 to 59 months: **40** or more

If the lower chest is drawn in when the child breathes in, refer.

**Then fever and diarrhoea.** Do the malaria test if it is part of your work. Ask how long the diarrhoea has lasted, and whether there is blood. Give oral rehydration salts and zinc as in your guideline.

### The app calculates, you check
The dose depends on age or weight. If the age in the app is wrong, the dose is wrong. Compare the child in front of you with the age on the screen. Give the first dose together with the mother, and let her repeat how she will give the next ones.

### Follow-up
A sick child is seen again after two to three days, or earlier if it gets worse. The app creates this task. Tell the family when to come at once: the child cannot drink, breathes fast, has a convulsion, or the fever stays.

::diagram flow | The order of the sick child form
Greet and check the age > General danger signs
General danger signs > Refer urgently: one sign
General danger signs > Count the breaths: no sign
Count the breaths > Fever, diarrhoea, nutrition
Fever, diarrhoea, nutrition > Treat and explain
Treat and explain > Follow-up after 2 to 3 days
Follow-up after 2 to 3 days > Refer urgently: not better
* General danger signs: Always first. The other questions can wait.
* Treat and explain: The mother repeats the dose in her own words.
::

::steps Assess a child with cough and fever
1. Open the profile and compare the age with the child in front of you.
2. Ask about the four danger signs and look at the child.
3. Count the breaths for one minute with a timer, while the child is calm.
4. Look at the chest without clothes.
5. Measure the temperature and do the malaria test if you are trained.
6. Measure the MUAC and press both feet.
7. Follow the decision of the app, and check it with your guideline.
8. Give the first dose, explain, and record the follow-up date.
::

::lab opensrp-child-sim

::example Counting twice
Kadi is 14 months old and coughs. The health worker counts 30 seconds and multiplies by two: 36 breaths. Not fast. The app asks for a full minute. She counts again, now while Kadi sits calmly on her mother's lap: 47. This is fast for her age. Kadi gets treatment for pneumonia on the same day. Children breathe irregularly. Half a minute can lie.
::

::exercise Three children
What do you do? (a) 8 months, cough, 46 breaths per minute, drinks well, MUAC 131 mm. (b) 20 months, 44 breaths per minute, chest not drawn in, plays. (c) 11 months, MUAC 127 mm, dents on both feet.
::answer
(a) For 8 months, fast breathing begins at 50. 46 is not fast. No danger sign, green MUAC. Advice for cough, warm drinks, and come back at once if the breathing becomes fast or the child cannot drink. (b) For 20 months the limit is 40. 44 is fast: treat for pneumonia as your guideline says, give the first dose, and see the child again after two to three days. (c) The MUAC is green, but swelling of both feet is severe malnutrition. Refer today.
::

::check
? A child of 7 months has 52 breaths per minute. Is this fast breathing?
* Yes, the limit for 2 to 11 months is 50
- No, the limit is 60
- Only if there is fever
> The limits depend on the age.

? The MUAC is 118 mm and both feet are swollen. What do you do?
* Refer today, because swelling of both feet is a sign of severe malnutrition
- Follow the child in the yellow group
- Measure again next month
> Oedema is more important than the tape.
::

::summary
- MUAC and swelling of both feet show acute malnutrition.
- Danger signs come first in every assessment.
- Count the breaths for a full minute and use the limit for the age.
- Follow up after two to three days, and tell the family when to come earlier.
::

::read opensrp-docs, who-recs, smart-guidelines

@quiz
? What is the minimum time between two doses of most injected vaccines of the same kind?
* Four weeks
- One week
- Three months
- One year
> The app calculates it, but you should know it.

? Which signs need an urgent referral of a sick child?
* The child vomits everything
* The child had a convulsion
* The child is very sleepy and difficult to wake
- The child has a small cough and plays
- The child asks for food
> One general danger sign is enough.

? A child of 30 months breathes 42 times per minute. What do you record?
* Fast breathing, because the limit from 12 to 59 months is 40
- Normal breathing
- A danger sign of a newborn
- No result
> Follow your guideline for treatment or referral.

? Match the MUAC with the action.
112 mm == Refer today
119 mm == Enrol and follow
133 mm == Advice and measure next month
> The limits are 115 mm and 125 mm.

? The app shows a dose for a child of 5 years, but the child in front of you is a baby. What do you do?
* Stop, check the date of birth and correct the record
- Give the dose
- Give half of the dose
- Close the app and guess
> A wrong age leads to a wrong dose.

? A family refuses a vaccine because of a rumour. Which reactions help?
* Listen and ask what they have heard
* Offer to come back with a person whom they trust
- Threaten with a fine
- Record the vaccine as given
> A false record is dangerous for the child and for the village.

@module Behind the workflow
You learn how tasks are created, how forms think, how to work without a network, and how to use the reports.

@lesson Care plans and task management | 35 | Care Plans; Task Management
obj:
- Explain how a care plan creates tasks
- Interpret the states of a task
- Handle tasks that are wrong, missing or no longer needed

### From rule to task
A **care plan** is the plan for one person. It is created from a template that contains the rules of the guideline, for example "from week 20: contact 2, due for two weeks, then overdue". When you enrol a woman, the app applies the template to her dates. The result is a list of tasks with a start and an end.

Four things decide what you see:

1. **The event**: enrolment, birth, a positive test, a weight.
2. **The conditions**: age, sex, previous vaccines.
3. **The times**: when a task becomes active, due, overdue and expired.
4. **The form** that closes the task.

### The states

| State | What it means for you |
|---|---|
| Inactive or upcoming | Too early. The form may be locked |
| Due | Do it now |
| Overdue | Do it first |
| Completed | The form was saved |
| Expired or cancelled | The service is no longer useful, or the plan was closed |

An expired task is not a success. It means that a service was missed. The report should show expired tasks, so that the programme can learn.

### When the list is not right
- **A task is missing.** Check the date of birth or the LMP and the sex. Check whether the person was enrolled in the programme.
- **A task appears for the wrong person.** Look for a wrong status, for example a pregnancy that ended.
- **A task stays although you did the work.** You may have used another form, or the form is saved as a draft. Open the task and use the form that belongs to it.
- **Tasks of a person who died or moved away.** Record the event. The app then cancels the plan.

Never save a form with invented data to make a task disappear. This hides a missed service and creates a false record.

### Plan your week
Sort by overdue first, then by risk, then by distance. A list of 60 due tasks is not a plan. Choose 25 for the week with your supervisor and write them on five days.

::diagram flow | The life of a task
Event recorded > Care plan: rules applied
Care plan > Upcoming
Upcoming > Due: start date reached
Due > Completed: form saved
Due > Overdue: end date passed
Overdue > Completed: late but done
Overdue > Expired: no longer useful
* Care plan: Created by the app from the rules of the guideline.
* Expired: A missed service. It should appear in the report.
::

::steps Clean up a task list
1. Open the overdue list and sort it by date.
2. Mark the people who moved, died or are away.
3. Record these events, so that the plans are closed correctly.
4. Look at tasks that appear although the work was done, and check the forms.
5. Visit the people who are really overdue, beginning with the highest risk.
6. Write a list of tasks that seem to be wrong, with name of the app version and example.
7. Give this list to the supervisor, so that the rules can be corrected.
::

::example The sixty-five ghosts
A health worker has 90 overdue tasks and has given up looking at the list. The supervisor sits down with her for an hour. 41 tasks belong to families who moved after the flood, 24 to children who are older than five years and were never closed. 25 tasks are real. After the clean-up she visits the 25 people in two weeks. A list that nobody believes in does not help anybody.
::

::exercise Which event is missing?
(a) A woman gave birth eight weeks ago, but the app shows antenatal contacts. (b) A boy who died in August has an overdue vaccine. (c) A newborn has no vaccination tasks. (d) A girl of 13 months has no task for measles, although she did not get it.
::answer
(a) The birth or the other outcome of the pregnancy was not recorded. Record it gently and with the correct date. (b) The death was not recorded. Do it, so that nobody asks the family for the vaccine. (c) The baby was perhaps added as a household member but not enrolled for the child programme, or the date of birth is wrong. (d) Perhaps the measles vaccine was recorded by mistake, or the date of birth is wrong. Compare with the card. If everything is correct, report it, because the rule may contain an error.
::

::check
? What closes a task?
* Saving the form that belongs to the task
- A phone call to the supervisor
- Closing the app
> Use the form that opens from the task.

? A child is too old for a vaccine. The task is marked as expired. How do you understand this?
* The service was missed and should be counted as missed
- The service was given
- The child is healthy
> Expired tasks are important information for the programme.
::

::summary
- A care plan applies the rules of the guideline to one person.
- Event, conditions, times and form decide about a task.
- Record births, deaths and moves to keep the list true.
- Never save invented data to make a task disappear.
::

::read opensrp-docs, smart-guidelines, fhir-r4

@lesson Dynamic forms and offline data collection | 35 | Dynamic Forms; Offline Collection
obj:
- Use forms with conditions, limits and calculated answers
- Work for several days without a connection
- Protect data on the device

### Forms that think
A dynamic form changes while you answer. It can

- **show or hide** questions: the question about the place of birth appears only after a birth,
- **check** values: a birth weight of 9,000 g is not accepted,
- **calculate**: the gestational age, the z-score, the next date,
- **fill in** what is already known: the name and the last weight,
- **decide**: danger sign yes, therefore referral.

This works only if you answer in the correct order and with the truth. If you change an answer at the beginning, questions further down can disappear, and their answers are removed. Read the summary at the end before you save.

Some apps allow you to save a form as a **draft**. A draft is not a service. The task stays open until you complete the form.

### Work without a network
All functions for registration, services and tasks work offline. Two things do not: the first sign-in, and the exchange with others.

Before a longer trip: synchronise, charge the phone and the power bank, check the free storage, and check the date and time of the phone. A wrong date gives wrong ages and wrong tasks. During the trip, save each form when it is complete. In the evening, look at the number of entries that wait. When you return, synchronise first, before you do anything else.

If two people changed the same record while they were offline, the server must decide between the versions. To avoid this, agree on who visits which family.

### When there is never a network
Some areas have no network at all. OpenSRP can transfer data directly **from device to device**. The supervisor comes with a phone, both phones connect over a direct wireless connection, and the data moves to the phone of the supervisor. Later it goes to the server. Ask whether your programme has turned on this function.

### Protect the data on the device
The app keeps the records in an encrypted database. This does not help if the phone is open on a table. Use a screen lock and the PIN of the app. Do not take screenshots of patients. Do not lend the phone. If it is lost, call your supervisor at once, so that the account can be blocked.

::diagram layers | What works without a network
Always: Registration | Services | Tasks | Search in the own area
After the next synchronisation: Data of colleagues | New families | Changed forms
Only with a network: First sign-in | New password | Dashboards
* After the next synchronisation: The phone shows the state of the last exchange.
* Only with a network: Do these things at the office.
::

::video x-offline

::steps Prepare three days without a network
1. Synchronise in the morning and wait for the confirmation.
2. Compare the date and time of the phone with another device.
3. Check that at least 2 GB of storage are free.
4. Charge the phone and the power bank, and take the cable.
5. Plan the families for the three days, and agree with your colleague who visits whom.
6. Take paper forms for an emergency, and the phone number of the facility on paper.
7. After the return, synchronise first and check that no entry is waiting.
::

::example The phone that lived in 1970
After the battery was completely empty, a phone starts with the date 1 January 1970. The health worker does not notice it and visits four families. Children have negative ages, and no vaccine is due. The first idea is that the app is broken. The supervisor looks at the date on the lock screen. After the correction the tasks appear, but the four entries carry a wrong date and must be corrected one by one.
::

::exercise What happens to the answers?
You completed a form for a home visit. On page 1 you answered "danger sign: convulsions", and the app opened six more questions, which you answered. On page 3 you notice that the convulsions happened two years ago and not now. You go back and change the answer to "no danger sign". What happens, and what should you check?
::answer
The six questions are hidden, and their answers are normally removed, because they depend on the danger sign. The decision at the end changes from referral to routine. Check three things before you save: the summary shows no danger sign, the recommendation is now correct, and the information about the old convulsions is written in the history or the notes if it is important. If the app keeps the old answers, tell your supervisor, because this would be an error in the form.
::

::check
? What can you not do without a network?
* Sign in for the first time on a new phone
- Register a household
- Record a service
> The first sign-in needs the server.

? Two health workers changed the same record offline. How do you avoid this?
* Agree on who visits which family
- Use one phone for both
- Never synchronise
> A clear division prevents conflicts.
::

::summary
- Dynamic forms react to your answers, so answer in order and read the summary.
- Everything for daily work functions offline, except the first sign-in.
- Check date, storage and battery before a trip, and synchronise first after it.
- Lock the phone, and report a loss at once.
::

::read opensrp-docs, android-fhir, digital-principles

@lesson Synchronisation problems and reports | 40 | Synchronization; Reporting
obj:
- Check whether data has reached the server
- Solve common synchronisation problems in a safe order
- Use the reports of the app to plan the next month

### How synchronisation works
When a network is available, the app sends the new and changed records, and then asks for everything that changed on the server since the last time. The app shows when the last synchronisation was successful. Many versions have **sync insights**, a page that shows what is still waiting on the phone.

"The sync icon was there" is not enough. Look for the date, the time and the number of waiting entries. Zero waiting entries is the goal.

### Problems in a safe order

| What you see | Check | Do |
|---|---|---|
| No network | Mobile data on? Signal? Credit? Flight mode? | Go to a better place, use the wireless network of the clinic |
| It starts and stops | Weak signal, battery saving | Stay at one place, charge the phone, keep the app open |
| "Not authorized" or sign-in again | Session expired, password changed | Sign in again with a network |
| It is finished, but data is missing | Wrong team or location | Ask the administrator to check the chain |
| Entries wait for days | An entry with an error blocks | Take a picture of the message without patient names and inform support |

Two things that you must **never** do as long as entries are waiting: uninstall the app, or delete the app data. Both delete the records that exist only on this phone.

### Reports in the app
OpenSRP can calculate indicators on the phone from your own records: registered households, services per month, coverage, open tasks. They work offline and show only **your** area. The dashboard shows more, but later.

Use the report on the last day of the month for three questions:

1. What did I achieve? Tell it to your supervisor and to the community.
2. Who was missed? Open the list behind the number. A number has no address, a list has.
3. What do I change next month? One change is enough.

The report also has limits. It counts what was recorded. If you forgot to record ten visits, the report does not know them.

::diagram flow | From a problem to a solved synchronisation
Entries are waiting > Check network and credit
Check network and credit > Keep the app open: signal is good
Keep the app open > Zero waiting: success
Keep the app open > Read the message: still waiting
Read the message > Sign in again: session expired
Read the message > Call support: other message
* Call support: Do not uninstall the app. The waiting entries exist only on the phone.
::

::steps Check and repair a synchronisation
1. Open the synchronisation page and read the date of the last success.
2. Look at the number of entries that are waiting.
3. Check the signal, mobile data, credit and battery.
4. Start the synchronisation and keep the app open for five minutes.
5. If a message appears, write it down word by word with the time.
6. Sign in again if the message is about authorization.
7. If entries still wait, call support and do not uninstall anything.
8. After the success, look at one record in the web dashboard together with your supervisor.
::

::lab opensrp-sync-incident

::example The cleaned phone
A phone has been slow for weeks. A helpful nephew "cleans" it and deletes the data of all apps. The phone is fast again, and 11 days of work are gone: 63 visits, two births, one referral. The health worker writes them again from her memory and from the cards of the families. It takes a week, and not everything comes back. The programme now teaches one sentence: "First synchronise, then ask, never clean."
::

::exercise Read a monthly report
Your report shows: 212 children under five, 38 due vaccines in this month, 27 given, 11 open, MUAC measured for 150 children, 4 yellow, 1 red. Write three sentences for your supervisor and one decision.
::answer
Example: "In November I gave or confirmed 27 of 38 due vaccines, that is 71%. Eleven children are still open, and seven of them live in the new settlement on the hill. I measured the MUAC of 150 of 212 children (71%), found four yellow and one red child, and the red child was referred on the same day and is in treatment." Decision: "In December I go to the settlement on two fixed mornings, and I inform the families by phone on the evening before." The numbers have a denominator, the open cases have a place, and the decision can be checked next month.
::

::check
? Entries have been waiting for four days. What must you not do?
* Uninstall the app or delete its data
- Look for a better network
- Call support
> The waiting entries exist only on the phone.

? Why do the report on the phone and the dashboard show different numbers?
* The phone shows your current data, and the dashboard was updated earlier and includes others
- One of them is always wrong
- The dashboard counts in another language
> Compare the area and the time before you worry.
::

::summary
- A successful synchronisation has a date, a time and zero waiting entries.
- Check network, credit, session and team in this order.
- Never uninstall or clean the app while entries are waiting.
- Use the monthly report for achievements, missed people and one change.
::

::read opensrp-docs, who-rhis, fhir-gateway

@quiz
? What does the app use to decide when a task becomes overdue?
* The rules of the care plan and the dates of the person
- The number of phone calls
- The size of the household
- The mood of the supervisor
> The template contains the times from the guideline.

? Which actions belong before a trip of three days without a network?
* Synchronise
* Check date and time of the phone
* Charge the phone and the power bank
- Uninstall the app
- Give the PIN to the family
> A good preparation prevents most problems.

? You changed an early answer in a form, and some questions disappeared. What do you do before you save?
* Read the summary and check the recommendation
- Save quickly
- Restart the phone
- Fill in the hidden questions on paper
> Dependent answers may have been removed.

? A draft of a form counts as a completed service.
= false
> The task stays open until the form is completed.

? The dashboard shows 40 visits, and your phone shows 52. Which explanations are possible?
* 12 visits are still waiting on the phone
* The dashboard was updated before your last visits
- The dashboard is always right, so 12 visits did not happen
- The phone multiplies visits
> Look at the waiting entries and the time of the update.

? Put the message and the first reaction together.
No signal == Go to a place with a network
Not authorized == Sign in again
Data of the wrong village == Ask the administrator to check the team
Unknown error for days == Write it down and call support
> A fixed order saves time and data.

@exam
? A woman is in week 36. Which topic is most important for this contact, besides the danger signs?
* The plan for the birth: place, transport, money, companion
- The first registration of the household
- The measles vaccine of the mother
- The price of the phone
> The birth can begin at any time now.

? A newborn on day 5 has 64 breaths per minute, counted twice. What do you do?
* Refer urgently and keep the baby warm on the way
- Come back after two days
- Give cough syrup
- Record normal breathing
> 60 or more is a danger sign in a newborn.

? Which statements about late vaccination are correct?
* The series is continued with the next dose
* The minimum interval must be respected
- All missing doses of one vaccine are given on one day
- The series is always started again
> Look at the guideline for special age limits.

? The mother of a sick child says that the child drinks nothing since the morning. Which question comes next in the form?
* None before the urgent referral, because this is a danger sign
- How many brothers and sisters live in the house?
- Which water source does the family use?
- When was the last market?
> The order of the form is made for safety.

? A task for a home visit is overdue by 20 days. The family has moved to another region. What do you do?
* Record the move, so that the plan is closed or transferred
- Save a visit with invented data
- Leave the task open forever
- Delete the household
> True events keep the list useful.

? Calculate: 45 children were due for a vaccine, and 36 got it. How many percent?
# 80 | 80% | 80 %
> 36 / 45 = 0.8.

? Your phone has 14 waiting entries and must be repaired. What comes first?
* Synchronise until nothing is waiting, or transfer the data to the phone of the supervisor
- Give the phone to the repair shop at once
- Reset the phone
- Remove the memory card
> The entries exist only on this phone.

? The app can replace the clinical judgement of the health worker.
= false
> It supports decisions, and the health worker remains responsible.

? Which information makes a referral useful for the facility?
* The reason and the danger signs
* What was already given, with the time
- The number of tasks of the health worker
- The version of the app
> The facility needs clinical information, quickly.

? Match the event with the effect in the app.
Birth recorded == Pregnancy plan ends, two new plans begin
Death recorded == Open tasks are cancelled
Vaccine recorded == Next dose gets a new date
LMP corrected == Dates of the contacts change
> One correct entry updates many tasks.

? The report shows that 9 of 30 pregnant women had no contact in the last six weeks. What is the best next step?
* Open the list of the nine women and plan the visits
- Write "70%" in the report and finish
- Blame the women
- Change the definition of a contact
> A list leads to people, and a percentage does not.

? A household member has diabetes, but your app has no module for it. What do you do?
* Give the care and advice that your role allows, refer, and inform the supervisor about the need
- Record it as a pregnancy
- Tell the person that it does not exist
- Invent a new form on the phone
> Health needs do not end where the app ends.

@assignment From pregnancy to second birthday | 100 | 6
Follow one invented mother and child for two years on paper or in a training system. The mother is Hawa, 22 years, first pregnancy, last period on 5 January. The child is born on 14 October with 2,380 g at a health post.

Hand in: (1) the calculated expected date of delivery and a table with the dates of the antenatal contacts according to your national guideline, (2) one contact with a danger sign of your choice, with the conversation, the referral and the closed loop, (3) the postnatal contacts with dates and what you check for mother and child, with special attention to the low birth weight, (4) the vaccination plan of your country with dates, in which the second dose of pentavalent is given three weeks late, and the new dates after that, (5) one illness at 16 months with cough and 45 breaths per minute, with your decision and follow-up, (6) a list of the events in the app that create, complete or close tasks, (7) what you do when the phone is without a network for five days in month 9, and (8) a short monthly report with one decision. Use invented data only, and name the guideline that you used.

@rubric
- Dates and schedules | 25 | All dates are calculated correctly, and intervals after the late dose are respected
- Clinical decisions | 25 | Danger signs, low birth weight and fast breathing lead to the right action according to the guideline
- Referral and communication | 20 | The loop is closed, and the words to the family are clear and respectful
- Use of the app | 20 | Events, tasks and forms are explained correctly, including offline work
- Report | 10 | The numbers have denominators, and the decision can be checked

@checklist My daily work with OpenSRP
- I look at overdue people before I plan the day
- I ask for every danger sign one by one
- I count the breaths for a full minute
- I check age, weight and unit before I give a medicine
- I record a vaccine only after it was given
- I record births, deaths and moves on the same day
- I follow up each referral and record the result
- I read the summary of a form before I save it
- I synchronise when there is a network and check that nothing is waiting
- I never uninstall the app while entries are waiting
- I use the monthly report to choose one change

@trainer
This course needs a clinical trainer and a person who knows the app. Teach them together. If a participant asks a clinical question, the app is not the answer, and if the app behaves in a strange way, the guideline is not the answer.

Use the story of Aminata and Kadi through the whole course and let the participants play it. Prepare a doll, a MUAC tape, a timer, videos of breathing children for counting, and vaccination cards of your country. Counting breaths needs practice: let each person count at least ten videos and compare the results.

Before the course, check that the training app has the schedule of your country and that dates in the past can be entered. Otherwise the participants cannot experience two years in three days. For module 3, prepare phones with problems: a wrong date, no credit, a wrong team, waiting entries. The groups solve them with the table of the last lesson. In the assessment, observe one antenatal contact and one sick child assessment as a role play. A participant who misses a danger sign repeats the exercise with another case.

@glossary
- Antenatal contact: A planned meeting with a pregnant woman for care and advice
- LMP: The first day of the last menstrual period
- Postnatal care: Care for mother and newborn in the first six weeks after birth
- Danger sign: A sign that needs urgent care at a facility
- MUAC: Mid-upper arm circumference, a measure of acute malnutrition
- Oedema: Swelling of both feet in a child, a sign of severe malnutrition
- iCCM: Integrated community case management of childhood illness
- Adverse event: An unwanted medical event after a vaccination
- Care plan: The plan of services for one person
- Expired task: A planned service that was missed and is no longer useful
- Dynamic form: A form that shows, checks and calculates depending on the answers
- Draft: A form that was saved but not completed
- Sync insights: The page that shows which entries are still waiting on the phone
- Peer-to-peer transfer: Moving data directly from one device to another
