@course dhis2-110
academy: dhis2
code: DHIS2 110
level: 1
levelname: Level 1 · Data use at the facility
title: Data Use at the Health Facility
difficulty: Beginner
version: DHIS2 2.40 to 2.43 (screens described for 2.43)
reviewed: December 2026
tags: data use, dashboard, data visualizer, targets, monitoring chart, data verification, data meeting, action plan
professions: nurse, midwife, clinical_officer, pharmacist, lab_tech, data_officer, public_health, chw, physician
summary: Use the data of your own health centre every month: find it in DHIS2, check it against the register, find the cause of a change, and decide what your team will do.
description: This course is for the people who produce health data and rarely see it again. You learn to calculate a target for your own area, to open and read the dashboard of your facility, to make a chart that answers one question, and to check a number against the register. Then you lead a monthly data meeting, look for the cause of a problem with your team, and write an action plan with names and dates. Everything is shown with the invented Kora Health Centre.
audience: Nurses in charge, midwives, vaccinators, data clerks, pharmacy and laboratory staff, and supervisors of community health workers.
prereq: DHIS2 101 or some practice with DHIS2; DL 106 or confidence with percentages; An account for DHIS2 or for a training system
icon: 🏥

@intro
On the wall of the immunization room in Kora there is a chart from 2023. Nobody has drawn a line since then. On the fifth of every month the clerk types 63 numbers into DHIS2, the nurse in charge signs the paper, and that is all. Once a quarter the district calls and asks why coverage is falling. The team is surprised every time.

Something is upside down here. The people who know the villages, the families and the broken motorbike do not see the numbers. The people who see the numbers do not know the villages. In this course you turn this round. You need one hour a month, one chart and one good question. After three months the team in Kora no longer waits for a call from the district. It calls the district itself, and says what it needs.

@outcomes
- Explain why the first user of the data is the facility that produced it
- Calculate a yearly and a monthly target from the population of the area
- Choose a few core indicators, and say what each one tells and does not tell
- Open, filter and read a facility dashboard in DHIS2
- Make, save and share a chart in Data Visualizer, and keep a cumulative monitoring chart
- Verify a number in DHIS2 against the register
- Tell normal variation from a signal
- Find a cause, lead a data meeting, and write an action plan

@competencies
- Reviews the data of the own facility every month without being asked
- Detects and corrects differences between register, report and DHIS2
- Leads a one-hour data meeting that ends with an action, a name and a date
- Gives feedback to the people who collected the data

@module Your data, your decisions
Before you open DHIS2, you need to know what you are looking for: how many people live in your area, what your target is, and which few numbers matter.

@lesson The first user of your data is you | 25 | Data use culture; Decision making
obj:
- Name decisions that your team can take with its own data
- Describe the circle from the question to the action
- Choose one question for the next month

### Data that comes home
Data usually travels only in one direction: up. From the facility it goes to the district, from the district to the ministry. Reports go up, and requests come down. But most of the decisions that change the day of a patient are taken **in the facility**: when the vaccination session takes place, who visits which village, how many tests are ordered, who is on duty on Monday.

| Decision in the health centre | Number that helps |
|---|---|
| On which day do we go to Duma? | Penta 3 doses per outreach day |
| How many malaria tests do we order? | Tests used per month, highest month |
| Do we need a second midwife on Monday? | Antenatal visits per day of the week |
| Which families do we visit? | List of children without the third dose |
| Did the new opening hours help? | Visits before and after the change |

None of these questions needs permission from the capital.

### The circle of data use
Data use is not a report. It is a circle that turns every month: you **ask** a question, you **look** at a number, you **check** whether it is right, you ask **why**, you **act**, and you **look again**. If one step is missing, the circle does not turn. Many facilities look and never act. Others act and never look again.

::diagram cycle | The circle of data use in a health centre
Ask one question
Look at the number in DHIS2
Check it with the register
Ask why, with the team
Act, with a name and a date
Look again next month
::

### Small is right
Nobody can watch 60 indicators. A team that follows **one** question for three months learns more than a team that prints 60 charts. Good first questions are about something that annoys you anyway: children who do not come back, tests that run out, women who come only once.

::version This course uses the app names of DHIS2 2.43. In older versions the apps look a little different, and in your country they can have another name on the home page. The steps stay the same.

::steps Find your first question
1. Ask three colleagues: "What worries you most in your work at the moment?"
2. Write each answer as a question: "How many children miss the third dose?"
3. Cross out questions for which nobody collects data.
4. Cross out questions that you cannot influence.
5. Choose one of the remaining questions together.
6. Write down which number answers it, and where you find it.
7. Hang the question on the wall.
::

::example The question about Monday
In Kora the midwives complain about Mondays. The nurse in charge counts the antenatal visits per day of the week for two months: Monday 38, Tuesday 14, Wednesday 11, Thursday 12, Friday 9. She does not need a new midwife. She asks the community health workers to offer Wednesday and Thursday for return visits. After six weeks 24 women come on Monday, and nobody waits for more than an hour. The number had stood in the register all the time.
::

::exercise Question or complaint?
Turn these sentences into questions that a number can answer: (a) "We never have enough tests." (b) "The mothers from Mandi are not reliable." (c) "The new nurse works well."
::answer
(a) How many tests do we use per month, and how many do we receive? (b) What share of the children from Mandi who receive Penta 1 also receive Penta 3, compared with the other villages? (c) This is not a question for service data. Data from DHIS2 describes services and not the value of a person.
::

::check
? Who should use the data of a health centre first?
* The team of this health centre
- Only the ministry
- Only the data clerk
> The team can act on the next day.

? Which step is missing if a team looks at charts every month and nothing changes?
* The action, with a name and a date
- A second screen
- More indicators
> Looking alone does not vaccinate a child.
::

::summary
- Most decisions that patients feel are taken in the facility.
- Ask, look, check, ask why, act, look again: the circle turns every month.
- One question for three months is better than 60 charts.
- Data describes services and not the value of people.
::

::read who-toolkit, who-rhis, dhis2-use

@lesson How many people? Area, population and target | 40 | Catchment area; Denominators; Targets
obj:
- Describe the catchment area of a facility
- Calculate the number of expected births and children
- Set a monthly target, and explain why it is an estimate

### The area behind the numbers
The **catchment area** is the area whose people you are responsible for. It is written down in the district plan, village by village. Draw it on a map or on a large sheet: the villages, the distance, the river, the road that is closed in the rainy season, and the community health worker of each village. This map belongs on the wall next to your charts.

Not everybody keeps to the borders. People from other areas come to you, and some of yours go elsewhere. So your coverage is never exactly right. For the health centre next to the market it may be far above 100%, and for the small post behind the river far below. This is not a mistake of yours. You must know it when you read the number.

### From the population to the target
You need three numbers from the district office: the population of your area, the birth rate, and the infant mortality. For Kora: 12,400 people, 36 births per 1,000 people, 45 infant deaths per 1,000 births.

| Group | Calculation | Kora |
|---|---|---|
| Expected births | 12,400 × 36 ÷ 1,000 | 446 per year |
| Expected pregnancies | a little more than births; many countries use a fixed factor | ask the district |
| Surviving infants | 446 × (1 − 45 ÷ 1,000) | 426 per year |
| Children per month | 426 ÷ 12 | 35.5 |
| Target of 90% | 35.5 × 0.9 | **32 per month** |

Which group belongs to which service? **BCG, the first antenatal visit and deliveries** are compared with births or pregnancies. **Penta and measles** are compared with surviving infants, because the child must live long enough to receive them.

### An estimate stays an estimate
The last census may be twelve years old. A new settlement has 600 people whom nobody has counted. So compare the estimate with other sources: the list of the community health workers, the number of families in a mass campaign, the first doses of BCG. If the two are far apart, talk to the district. **Do not change the target on your own**, because then nobody can compare any more.

If the estimate is very uncertain, use a second way: compare **numbers** with the same month of last year, and look at the **drop-out**, which needs no population.

::steps Calculate the target of your facility
1. Get the population of your area, the birth rate and the infant mortality from the district office, with the year.
2. Multiply the population by the birth rate, and divide by 1,000.
3. Subtract the infant deaths. These are the surviving infants.
4. Divide by 12 for one month.
5. Multiply by the target of the programme, for example 0.9.
6. Compare the result with the list of the community health workers.
7. Write on the wall: "Our monthly target for Penta 3: 32 children. Source: census 2019, projected to 2026."
::

::lab dhis2-targets-sheet

::example 118 per cent
Kora Health Centre stands at a crossing with a large market. Its coverage with Penta 1 is 118%. The new nurse is proud. The old nurse looks at the addresses in the register: every fifth child comes from the area of Lako. Lako has only 69%. Together both areas have 94%. Now the two teams send each other a list every month, so that nobody looks for children who have been vaccinated long ago in the other place.
::

::exercise Calculate for Mandi
Mandi has 3,100 people. Birth rate: 36 per 1,000. Infant mortality: 45 per 1,000. (a) How many births are expected per year? (b) How many surviving infants? (c) What is the monthly target for 90%?
::answer
(a) 3,100 × 36 ÷ 1,000 = 111.6, about 112. (b) 111.6 × 0.955 = 106.6, about 107. (c) 106.6 ÷ 12 × 0.9 = 8.0, that is 8 children per month. With such small numbers look at several months together.
::

::check
? Which group do you use for the coverage with Penta 3?
* Surviving infants
- All inhabitants
- All children who came to the clinic
> Whoever does not come must be counted as well.

? Your coverage is 130%. What do you do first?
* Look at where the children come from, and how old the population estimate is
- Reduce the number of doses in DHIS2
- Raise the population yourself
> A coverage above 100% is usually a question of the denominator.
::

::summary
- The catchment area belongs on a map on the wall.
- Births = population × birth rate; surviving infants = births minus infant deaths.
- The target is an estimate; write its source next to it.
- With an uncertain population, use numbers of last year and the drop-out.
::

::read who-red, who-general, who-rhis

@lesson Eight numbers for a health centre | 40 | Core indicators; Interpretation
obj:
- Name core indicators for the most important services
- Say what each indicator shows and what it hides
- Choose the right partner for an indicator

### Few, and the right ones
WHO and many countries recommend a small set of **core indicators**. Your country decides which ones are in your DHIS2. The following eight fit nearly every health centre:

| Indicator | Part ÷ whole | What it tells you |
|---|---|---|
| **Outpatient visits per person and year** | New visits ÷ population | Do people use us? |
| **First antenatal visit before 12 weeks** | Early first visits ÷ all first visits | Do women come in time? |
| **ANC 1 to ANC 4 drop-out** | (ANC 1 − ANC 4) ÷ ANC 1 | Do they come back? |
| **Deliveries in the facility** | Deliveries ÷ expected births | Where do women give birth? |
| **Penta 3 coverage** | Penta 3 ÷ surviving infants | Whom do we protect? |
| **Penta 1 to Penta 3 drop-out** | (Penta 1 − Penta 3) ÷ Penta 1 | Whom do we lose? |
| **Malaria cases tested** | Tests ÷ suspected cases | Do we treat with proof? |
| **Days without a key medicine** | Days out of stock per month | Can we treat at all? |

A ninth number stands in front of all the others: **are our reports complete and on time?** Without it, nobody can trust the rest.

### Every indicator needs a partner
One number alone is easily misunderstood.

- Coverage needs the **drop-out**. Coverage shows whom you do not reach, and drop-out shows whom you lose.
- Malaria cases need the **number of tests**. More tests find more cases.
- Deliveries need the **referrals**. A woman who was referred in time is a success and not a loss.
- Visits need the **stock-outs**. If there is no medicine, people stop coming, and the health centre looks "healthier" than it is.

### What the numbers do not show
They do not show whether a mother was treated with respect. They do not show the people who went to the traditional healer. And they do not show quality: "four antenatal visits" says nothing about whether the blood pressure was measured. Ask the patients, and look yourself.

::diagram score | A score card for three health centres (invented data; the limits are examples)
cols: ANC 1 early | ANC 4 drop-out | Penta 3 | Penta drop-out | Cases tested | Days without ACT
Kora HC: 52% ! | 28% ! | 87% + | 7% + | 96% + | 0 +
Lako HC: 38% - | 41% - | 66% - | 5% + | 91% ! | 6 -
Mandi HP: 61% + | 19% + | 74% ! | 22% - | 98% + | 2 !
::

A score card shows many numbers at a glance. The sign in each field says: good, watch, act. Read it by **column** to see where a service is weak everywhere, and by **row** to see what one facility needs. Three red fields in one row do not mean "bad team". They mean "this place needs help".

::steps Choose the indicators for your wall
1. Ask the district for the list of the national core indicators.
2. Open the dashboard of your facility, and see which of them are already there.
3. Choose three to five that belong to your question.
4. For each one write: part, whole, target, where the numbers come from.
5. Add the partner: coverage and drop-out, cases and tests.
6. Write who looks at it, and when.
7. After three months, exchange those that never led to a decision.
::

::example Fewer visits, healthier people?
In July and August the outpatient visits in Lako fall by a third. The report says: "Situation improved." The pharmacist looks at the partner: in both months there was no malaria medicine for 16 days. The people knew it, and went to the shop. When the medicine arrives in September, the visits rise to a level higher than before, with more severe cases. A fall is not always good news.
::

::exercise Which partner?
Which second number would you want to see? (a) "Confirmed malaria cases have doubled." (b) "Penta 3 coverage is 91%." (c) "Deliveries in our facility fell by 20%."
::answer
(a) The number of tests, and the share of positive ones. (b) The drop-out, and the source of the population estimate. (c) The number of referrals, the deliveries in neighbouring facilities, and whether a midwife was on leave.
::

::check
? Many women come to a first visit, and few to the fourth. Which indicator shows this?
* The drop-out from ANC 1 to ANC 4
- The coverage with ANC 1
- The number of deliveries
> The drop-out compares those who began with those who continued.

? Why should you look at stock-outs together with outpatient visits?
* Without medicine people stay away, although they are ill
- Because both numbers are printed on the same page
- Stock-outs make visits longer
> A fall in visits can be a sign of a problem in supply.
::

::summary
- Three to five core indicators are enough for a wall.
- Coverage and drop-out, cases and tests, visits and stock: look at partners.
- Reports that are complete and on time come first.
- Numbers do not show respect and quality. Ask the patients.
::

::read who-integrated, who-mncah, who-general

@quiz
? Which sentence describes data use best?
* A team looks at a number, checks it, finds a cause, acts, and looks again
- A team sends its report on time
- A team prints all charts of the year
- A team asks the district for a training
> Sending on time is necessary, and it is only the beginning.

? An area has 8,000 people and a birth rate of 40 per 1,000. How many births are expected in a year?
# 320 | about 320 | 320 births
> 8,000 × 40 ÷ 1,000 = 320.

? Match the service with the group that belongs to it.
Penta 3 == Surviving infants
Deliveries in the facility == Expected births
First antenatal visit == Expected pregnancies
Outpatient visits per person == The whole population
> The right group decides whether a coverage makes sense.

? The drop-out from Penta 1 to Penta 3 has one great advantage compared with coverage. Which one?
* It does not need a population estimate
- It is always below 10%
- It shows the children who never came
- It is calculated only once a year
> Both numbers come from your own register.

? A health centre has 0 days without malaria tests, but only 60% of the suspected cases were tested. What does this tell you?
* Tests are there, so look at the way of working: who tests, when, and what happens at night
- The tests are broken
- The population is too small
- There is no malaria
> An indicator and its partner together point to the cause.

? A coverage of 118% proves that a health centre has worked especially well.
= false
> It often shows that people come from other areas, or that the estimate is too low.

@module See your data in DHIS2
Now you open the system: first a dashboard that somebody has prepared, then a chart that you make yourself.

@lesson Open and read the facility dashboard | 35 | Dashboards; Filters; Reading charts
obj:
- Open a dashboard and choose period and facility
- Read a dashboard in a fixed order
- Write a comment that helps colleagues

### Your first page
After you sign in, DHIS2 often opens with a **dashboard**: a page with charts, tables, maps and texts that somebody has prepared. At the top there is a list of dashboards. Click on the star of the one that you need most, and it stands at the front of the list.

Good dashboards for facilities use the setting **"User organisation unit"**. Then everybody sees the own facility without choosing anything. If you see the numbers of the whole district, choose a filter.

### Filters
With **Filter** (or "Add filter") you choose a period, for example "Last 12 months", or an organisation unit, for example Kora Health Centre. All the charts change together. The filter is only for you and only for now: nobody else sees it, and it is gone when you come back later. So you cannot break anything.

### Read in a fixed order
A dashboard with ten charts is confusing. Always read it in this order:

1. **Place and period:** whose data is it, and from when?
2. **Reporting rate:** are all reports there? If the last month is missing, do not talk about the last month.
3. **The largest change:** which line has moved most since last month and since last year?
4. **The target:** what is above, what is below?
5. **One question:** what do you want to know more about?

### Talk below the chart
In the menu of each chart (the three points) you find **Show interpretations and details**. There you can write a comment: "August is low because two outreach days were cancelled." With `@` and the user name you call a colleague. The comment stays with the chart. In a year, somebody who wonders about August will find the answer.

You can also open an item as a table or a map, and make a dashboard **available offline**, so that you can show it in a meeting without a network. When you sign out, the offline copy is deleted.

::version On a phone the dashboard is shown in one column, for reading only. To filter, build or share a dashboard you need a larger screen.

::video v-d-dash

::steps Read your dashboard in five minutes
1. Sign in, and choose the dashboard of your facility.
2. Look at the title and the names on the charts: is it really your facility?
3. Look at the reporting rate for the last three months.
4. Go through the charts, and look only for the largest change.
5. Read the exact numbers: move the mouse over the point, or open the chart as a table.
6. Compare with the same month of last year.
7. Write one sentence below the chart: what you see, without guessing the reason.
8. Take one question to the register or to the team.
::

::sim d-dash

::example The wrong Kora
The new clerk of Kora Health Centre is shocked: "We had only four deliveries in September!" The midwife remembers at least twenty. They look at the filter: it says "Kora HP", a small health post in another district with the same first name. After the right choice there are 23. Since then the team has read the name of the facility aloud before it looks at a number.
::

::exercise What do you look at first?
Your dashboard shows that all the lines fall in the last month: visits, tests, deliveries, vaccines. What is your first guess, and how do you check it?
::answer
If everything falls at once, the report is probably missing or was entered only in part. Look at the reporting rate of this month, and open the data set in the Data Entry app. If the values are there, the analytics tables may not have been updated yet, which often happens during the night.
::

::check
? You set the filter "Last 12 months" on a shared dashboard. What do your colleagues see?
* The same as before; the filter is only for you
- Also the last 12 months
- An error message
> Filters are not saved.

? What do you read first on a dashboard?
* The place and the period, then the reporting rate
- The most colourful chart
- The last line at the bottom right
> First know whose data it is and whether it is complete.
::

::summary
- A star puts your most important dashboard at the front.
- Place, period, reporting rate, largest change, target: always in this order.
- Filters are personal and temporary.
- Comments below the chart keep the knowledge in the team.
::

::read dhis2-dash, dhis2-use, dhis2-online

@lesson Make your own chart in Data Visualizer | 45 | Data Visualizer; Charts; Sharing
obj:
- Translate a question into data, period and place
- Make a line chart with a target line
- Save, name and share a chart

### Three choices and one picture
Data Visualizer makes charts and tables. Every chart consists of three choices:

- **Data:** what? For example Penta 1 and Penta 3 doses given
- **Period:** when? For example the last 12 months
- **Organisation unit:** where? For example your facility

They stand on the left side. In the middle you see the picture, and above it the **layout**: "Series" are the lines or colours, "Category" stands at the bottom, and "Filter" is valid for the whole chart. For a development over time put Data in Series, Period in Category, and Organisation unit in Filter.

### Step by step
**Type.** At the top left choose the type of chart. **Line** for a development, **Column** or **Bar** for a comparison, **Pivot table** for exact numbers, **Single value** for one large number.

**Data.** Click on "Data". Choose the kind: indicators, data elements, or reporting rates. Write a part of the name in the search field, and move the items to the right side with a double-click. Read the full name. "Penta 1 doses given" and "Penta 1 coverage" are two different things.

**Period.** Choose a **relative period** such as "Last 12 months". The chart then moves on by itself every month. A fixed period such as "January 2026" stays for ever.

**Organisation unit.** Choose "User organisation unit" for your own facility, or click on it in the tree.

Then click on **Update**. Nothing happens before this click.

### The target line
Under **Options › Data** switch on "Target line", and enter a value and a title: 32 and "Monthly target". The same page has a "Trend line" and "Cumulative values". Under **Options › Style** you give the chart a title.

### Save and share
**File › Save.** Give a name that others understand: "Penta 1 and 3, Kora HC, last 12 months". Add a description with the question. Then **File › Share**: choose a user group, and "Can view". Only people who have to change the chart need "Can edit and view". Under **File › Get link** you copy the address of the chart for an email.

With **Download** you save a picture or a PDF for a report, or the numbers for a spreadsheet.

::video v-d-visual

::steps Build a chart for your question
1. Write the question on paper: "Do our children come back for Penta 3?"
2. Open **Data Visualizer** and choose the type **Line**.
3. Data: choose "Penta 1 doses given" and "Penta 3 doses given".
4. Period: choose "Last 12 months".
5. Organisation unit: choose "User organisation unit".
6. Click on **Update**.
7. Options › Data: switch on the target line with your monthly target.
8. File › Save, with a clear name and a description.
9. File › Share with the group of your facility.
10. Write what you see below the chart, as an interpretation.
::

::lab dhis2-visualizer-sim

::example A picture that finds the day
The vaccinator of Kora makes two charts: doses per month, and the same for the last year. In May both lines have a hole. She asks the pharmacist: in May the district stops its deliveries for two weeks for the stock count, every year. Next year she orders in April for six weeks. Without the second year, she would have believed that it was chance.
::

::exercise Which choices?
Say data, period, place, type and layout for: "How many antenatal first visits did the four health posts of our area have last month?"
::answer
Data: ANC first visits. Period: Last month. Organisation unit: the four health posts. Type: bar chart, because you compare places. Layout: data in Series, organisation unit in Category, period in Filter. Sort by size in the options.
::

::check
? Why is "Last 12 months" better than "January to December 2026" for a chart on the dashboard?
* It moves on by itself every month
- It has more colours
- It loads the whole country
> A fixed period is right for an annual report.

? You have chosen data, period and place, and nothing happens. What is missing?
* The click on "Update"
- A new account
- The colour of the line
> DHIS2 calculates only after "Update".
::

::summary
- Question first, then data, period, place, and only then the type.
- Relative periods keep a chart fresh.
- The target line stands under Options › Data.
- Save with a clear name, share with a group, write an interpretation.
::

::read dhis2-dv, dhis2-use, dhis2-viz

@lesson The cumulative monitoring chart | 35 | Monitoring chart; Cumulative data; Wall charts
obj:
- Add up values month by month
- Read the distance between two lines
- Keep the chart on paper and in DHIS2

### Why add up?
In a single month 28 instead of 32 children looks harmless. But four children are missing, and in the next month perhaps three more. On a **cumulative** chart you add up all doses since January. The missing children do not disappear from it: the line lies below the target line, and the gap grows until somebody finds the children.

Immunization teams in many countries have kept such a chart on the wall for decades. It works with a pencil, and it works for antenatal care as well.

::diagram line | Doses since January at Kora Health Centre, with the target line (invented data)
x: Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec
Penta 1: 35 | 71 | 104 | 138 | 175 | 211 | - | - | - | - | - | -
Penta 3: 30 | 63 | 91 | 118 | 152 | 183 | - | - | - | - | - | -
line Target: 32 | 64 | 96 | 128 | 160 | 192 | 224 | 256 | 288 | 320 | 352 | 384
unit: children since January
::

### Read three things
1. **Penta 1 and the target line:** the upper line lies above the target. So the access is good, and most children are reached at least once.
2. **Penta 3 and the target line:** 183 instead of 192. Nine children are missing to reach the target in June.
3. **The distance between Penta 1 and Penta 3:** 211 − 183 = 28. These children have begun and not finished. A part of them is simply not old enough yet for the third dose. If the distance **grows from month to month**, children are being lost.

Notice the last point. In June, children who received Penta 1 in May cannot have Penta 3 yet. So the distance is never zero. What counts is whether it grows faster than the number of children who are still waiting.

### On paper
Take a large sheet. At the bottom write the twelve months, and at the side the number of children, up to the target of the whole year. Draw the target line from zero to the target in December. Every month add the new doses to the sum, and draw the next point: one colour for Penta 1, another one for Penta 3. Below the chart write three lines: doses this month, sum, drop-out in per cent.

### In DHIS2
Make a line chart as in the last lesson, choose the period **"Months this year"**, and switch on **Options › Data › Cumulative values**. The target line in DHIS2 is horizontal: enter the target of the whole year, for example 384. The cumulative line should touch it in December. If your district stores the monthly targets as data, choose the target as a third line; then it climbs like on the paper.

::steps Draw the wall chart for this year
1. Write the target of the year and of the month on the sheet: 384 and 32.
2. Draw the axes and the target line.
3. Look up the doses since January in the register or in DHIS2.
4. Add up month by month, and write the sums in the table below.
5. Draw both lines.
6. Calculate the drop-out from the sums: (211 − 183) ÷ 211 = 13%.
7. Sign with the date, and add the point for the next month on the first working day after the report.
::

::example Forty centimetres of paper
Halima, the community health worker, comes to the health centre once a month. She sees the wall chart and asks what the gap between the lines means. "These are 28 children", says the nurse. "Eleven of them live in your villages." Together they go through the register, and Halima writes the eleven children into her work list. Four weeks later the gap is 19. The sheet of paper cost less than a coffee.
::

::exercise Calculate and read
Mandi Health Post, January to April. Penta 1: 9, 8, 10, 9. Penta 3: 7, 5, 6, 4. Monthly target: 8. (a) Calculate the sums. (b) How far is Penta 3 from the target in April? (c) How large is the distance between the lines in each month? What does it say?
::answer
(a) Penta 1: 9, 17, 27, 36. Penta 3: 7, 12, 18, 22. (b) Target 32, reached 22: ten children are missing. (c) 2, 5, 9, 14. The distance grows every month. Children begin and do not come back, so somebody must find out why.
::

::check
? What does a growing distance between Penta 1 and Penta 3 mean?
* More and more children begin and do not finish
- The target is too low
- The vaccine is working better
> The distance is the drop-out as a picture.

? Which option in Data Visualizer adds up the months?
* Cumulative values
- Trend line
- Skip rounding
> You find it under Options › Data.
::

::summary
- Adding up makes missing children visible.
- Read: Penta 1 against the target, Penta 3 against the target, the distance between them.
- A distance that grows is a warning.
- Pencil and paper on the wall are as good as DHIS2, if somebody looks at it.
::

::read who-red, dhis2-dv, who-programmes

@quiz
? You want to show whether the antenatal visits rose during the year. Which choices are right?
* Type line, data in Series, months in Category, your facility in Filter
- Type pie, months in Series
- Type single value, twelve facilities
- Type map, one month
> Time belongs at the bottom, and the facility is the same for the whole chart.

? What does "User organisation unit" do in a chart?
* Everybody sees the data of the own facility
- Only the author sees data
- It shows all users of the system
- It locks the chart
> One chart then serves all facilities.

? Cumulative Penta 3 stands at 100 in April, and the monthly target is 30. How many children are missing to the target?
# 20 | 20 children | twenty
> 4 × 30 = 120, and 120 − 100 = 20.

? Match the part of Data Visualizer with its purpose.
Data == What is shown
Period == When
Organisation unit == Where
Options == Target line, title, cumulative values
> These four choices make every chart.

? A comment below a chart says: "August is low because of two cancelled outreach days." Why is this useful?
* A colleague who looks at the chart next year understands the hole
- It raises the coverage
- DHIS2 corrects the number by itself
- The comment replaces the report
> The knowledge stays when people move to another post.

? Which two people or groups should get "Can edit and view" for a chart of the facility?
* The nurse who looks after the chart
* The deputy who replaces her
- All 300 users of the district
- Everybody with the link
> Few people change, many people view.

@module Can I trust this number?
A wrong number leads to a wrong action. Two checks protect you: the comparison with the register, and the comparison with the past.

@lesson DHIS2 against the register | 35 | Data verification; Verification factor; Transcription errors
obj:
- Count a number again and calculate the verification factor
- Find the place where the mistake was made
- Correct it on all levels

### Three places, one number
A number exists in three places: in the **register**, in the **monthly report**, and in **DHIS2**. It should be the same everywhere. If not, the comparison tells you where it went wrong:

| Register | Report | DHIS2 | Where is the mistake? |
|---|---|---|---|
| 41 | 41 | 41 | Nowhere |
| 96 | 96 | 69 | Typing into DHIS2 (digits exchanged) |
| 38 | 43 | 43 | Counting or adding up in the register |
| 22 | 22 | (empty) | Not entered, or saved in another month |

### The verification factor
**Verification factor = number in the register (counted again) ÷ number in DHIS2.**

A factor of 1.00 means that they agree. 0.88 means that DHIS2 shows more than the register proves (**over-reporting**). 1.39 means that DHIS2 shows less (**under-reporting**). There is no limit that is right for everybody. Many programmes look more closely if the difference is above 5% or 10%. With small numbers one single event already makes 10%, so look at the number of events as well.

### Count in the right way
Counting again sounds simple. Take care of three things: the **same definition** as the report ("new cases" or "all visits"?), the **same period** (from the first to the last day of the month), and **all sources**. Outreach registers, the maternity ward and the community health workers are easily forgotten.

Do not count alone. One person counts, and the other one makes the strokes. And do not look at the number in the report before you have finished, because your eyes find what they expect.

### Correct everywhere
If the register is right and DHIS2 is wrong, correct DHIS2 and write a comment. If the report is wrong, correct the report **and** DHIS2. If the month is already locked or approved, ask the district to open it. And if the mistake comes back every month, change the way of working, for example with a second person who reads the numbers aloud.

::steps Verify three numbers in 30 minutes
1. Choose three numbers of the last month: one that is important, one that has changed, and one by chance.
2. Write down the definition of each.
3. Count them again in pairs in all the registers that belong to them.
4. Look at the paper report and write its number next to it.
5. Open the data set in DHIS2 and write that number next to it.
6. Divide: register ÷ DHIS2.
7. Correct what is wrong, with a comment.
8. Write the date and the result in the notebook for data quality.
::

::lab dhis2-verification-sheet

::example The missing maternity
For four months DHIS2 shows eight deliveries a month in Tamba Health Centre, and before that there were twenty. The district wants to move a midwife to another place. The nurse in charge verifies: the main register has eight, and the register in the new delivery room has thirteen more. Since the building was opened, nobody had counted the second register. The correction takes a morning. The midwife stays.
::

::exercise Calculate and judge
Outpatient visits: register 455, DHIS2 437. HIV tests: register 12, DHIS2 14. (a) Calculate both factors. (b) Which difference would you follow up first, and why?
::answer
(a) 455 ÷ 437 = 1.04. 12 ÷ 14 = 0.86. (b) The HIV tests: only two events, but every test belongs to a person, and two tests without an entry can mean two results that nobody told. The 18 visits are 4%, and you look for them later, for example a day that was forgotten.
::

::check
? The verification factor is 1.25. What does this mean?
* DHIS2 shows fewer events than the register
- DHIS2 shows more events than the register
- Everything agrees
> 1.25 = register ÷ DHIS2, so the register has more.

? Register and report say 96, and DHIS2 says 69. Where do you correct?
* In DHIS2, with a comment
- In the register
- In all three, to 82
> The mistake happened while typing.
::

::summary
- Compare register, report and DHIS2, and you see where the mistake was made.
- Verification factor = register ÷ DHIS2.
- Same definition, same period, all sources, two people.
- Correct on all levels, and change the way of working if it happens again.
::

::read who-dqa-1, who-dqa, dhis2-use

@lesson Normal, or a signal? | 35 | Variation; Trends; Run chart
obj:
- Explain why numbers change without a reason
- Recognise a signal with three simple rules
- React with the right speed

### Numbers breathe
Throw a coin ten times: sometimes you get four heads, sometimes seven. Nobody asks for the reason. Numbers in a health centre behave in a similar way. 22 deliveries, then 25, then 19: this is **normal variation**. If the team looks for a guilty person after every fall and celebrates after every rise, it becomes tired, and nobody believes in the numbers any more.

On the other hand a real change must not be overlooked. How do you tell the two apart?

### Draw a line through the middle
Take at least ten, better twelve months. Put the values in order, and find the **middle value** (median). Draw it as a line into the chart. Half of the points should lie above it, and half below, in a colourful mixture.

::diagram line | Deliveries per month with the middle value: six points in a row below the line (invented data)
x: Nov | Dec | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct
Deliveries: 22 | 25 | 19 | 24 | 21 | 26 | 17 | 16 | 18 | 15 | 17 | 14
line Middle value: 18.5
unit: deliveries
::

### Three rules
Teams for quality improvement all over the world use rules like these:

1. **One point far away** from all the others: ask at once. It can be a typing mistake, or an event.
2. **Six or more points in a row on one side** of the line: something has changed for a longer time.
3. **Five or more points in a row that always rise or always fall:** a trend.

In the example the months from May to October all lie below the line. No single month was alarming. Together they are a signal: since May, fewer women have given birth in the health centre. What happened in May?

### Do not forget the season
Malaria rises with the rain in every year. So compare with the **same month of last year** as well. If October is always high, a high October is normal, and an October that is twice as high as usual is a signal.

### Right speed
| What you see | How fast |
|---|---|
| A disease that must be reported (for example cholera, measles, unexplained deaths) | **Today**, already with the first case. No chart is needed |
| One value far away | This week: check the number, then ask |
| Six points on one side, or a trend | In the next data meeting: look for the cause |
| Up and down around the line | Nothing. Go on with your work |

::steps Check your chart for signals
1. Make a line chart with the last 12 months.
2. Write the values in order, and find the middle one.
3. Draw it as a line (Options › Data › Base line or Target line, or a pencil on the print-out).
4. Look for a point far away. Check it with the register.
5. Count the points in a row on one side: six or more?
6. Look for five points that always go in one direction.
7. Compare with the same months of last year.
8. Decide: act today, ask this week, discuss in the meeting, or let it be.
::

::example What happened in May?
The team of Kora looks at the chart of the deliveries. Six months below the line. The midwife remembers: in May the taxi drivers raised the price at night. Women in labour stay at home or go to the traditional birth attendant. The team talks with the drivers and the village committee: the committee pays the difference at night. In December there are 23 deliveries, and in January 25.
::

::exercise Signal or not?
Middle value 40. Look at the last six months: (a) 38, 43, 39, 44, 41, 37. (b) 41, 42, 44, 45, 47, 49. (c) 39, 42, 38, 91, 41, 40. (d) What do you do in each case?
::answer
(a) Normal variation around the line: nothing. (b) A signal: always rising, and all six above the line. Look for the reason; it may be a good one, for example a new service. (c) The value 91 is far away: check the register this week. If it is true, something special happened. (d) See above; only (c) needs a quick look.
::

::check
? Deliveries went from 22 to 19. What is the best reaction?
* None, as long as the values go up and down around the middle value
- An urgent meeting with all midwives
- A letter to the district
> Small changes from month to month are normal.

? One case of suspected cholera is entered in the register. When do you act?
* Today
- After six points in a row
- In the next data meeting
> For diseases with an outbreak risk, one case is a signal.
::

::summary
- Numbers go up and down without a reason. This is normal.
- One point far away, six in a row on one side, five in one direction: these are signals.
- Compare with the same month of last year.
- Notifiable diseases: act with the first case.
::

::read who-general, cdc-surv, dhis2-dv

@quiz
? Register 60, report 60, DHIS2 6. What is the most likely mistake?
* A zero was forgotten while typing
- The register was counted wrongly
- The definition has changed
- The month had only six days
> Register and report agree, so the mistake happened in the last step.

? Why do two people count, and why do they not look at the report first?
* People easily find the number that they expect
- The law requires it
- It is faster to argue in pairs
- The report is secret
> An honest second count must not know the first one.

? Match the pattern with the reaction.
Up and down around the middle value == Go on with your work
One value ten times higher than usual == Check it with the register this week
Six months in a row below the middle value == Look for the cause in the next meeting
One suspected case of cholera == Report it today
> The reaction should fit the signal.

? Which three points are important when you count again?
* The same definition as in the report
* The same period
* All registers, also outreach and maternity
- The same pen
- The same person who counted the first time
> Forgotten registers are one of the most frequent reasons for a difference.

? A verification factor below 1 means that DHIS2 shows more events than the register can prove.
= true
> Register ÷ DHIS2 is below 1 if DHIS2 has the larger number.

@module From the chart to the action
The most important part of the circle happens without a computer: people talk to each other, and decide something.

@lesson Find the cause: five times why, and the bottleneck | 40 | Root cause analysis; Bottleneck analysis
obj:
- Ask "why" until you reach a cause that you can change
- Find the step at which most people are lost
- Choose between several causes

### A number is not a cause
"Coverage is low because few children come" says the same thing twice. A cause is something that you can **change**. To find it, ask **"Why?"** several times, about five times, and let the people answer who were there.

> Penta 3 fell in August. **Why?** There was no outreach in Duma and Mandi. **Why?** The motorbike had no fuel. **Why?** The money came on the 24th. **Why?** We sent the request only on the 4th. **Why?** Nobody is responsible for it.

Stop when you have found something that you can change yourselves. "The world is unfair" is one why too many.

Ask about **things and steps** and not about people. "Why did the request leave late?" leads to a rule. "Why did you forget it?" leads to silence.

### Where is the bottle narrow?
A service consists of steps that depend on each other. If one step is narrow, the others do not help. Look at the steps in order, and give each one a percentage:

::diagram bar | Antenatal care in the area of Lako: where do most women get lost? (invented data)
x: Medicine and tests in stock | Midwife present | Village within one hour | Came to a first visit | Came to a fourth visit | All tests done at the visits
Share of pregnant women: 95 | 90 | 72 | 68 | 41 | 36
horizontal: yes
percent: yes
max: 100
highlight: Came to a fourth visit
::

The largest step down lies between the first and the fourth visit: from 68 to 41, that is 27 points. **This is the bottleneck.** More medicine would not change anything here. The question is why women do not come back.

| Narrow step | Typical causes | Typical actions |
|---|---|---|
| Supplies | Late orders, wrong quantities | Fixed order day, minimum stock |
| Staff | Leave without replacement, one person alone | Leave roster, division of tasks |
| Access | Distance, river, costs | Outreach, transport fund |
| First visit | People do not know, do not trust, or are afraid | Home visits, health talks, women's groups |
| Coming back | Waiting time, tone of voice, wrong day, no reminder | Appointments, reminders, other days |
| Quality | Broken device, no checklist | Repair, checklist, training on the job |

### Too many causes?
Write each cause on a card. Ask two questions for each: **How many people does it concern?** and **Can we change it ourselves within three months?** Begin with the causes that have twice "much" and "yes". Give the others to the district, with your numbers.

### Ask the people concerned
Your team believes that mothers do not come because of the distance. Ask five mothers who did not come back. Often the answer is different: "The nurse shouted at me because I had lost the card."

::steps A cause analysis in 20 minutes
1. Write the problem with its number on the top of a large sheet.
2. Name the steps of the service, and write the percentage next to each if you know it.
3. Mark the largest step down.
4. Ask "why" for this step, and write the answers one below the other.
5. Stop at a cause that you can change.
6. Do you have several? Sort them: how many people, can we change it?
7. Choose one, at most two.
8. Decide whom you will ask before the next meeting, to be sure.
::

::example The card
In Mandi 22% of the children do not come back for the third dose. The team believes in "too far". Halima asks seven mothers. Four of them say the same: they had lost the vaccination card and were afraid of being scolded, and one had once been sent home because of it. The distance was never mentioned. The team prints a stamp: "Card lost? Come anyway, we help you." It hangs at the door, and the health workers say it at every visit. After two months the drop-out is 12%.
::

::exercise Continue the chain
"Too few malaria tests were done in October." Ask why at least three times, with invented but realistic answers. Where do you stop?
::answer
One example: Why? In the evening and at night nobody was tested. Why? Only the laboratory worker tests, and he goes home at four. Why? The nurses have never learned the rapid test. Here you can stop: the laboratory worker can show it to the nurses in two hours, and the district can confirm the training.
::

::check
? Which of these is a cause that a health centre can change itself?
* The request for fuel is sent too late
- The country has few roads
- The rainy season
> For the others you can only prepare.

? In a service, 90% have a midwife, 85% come once, 45% come four times. Where is the bottleneck?
* Between the first and the fourth visit
- With the midwives
- There is none
> There the fall is largest, by 40 points.
::

::summary
- Ask "why" about five times, about things and steps, not about people.
- Look for the largest step down: this is the bottleneck.
- Choose one cause that concerns many people and that you can change.
- Ask the people who did not come back.
::

::read who-red, who-rhis, who-mncah

@lesson Lead the monthly data meeting | 40 | Data review; Facilitation; Team decisions
obj:
- Prepare a one-hour meeting with one question
- Lead the conversation without blame
- End with a decision that is written down

### One hour, always the same
A data meeting needs no hall and no projector. It needs a fixed date, for example the first Wednesday after the report, 14:00 to 15:00. **Everybody** who works with the subject takes part: the midwife, the vaccinator, the pharmacist, the clerk, one community health worker, sometimes a person from the village committee.

| Minutes | What | Who |
|---|---|---|
| 0–10 | Actions of last month: done or not? What was the effect? | Everybody |
| 10–20 | Reports complete? One or two charts. What do we see? | Clerk |
| 20–30 | Is the number right? Is it a signal? | Clerk and the person of the service |
| 30–45 | Why? Find the cause | Everybody |
| 45–55 | What do we do? Who, by when? | Nurse in charge |
| 55–60 | Read the decisions aloud, next date, thanks | Nurse in charge |

### Prepare in 30 minutes
Choose **one** question. Print or open **one or two** charts. Verify the most important number before the meeting, because an argument about a wrong number costs the whole hour. Ask the person whose service it is **before** the meeting, so that nobody is surprised in front of the others.

### Lead with questions
- "What do you see?" and not "As you can see …"
- "What was different in August?" and not "Who was responsible?"
- "What would you need?" and not "You must …"
- Then wait. Count slowly to ten. Someone will speak.

Pay attention to the quiet people. The cleaner knows when the women leave because the waiting is too long. The community health worker knows which road is closed.

### Rules for a safe conversation
Numbers are used to improve services and not to punish. Say this at the beginning, and keep your word. No names of patients. No ranking of colleagues. Whoever reports a mistake gets a thank you.

::video y-datause

::steps Your next data meeting
1. Write the date in the calendar of everybody, for the whole year.
2. Three days before: choose the question and the chart.
3. Two days before: verify the number, and talk with the person of the service.
4. Hang the chart up, large enough for all.
5. Begin with the actions of last month.
6. Ask: What do we see? Is it right? Why? What do we do?
7. Write the decision in the table: what, who, by when.
8. Finish after 60 minutes. The next date is already fixed.
::

::lab dhis2-facility-meeting

::example The first meeting was terrible
In the first meeting in Lako the nurse in charge talked for 50 minutes, and the others listened. There were eleven charts and no decision. For the second one she asked a colleague to stop the time, and she was allowed to speak for only ten minutes in all. The pharmacist spoke for the first time: "I have known since May that the ACT order is always too late." It took four minutes to change the order day. The stock-outs ended in the same quarter.
::

::exercise What would you say?
Find a better sentence: (a) "Who forgot the report?" (b) "Our drop-out is 22%. That is bad." (c) A colleague says: "The computer is wrong." (d) At the end: "So, let us all make an effort."
::answer
(a) "The report came on the ninth. What held us up?" (b) "Of 100 children who begin, 22 do not come back. Where do we lose them?" (c) "Good that you say it. Let us look into the register together." (d) "Paul calls the seven families by Friday. Who writes it down?"
::

::check
? How many questions belong in a one-hour data meeting?
* One, at most two
- All the indicators of the report
- None, it should develop freely
> With one question there is time for the cause and for a decision.

? What is the first item on the agenda?
* The actions of last month
- The new charts
- The list of people who are absent
> Then everybody knows that decisions count.
::

::summary
- One hour, a fixed date, everybody around the table.
- One question, one or two charts, a verified number.
- Ask and wait, about things and not about guilt.
- Begin with old actions and end with new ones: what, who, by when.
::

::read who-rhis, dhis2-academy, who-toolkit

@lesson Action plan and feedback | 35 | Action planning; Follow-up; Feedback
obj:
- Write an action that somebody can carry out tomorrow
- Try a change on a small scale and measure it
- Give the result back to those who collected the data

### An action has five parts
"Improve the coverage" is a wish. An action answers: **What** exactly? **Who** does it? **By when?** **With what?** **How do we see that it has worked?**

| Wish | Action |
|---|---|
| More children for Penta 3 | Halima and Paul call the 18 families and invite them for 12 September. By 9 September. Telephone credit from the petty cash. We count who comes |
| Better supply | Mr Bako sends the order on the 20th of each month, from September on. The nurse in charge signs on the 21st. We count the days without ACT |
| Shorter waiting times | From Monday on, return visits only on Wednesday and Thursday. The midwives tell every woman. We measure ten waiting times on 1 October |

Every plan needs two kinds of actions: one **for the people who have been missed**, and one **so that it does not happen again**.

### Try it small
You do not know whether an idea works before you have tried it. So begin small: one village, one midwife, two weeks. **Plan** it, **do** it, **look** at what happened, and **decide**: keep it, change it, or drop it. An idea that does not work after two weeks has cost two weeks. An idea that is ordered for the whole district and does not work has cost a year.

### Feedback
Community health workers, clerks and volunteers write down numbers every day, and often they never hear what happened with them. After some months they write carelessly, because "nobody reads it anyway". Feedback is the cheapest way to better data:

- **To those who collect:** "Because of your list we found 17 children."
- **To the village:** a sheet at the meeting place with one chart and one sentence.
- **To the district:** a comment below the chart in DHIS2: what we found, what we do, what we need from you.

Praise first, then the question, then the request. Never read names of patients aloud, and do not compare people in public.

### If you cannot solve it alone
Some causes lie higher: no vaccine in the country, no midwife in the plan. Then your action is to **pass it on with numbers**: "In August we had 16 days without ACT. 41 patients with confirmed malaria got no medicine from us. We ask for 200 treatments and a delivery before the 5th of each month." A sentence with numbers is read. A complaint without numbers is put aside.

::steps Write the plan and follow it
1. Write the number, the place and the time on the first line.
2. Write the cause in one sentence.
3. Write one action for the people of today, and one for the future.
4. Add who, by when, with what.
5. Write how and when you will look at the number again.
6. Hang the plan next to the chart.
7. Tell the people who collected the data, and the district.
8. Begin the next meeting with this plan.
::

::lab dhis2-action-plan

::example Four sentences in Duma
At the meeting of the volunteers in Duma, Amina Ba holds up a sheet: "In August 31 children received the third dose, usually it is 48. You wrote down who was missing. With your list Halima found 18 children, and 17 of them came. Thank you." Then she asks: "What would help you, so that the list is easier?" An old volunteer says: "A pen that works in the rain." It costs almost nothing. In the next month all six villages hand in their lists.
::

::exercise Repair the plan
"Problem: ANC low. Action: awareness raising. Responsible: all. Time: continuously." Write a better version with invented facts.
::answer
For example: "In July 41% of the women of Lako came to the fourth visit; in the district it is 58%. Cause: they wait for four hours, always on Mondays. Action today: the midwife calls the 14 women who missed their July appointment, by 10 August. Action for the future: from 15 August return visits have an appointment on Wednesday or Thursday; responsible: midwife Mariama. We measure ten waiting times on 15 September, and look at ANC 4 on 7 October."
::

::check
? Which of these is an action?
* Paul calls the seven families by Friday, and we count who comes
- We need more motivation
- The coverage must rise
> What, who, by when, and how we see it.

? Why should an idea first be tried in one village?
* If it does not work, little is lost, and you have learned something
- Because the other villages do not want it
- So that nobody notices it
> Try, look, decide.
::

::summary
- What, who, by when, with what, and how we see it: five parts.
- One action for the people of today, one for the future.
- Try it small, look, and decide.
- Feedback to those who collect the data is the cheapest way to better data.
::

::read who-rhis, who-red, dhis2-academy

@quiz
? Which question helps to find a cause?
* "What was different in the week when nobody came?"
- "Who is to blame?"
- "Why are you always late?"
- "Do you agree that it is bad?"
> Open questions about facts bring information.

? In stock 95%, staff 88%, first visit 85%, third visit 82%, quality of the visit 40%. Which action fits?
* A checklist and training on the job, so that every visit contains all the steps
- Buying more medicine
- An information campaign
- A second building
> The largest fall is in the quality: people come and do not get everything.

? Match the part of an action with an example.
What == Call the seven families
Who == Paul
By when == Friday, 9 October
How we see it == Number of children who come on 12 October
> If one of the parts is missing, it remains a wish.

? The data meeting always lasts three hours, and at the end nobody remembers a decision. Which two changes help most?
* One question instead of all indicators
* Read the decisions aloud and write them on the wall
- Invite more people
- Show more charts
> Less content, more decision.

? A volunteer asks: "What do you do with my numbers?" What is the best answer?
* You show her a decision that was taken because of her data
- "They go to the ministry."
- "This is not your task."
- "We store them."
> People who see the use write more carefully.

? You cannot solve a stock-out yourselves. What is the best action?
* Report it with numbers: days, patients concerned, quantity needed, date
- Wait until it is over
- Remove the indicator from the wall
- Write "no medicine" without details
> Numbers turn a complaint into a request that can be answered.

@exam
? The team of a health post with 5 deliveries a month sees "−40% deliveries" on the dashboard: from 5 to 3. What is the best interpretation?
* With such small numbers this can be chance; look at a longer period
- The midwife must be replaced
- The health post should be closed
- DHIS2 has a fault
> Two events more or less change the percentage very much.

? Your area has 6,000 people, a birth rate of 40 per 1,000, and infant mortality of 50 per 1,000. What is the number of surviving infants per year?
* 228
- 240
- 300
- 190
> 6,000 × 40 ÷ 1,000 = 240 births, and 240 × 0.95 = 228.

? On a cumulative chart the line for Penta 3 runs flat between July and August. What does this mean?
* In August almost no child received Penta 3
- The target was reached
- The coverage has fallen below zero
- All children are vaccinated
> The line can rise or stay flat, and it never falls.

? A nurse in charge finds the value 480 for malaria in the dashboard; normally it is about 48. The register says 48. What does she do?
* Correct DHIS2 to 48, write a comment, and look for a way to prevent it
- Write an outbreak report
- Change the register to 480
- Leave it, because the year is not over
> First check, then act. The register is the source.

? What do you call a value in the middle of all values, with half of them above and half below?
# median | the median | middle value
> It is less disturbed by extreme values than the average.

? Which three steps come before "Why?" in the monthly circle?
* Ask one question
* Look at the number
* Check whether it is right
- Punish the responsible person
- Order new equipment
> A cause for a wrong number does not exist.

? The dashboard shows that 40% of the women come to the first visit before 12 weeks. Which partner number helps you to decide what to do?
* The share by village, to see where women come late
- The number of beds
- The size of the building
- The number of malaria tests
> If one village stands out, you know whom to talk with.

? You want to show a chart in a village without a network. What can you do in DHIS2 before you leave?
* Make the dashboard available offline, or download the chart as a picture or PDF
- Give your password to the village chief
- Nothing is possible
- Copy the whole database to the phone
> Remember that the offline copy is deleted when you sign out.

@assignment One question, one month | 100 | 6
Go once round the circle of data use with a real question from your facility, or with Kora Health Centre in the training system. Ask your supervisor for permission if you use real totals. **No names of patients, no photos of registers.**

Submit a document of two to four pages with:

1. **Question and target.** The question of your team, the indicator with part and whole, and the calculation of the target with its source.
2. **Chart.** A chart from DHIS2 (or drawn by hand) with a message as its title, at least six months, and the target or the middle value.
3. **Verification.** One number, counted again in the register, compared with the report and DHIS2, with the verification factor.
4. **Cause.** Your chain of "why", the bottleneck, and one sentence on what a patient or volunteer said about it.
5. **Meeting and action plan.** Who took part, what you decided, and the plan from the practice lab with names of functions and dates.
6. **Feedback.** The words with which you gave the result back to those who collected the data.

@rubric
- Question, indicator and target | 15 | Clear question, right part and whole, correct calculation with a source
- Chart | 20 | Right type, message as title, target or middle value, correct reading
- Verification | 15 | Counted again, factor calculated, difference explained
- Cause analysis | 20 | At least three times "why", bottleneck named, a cause that can be changed
- Action plan | 20 | What, who, by when, with what, measure; one action for today and one for the future
- Feedback | 10 | Understandable, friendly, with a concrete result

@checklist The monthly data hour
- The report was complete and on time
- One question for this month hangs on the wall
- The cumulative chart is up to date
- The most important number was verified against the register
- We compared it with last month and with the same month of last year
- We asked "why" and spoke about things, not about guilt
- The action has a name and a date
- The volunteers and the district have received feedback
- The next date is fixed

@trainer
Plan three days, or six half days spread over a month, so that the participants can go once round the circle with their own data in between. The second way is much better: people learn data use with their own numbers. Ask every participant to bring the monthly reports of the last twelve months (totals only) and the population of the area.

Preparation: accounts on the DHIS2 training system, a dashboard with the setting "User organisation unit", large paper, coloured pens, sticky notes. Check whether the names of the indicators in your country are different from those in this course, and make a list with both.

Day 1: targets and indicators. Calculate the target of a real facility together on the board. In nearly every group there is a discussion about the population, and it is worth its time. Day 2: DHIS2 and the wall chart. Let everybody draw a cumulative chart by hand before using the option in Data Visualizer. Day 3: verification, causes, meeting. Play the data meeting with roles: the nurse in charge who talks too much, the silent volunteer, the person who says "the computer is wrong".

Typical mistakes: coverage without drop-out, looking for a guilty person, seven actions instead of one, and forgetting the feedback. Agree on a date after four weeks at which everybody reports on one action.

@glossary
- Base line: a horizontal line in a chart, for example for the middle value or the start value
- Bottleneck: the step of a service at which most people are lost
- Catchment area: the area whose people a facility is responsible for
- Cumulative: added up since the beginning, for example since January
- Interpretation: a comment below a chart in DHIS2
- Median: the value in the middle when all values stand in order
- Relative period: a period that moves on by itself, for example "Last 12 months"
- Signal: a change that is probably not chance
- Surviving infants: children who reach their first birthday; the usual denominator for Penta 3
- Target: the number that you want to reach, usually an estimate
- User organisation unit: the setting that shows everybody the own facility
- Verification factor: number in the register divided by number in DHIS2
