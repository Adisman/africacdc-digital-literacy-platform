@course dhis2-220
academy: dhis2
code: DHIS2 220
level: 2
levelname: Level 2 · Analysis for health programmes
title: Programme Data Analysis with DHIS2
difficulty: Intermediate
version: DHIS2 2.40 to 2.43; WHO guidance on routine health facility data, checked in December 2026
reviewed: December 2026
tags: immunization, maternal health, child health, nutrition, malaria, HIV, tuberculosis, surveillance, epidemic threshold, hospital indicators, stock
professions: public_health, data_officer, nurse, midwife, clinical_officer, physician, pharmacist, lab_tech, other
summary: Analyse the data of the main health programmes with the right indicators, denominators and charts, and recognise what each number means for the next step.
description: Every programme has its own logic. A vaccine is given once, HIV treatment lasts a lifetime, malaria has a season, and an outbreak has no time to wait. In this course you learn the core indicators of immunization, maternal and child health, nutrition, malaria, HIV, tuberculosis, surveillance, hospital services and supplies. For each one you learn how it is calculated, how to show it in DHIS2, which mistakes are typical, and which action it suggests. You calculate the four categories of immunization areas and a weekly epidemic threshold in a practice spreadsheet.
audience: Programme officers, district and regional teams, HMIS and surveillance officers, managers of hospitals and larger health centres.
prereq: DHIS2 201, or good practice with Data Visualizer; Confidence with percentages and rates, for example after DL 106; DHIS2 210 is recommended, but not required
icon: 🧭

@intro
Four programme officers share an office in the training region. The first one is happy about 104% coverage. The second one adds up the patients on HIV treatment of all twelve months and is surprised at the large number. The third one reports a success against malaria, in the same month in which the tests ran out. The fourth one waits for the monthly report before he looks at 34 cases of watery diarrhoea.

All four can use DHIS2 well. What they lack is the logic of the programme behind the numbers. This course shows this logic, programme by programme, always with the same five questions: What do we want to know? Which part belongs over which whole? How do I show it in DHIS2? Which trap is waiting? And what follows from it? You do not have to become a specialist for everything. But when you sit in the review next to the colleague for tuberculosis, you will understand why his success rate is from last year, and you will ask the right question.

All values are invented. Limits and targets come from international guidance or are examples. **The guideline of your country always comes first.**

@outcomes
- Choose core indicators for eight programme areas, and calculate them correctly
- Classify immunization areas by access and use, and estimate the number of zero-dose children
- Follow women, newborns and sick children through the services, and find gaps
- Separate changes in malaria from changes in testing
- Distinguish stock and flow in HIV data, and cohorts in tuberculosis data
- Calculate and use alert and epidemic thresholds, and read an epidemic curve
- Judge the use, the workload and the quality of hospital services
- Connect service data with stock, staff and money

@competencies
- Interprets programme data without the typical mistakes of the programme
- Reacts to surveillance signals within the required time
- Proposes actions that fit the gap that was found
- Explains indicators to managers and clinicians in simple words

@module Immunization
Vaccination has the longest tradition of using data. Its methods are simple, and other programmes can learn from them.

@lesson Coverage, drop-out and the four categories | 50 | Immunization; Coverage; RED categories
obj:
- Choose the right indicators for each stage of the vaccination schedule
- Classify areas by access and use
- Derive a different action from each category

### Indicators along the schedule
The schedule is a journey of two years. Each station answers another question:

| Indicator | Calculation | What it shows |
|---|---|---|
| **BCG coverage** | BCG ÷ births | Contact at birth |
| **Penta 1 coverage** | Penta 1 ÷ surviving infants | **Access** to routine services |
| **Penta 3 coverage** | Penta 3 ÷ surviving infants | Strength of the system; the classic indicator for comparison |
| **Penta 1 → Penta 3** | (Penta 1 − Penta 3) ÷ Penta 1 | **Use** within the first months |
| **BCG or Penta 1 → measles 1** | (first − measles 1) ÷ first | Loss until nine months |
| **Measles 1 → measles 2** | (measles 1 − measles 2) ÷ measles 1 | Loss in the second year of life |

Measles is especially contagious. For protection of the community about 95% of the children need two doses, so for measles the 80% that people like to quote is not enough.

Exclude **campaign doses** from routine coverage. They belong into their own data element, because otherwise one successful week hides a weak year.

### Four categories
The approach "Reaching Every District" (RED) combines access and use. As limits it often uses 80% for Penta 1 and 10% for the drop-out. Some programmes use 90% for access. Use the limits of your country.

| | Drop-out below 10% | Drop-out 10% or more |
|---|---|---|
| **Penta 1 at least 80%** | **Category 1:** good access, good use. Hold the level, look for small gaps | **Category 2:** good access, weak use. Reminders, better sessions, no stock-outs, friendliness |
| **Penta 1 below 80%** | **Category 3:** weak access, good use. More sessions, outreach, new places | **Category 4:** both weak. Everything; begin with a plan together with the community |

The category tells you **what** to do. The **number** of children not reached tells you **where to begin**.

::diagram score | Penta 1 coverage and drop-out in the training region, January to September (invented data)
cols: Penta 1 | Drop-out Penta 1–3 | Drop-out Penta 1–measles 1 | Children not reached | Category
Kora: 97% + | 7% + | 12% ! | 39 | 1
Mandi: 94% + | 22% - | 31% - | 42 | 2
Lako: 69% - | 5% + | 11% ! | 131 | 3
Bira: 63% - | 31% - | 44% - | 79 | 4
::

### In DHIS2
Use a pivot table with facilities in the rows and Penta 1 coverage, drop-out and the number of missing children in the columns, with a legend for the colours. For the trend use "Year over year", because holidays, the rainy season and stock counts come back every year. Your administrator can store the category as an indicator, so that it appears on a map.

::steps Analyse immunization for one quarter
1. Check completeness, and check that campaign doses are separate.
2. Compare Penta 1 with OPV 1 and with BCG: do they fit?
3. Table: Penta 1 coverage, drop-out to Penta 3 and to measles 1, children not reached.
4. Give each area its category.
5. Sort by the number of children not reached.
6. For categories 2 and 4: at which vaccine and in which month are they lost?
7. For categories 3 and 4: where do the people live, and how many sessions took place?
8. Write one action for each category, not one for all.
::

::lab dhis2-immunisation-sheet

::example The same money, a different use
The district has money for 24 activities. In the past each of the four areas got six health talks. Now Mandi gets a changed session day and a reminder by telephone, which costs nearly nothing. Lako gets 14 outreach sessions on the island. Bira gets eight sessions, and a meeting with the village committee first. Kora gets nothing new, only thanks. After two quarters 118 more children have been reached, with the same money.
::

::exercise Which category, which action?
Limits 80% and 10%. (a) 300 children, Penta 1: 285, Penta 3: 240. (b) 500 children, Penta 1: 350, Penta 3: 335. (c) Which area do you visit first?
::answer
(a) Access 95%, drop-out 16%: category 2, so work on coming back. 60 children not reached. (b) Access 70%, drop-out 4%: category 3, so work on access. 165 children not reached. (c) Area (b) first, because of the number, but with another action than in (a).
::

::check
? An area has 72% Penta 1 coverage and 6% drop-out. What helps most?
* More sessions and outreach, because many children never begin
- Reminders by SMS
- A shorter waiting time
> Those who come also finish. The others have no access.

? Why does Penta 1 stand for access?
* It is the first contact that needs an active visit to the service
- It is the most expensive vaccine
- It is given in campaigns
> Whoever receives Penta 1 has found the way to the service once.
::

::summary
- Penta 1 shows access, the drop-out shows use.
- Four categories lead to four different actions.
- The number of children not reached decides about the order.
- Keep campaign doses separate; measles needs about 95% with two doses.
::

::read who-red, who-programmes, dhis2-who

@lesson Zero-dose children, sessions, stock and wastage | 45 | Zero-dose; Microplanning; Vaccine supply
obj:
- Estimate the number of zero-dose children, and judge the uncertainty
- Compare planned and held sessions
- Calculate wastage, and use it as a check of data

### Children without any dose
A **zero-dose child** has not received the first dose of a vaccine against diphtheria, tetanus and whooping cough, in practice Penta 1. These children often live in the same places in which there is also no water, no school and no antenatal care. Whoever finds them, finds families that nobody reaches.

**Zero-dose children = surviving infants − children with Penta 1**

In Lako: 380 − 262 = 118. The number is an estimate and depends completely on the denominator. If the population estimate is 10% too high, about 35 of them do not exist. Therefore look at the direction and at other sources: lists of the community health workers, last campaign, tracker data, conversations. In a facility with 105% Penta 1 the calculated number is negative, and there are zero-dose children there as well.

### Where the sessions did not take place
Coverage comes from sessions. A session that was not held reaches nobody.

**Sessions held ÷ sessions planned × 100**

| Area | Planned | Held | Share | Doses per session |
|---|---|---|---|---|
| Kora | 24 | 24 | 100% | 46 |
| Lako | 12 | 5 | 42% | 52 |
| Bira | 8 | 5 | 63% | 21 |
| Mandi | 12 | 12 | 100% | 28 |

Lako has the most crowded sessions and the fewest. The need is there, only the boat was missing. In Mandi all the sessions took place, and children were lost all the same: the problem lies in the session itself.

### Wastage: a check from another side
**Wastage rate = (doses used − doses given) ÷ doses used × 100**

"Used" means the doses from opened vials and those that were thrown away. For vials with ten doses that must be discarded six hours after opening, such as BCG or measles, a high wastage is normal. For a single-dose vial it is a sign of a problem. Compare with the planning values of your country, and never with zero. **A wastage of 0% for measles may mean that health workers wait until ten children are there, and send the others home.** That is the most expensive kind of saving.

**Negative wastage** means: more doses were given than used. This is impossible. Either the stock or the number of children is wrong. So the stock is an honest witness for the coverage.

### Fridge and stock
Look at three other numbers in the same table: days without vaccine, temperature alarms, and age of the refrigerator. If Penta was missing for 18 days in August, you do not need to ask anybody about the drop-out.

::steps Look for zero-dose children in one area
1. Calculate surviving infants minus Penta 1 for each facility, for 12 months.
2. Mark facilities with less than 90% complete reports: here the number is uncertain.
3. Add sessions planned and held, days without vaccine, wastage.
4. Look on the map: where is the distance large, where are new settlements?
5. Compare with the lists of the community health workers, and with the last campaign.
6. Choose two or three places, and go there with a health worker who knows them.
7. Find out what the families need, also besides vaccination.
8. Enter the children by name in the register or tracker, so that they are not lost again.
::

::example Behind the brick factory
In Wote town the Penta 1 coverage is 101%. According to the calculation there is no zero-dose child. The community health worker mentions the families who work in the brick factory: they come in October and leave in May. They are not in the census. The team goes there in the evening and finds 43 children; 29 of them have never had a vaccine. The denominator had not known them, and so the coverage looked complete.
::

::exercise Calculate the witness
Measles vaccine in September: opening stock 400 doses, received 300, closing stock 260. Children vaccinated: 310. (a) How many doses were used? (b) What is the wastage rate? (c) And if 460 children had been reported?
::answer
(a) 400 + 300 − 260 = 440 doses. (b) (440 − 310) ÷ 440 = 30%, plausible for a ten-dose vial. (c) (440 − 460) ÷ 440 = −5%: impossible. Check the stock count and the number of children in the register.
::

::check
? How are zero-dose children estimated from routine data?
* Surviving infants minus children with Penta 1
- Penta 1 minus Penta 3
- Children with measles
> Penta 1 minus Penta 3 shows children who began and did not finish.

? In a facility the wastage of measles vaccine is 0%. What do you ask?
* Whether children are sent home because fewer than ten are present
- Nothing, this is perfect
- Whether the vials are too small
> A vial should be opened also for one child, if the policy of the country says so.
::

::summary
- Zero-dose = surviving infants − Penta 1; an estimate that depends on the denominator.
- Compare sessions planned and held.
- Wastage is a check: too low is suspicious, too, and negative is impossible.
- Also places with 100% coverage have children whom nobody has counted.
::

::read who-programmes, who-red, who-general

@quiz
? 260 children received Penta 1, 247 Penta 3 and 208 measles 1. Where is the largest loss?
* Between Penta 3 and measles 1
- Between Penta 1 and Penta 3
- It is the same everywhere
- Before Penta 1
> 13 children are lost until Penta 3, and 39 more until measles 1.

? Match the category with the action.
Category 1, good access and good use == Hold the level, look for small gaps
Category 2, good access and weak use == Reminders and better sessions
Category 3, weak access and good use == Outreach and new session places
Category 4, both weak == Plan everything new with the community
> Without the category everybody gets the same, and nobody what they need.

? A routine data element suddenly shows three times the usual number of measles doses. What is the most likely reason?
* Campaign doses were entered in the routine data element
- The birth rate has tripled
- The vaccine has a new colour
- Children received three doses at once
> Correct it, because otherwise the coverage of the year is wrong.

? Opening stock 200, received 100, closing stock 80, doses given 190. What is the wastage rate in per cent (rounded)?
# 14 | 14% | 14 %
> 220 doses were used. (220 − 190) ÷ 220 = 13.6%.

? 12 sessions were planned, 5 were held, with 52 children each. Which two conclusions are right?
* The demand is there; the sessions are missing
* More sessions will probably reach more children
- The mothers are not interested
- The coverage cannot be improved
> Full sessions show that people come when somebody is there.

? If the calculated coverage of Penta 1 is 100% or higher, there can be no zero-dose children.
= false
> Families who are missing in the population estimate are missing in the calculation as well.

@module Mothers, newborns and children
Here the services belong together like links of a chain. The data shows where it breaks.

@lesson From pregnancy to the postnatal check | 45 | Maternal health; Newborn health; Quality of care
obj:
- Use the right denominators for pregnancy, birth and postnatal care
- Look at contact and content of care
- Handle small numbers such as maternal deaths with care

### Three denominators
| Service | Denominator | Remark |
|---|---|---|
| Antenatal visits | Expected pregnancies | More than births, because some pregnancies end early; your country uses a fixed factor |
| Delivery, caesarean, postnatal care | Expected live births | From population × birth rate |
| Quality of the visit | Women with a visit, or with a delivery in the facility | Service denominator |

### Contact and content
"Four visits" or the "eight contacts" that WHO recommends today count how **often** a woman was there. They do not say **what** happened. So put the content next to the contact:

| Contact | Content |
|---|---|
| First visit before 12 weeks | Blood pressure, haemoglobin, tests for HIV and syphilis |
| Fourth visit, eighth contact | Iron for the whole time, preventive malaria treatment (third dose), tetanus protection |
| Birth in the facility | Partograph or labour guide, uterotonic after birth, breastfeeding in the first hour |
| Check within two days | Mother **and** child were examined |

If 90% of the women come and only 55% of them are tested for syphilis, this is a **missed opportunity**: they were there. Often the reason is simple, for example a missing test kit.

::diagram bar | Of 100 women at the first antenatal visit in the training region … (invented data)
x: Blood pressure measured | HIV test | Haemoglobin | Syphilis test | Iron given | Came before 12 weeks
Women: 97 | 91 | 68 | 55 | 88 | 34
horizontal: yes
max: 100
highlight: Syphilis test
::

### Operations, and those who did not get one
**Caesarean sections ÷ expected births.** International guidance on emergency obstetric care names 5 to 15% of all births as a frame. Below 5% there are probably women who need an operation and do not get one. Calculate it for a **population** (district, region) and not for a single hospital, because the hospital receives the complicated births of all the others.

### Stillbirths and deaths
- **Stillbirth rate** = stillbirths ÷ all births (live and stillbirths) × 1,000. Separate **fresh** from **macerated** stillbirths: fresh ones often happened during labour, and point to the quality of care at birth.
- **Institutional maternal mortality** = maternal deaths in facilities ÷ live births in facilities × 100,000. In a district with three deaths, each one more changes the value by a third. So do not draw a trend line. **Review every single case**, without blame and without names in the report.
- A zero is suspicious if it lasts long. A district with 9,000 births and no stillbirth for a whole year does not write them down.

::steps Analyse maternal health for a district
1. Calculate expected pregnancies and births, with the source.
2. Cascade: first visit, fourth visit, birth in a facility, check within two days.
3. Share of early first visits, by facility.
4. Content: tests, iron, malaria prevention, as a share of the women who were there.
5. Caesarean rate for the district; which hospital, which women do not get there?
6. Stillbirths, fresh and macerated, and maternal deaths, as numbers and not only as rates.
7. Compare the facilities with **similar** ones.
8. Discuss the result with two midwives before it goes into the review.
::

::example The line that stands still
In Tamba Hospital the number of births rises every year, and the number of reported stillbirths is always "2". A midwife explains: the form asks for stillbirths only in the summary, and the night shift does not know this. The team changes the delivery register: one line for each birth, with three boxes: alive, fresh stillbirth, macerated stillbirth. In the next quarter there are eleven. It is not worse than before. It is visible, and four of the eleven lead to a change in the monitoring of labour.
::

::exercise Interpret
Area with 1,000 expected births. Deliveries in facilities: 640. Caesareans: 19. Women with a check within two days: 210. (a) Calculate the three rates. (b) Name the two most important questions.
::answer
(a) 64%; 1.9%; 21% of all births, or 33% of the births in facilities. (b) Why are there so few caesareans: no surgeon, no transport, no blood, costs? And why are two of three women who gave birth in a facility not examined within two days: are they discharged after a few hours, or is it only not written down?
::

::check
? For which level do you calculate the caesarean rate?
* For the population of a district or region
- For the best hospital
- For each midwife
> A referral hospital naturally has a high share.

? 88% of the women receive iron tablets, and the first visit takes place before 12 weeks in 34%. What do you conclude?
* The content is quite good, but most women come late, and so they take iron for a shorter time
- Everything is fine
- Iron is not needed
> Contact, time and content belong together.
::

::summary
- Pregnancies for antenatal care, births for delivery and postnatal care.
- Put the content of the visit next to the number of visits.
- Caesarean rate for populations; below 5% ask who does not get help.
- Review every maternal death; suspect zeros that last too long.
::

::read who-mncah, who-integrated, who-rhis

@lesson Sick children and nutrition | 45 | Child health; Community data; Nutrition
obj:
- Judge the treatment of the three great childhood illnesses
- Combine data of facilities and community health workers without counting twice
- Interpret nutrition data without wrong conclusions

### Three illnesses, three proofs of treatment
| Illness | Indicator | Target |
|---|---|---|
| **Diarrhoea** | Children with oral rehydration salts **and** zinc ÷ children with diarrhoea | Close to 100% |
| **Pneumonia** | Children with the recommended antibiotic ÷ children with pneumonia | Close to 100% |
| **Fever** | Children tested for malaria ÷ children with fever | 100% |

The denominator is the **diagnosis in the register**. If a health worker writes "cough" instead of "pneumonia", the child disappears from the denominator, and the share looks better. So look at the **frequency** of the diagnosis as well. A health centre with 900 sick children a month and only two cases of pneumonia recognises too few.

If more children were treated than are ill (120%), medicine was given without a diagnosis, or the entries belong to different months.

### Facility and village
Community health workers treat many children directly in the village. Their data belongs to the whole picture, and it must stay **separate** in DHIS2, by organisation unit or by disaggregation. Then you can add, and you can compare. A child who is referred from the village to the facility appears in both. If this happens often, count **referrals** as a data element of their own, and compare "referred" with "arrived". Between the two numbers lies the danger.

### Nutrition: who was measured?
In growth monitoring the share of underweight children is calculated **among those who were weighed**. Those who come are not all children: perhaps those with worried mothers, perhaps those who live nearby. So this share says little about the area. The real extent of malnutrition (stunting, wasting) comes from **surveys**. Routine data is good for the **trend** in the same place, and for the season.

For the treatment of severe acute malnutrition three results of the children who leave the programme are important. The Sphere standards name these minimum values:

- **Recovered:** more than 75%
- **Died:** less than 10%
- **Defaulted:** less than 15%

The denominator is all children who **left** the programme (recovered, died, defaulted, not recovered), and not all who were admitted.

::diagram line | Children admitted with severe acute malnutrition: the season returns every year (invented data)
x: Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec
2024: 18 | 17 | 21 | 26 | 35 | 48 | 61 | 58 | 40 | 24 | 17 | 16
2025: 17 | 19 | 22 | 28 | 39 | 51 | 66 | 63 | 42 | 27 | 19 | 17
2026: 19 | 21 | 27 | 38 | 57 | 74 | - | - | - | - | - | -
unit: children per month
::

The rise from January to June is normal, because the last harvest has been used up. **Not** normal is the level: in June 2026 there are 74 instead of about 50. The team should order therapeutic food for a peak of about 95 children in July and August, today and not in July.

::steps Child health at a glance
1. Sick children under five, by facility and community.
2. The share of the three diagnoses: is one of them unusually rare?
3. Treatment: salts and zinc, antibiotic, malaria test.
4. Compare with the stock: were zinc and amoxicillin available?
5. Referrals: sent, arrived, result.
6. Nutrition: admissions compared with the same months of earlier years.
7. Results of treatment: recovered, died, defaulted.
8. Write what must be ordered before the next peak.
::

::example Zinc without children
In Lako 140% of the children with diarrhoea received zinc. The programme officer thinks of a typing mistake. The nurse explains: she also gives zinc to children whose diarrhoea she writes under "other illness", because the column "diarrhoea" in the register is meant for severe cases, she believes. So there is no problem of treatment. It is a definition that nobody had explained. A two-minute talk, and the next quarter shows 96%.
::

::exercise Calculate the results
In one quarter 120 children left the nutrition programme: 87 recovered, 6 died, 23 defaulted, 4 did not recover. (a) Calculate the rates. (b) Compare with the minimum values. (c) What do you look at?
::answer
(a) 72.5% recovered, 5% died, 19.2% defaulted, 3.3% not recovered. (b) Too few recovered, too many defaulted, deaths within the frame. (c) The children who do not come back: distance, waiting time, market day, the way of speaking. Every fifth child disappears before it is healthy.
::

::check
? A share of underweight children of 9% in growth monitoring: what does it say about all children of the area?
* Little, because only those who came were weighed
- 9% of all children are underweight
- The programme is successful
> For the area you need a survey.

? Why should community data and facility data stay separate in DHIS2?
* They can be added and compared, and double counting is noticed
- Community data is not important
- DHIS2 cannot add them
> Added up without a sign of their origin, nobody can check them.
::

::summary
- Share of treatment needs an honest diagnosis in the register.
- Look at rare diagnoses: too few cases of pneumonia is a warning.
- Count referrals: sent and arrived.
- Nutrition: compare admissions with the same season, and results with all who left.
::

::read who-mncah, who-programmes, who-general

@quiz
? 720 women came to a first visit, 640 of them were tested for HIV. 1,000 pregnancies were expected. Which statement about the quality of the visit is right?
* 89% of the women who came were tested
- 64% of the women who came were tested
- 72% were tested
- Nothing can be said
> For the quality of the visit the denominator is the women who were there.

? A district with 6,000 births reports 0 stillbirths for the whole year. What is the best interpretation?
* They are probably not recorded
- The quality of care is excellent
- The denominator is wrong
- Stillbirths are not important
> Also with very good care there are stillbirths. A permanent zero is a sign of missing data.

? Match the number with its denominator.
Caesarean rate of a district == Expected births
Stillbirth rate == All births, live births and stillbirths
Share recovered in the nutrition programme == All children who left the programme
Coverage with first antenatal visits == Expected pregnancies
> The most frequent mistake in programme analysis is the wrong denominator.

? Admissions for malnutrition rise from April to June. What do you compare them with?
* The same months of earlier years
- January
- The number of births
- The average of the whole country in one year
> The hunger season returns every year. Only the comparison shows whether it is worse.

? Which two findings point to a missed opportunity?
* Women were at the visit, and no syphilis test was done
* A child came with a cough, and nobody noticed the missing vaccine
- A family lives 40 km away and never comes
- The road is closed
> The person was there. This gain needs no car.

? In a facility more children with pneumonia received an antibiotic than there were children with pneumonia. Which explanation is possible?
* Medicine was given without a recorded diagnosis
* Diagnoses and treatments were recorded in different months
- The medicine works twice
- Children cannot have pneumonia
> A value above 100% asks for a look into the register.

@module Malaria
Malaria data answers two questions at once: how much malaria is there, and how well do we test? If you mix them up, you draw the wrong conclusion.

@lesson Testing, positivity and treatment | 45 | Malaria case management; Test positivity
obj:
- Calculate testing rate, positivity and treatment rate
- Separate a change in malaria from a change in testing
- Estimate cases that were not tested

### Three rates
**Suspected cases** are all people with fever and signs of malaria: those who were tested, and those who were treated without a test ("presumed").

| Rate | Calculation | Target |
|---|---|---|
| **Testing rate** | Tested ÷ suspected | 100% |
| **Test positivity** | Positive ÷ tested | No target; it describes the situation |
| **Treatment rate** | Treated with ACT ÷ confirmed | About 100%; **above** 100% people without a positive test are treated |

### Malaria or testing?
If the number of confirmed cases rises, there are three possible reasons: more malaria, more tests, or better reporting. Look at the three numbers together:

| Tested | Positivity | Cases | Probable meaning |
|---|---|---|---|
| ↑ | → or ↑ | ↑ | More sick people: **more malaria** |
| ↑ | ↓ | ↑ slightly | **More testing**, also of milder cases |
| ↓ | ↑ | ↓ | Tests are **scarce** and are used only for clear cases |
| ↓ | ↓ | ↓ | Less malaria, or fewer people come: compare with outpatient visits |

::diagram line | Bira: cases fall, because the tests are missing (invented data)
x: Jun | Jul | Aug | Sep | Oct
Suspected cases: 180 | 210 | 260 | 270 | 255
Tested: 176 | 205 | 171 | 64 | 238
Confirmed: 70 | 86 | 92 | 41 | 109
unit: persons
note Sep: Tests out of stock for 18 days
::

If you only draw the lowest line, September looks like a success.

### Estimate what was not tested
If many cases were treated without a test, you can estimate how many of them had malaria: **presumed × positivity**. In September 270 − 64 = 206 people were not tested. The positivity was 41 ÷ 64 = 64%, but it is too high, because only severe cases were tested. With the positivity of the months around it (about 45%) the estimate is 206 × 0.45 = 93, and together with the 41 confirmed cases it is about 134. With the same calculation August has about 132. So malaria did not fall at all. WHO uses a similar method to make countries comparable. Always mark such a number as an estimate.

### Tests and medicine as witnesses
Tests used according to the stock should be a little higher than the tests reported. ACT given should fit the number of confirmed cases and their age groups. If ACT for adults is used up three times as fast as there are adults with malaria, you have found a problem that no chart of cases shows.

::steps Judge malaria data of one quarter
1. Completeness, and days without tests and ACT.
2. Suspected, tested, confirmed, treated: one line each.
3. Testing rate and positivity as a second chart below it, not on a second axis.
4. Look for months with a low testing rate. Do not interpret the cases there.
5. Treatment rate: far below or above 100%?
6. Compare tests and ACT in the stock with the reported numbers.
7. Separate under five, five and older, and pregnant women.
8. Write: more malaria, more tests, or fewer tests? With the reason.
::

::example The success that was none
The district reports: "Malaria cases in Bira fell by 55% from August to September." In the region there is praise, and Bira is to present its method. The surveillance officer asks for the number of tests: 171 and then 64. She calls. The nurse says: "We had no more tests. I sent three emails." Three weeks later the presentation has become a new rule: a stock-out of tests appears in red on the first page of every malaria chart.
::

::exercise Interpret three facilities
Compared with last year: A: tested +60%, positivity from 42% to 25%, cases −5%. B: tested +10%, positivity from 30% to 48%, cases +76%. C: outpatient visits −40%, tested −42%, positivity equal, cases −42%. What happened in each?
::answer
A: More testing, also of milder fever; the number of cases is stable or falling. B: Much more malaria. Look at place and season, and act. C: Fewer people come: fees, a strike, no medicine, insecurity? Nothing can be said about malaria in the area.
::

::check
? The treatment rate with ACT is 160% of the confirmed cases. What does this mean?
* Many people receive ACT without a positive test, or the numbers of cases and medicine do not fit
- The treatment works very well
- 60% of the patients are ill twice
> Check the use of tests and the stock.

? Tests fall, positivity rises, cases fall. What is the most likely reason?
* Tests are scarce and are used only for clear cases
- Malaria is disappearing
- The tests have become better
> Look at the stock first.
::

::summary
- Suspected = tested + presumed; the testing rate should be 100%.
- Positivity describes the situation, together with the number of tests.
- Do not interpret cases without looking at tests and visits.
- Stock data is an independent witness.
::

::read who-programmes, who-integrated, cdc-surv

@lesson Burden, season and the right measure for each place | 40 | Malaria epidemiology; Stratification; Seasonality
obj:
- Calculate incidence and compare places
- Use the season for planning
- Match measures with levels of transmission

### Incidence
**Confirmed cases ÷ population × 1,000**, per year. With this you compare areas of different size. Two weaknesses: people who never come to a facility are missing, and the testing rate differs. So look at the use of outpatient services: an area with 0.3 visits per person and year and a "low" incidence may simply have few visits.

A second pair of eyes: **severe malaria** (inpatients) and **malaria deaths**. If the cases rise and severe malaria falls, people come earlier. If severe malaria rises with a stable number of cases, they come too late, or the first treatment fails.

### The calendar of malaria
In many areas malaria follows the rain by about two months. The heat map or a year-over-year chart shows when it begins. Planning uses this calendar **backwards**:

| Weeks before the peak | What must happen |
|---|---|
| 12 | Order tests, ACT and artesunate for the season |
| 8 | Repair nets and distribute new ones, agree on spraying |
| 6 | Prepare seasonal prevention for young children, where the country uses it |
| 4 | Refresh the training, plan leave outside of the season |
| 0 | Weekly instead of monthly look at the data |

### Different places, different measures
Not every area needs the same package. **Stratification** means to divide a country into levels, by incidence, by surveys of parasites, by season, and by access to care.

| Level | Typical measures |
|---|---|
| High, all the year | Nets for all, malaria vaccine, preventive treatment in pregnancy, treatment in the community |
| High, a short season | In addition seasonal prevention for children |
| Low | Look at every single case, treat focal points, watch for epidemics |

For the malaria vaccine, which is given in several doses, use the same tools as in immunization: coverage with the first dose, and drop-out to the last one.

::diagram map | Incidence decides the package: confirmed cases per 1,000 people and year
title: Confirmed malaria, cases per 1,000 (2025)
classes: 0-99 | 100-249 | 250-500
Kora: 142
Lako: 318
Wote: 87
Tamba: 221
::

Wote has the lowest value. Remember that Wote also has the fewest outpatient visits. Before you take measures away from an area, you have to know whether malaria is rare there or only the way to the health centre is long.

::steps Prepare the malaria season
1. Year-over-year chart with the last five years, by week or month.
2. Mark the beginning and the peak of the season.
3. Calculate the highest month of the last three years, plus a reserve.
4. Convert it to tests and ACT for each age group.
5. Compare with the stock and the delivery time, and order.
6. Map: incidence and children under five.
7. Check the use of services in areas with a low incidence.
8. Decide who looks at the weekly numbers from the first week of the season.
::

::example Two months earlier
Every year in September Tamba runs out of ACT. The order for the season leaves in August, when the first patients arrive, and it takes ten weeks. The pharmacist lays the curve of cases over the calendar of orders. Everybody sees it at once: the medicine always arrives when the season is over, and expires in the store in spring. The order is moved to June. In the following September there is not a single day without ACT, and less medicine is thrown away.
::

::exercise Calculate the need
The highest October of the last three years had 380 suspected and 168 confirmed cases. Reserve: 25%. (a) How many tests and treatments do you need for October? (b) The delivery takes ten weeks. When does the order have to leave at the latest?
::answer
(a) 380 × 1.25 = 475 tests, 168 × 1.25 = 210 treatments, divided by age group. (b) At least ten weeks before 1 October, so by 23 July; better at the beginning of July, because deliveries are often late.
::

::check
? An area has a low incidence and very few outpatient visits. What do you conclude?
* The incidence is uncertain, because many sick people do not come
- There is little malaria there
- The area needs no nets
> A low number needs the use of services as a partner.

? What is the most useful chart for planning the season?
* Year over year, by month or week
- A pie chart of the regions
- A single value for the whole year
> It shows when the season begins and how high it was.
::

::summary
- Incidence per 1,000 makes areas comparable; look at the use of services as well.
- Severe malaria and deaths show late or bad treatment.
- Plan backwards from the peak: orders 12 weeks before.
- Different levels of malaria need different packages.
::

::read who-programmes, who-general, dhis2-maps

@quiz
? 400 suspected cases, 320 tested, 128 positive, 150 treated with ACT. Which two values are right?
* The testing rate is 80%
* The positivity is 40%
- The positivity is 32%
- The treatment rate is 85%
> 320 ÷ 400 = 80%, and 128 ÷ 320 = 40%. 150 ÷ 128 = 117%: people without a positive test were treated, too.

? Match the pattern with the meaning.
Tests up, positivity stable, cases up == More malaria
Tests up, positivity down == More testing, also of milder fever
Tests down, positivity up == Tests are scarce
Visits, tests and cases down, positivity stable == Fewer people come
> Never look at the cases alone.

? Presumed cases 200, positivity in comparable months 30%. How many additional malaria cases do you estimate?
# 60 | about 60 | sixty
> 200 × 0.3 = 60. Mark the number as an estimate.

? Ten weeks of delivery, the season begins in the first week of October. When is the last moment for the order?
* Around 23 July
- First week of October
- End of September
- Beginning of January
> Count backwards from the beginning of the season, and add a reserve.

? A falling number of confirmed cases always shows that the programme is successful.
= false
> It can also mean that tests or patients are missing.

? In which case do you compare malaria between two districts fairly?
* Cases per 1,000 people, with a look at testing rate and use of services
- Number of cases
- Number of nets in the store
- Positivity alone
> Size, testing and access must all be considered.

@module HIV and tuberculosis
Both programmes look after people for a long time. So here stocks, flows and cohorts are more important than sums.

@lesson The HIV cascade: stock, flow and people | 45 | HIV; Treatment cascade; Retention; Viral load
obj:
- Distinguish numbers at one point in time from numbers over a period
- Check the number of patients on treatment with a simple balance
- Interpret the cascade and its limits

### Stock and flow
| Flow (over a period, may be added) | Stock (at one point in time, never add) |
|---|---|
| HIV tests done, positive tests | People living with HIV |
| New patients on treatment | **Patients currently on treatment** |
| Transfers, losses, deaths | Patients with a suppressed viral load at their last test |

In DHIS2 the aggregation type of a data element decides about this: "Sum" for flows, "Last value" for stocks. If a chart shows 58,000 patients for a year and the largest month has 4,900, somebody has added up a stock.

### The balance
The number of patients at the end must be explained by the movements:

**End = beginning + new + transferred in + returned − transferred out − lost − died**

| | Patients |
|---|---|
| Beginning of the quarter | 1,240 |
| + new | 64 |
| + transferred in, returned | 21 |
| − transferred out | 18 |
| − lost to follow-up | 47 |
| − died | 9 |
| **= expected at the end** | **1,251** |
| Reported in DHIS2 | 1,302 |

The difference of 51 needs an explanation. Usually losses have not been recorded: patients are "on treatment" in the register, but they have not fetched medicine for months. Many programmes count a person as lost when there has been no contact for **28 days** after the last planned date. Look up the rule of your country.

### The cascade
UNAIDS has set the targets **95–95–95**: 95% of the people living with HIV know it, 95% of these are on treatment, and 95% of these have a suppressed virus.

::diagram bar | HIV cascade of the training region (invented data)
x: People living with HIV (estimate) | Know their status | On treatment | Viral load tested | Virus suppressed
People: 5800 | 4870 | 4390 | 2980 | 2740
unit: people
::

Three things to consider:

- The first bar comes from a **model** and not from counting.
- The fourth bar is a hidden trap: only 68% of those on treatment were tested. "92% suppressed" (2,740 of 2,980) is true for those **tested**. For all on treatment it is at least 62% that is **proven**.
- The bars show **different people** at one point in time, not the way of one group. For the way of a group you need tracker data or a cohort register: "of 100 who began in January 2025, 81 are still on treatment in January 2026."

### Tests
The **share of positive tests** shows whether you test the right people. It falls if many people are tested several times, or if everybody is tested who has a cold. Repeated tests of known patients raise the number of "new positives": compare new positives with new patients on treatment. If there are 200 new positives and only 90 new patients, either 110 people were lost, or they were known already.

**Children of mothers with HIV** need a test in the first two months of life. The number of these tests divided by the number of deliveries of mothers with HIV is one of the most honest indicators of the whole programme.

::steps Check the HIV data of a quarter
1. Is "currently on treatment" shown as the last value?
2. Make the balance for each facility, and look for large differences.
3. Patients without contact for 28 days: how many, and are they called?
4. Tested ÷ on treatment, and suppressed ÷ tested, always as a pair.
5. New positives compared with new patients.
6. Early tests of children compared with deliveries of mothers with HIV.
7. Stock: months of medicine for all patients, plus reserve.
8. No list with names leaves the treatment unit.
::

::example 51 patients who did not exist
In Kora Hospital the balance shows 51 patients too many. The team looks for them, one after the other: 22 had moved away and had not been signed out, 17 had not come for more than three months, 5 had died, and 7 were entered twice. A health worker visits the 17. Nine come back; two of them had been ashamed because they had lost their job and could not pay the bus. The number in DHIS2 becomes smaller, and the programme becomes better.
::

::exercise Make the balance
Beginning 820, new 35, transferred in 12, transferred out 9, lost 28, died 4. Reported: 861. (a) Which number do you expect? (b) How large is the difference? (c) What do you look at first?
::answer
(a) 820 + 35 + 12 − 9 − 28 − 4 = 826. (b) 35 more than expected, which is exactly the number of the new patients. (c) Probably the new patients were counted twice, or the losses of an earlier quarter were not removed. Compare the list of patients with the register, inside the treatment unit.
::

::check
? "Patients currently on treatment": January 400, February 405, March 411. Which value is right for the first quarter?
* 411
- 1,216
- 405, the average
> It is a stock: take the last value.

? 90% of the tested patients have a suppressed virus. 50% of the patients were tested. What is proven?
* At least 45% of all patients on treatment have a suppressed virus
- 90% of all patients
- 50% of all patients are ill
> 0.9 × 0.5 = 0.45. Nobody knows anything about the others.
::

::summary
- Add flows, never add stocks.
- The balance explains the number at the end, and finds losses that nobody recorded.
- Always show "suppressed" together with "tested".
- Early tests of children and contact after 28 days are honest indicators.
::

::read who-programmes, who-general, dhis2-who

@lesson Tuberculosis: find, treat, complete | 40 | Tuberculosis; Notification; Cohort analysis
obj:
- Calculate notification rate and treatment coverage
- Explain why treatment results are from last year
- Find the largest loss between illness and cure

### Find
**Notification rate = notified cases ÷ population × 100,000.** If you compare it with the **estimated** number of new cases (from WHO, usually only for the whole country), you get the **treatment coverage**: 260 notified of 400 estimated cases are 65%. A rise in notifications is usually **good** news: more sick people were found. A fall is only good if as many people as before were tested.

So put the **effort** next to it: how many people with a cough were tested? How many contacts of patients were examined?

| Number | What it tells you |
|---|---|
| Tested with a rapid molecular test ÷ all tested | Quality of the diagnosis |
| Share with bacteriological confirmation | Diagnosis with proof, and not only by X-ray |
| Share of children among all cases | Unusually low: children are overlooked |
| Contacts examined ÷ contacts named | Active search |
| Tested for resistance ÷ confirmed | Right medicine from the beginning |
| HIV status known ÷ all cases | Two illnesses are often there together |

### Treat: the cohort
Treatment lasts for several months. So the result of patients who began in the first quarter of 2026 is known at the earliest at the end of 2026. **Treatment success** is therefore reported for a **cohort**: all who were registered in a certain quarter or year, usually one year earlier.

**Treatment success = (cured + treatment completed) ÷ all registered in the cohort × 100**

The five other results belong to it: failed, died, lost, not evaluated, and moved to another place without a known result. All together must make 100%. The global goal is at least **90%** success.

::diagram bar | Results of the cohort of 2025, 247 patients (invented data)
x: Cured or completed | Died | Lost to follow-up | Not evaluated | Failed
Patients: 206 | 16 | 14 | 8 | 3
horizontal: yes
highlight: Not evaluated
::

206 ÷ 247 = **83%**. Eight patients "not evaluated" are the cheapest gain: the result is known somewhere and was not entered.

### Where is the largest loss?
From illness to cure in the training region: 400 estimated → 260 notified → 247 began treatment → 206 successful. The largest loss (140) lies **before** the first contact. Between diagnosis and start of treatment 13 are lost, a small number with great danger: these people know that they are ill, and they infect others.

::steps Analyse tuberculosis for one year
1. Notified cases by quarter, compared with the number of people tested.
2. Notification rate by district; low rate and little testing belong together.
3. Share of children, share confirmed, share with a known HIV status.
4. Compare diagnosed with started on treatment.
5. Results of the cohort of **last** year, all results up to 100%.
6. Look at "not evaluated" and "lost" by facility.
7. Contacts: named, examined, preventive treatment begun.
8. Name the one step with the largest loss, and plan for it.
::

::example Fewer patients, more illness
Notifications in Wote fall from 88 to 61. The report says "decline of tuberculosis". The officer looks at the laboratory: the number of people tested fell from 940 to 410. The device for the molecular test had been broken since May. A motorbike had been bringing the samples to Tamba for a while, and then the money for the fuel ran out. After the repair 27 patients are found in one quarter. They had been coughing all the time.
::

::exercise Judge
District A: 120 notified per 100,000, tested 1,400 per 100,000. District B: 45 notified, tested 300 per 100,000. (a) Where is more tuberculosis? (b) What do you propose for B? (c) In A 4% of the cases are children. What do you ask?
::answer
(a) This cannot be said. In B very few people are tested; the share of positive tests is even higher (15% compared with 9%). (b) More testing: people with a cough in outpatient services, contacts, people with HIV, prisons. (c) Whether children are examined as contacts and whether there is a way to diagnose them, because the share seems low.
::

::check
? Why does the report of 2026 show the treatment success of patients from 2025?
* Treatment takes months, and the result must be known for everybody
- The report is late
- The computer needs a year
> Therefore one speaks of a cohort.

? Notifications have risen by 30%, and testing by 35%. How do you judge this?
* Probably more people are being found, which is good
- Tuberculosis has increased by 30%
- The treatment has become worse
> Look at the effort before you speak of an epidemic.
::

::summary
- Look at notifications together with the number of people tested.
- Treatment success belongs to a cohort, usually of last year.
- "Not evaluated" is the cheapest gain.
- The largest loss usually lies before the diagnosis.
::

::read who-programmes, who-general, who-integrated

@quiz
? Which data elements may be added over the twelve months of a year? Choose all that are right.
* New patients on HIV treatment
* HIV tests done
* Tuberculosis cases notified
- Patients currently on HIV treatment
- People living with HIV
> The last two are stocks at one point in time.

? Beginning 500, new 40, transferred in 5, transferred out 10, lost 20, died 3. How many patients are expected at the end?
# 512 | 512 patients
> 500 + 40 + 5 − 10 − 20 − 3 = 512.

? 1,000 patients on treatment, 600 tested, 570 suppressed. Which statement is correct?
* 95% of the tested patients are suppressed; for 400 patients the result is not known
- 95% of all patients are suppressed
- 57% of the tested patients are suppressed
- 400 patients are not suppressed
> Not tested is not the same as not suppressed.

? Match the word with its meaning.
Cohort == All patients who were registered in the same period
Stock == Number at one point in time
Flow == Number during a period
Lost to follow-up == No contact for longer than the rule allows
> These four words prevent most mistakes in both programmes.

? 5% of the notified tuberculosis patients of a cohort are "not evaluated". What is the first action?
* Look for the results in the registers and in the facilities to which patients moved
- Count them as cured
- Remove them from the cohort
- Count them as dead
> Everybody in the cohort needs a result, and all together make 100%.

? The number of people tested for tuberculosis fell by half, and the notifications as well. What does this suggest?
* Fewer patients are found, because fewer are tested
- Tuberculosis has been halved
- The vaccine is working
- The reports are too early
> Without the effort, the result cannot be judged.

@module Surveillance and outbreaks
Here hours count. You need a clear limit, a person who looks at it, and the courage to call before everything is proven.

@lesson Weekly data, alert and epidemic thresholds | 50 | Surveillance; Thresholds; Early warning
obj:
- Distinguish diseases that are reported at once from those that are watched weekly
- Calculate a threshold from earlier years
- React to a signal within the required time

### Two kinds of alarm
**One case is enough:** cholera, viral haemorrhagic fever, polio (acute flaccid paralysis), measles in many programmes, and every unusual cluster of illness or deaths. Here nobody calculates a threshold. A suspected case is **reported on the same day** and investigated.

**The number counts:** malaria, diarrhoea with blood, meningitis, influenza-like illness. These diseases are always there. The signal is a number that is higher than usual for the season.

Many countries work with two limits. The **alert threshold** says: look, check, prepare. The **epidemic (action) threshold** says: act now, the response begins.

### A threshold from your own past
For malaria and other seasonal diseases take the same week of the last five years. Two methods are common:

- **Average plus two standard deviations** (you calculate it in the lab)
- **Third quartile:** the second highest value of five years. Simple, and possible with a pencil

Take out years with an epidemic, because otherwise the threshold becomes so high that the next epidemic does not ring the bell. Below ten cases a week such thresholds are not reliable.

::diagram line | Malaria in one area: weeks 36 to 43 of this year, with the threshold (invented data)
x: W36 | W37 | W38 | W39 | W40 | W41 | W42 | W43
Cases 2026: 21 | 24 | 26 | 29 | 34 | 45 | 58 | 71
line Threshold: 27.4 | 29.1 | 30.3 | 31.7 | 35.6 | 39 | 44.3 | 47.8
unit: cases per week
::

### Fixed limits: the example of meningitis
For meningitis in the African meningitis belt WHO has recommended fixed limits per week:

| Population of the area | Alert | Epidemic |
|---|---|---|
| 30,000 to 100,000 | 3 suspected cases per 100,000 | 10 suspected cases per 100,000 |
| Below 30,000 | 2 cases in a week | 5 cases in a week, or a doubling over three weeks |

Example: 42,000 people, three suspected cases in one week. 3 ÷ 42,000 × 100,000 = 7.1. The alert threshold has been passed, the epidemic threshold has not. **Always use the current guideline of your country**, because limits change.

### Before the threshold: the report
A line at zero can mean "no cases" or "no report". So first look at the **completeness of the weekly reports**, and ask for **zero reports**. The time counts, too. The international goal **7–1–7** says: detect within 7 days, notify within 1 day, complete the first measures within 7 days.

::video y-signal

::steps Monday morning in surveillance
1. Weekly reports: who has reported, who has not? Call before 10:00.
2. Immediate notifications of the weekend: is there an investigation for each one?
3. Weekly chart for each disease with a threshold, for this year.
4. Is a value above the threshold? Check the number, tests, place, age.
5. Call the facility: what do you see, how severe is it, how many deaths?
6. Alert: report, take samples, check supplies.
7. Epidemic threshold: start the response plan, and inform the next level at once.
8. Write everything down with the time: this is how you see how quick you were.
::

::lab dhis2-threshold-sheet

::example Week 41
On Monday of week 42 the officer of Kora sees 45 cases, with a threshold of 39. It is only six more. Last year she would have waited. Now she calls: most of the patients come from the lower town, where the drain has been blocked since the flood. On Tuesday the town clears the drain, and tests and nets arrive on Thursday. In week 45 the number falls. The neighbouring district looked at its data only in the monthly report. It had three times as many cases, and nine deaths.
::

::exercise Alert or epidemic?
Area with 65,000 people. Suspected meningitis: week 5: 1 case, week 6: 2, week 7: 7. (a) Calculate the rate for each week. (b) Which threshold was passed, and when? (c) What do you do?
::answer
(a) 1.5; 3.1; 10.8 per 100,000. (b) Alert in week 6 (above 3), epidemic threshold in week 7 (above 10). (c) In week 6: report, take samples of cerebrospinal fluid, search for cases, prepare medicine and vaccine. In week 7: start the response, treat according to the epidemic protocol, inform the national level at once.
::

::check
? A health worker reports one patient with severe watery diarrhoea and dehydration, aged 34. There has been no cholera for two years. What do you do?
* Notify it today, take a sample, and look for other cases
- Wait until the threshold is passed
- Enter it in the monthly report
> For cholera one suspected case is enough.

? Why is an epidemic year removed when a threshold is calculated?
* It would raise the threshold, and the next epidemic would be noticed too late
- The data of this year is wrong
- Five years are too many
> The threshold should describe a normal year.
::

::summary
- One case is enough for some diseases; others need a threshold.
- Threshold from the same weeks of earlier normal years, or fixed limits from the guideline.
- Look at the completeness first: silence is not zero.
- A signal on Monday needs a call on Monday.
::

::read mening-belt, cdc-surv, who-programmes

@lesson Epidemic curve, attack rate and deaths | 45 | Outbreak analysis; Epidemic curve; Case fatality
obj:
- Build and read an epidemic curve
- Calculate attack rates and find the group at risk
- Interpret case fatality with caution

### The curve
An **epidemic curve** shows the number of new cases by **date of onset of the illness**, and not by date of report. Each day or week gets one bar, without gaps between them.

::diagram bar | Cholera in Wote: cases by date of onset (invented data)
x: 1 Sep | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14
Suspected cases: 1 | 0 | 2 | 3 | 7 | 11 | 14 | 12 | 13 | 9 | 7 | 6 | 3 | 1
tight: yes
labels: no
note 7: Well closed
::

What the shape tells you:

| Shape | Probable meaning |
|---|---|
| Steep rise, quick fall | One common source, for a short time: a feast, a well |
| Wide plateau | The source remains |
| Several waves, each one larger | From person to person |
| Single small peaks | Introduced again and again |

**The last days always look better than they are.** People who fell ill yesterday have not come yet, or have not been entered yet. Hatch the last days, or leave them out. An outbreak is not over because the last bar is small.

### Time, place, person
**Attack rate = cases ÷ people at risk × 100** (or × 1,000). It shows **who** is most affected:

| Group | Cases | People | Attack rate per 1,000 |
|---|---|---|---|
| Lower Wote (well A) | 71 | 2,100 | **33.8** |
| Upper Wote (well B) | 14 | 3,900 | 3.6 |
| Market quarter (tap) | 4 | 2,600 | 1.5 |

The number alone (71) could also come from a larger population. The rate shows: the risk in Lower Wote is nine times as high as in Upper Wote. This is a strong hint to well A, and it is enough to act. The laboratory proves it later.

In DHIS2 you get these numbers from an event or tracker program: Line Listing for the list, Data Visualizer with event data for the curve, Maps with the coordinates of the homes, and buffers around the water points.

### Deaths
**Case fatality = deaths ÷ cases × 100.** For cholera it should be below **1%** with good treatment. Three cautions:

- Early in an outbreak only severe cases are found, so the value is **too high**.
- People who fell ill recently may still die, so it can also be **too low**.
- Deaths in the community are often missing. Ask village leaders and those who bury the dead.

A high value points to late arrival, missing supplies, or missing knowledge. Where did the people die: at home, on the way, or in the treatment centre? Every place needs another answer.

::steps The daily picture of an outbreak
1. One line per person: number, onset, place, age, sex, result, laboratory.
2. Remove double entries, and complete missing dates of onset.
3. Curve by date of onset; mark the last three days as incomplete.
4. Attack rate by place and age group.
5. Map with homes and possible sources.
6. Deaths: number, place, time between onset and treatment.
7. Three sentences for the response team: where does it stand, who is at risk, what next?
8. The next update at the same time tomorrow.
::

::example The curve that fell too early
On 9 September the first curve for Wote is drawn by the date of **report**. It is still rising, and the team plans a second treatment centre. A colleague draws it by the date of **onset**: the peak was on 7 September, the day on which the well was closed. The second centre is not needed. The tents go to Lower Wote as a hygiene station. The same data, another date, a better decision.
::

::exercise Calculate and conclude
A school with 480 pupils: 62 fall ill after a feast. Of 300 who ate the salad 57 are ill, of 180 who did not eat it 5. (a) Calculate both attack rates. (b) How many times higher is the risk? (c) What does this prove?
::answer
(a) 57 ÷ 300 = 19%, and 5 ÷ 180 = 2.8%. (b) About seven times. (c) The salad is very suspicious, and it should be investigated and secured at once. It is not a proof: perhaps the same children also drank from the same can. The laboratory and further questions give certainty.
::

::check
? By which date is an epidemic curve drawn?
* By the date of onset of the illness
- By the date of entry in the computer
- By the date of the laboratory result
> Only the onset shows when people became infected.

? The last two bars of the curve are very small. What do you say to the team?
* These days are not complete yet; wait two or three days before you judge
- The outbreak is over
- Close the treatment centre
> Reports always arrive with a delay.
::

::summary
- Curve by date of onset; the last days are incomplete.
- The attack rate shows who is at risk, and points to the source.
- Case fatality: interpret with caution, and ask where people died.
- Act on a strong hint; the proof follows.
::

::read cdc-surv, who-programmes, dhis2-ll

@quiz
? For which event is one suspected case enough to notify on the same day?
* Acute flaccid paralysis in a child
- A cold
- Uncomplicated malaria in the season
- Back pain
> Polio must be excluded in every case.

? Area with 80,000 people, 9 suspected cases of meningitis in one week. How many cases per 100,000 is this (one decimal)?
# 11.3 | 11.25 | 11,3 | 11.3 per 100,000
> 9 ÷ 80,000 × 100,000 = 11.25. In this size of area it is above the epidemic limit of 10.

? Match the shape of the curve with its probable cause.
Steep rise and quick fall == Common source for a short time
Wide plateau == The source remains
Several waves that become larger == Transmission from person to person
> The shape gives a hint, and the investigation gives the answer.

? 88 cases in village A (4,400 people), 60 cases in village B (1,200 people). Where is the attack rate higher?
* In B: 50 per 1,000 compared with 20 per 1,000
- In A, because there are more cases
- It is equal
- It cannot be calculated
> 60 ÷ 1,200 = 5%, and 88 ÷ 4,400 = 2%.

? The weekly chart shows zero cases for four weeks in one area. What do you check first?
* Whether reports have arrived at all
- Whether the threshold is too high
- Whether the vaccine is working
- Whether the chart can be deleted
> Silence is not zero.

? Early in an outbreak the case fatality is often too high, because mild cases have not been found yet.
= true
> With active search the denominator grows, and the value falls.

@module Services, supplies and the whole picture
Programmes live from buildings, people, medicine and money. This module connects them with the service data.

@lesson Use of services, workload and hospital indicators | 45 | Service utilisation; Hospital indicators; Workload
obj:
- Calculate use, workload and bed indicators
- Interpret hospital mortality fairly
- Recognise under-use and overload

### Do people use the services?
**Outpatient visits per person and year = new curative visits ÷ population.** A value far below 1 often shows hurdles: distance, money, trust, missing medicine. Count **new** visits and not checks, and no preventive visits such as vaccination. Then compare the areas on a map.

### Is the work distributed well?
**Visits per clinician and working day = visits ÷ (clinicians × working days).** In Kora 2,640 visits in a month with three clinicians and 22 days are 40 per day, 12 minutes for each patient. In Bira it is 9 per day. This does not mean that Bira is lazy: a small post must be open also when few people come. But it shows where the next colleague is needed.

### The hospital in four numbers
Example: 120 beds, 30 days, 2,880 occupied bed-days, 640 discharges (including deaths).

| Indicator | Calculation | Result |
|---|---|---|
| **Bed occupancy** | Bed-days ÷ (beds × days) | 2,880 ÷ 3,600 = **80%** |
| **Average length of stay** | Bed-days ÷ discharges | 2,880 ÷ 640 = **4.5 days** |
| **Turnover** | Discharges ÷ beds | 640 ÷ 120 = **5.3 per bed** |
| **Hospital mortality** | Deaths ÷ discharges × 1,000 | 29 ÷ 640 × 1,000 = **45 per 1,000** |

About **85%** occupancy is considered a good value: high enough to use the beds, and low enough for an emergency. Above 100% patients lie on the floor. Below 50% the ward costs more than it helps. Read the numbers **together**: a high occupancy with a very long stay means that beds are blocked, for example because patients wait for an operation, for a laboratory result, or for money.

::diagram score | Four wards of Tamba Hospital in October (invented data)
cols: Occupancy | Length of stay | Turnover | Reading
Medical ward: 84% + | 5.1 days + | 5.1 | In balance +
Maternity: 118% - | 1.2 days ! | 30.5 | Too few beds, early discharge -
Surgery: 91% ! | 13.8 days - | 2.0 | Beds are blocked: waiting for operations -
Children: 46% ! | 3.0 days + | 4.8 | Season is over +
::

### Mortality and fairness
A hospital that receives the most severely ill people of a region has a higher mortality than a small one. So compare the hospital **with itself**, and by **diagnosis**, for example deaths from severe malaria in children ÷ admissions with this diagnosis. Ask as well **when** people died. Deaths within the first 24 hours point to late arrival or slow emergency care, and later deaths point to the treatment on the ward.

### Quality has a voice
Numbers do not hear how somebody was spoken to. Add one voice: a short question at the exit, "What should we do better?", asked of ten people a week. One sentence often explains a whole chart.

::steps Read a hospital report in ten minutes
1. Beds, days, bed-days, discharges, deaths: are all of them there and plausible?
2. Occupancy, length of stay and turnover for each ward.
3. Which ward is above 100%, and which below 50%?
4. Is a high occupancy caused by many patients or by long stays?
5. Deaths by ward and by time after admission.
6. Compare with the same month of last year.
7. Outpatients and emergency: visits per clinician and day.
8. One question for each ward, and a talk with the head nurse.
::

::example Beds that were waiting
The surgical ward of Tamba is full, and the director wants to build a second one. The data clerk shows the length of stay: 13.8 days. On average patients wait 8 of these days before their operation, because there is only one session a week. The anaesthetist proposes a second session. After two months the stay is 7.5 days, and the ward has free beds. The new building would have cost a hundred times as much and would have filled with waiting patients.
::

::exercise Calculate and interpret
40 beds, 31 days, 620 bed-days, 310 discharges, 6 deaths. (a) Occupancy, length of stay, turnover, mortality per 1,000. (b) How do you read it?
::answer
(a) 620 ÷ 1,240 = 50%; 620 ÷ 310 = 2 days; 310 ÷ 40 = 7.8 per bed; 6 ÷ 310 × 1,000 = 19 per 1,000. (b) Many short stays, half of the beds are empty: perhaps an observation or maternity ward. Ask whether patients go home too early, and whether some of the beds are needed elsewhere.
::

::check
? A ward has 95% occupancy and an average stay of 14 days, and a similar ward has 5 days. What do you look at first?
* What the patients are waiting for
- How to build more beds
- Whether the beds were counted correctly
> Blocked beds need another process and not another building.

? Hospital mortality rose from 30 to 48 per 1,000. What do you check before you judge?
* Whether more severely ill people were admitted, by diagnosis and by ward
- The colour of the chart
- Nothing, the quality fell
> The mix of patients changes the value.
::

::summary
- Visits per person show use, visits per clinician show workload.
- Occupancy, length of stay and turnover belong together.
- Mortality: compare by diagnosis, and with the hospital itself.
- Long stays often mean waiting.
::

::read who-integrated, who-general, who-district

@lesson Medicine, staff and money next to the results | 45 | Supply chain indicators; Health workforce; Finance
obj:
- Calculate monthly consumption, months of stock and an order
- Measure stock-outs with a clear definition
- Connect results with resources

### Consumption and stock
**Average monthly consumption (AMC)** is what you use in a normal month. Take three to six months, and correct for days without stock, because on these days nobody could receive anything:

**Corrected consumption = quantity used ÷ days with stock × days of the month**

In October 240 treatments were used, and for 10 of 31 days there was nothing: 240 ÷ 21 × 31 = **354**. Whoever orders 240 again plans the next stock-out.

**Months of stock = stock on hand ÷ AMC.** 531 treatments ÷ 354 = 1.5 months. Compare this with the minimum and maximum of your country, for example at least 1 and at most 3 months for a health centre.

**Order = maximum × AMC − stock on hand − already ordered.** 3 × 354 − 531 − 0 = 531.

For seasonal diseases plan with the expected months and not with the past ones.

### Stock-out: which one do you mean?
There are three definitions, and they give very different results:

| Definition | Example |
|---|---|
| Facilities without the medicine **on the day of the report** | 2 of 12 = 17% |
| Facilities with **at least one day** without it in the month | 7 of 12 = 58% |
| **Days** without it ÷ all days of all facilities | 41 of 372 = 11% |

Say which one you use, and always use the same. For patients the second and the third are more honest.

### People
**Health workers per 10,000 people**, and more useful for a district: **posts filled ÷ posts planned**, by profession and by facility. A district with "80% of the posts filled" can have 100% in the town and one nurse for 9,000 people behind the river. Together with the workload you see where a transfer would help more than a new post.

### Money
**Budget execution = spent ÷ planned.** 40% after nine months means either that activities did not take place, or that the bills are late. Put the number of activities next to it: outreach sessions, supervision visits, days without fuel. Then the finance report explains the coverage.

::diagram flow | A chain that ends with a child: every link has an indicator
Budget released on time > Fuel and medicine ordered > Medicine in stock > Session held > Child vaccinated > Fewer illnesses
* Budget released on time: Days between request and payment
* Medicine in stock: Days without stock, months of stock
* Session held: Held ÷ planned
* Child vaccinated: Coverage and drop-out
::

If you only look at the last two links, you ask the nurse about something that was decided in the finance office.

::steps Put resources next to results
1. Choose one result, for example Penta 3 or the malaria testing rate.
2. Write the chain: which stock, which people, which money does it need?
3. Choose one indicator for each link.
4. Bring them together for the same months in one pivot table or dashboard.
5. Look for the first link that breaks: everything after it follows.
6. Calculate how many patients were affected.
7. Calculate what the solution costs.
8. Give both numbers to the person who decides.
::

::example 1,900 for fuel
In the third quarter 14 of 24 outreach sessions of the region were cancelled. The immunization officer shows the coverage, the finance officer shows an unspent budget line of 1,900 for fuel: the requests had been waiting for a signature for 31 days. Fourteen sessions with about 40 children each are 560 children. "So 31 days of waiting cost 560 vaccinations", says the director, and he passes the signature to the district for amounts below 500. Nobody had seen the connection before, because the two charts had never stood next to each other.
::

::exercise Calculate the order
Used in October: 180 amoxicillin treatments, 6 of 31 days without stock. Stock today: 90. Already ordered: 100. Maximum: 3 months. (a) Corrected consumption? (b) Months of stock? (c) Order?
::answer
(a) 180 ÷ 25 × 31 = 223. (b) 90 ÷ 223 = 0.4 months: urgent. (c) 3 × 223 − 90 − 100 = 479. Ask when the 100 will arrive, because the stock lasts for only about 12 days.
::

::check
? In a month with 15 days without stock 100 tests were used. How many should be planned for a month of 30 days?
* About 200
- 100
- 50
> 100 ÷ 15 days with stock × 30 days = 200.

? Which definition of stock-out is most honest for patients?
* Facilities with at least one day without the medicine, or the share of days without it
- Only the state on the day of the report
- The opinion of the store
> The day of the report is often just after the delivery.
::

::summary
- Correct the consumption for days without stock.
- Months of stock and order follow from it.
- Name the definition of "stock-out".
- Put resources and results side by side, and look for the first link that breaks.
::

::read who-integrated, who-district, openlmis

@quiz
? 90 beds, 30 days, 2,430 bed-days. What is the bed occupancy in per cent?
# 90 | 90% | 90 %
> 2,430 ÷ 2,700 = 90%.

? A facility used 120 treatments in 20 days with stock and had 10 days without. What do you order for a normal month of 30 days?
* About 180
- 120
- 90
- 240
> 120 ÷ 20 × 30 = 180.

? Match the indicator with the question.
Outpatient visits per person and year == Do people use the services?
Visits per clinician and day == Is the work distributed well?
Average length of stay == Are beds blocked?
Months of stock == How long will the medicine last?
> Every number answers one question.

? Two reports about the same month: "17% stock-out" and "58% stock-out". Both are right. Why?
* They use different definitions: day of the report, or at least one day in the month
- One was printed later
- One counted tablets and the other one boxes
- One of them must be a lie
> Always write down the definition.

? Coverage falls, sessions were cancelled, fuel was missing, and the payment needed 31 days. Where do you begin?
* With the way of payment, because it is the first link that broke
- With a training for the vaccinators
- With reminders to the mothers
- With a new refrigerator
> Everything after the first broken link is a consequence.

? A large hospital has a higher mortality than a small one, so its treatment is worse.
= false
> It receives more severely ill people. Compare by diagnosis and over time.

@exam
? 1,200 surviving infants, Penta 1: 1,020, Penta 3: 780. Limits 80% and 10%. Which category and which action?
* Category 2: good access, weak use; work on coming back
- Category 1: no action
- Category 3: more outreach
- Category 4: everything new
> Access 85%, drop-out 24%.

? Which three numbers do you look at together before you report "less malaria"?
* Number of people tested
* Test positivity
* Outpatient visits
- Number of beds
- Price of the nets
> Cases can also fall because tests or patients are missing.

? A programme shows the sum of "currently on treatment" over four quarters. What do you recommend?
* The last value of the year
- The sum divided by two
- The highest value plus the lowest
- The sum is right
> It is a stock and not a flow.

? A district had 4 maternal deaths last year and 6 this year. What is the best message?
* Two deaths more; each case is being reviewed, and the most frequent avoidable factor was the delay in transport
- Maternal mortality rose by 50%
- No change
- The data is not significant, so it is not reported
> The number, the review and the avoidable factor help more than a percentage.

? What is the epidemic curve drawn by?
* Date of onset
- Date of notification
- Date of discharge
- Date of the press conference
> The date of notification moves the peak to the wrong place.

? Treatment success for tuberculosis: 180 cured or completed, 9 died, 6 lost, 2 failed, 3 not evaluated. How high is it in per cent?
# 90 | 90% | 90 %
> 180 ÷ 200 = 90%. All results together are the denominator.

? The stock shows that 300 doses of measles vaccine were used. 340 vaccinated children are reported. What do you conclude?
* At least one of the two numbers is wrong; compare the register with the stock card
- The vaccinators worked very economically
- The vaccine was diluted
- Everything is fine
> Negative wastage is impossible.

? Occupancy 118%, stay 1.2 days on the maternity ward. Which risk do you mention in the review?
* Women and newborns go home too early, and the check within two days is missing
- The ward is not used enough
- The beds are too old
- There are too many midwives
> Too few beds and very short stays belong together.

? In which two cases is a fall in the numbers a bad sign?
* Tuberculosis notifications fall together with the number of people tested
* Outpatient visits fall during a stock-out of medicine
- Severe malaria in children falls while testing is complete
- Drop-out falls from 22% to 9%
> Less is only better if just as many people were looked for.

@assignment A programme analysis with a proposal | 100 | 10
Choose **one** programme area of this course and analyse it for your district or for the training region (synthetic data set). Use totals only; no data about single persons. Submit five to eight pages:

1. **Question and decision.** Who has to decide what?
2. **Indicators.** A table with at least five indicators: part, whole, source, target or limit with its origin (national guideline first), and the partner of each indicator.
3. **Quality.** Completeness, one independent witness (stock, laboratory, balance or cohort), and one sentence on usability.
4. **Analysis.** Three to five charts or tables with messages as titles. At least one of them compares with the same season of earlier years, and at least one shows areas or facilities.
5. **Interpretation.** Describe the typical trap of this programme, and how you avoided it. Name the step with the largest loss.
6. **Proposal.** One action that fits the gap, with the number of people reached, cost, owner, date, and the indicator that will show the effect.

For surveillance, a threshold with its calculation and a plan for the first 24 hours after a signal replace point 6.

@rubric
- Question and indicators | 20 | Right parts and wholes, partners, targets with their origin
- Data quality and witness | 15 | Completeness and an independent comparison, honestly judged
- Analysis and charts | 30 | Right type, season considered, correct calculation and reading
- Interpretation | 20 | Trap recognised, largest loss named, no exaggerated cause
- Proposal | 15 | Fits the gap, with number of people, cost, owner, date and indicator

@checklist Before I present programme data
- The denominator fits the service, and its source is named
- Campaign doses are not in the routine coverage
- Stocks are shown with the last value, flows with the sum
- Every indicator stands next to its partner
- The season was considered (same months of earlier years)
- Stock, laboratory or a balance was used as an independent witness
- Small numbers are shown as numbers and not only as a percentage
- Limits come from the national guideline, and the source is on the slide
- The proposal fits the step at which most people are lost

@trainer
Plan five days; the modules can also be taught separately, one for each programme. Invite for each module a person from the programme of the country: they know the national definitions, targets and forms. Before the course compare every limit in this text with the current national guideline, and correct your slides. This is not a formality: limits for meningitis, measles, malaria and tuberculosis differ, and they change.

Preparation: accounts on the training system with the data set of the training region; the national indicator list; copies of the registers (empty) so that everybody sees where the numbers are born; one stock card for each group; a calculator and the practice spreadsheet for the thresholds.

Work with the same five questions in every module: What do we want to know? Part over whole? How in DHIS2? Which trap? What follows? Write them on the wall. After each module every group shows one chart, and the others look for the trap.

The two spreadsheet labs need 30 minutes each. For the outbreak lesson use invented line lists on paper: groups of four, 89 cards, one hour until the first report. Take care with the lessons on HIV, stillbirths and deaths: participants may be personally concerned. Announce the subjects in advance, and allow people to leave the room. Typical mistakes: adding up "currently on treatment", success rates of the wrong year, "less malaria" without a look at tests, and thresholds with epidemic years.

@glossary
- Attack rate: cases divided by the people at risk during an outbreak
- Average monthly consumption: the normal use of a product in one month, corrected for days without stock
- Bed occupancy: occupied bed-days divided by available bed-days
- Case fatality: deaths divided by cases of the same disease
- Cohort: all people registered in the same period and followed until a result
- Epidemic threshold: the number from which the response to an epidemic begins
- Positivity: positive tests divided by all tests
- Presumed case: treated without a test
- Stock and flow: number at one point in time, and number during a period
- Stock-out: a time without a product; the definition must be named
- Wastage rate: doses used but not given, divided by doses used
- Zero-dose child: a child who has not received the first dose of Penta
