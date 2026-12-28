@course dhis2-210
academy: dhis2
code: DHIS2 210
level: 2
levelname: Level 2 · Data quality and analysis for districts
title: Data Quality and Analysis for District Teams
difficulty: Intermediate
version: DHIS2 2.40 to 2.43 (screens described for 2.43); WHO data quality guidance of 2022
reviewed: December 2026
tags: data quality, desk review, outliers, data visualizer, maps, line listing, dashboards, triangulation, quarterly review
professions: data_officer, public_health, nurse, midwife, clinical_officer, physician, pharmacist, lab_tech, other
summary: Work like an analyst: judge the quality of the data with clear limits, use every important function of Data Visualizer, Maps and Line Listing, and lead a quarterly review that ends with decisions.
description: This course goes deeper than DHIS2 201. You turn decisions into analysis questions, judge reporting rates, outliers, consistency and denominators with the limits recommended by WHO, and write a data quality statement. You use Data Visualizer, Maps and Line Listing in detail, build dashboards for a review meeting, compare districts fairly, analyse cascades and bottlenecks, and bring several data sources together. At the end you plan and lead a quarterly review with a bulletin and an action table.
audience: District and regional HMIS officers, programme officers, monitoring and evaluation staff, members of district health management teams.
prereq: DHIS2 201 or good practice with Data Visualizer; Confidence with percentages, rates and simple formulas, for example after DL 106; Access to a DHIS2 training system
icon: 🔎

@intro
The training region of this course has four districts, Kora, Lako, Wote and Tamba, with twelve facilities, 158 data elements and a dashboard with 24 charts. Before every quarterly review the HMIS officer works for three nights. In the meeting the discussion then always takes the same course: somebody doubts the numbers, somebody else explains that his facility is a special case, and at 13:00 there is lunch. Decisions: "continue the efforts".

The problem is not a lack of data, and it is not a lack of diligence. What is missing is a method: a question at the beginning, an honest statement about quality, a comparison that is fair, a cause that was tested, and an action that somebody owns. This course gives you this method, step by step, with the tools of DHIS2. You practise with synthetic data and with two facilities whose strange values look the same on the screen and mean the opposite. At the end you prepare a complete review for your own district.

@outcomes
- Translate a management decision into analysis questions and an analysis plan
- Choose indicators and denominators, and explain their limits
- Assess completeness, outliers, internal and external consistency with defined limits
- Investigate suspicious values, and write a data quality statement
- Use advanced functions of Data Visualizer, Maps and Line Listing correctly
- Compare places and periods fairly, and make inequalities visible
- Analyse cascades and bottlenecks, and combine several data sources
- Plan, lead and follow up a quarterly review

@competencies
- Carries out a desk review of data quality every quarter and documents it
- Produces analyses that answer a question of the management team
- Protects individual data when working with line lists
- Leads review meetings that end with owned, dated actions

@module From the decision to the analysis
Good analysis begins with a decision that somebody has to take, and not with a menu in the software.

@lesson Decisions, questions and the analysis plan | 40 | Analysis planning; Decision support
obj:
- Find out which decision an analysis should support
- Break a broad question into questions that data can answer
- Write an analysis plan on one page

### Begin at the end
Ask the person who needs the analysis three things: **Which decision do you have to take? By when? What would change your mind?** If the answer to the third question is "nothing", save yourself the work.

"Please analyse immunization" is not an assignment. "In November we decide which five facilities get a motorbike for outreach" is one. Now you know what you need: the number of children not reached, access or drop-out, distance, planned and held sessions, and nothing about the cold chain in the hospital.

### Four levels of questions
| Level | Question | Typical tool |
|---|---|---|
| **What?** | How many, where, since when? | Data Visualizer, Maps |
| **Compared with what?** | With the target, last year, other places? | Year over year, target line, rates |
| **Who and where exactly?** | Which facilities, age groups, villages? | Disaggregation, Line Listing |
| **Why?** | Which cause is behind it? | Bottleneck analysis, visits, conversations |

DHIS2 answers the first three. The fourth you answer with people. An analysis that claims to know the "why" from a chart is a story and not a finding.

### The plan on one page
Write it before you open the software. It protects you against the most frequent disease of analysts: to look at everything that can be clicked.

- **Decision and date**
- **Three to five questions**, in the order of importance
- For each question: **indicator, comparison, places, period, disaggregation, chart**
- **Quality:** which weaknesses do you expect, and how do you check them?
- **What the result would look like** if the answer is yes, and if it is no

The last point feels strange. It is the best test for a question: if you cannot imagine two different results, the question is not clear yet.

::diagram flow | From the decision to the finding
Decision to be taken > Analysis questions > Check data quality > Analyse > Interpret with the facility > Finding and proposal > Decision
Check data quality > Not good enough for this question > Collect or correct first
* Analysis questions: Three to five. Each one leads to a chart or a table.
* Interpret with the facility: Without this step you know what happened, and not why.
* Finding and proposal: One sentence, one chart, one proposal with its cost.
::

::steps Write an analysis plan
1. Talk with the person who decides, for 15 minutes.
2. Write the decision and the date on the first line.
3. Write down all the questions that come to your mind, then cross out all but five.
4. Choose for each question one indicator and one comparison.
5. Note where the numbers come from, and how good they probably are.
6. Draw the empty charts by hand, with title and axes.
7. Send the page to the person who decides: "Would this help you?"
8. Only now open DHIS2.
::

::example Five motorbikes
The district team has money for five motorbikes. The first idea is a ranking by Penta 3 coverage. The HMIS officer writes a plan with four questions: Where do most children live who were not reached? Is the reason access or drop-out? How many planned outreach sessions were not held, and why? Which facilities can keep a motorbike running? The ranking alone would have given a motorbike to a post with 19 missing children and an unused vehicle in the shed. The plan leads to other places, and nobody can say that the decision was arbitrary.
::

::exercise From the assignment to the question
Your director writes: "I need something about maternal health for the minister, on Friday." Write (a) three questions that you ask him, and (b) three possible analysis questions.
::answer
(a) Which decision or which conversation is it for? Which period and which area? What does the minister know already? (b) For example: What share of women give birth in a facility, and how did it develop over three years? Which districts are lowest, and how many women does this concern? Where between the first visit and the postnatal check are most women lost?
::

::check
? Which assignment can be analysed directly?
* Decide by 15 November which five facilities receive outreach support
- Analyse immunization
- Make a nice dashboard
> It contains a decision, a date and a choice.

? Which question can DHIS2 alone not answer?
* Why do women in Lako come late to their first visit?
- In which facilities do women come late?
- Has the share of late visits changed since last year?
> The data shows where and how much. The reason comes from people.
::

::summary
- First the decision, then the question, then the chart.
- What, compared with what, where exactly, why: four levels.
- Write the plan before you open the software, and draw the empty charts.
- If you cannot imagine two results, the question is not ready.
::

::read who-general, who-district, dhis2-implement

@lesson Indicators and denominators in depth | 45 | Indicators; Denominators; Annualisation
obj:
- Read the definition of an indicator in DHIS2 critically
- Calculate population denominators, and test whether they are plausible
- Choose an alternative when the denominator is weak

### Look inside the indicator
In Data Visualizer an information symbol next to an indicator opens its definition: numerator, denominator, type, whether it is annualised, and the data elements behind it. Do this for every indicator that you use for the first time. Look for four things:

1. **Campaign doses** in the numerator. Routine coverage must not contain them.
2. **Age groups:** does "Penta 3" also count children above one year?
3. **Denominator:** surviving infants, births, or "all children under one"? They differ by several per cent.
4. **Annualisation:** a monthly numerator against a yearly population needs a factor. DHIS2 calculates it from the number of days if the indicator is marked as annualised.

If you need a quick calculation that nobody has configured, use **"+ Calculation"** in the data window: write a formula from data elements, let DHIS2 check it ("Check formula"), and save it for this chart. Good calculations should later become official indicators, with a name and an owner.

### Test the denominator
Population numbers are projections. The older the census, the greater the doubt. Four tests cost little:

| Test | How | Warning sign |
|---|---|---|
| **BCG or Penta 1 coverage** | Number ÷ denominator | Clearly above 100% in many facilities |
| **Two groups** | Births compared with surviving infants | Difference does not fit infant mortality |
| **Two sources** | National statistics office and programme | More than 10% apart |
| **Growth** | This year compared with last year | A jump that nobody can explain |

WHO recommends looking at differences of more than 10% between two population sources.

### If the denominator is weak
You do not have to give up. You change the way of comparing:

- **Compare numbers over time.** 2,026 third doses this year and 1,870 last year: with a similar population this is an increase, whatever the coverage is.
- **Use service denominators.** Drop-out, share of positive tests and share of early first visits need no population.
- **Go to a larger area.** Movement between areas becomes smaller at district or regional level.
- **Use a survey as an anchor.** If the last household survey found 98% of the children with BCG, the number of BCG doses, corrected by 0.98, is an estimate of the births.

And you write it down. "Coverage could not be calculated reliably, because the population estimate dates from 2009" is an honest and useful sentence.

### Above 100%
Never cut the value to 100%, and never hide it. Look for the reason in this order: **denominator too low, people from neighbouring areas, doses of older children or campaigns counted, double reporting.** A value of 140% in one facility and 60% in its neighbour usually belong together.

::steps Check an indicator before a review
1. Open the information page of the indicator.
2. Write numerator, denominator, factor and annualisation into your plan.
3. Calculate one value for one district and one quarter by hand.
4. Compare it with DHIS2. Explain every difference.
5. Test the denominator with two of the four tests.
6. Look at the lowest and the highest facility.
7. Decide: coverage, numbers over time, or service denominator?
8. Write the decision and the reason below the chart.
::

::example Two neighbours
Tamba town has a Penta 1 coverage of 131%, and the three villages around it have 58%. A programme officer wants to praise the town and to supervise the villages. The HMIS officer adds the four areas together: 96%. The families of the villages go to the town, because the health centre there is open on market days. The right question is not "Why are the villages so bad?" but "Should we hold sessions in the villages on market days, or is it good as it is?"
::

::exercise Which denominator?
(a) You want to compare the quality of malaria treatment in 40 facilities. (b) You want to know whether the city reaches all its newborn babies. (c) The population estimate of a new settlement is missing. (d) An indicator shows 7% for June, and the yearly value is 84%. What has happened?
::answer
(a) Service denominator: suspected or confirmed cases. (b) Expected births, and at city level, not for single facilities. (c) Compare numbers over time, drop-out, and a count by community health workers. (d) The monthly value is not annualised: 7% × 12 = 84%.
::

::check
? Penta 3 coverage above 110% in half of all facilities points first of all to what?
* A population estimate that is too low
- Excellent work everywhere
- A mistake of the server
> If many facilities are affected, the common cause is the denominator.

? Which indicator needs no population estimate?
* Drop-out from ANC 1 to ANC 4
- Outpatient visits per person per year
- Measles coverage
> Both numbers come from the services.
::

::summary
- Open the definition: campaign doses, age, denominator, annualisation.
- Test denominators with two sources and with BCG or Penta 1.
- With weak denominators use numbers over time, service denominators and larger areas.
- Never cut a value above 100%. Explain it.
::

::read who-general, who-dqa-1, dhis2-dv

@quiz
? What belongs at the beginning of an analysis plan?
* The decision that has to be taken, and the date
- The list of all available indicators
- The colours of the charts
- The names of all facilities
> Everything else follows from the decision.

? An indicator "Measles coverage" jumps from 71% to 148% in October. What do you check first?
* Whether doses of a campaign were entered in the routine data element
- Whether the children are older
- Whether the server was updated
- Whether November is also high
> Campaign doses in routine data are a frequent reason for such jumps.

? Match the question with the level.
How many children were not reached? == What
Is it more than last year? == Compared with what
Which villages and age groups are concerned? == Who and where exactly
Why do mothers not come back? == Why
> The first three can be answered with data, the fourth needs people.

? A monthly numerator of 160 doses belongs to a yearly target group of 2,400 children. What is the annualised coverage (with 12 equal months)?
# 80 | 80% | 80 %
> 160 × 12 ÷ 2,400 = 0.8.

? Which two methods help if the population estimate is weak?
* Compare the numbers with the same months of earlier years
* Use indicators with a service denominator
- Cut all values above 100%
- Use the average coverage of the country for every facility
> The other two only hide the problem.

? A calculation that you make in Data Visualizer replaces an official indicator of the country.
= false
> It helps you quickly. Important calculations should be checked, named and configured for all.

@module Is the data good enough?
The desk review follows a fixed order: completeness, outliers, consistency inside, consistency with other sources, and denominators. At the end stands an honest sentence.

@lesson Completeness: who is missing? | 40 | Reporting rates; Completeness; Timeliness
obj:
- Measure completeness on three levels
- Judge the effect of missing reports on a result
- Decide how to handle gaps in an analysis

### Three levels of completeness
A green tick next to "report received" does not mean that everything is there.

| Level | Question | Example |
|---|---|---|
| **Reports** | Did the facility send the data set? | 137 of 144 reports = 95% |
| **Data elements** | Is the important field filled in? | Deliveries are empty in 9 of 137 reports |
| **Events** | Is every case in it? | The private clinic does not report at all |

WHO suggests these limits for a review: **at least 90%** of the reports received, **at least 75%** on time, and **at least 90%** of the important data elements filled in (for tuberculosis and malaria, all of them). Countries can set their own limits. More important than the limit is the look below the average: which facility type, which area, which month?

### In DHIS2
**Reporting rates** are in the data window of Data Visualizer under "Data sets": reporting rate, reporting rate on time, actual reports, expected reports. In a pivot table with the facilities in the rows and the months in the columns you see every gap at a glance. Two signs are important: **0** means that a report was expected and did not arrive. **An empty cell** means that no report was expected, for example because the facility was closed or was opened later.

The expected number comes from the assignment of data sets to facilities. If five closed facilities are still in the list, the rate is too low for ever. Clean the list once a year.

::diagram line | Reporting rate of Wote District: the last month is always the weakest (invented data)
x: Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep
Received: 100 | 97 | 100 | 94 | 97 | 100 | 94 | 91 | 72
On time: 86 | 81 | 83 | 78 | 81 | 89 | 72 | 67 | 47
line Limit received: 90
percent: yes
max: 100
::

### What do the gaps do to your result?
Ask two questions: **How large is the missing facility?** One missing hospital report changes a district more than six missing health posts. **Is it missing by chance?** Reports are missing more often from distant, small and overloaded facilities, where coverage is also lower. So the result from the reports that arrived is usually too good.

### What you may do, and what you may not
- **Cut off the last month** if it lies below 90%. This is the simplest and most honest way.
- **Compare the same facilities** in both periods: only those that reported in both.
- **Show rates and not sums**, if some reports are missing.
- **Estimate** missing values only if your country has a rule for it, and mark every estimate.
- **Never** fill gaps with the value of the previous month without saying so.

::steps Completeness in 20 minutes
1. Pivot table: data "Reporting rate" of the data set, periods "Last 12 months" in the columns, facilities in the rows.
2. Look for zeros and for empty cells. Do you know the reason for each empty cell?
3. Add "Reporting rate on time" as a second table.
4. Mark the three largest facilities, and look at them first.
5. Count empty fields for your five most important data elements: Data Quality app or pivot table with "Count" as the aggregation type.
6. Group by facility type and by area.
7. Decide up to which month your analysis goes.
8. Write one sentence for the statement.
::

::example The missing hospital
In the second quarter the caesarean rate of Tamba District falls from 6% to 1%. The programme prepares a letter to all maternity wards. The HMIS officer looks at the reporting rate: 97%, everything green. Then he looks at the data element "Caesarean section": empty for the hospital since April. A new clerk had not known that this field stands on page three of the form. The hospital does 90% of all caesarean sections of the district. One call solves the problem.
::

::exercise What do you do with the gaps?
A district compares deliveries of the third quarter with those of last year: 1,240 and 1,410. This year 82% of the reports arrived, last year 98%. (a) May you say "deliveries fell by 12%"? (b) Suggest two better comparisons.
::answer
(a) No. The difference can come from the missing reports alone. (b) Compare only facilities that reported completely in both quarters; or compare the average number of deliveries per received report, with a look at which facilities are missing. And ask for the missing reports before the review.
::

::check
? In the pivot table one facility shows an empty cell and not 0 for March. What does this mean?
* No report was expected for this month
- A report was expected and did not arrive
- The report contained only zeros
> The facility was closed, or the data set was assigned later.

? The last month has a reporting rate of 72%. What is the best way to show the trend?
* Up to the last month with at least 90%, with a note about the missing reports
- Including the last month, without a comment
- With the value of the previous month instead
> A gap should be visible and not look like a trend.
::

::summary
- Three levels: reports, data elements, events.
- 0 = expected and missing; empty = not expected.
- Gaps are rarely chance: small and distant facilities are missing more often.
- Cut off incomplete months, compare the same facilities, mark estimates.
::

::read who-dqa-1, who-dqa-2, dhis2-dv

@lesson Outliers and missing values: find, ask, decide | 50 | Outlier detection; Data Quality app; Follow-up
obj:
- Choose a method and a threshold for outliers
- Investigate a value with the facility
- Document the decision

### Which method for which purpose?
You know the Data Quality app from DHIS2 201. In a district review you have to choose:

| Method | How it thinks | Good for | Take care |
|---|---|---|---|
| **Z-score** | Distance from the average, in standard deviations | Many regular values | One extreme value makes the average and the deviation larger, and hides itself |
| **Modified z-score** | Distance from the median | Values with one or two extremes | Default choice for monthly data |
| **Min-max** | Limits stored for each facility | Everyday checks during entry | The limits must be up to date |
| **Interquartile range (IQR)** | Distance from the middle half of the values | A quick look in Data Visualizer | Small numbers |

WHO speaks of an **extreme outlier** from 3 standard deviations, and of a **moderate** one between 2 and 3, or a modified z-score above 3.5. A single moderate outlier in twelve months is nothing special. Two moderate ones, or one extreme, deserve a call.

You find outliers in two places: in **Data Quality › Outlier detection** for whole data sets, and in **Data Visualizer** with the type "Outlier table", which is good for a report.

### Where does a small number become an outlier?
In a health post with two to six deliveries, a month with nine is an "outlier" and quite normal. So sort the results by **effect**: how much does the value change the total of the district? 480 instead of 48 malaria cases changes everything. Nine deliveries instead of six change nothing.

### Missing values are quiet outliers
The app looks for values that are too high or too low. It does not find what is not there. So look separately for facilities with a long line of values and one gap in the middle, and for **zeros** that were typed because the form demanded a number.

### Ask in the right way
Call the facility, and ask an **open** question: "In September we see 214 confirmed cases. What was going on in this month?" Do not say: "This is wrong, isn't it?" Then you get a yes, whether it is true or not. Ask them to look into the register while you are on the telephone.

There are three possible results:

1. **Wrong:** the facility corrects the register or the report and DHIS2, with a comment.
2. **True:** the value stays, and a comment explains it. For an outbreak you also inform surveillance, if this has not happened yet.
3. **Not clear:** mark the value for **follow-up**, with a date and a name.

**Nobody in the district office changes a value without the facility.** Otherwise the register and DHIS2 drift apart, and the facility learns that its data does not matter.

::video v-d-quality

::steps A round of outliers before the review
1. Data Quality › Outlier detection: data set, district, last 12 months or more.
2. Modified z-score, threshold 3 or 3.5. Start.
3. Sort by the size of the difference and not only by the score.
4. Take the ten values with the greatest effect.
5. Open the history of each value, and look at the neighbouring data elements: do tests and cases rise together?
6. Call the facility with an open question.
7. Correct, keep with a comment, or mark for follow-up.
8. Run the detection again, and save the list as a CSV file for your documentation.
::

::lab dhis2-quality-sim

::example The same picture, two worlds
Two bars rise far above the others. In Mandi stands 480, in Kora 214. On the telephone Mandi says after a minute: "48. The clerk held the zero key too long." Kora says: "Yes, 214. After the rains the lower part of the town was under water. We reported it on 4 September." The programme had wanted to "smooth" both values with the average. In Kora this would have hidden 160 sick people, and the order for medicine for the next year would have been too small.
::

::exercise Correct, keep or follow up?
(a) Lako: 12, 14, 11, 13, 130, 12 HIV tests; register 13. (b) Tamba Hospital: maternal deaths 0, 1, 0, 0, 4, 0; four files exist. (c) Bira: 0 malaria cases in October; before 38, 41, 35; nobody answers the telephone.
::answer
(a) Correct: 130 becomes 13, with a comment. (b) Keep. The number is small, and every death must be reviewed at once. Four in one month are an alarm and not a data problem. (c) Follow up: mark it, and ask whether the tests were out of stock, whether the staff was absent, or whether the 0 was typed because the field was empty.
::

::check
? Why does the ordinary z-score sometimes miss a very extreme value?
* The value itself enlarges the average and the standard deviation
- It only looks at small numbers
- It ignores the last month
> The modified z-score uses the median and is less sensitive to this.

? You have found an obviously wrong value, and the facility cannot be reached. What do you do?
* Mark it for follow-up, and write in the statement that it is open
- Correct it yourself, because it is obvious
- Delete the whole report
> The correction belongs to the place where the register is.
::

::summary
- The modified z-score is a good standard; 3.5 or 3 as the threshold.
- Sort by effect and not only by score.
- Look separately for gaps and typed zeros.
- Open question, register, decision, comment: and the facility corrects.
::

::read who-dqa-2, dhis2-whodq, dhis2-use

@lesson Consistency, verification and the quality statement | 45 | Internal consistency; External consistency; Data verification; Reporting
obj:
- Test whether related numbers and years fit together
- Compare routine data with other sources
- Write a statement that says what the data can be used for

### Do the numbers fit with each other?
**Related indicators.** Some numbers belong together. Penta 1 and the first dose of the polio vaccine are given on the same day: they should be nearly equal. ANC 1 and the first tetanus or IPTp doses are related. Penta 3 cannot be larger than Penta 1 over a year. As a rule of thumb WHO looks at differences of more than **10%** for pairs that should be equal. In a scatter chart in Data Visualizer (type "Scatter", one point per facility) facilities that do not fit lie away from the others.

**Over time.** Compare this year with the average of the three years before. Then compare this ratio with the ratio of the whole country. If a district differs from the national development by more than a third (**33%**), look more closely. If the whole country rises by 5% and one district by 60%, something has happened there: a new hospital, a new definition, or a mistake.

### Do the numbers fit with other sources?
| Compare | With | Look at |
|---|---|---|
| Coverage from routine data | Household survey (DHS, MICS, coverage survey) | More than 33% apart; same age group and period? |
| Cases in DHIS2 | Laboratory register, programme database | More than 10% apart |
| Vaccines given | Vaccines used according to the stock | Wastage possible? Negative? |
| Population in DHIS2 | Statistics office, UN estimate | More than 10% apart |

Two sources rarely agree exactly. A survey asks mothers about the past, and routine data counts doses today. It is important that both show the **same direction**.

### Go and see
A desk review finds suspicious numbers. Only the comparison with the register shows whether a number is right. Choose three to five facilities per quarter: one large, one with strange values, and one by chance. Count two or three data elements again for three months, and calculate the **verification factor**. Do it together with the staff, as support and not as an inspection.

### The statement
Every analysis carries a **data quality statement** of four to six sentences: completeness, what was corrected, what is still open, how good the denominator is, and **what the data can be used for, and what not**. The last sentence is the most important one, because it helps those who decide.

::diagram score | Data quality at a glance: the desk review of one quarter (invented data)
cols: Reports received | On time | Outliers open | Penta 1 = OPV 1 (±10%) | Verification factor
Kora: 98% + | 86% + | 0 + | 1% + | 0.98 +
Lako: 95% + | 71% ! | 1 ! | 4% + | 1.02 +
Wote: 88% ! | 62% - | 2 ! | 17% - | 0.81 -
Tamba: 97% + | 82% + | 0 + | 6% + | -
::

::steps Write the statement
1. Period, area, data sets, date of the export.
2. Completeness and timeliness, with the names of the areas below the limit.
3. Outliers: how many found, corrected, confirmed, still open.
4. Consistency: pairs that do not fit, and unusual changes over time.
5. Denominator: source, year, known weakness.
6. Verification: where, what, which factor.
7. Last sentence: "The data can be used for … It should not be used for …"
8. Put the statement on page one, and not into the annex.
::

::example A statement that helps
"This review uses the monthly reports from July to September 2026, exported on 14 October. 95% of the expected reports were received; Wote reached 88%. Two outliers were corrected, one confirmed outbreak was kept, and three values are still open. In Wote the doses of Penta 1 and OPV 1 differ by 17%, and the verification factor for Penta 1 was 0.81, so DHIS2 shows more doses than the registers. The population is a projection from the census of 2009. **The data can be used to compare Kora, Lako and Tamba and to plan outreach. Immunization in Wote should not be judged before the registers have been checked.**"
::

::exercise Judge the pairs
Penta 1 and OPV 1 are given on the same day. Facility A: 400 and 396. B: 210 and 164. C: 88 and 97. (a) Calculate the difference in per cent of Penta 1. (b) Which one do you follow up? (c) Name two innocent reasons.
::answer
(a) A: 1%. B: 22%. C: 10%. (b) B first, then C, where nine doses are few in number. (c) The polio vaccine was out of stock for two weeks; or the children received the first dose of one vaccine elsewhere. Stock records and the register show which is true.
::

::check
? The routine data shows 92% coverage and a survey of the same period 61%. What do you do?
* Look at definitions, denominators and verification factors, and report both values with their difference
- Use the average, 76%
- Use only the higher one
> A large difference is a finding in itself.

? Which sentence belongs at the end of every quality statement?
* What the data can be used for, and what it should not be used for
- Who made the mistakes
- That the data is good
> So people who decide know how far they can trust the result.
::

::summary
- Pairs that should be equal: look at differences above 10%.
- Development over time: compare with the national ratio, ±33%.
- Verify in a few facilities, together with the staff.
- The statement ends with: usable for, not usable for.
::

::read who-dqa-1, who-dqa-2, who-dqa

@quiz
? 12 facilities, one quarter: 36 reports expected, 33 received, 25 on time. Which statement is right?
* 92% received and 69% on time; the second value is below the limit of 75% suggested by WHO
- 92% received and 76% on time
- 69% received
- 33% are missing
> 33 ÷ 36 = 92% and 25 ÷ 36 = 69%. The expected number is the denominator for both.

? Match the check with the limit that WHO suggests for a first look.
Reports received == At least 90%
Extreme outlier == 3 standard deviations or more
Pairs that should be equal == Difference of not more than 10%
Change over time compared with the country == Difference of not more than 33%
> Countries may choose other limits. The limits tell you where to look, and not what is wrong.

? Why is a result from incomplete reports often too good?
* Distant and overloaded facilities, which also have lower coverage, are missing more often
- Computers round up
- Large hospitals never report
- Missing reports count as 100%
> Gaps are rarely distributed by chance.

? What do you do with an outlier that turns out to be a real outbreak?
* Keep it, comment on it, and make sure that surveillance knows about it
- Replace it with the median
- Delete it from the chart
- Move half of it to the next month
> Whoever smooths an outbreak hides sick people.

? Which three elements belong to a data quality statement?
* Completeness by area
* Open and corrected outliers
* Source and year of the population data
- The names of the clerks who made mistakes
- A sentence that all data is excellent
> The statement describes data and not people.

? A verification factor of 0.81 means that the registers prove only 81 of 100 events reported in DHIS2.
= true
> 0.81 = register ÷ DHIS2. The facility reports more than it can prove.

@module Tools in depth
Now you use Data Visualizer, Maps, Line Listing and Dashboard with the options that turn a picture into an answer.

@lesson Data Visualizer: the options that matter | 50 | Data Visualizer; Pivot tables; Year over year; Reference lines
obj:
- Choose the visualization type that answers the question
- Use options for comparison, order and clarity
- Avoid settings that mislead the reader

### Eighteen types, six questions
| Question | Type | Tip |
|---|---|---|
| Development | **Line**, area | Not more than four lines |
| This year against earlier years | **Year over year** (line or column) | Shows the season; one data item, several years |
| Ranking | **Bar** | Options: sort order high to low |
| Parts of a whole | **Stacked column** | "Stacked values add up to 100%" for shares |
| Two numbers per facility | **Scatter** | Finds facilities that do not fit |
| Exact values | **Pivot table** | Totals, sub-totals, legend colours |

A **pie** is readable with up to five parts. A **gauge** shows one value, and a **single value** shows it better. **Radar** looks interesting, and few people read it correctly.

### Options worth knowing
Open **Options**. The names below are from version 2.43.

- **Data › Target line, Base line, Trend line.** A trend line is calculated by DHIS2; use it only with many months.
- **Data › Cumulative values** adds up the months.
- **Data › Hide empty categories**, and **Custom sort order**.
- **Data › Aggregation type.** Change it only if you know what you are doing. "Sum" of patients currently on treatment over 12 months counts each person twelve times.
- **Axes:** title, range from and to, steps. Leave bars starting at 0.
- **Series:** mix columns and a line, and use a second axis. Two axes with different scales are easily misread. Two charts one below the other are nearly always better.
- **Legend:** colours for ranges, for example red below 50%, yellow, green from 80%. The legend must be set up in Maintenance, and its limits must be explained.
- **Limit values** (pivot table) shows only cells above or below a limit.
- **Outliers:** marks extreme points in line and scatter charts.

### Pivot tables for the desk
Place **organisation unit** and **data** where you want to compare: numbers that the eye should compare stand **in a column**. Switch on "Fix column headers". "Number type" shows shares instead of values: "Percentage of row total" for the age distribution in each facility. A click on a facility opens a menu to **drill down** to the level below or up again. The download as Excel or CSV gives you the numbers for your own calculation.

### The view of others
Relative periods and "User organisation unit" make one chart useful for all facilities. With the choice of a **level** ("District") or a **group** ("Health posts") you do not have to click on 200 facilities. Then test: open the chart with an account of the target group, or ask a colleague.

::diagram bar | A ranking needs order, a target and one highlight (Penta 3 coverage, invented data)
x: Kora HC | Sefa HP | Nele HP | Tamba HC | Mandi HP | Duma HP | Lako HC | Bira HP
Coverage: 90 | 87 | 84 | 81 | 74 | 71 | 66 | 44
line Target: 80
horizontal: yes
percent: yes
highlight: Lako HC
::

::steps Make a year-over-year chart for malaria
1. Data Visualizer, type **Year over year (line)**.
2. Data: one indicator, for example "Malaria confirmed cases".
3. Choose the months for the axis at the bottom, and the years that you want to compare, for example the last five years.
4. Organisation unit: your district.
5. Update. This year stands next to the earlier ones.
6. Options: title with the message, axis from 0.
7. Is this year incomplete? Write "until September" into the subtitle.
8. Save with a description: source, date, contact person.
::

::example Two axes, two opinions
A programme draws the number of nets as columns on the left axis and malaria cases as a line on the right axis. The line crosses the columns exactly in the month of the distribution: proof that nets work! A colleague changes the range of the right axis from "0 to 500" to "0 to 2,000". The lines no longer cross. The data was the same, only the scale had told the story. They make two charts, one below the other, with the same months. Nets do help, but this chart was no proof of it.
::

::exercise Choose type and options
(a) Which six of 40 facilities have the highest drop-out? (b) Is this malaria season worse than the last four? (c) What share of outpatients is under five, by facility? (d) How many patients are on HIV treatment at the moment, over 12 months?
::answer
(a) Bar chart, sorted, limited to the first six, or a pivot table with limit values. (b) Year over year, line. (c) Stacked bars with 100%, or a pivot table with "Percentage of row total". (d) Line with the last value of each month, or a single value for the last month; never the sum over the months.
::

::check
? Which type shows a season best?
* Year over year
- Pie
- Radar
> The same months of different years lie on top of each other.

? "Patients currently on treatment": 400 in January, 410 in February, 420 in March. What is the value for the quarter?
* 420, the last value
- 1,230, the sum
- 0
> This is a stock and not a flow. People must not be counted three times.
::

::summary
- The question decides about the type; year over year for seasons, bars for rankings.
- Know the aggregation type: stocks are not added up.
- Avoid two axes; keep bars at 0.
- Test your chart with an account of the target group.
::

::read dhis2-dv, dhis2-viz, who-general

@lesson Maps that answer a question | 45 | Maps; GIS; Thematic layers
obj:
- Choose between coloured areas and bubbles
- Set classes that do not mislead
- Combine layers for a decision

### When is a map right?
A map is right if the **place** explains something: distance, river, neighbours, clusters. If you only want to know who is first, a bar chart is better, because large empty districts catch the eye on a map, and small crowded ones disappear.

### Coloured areas or bubbles?
| | Choropleth (coloured areas) | Bubble map |
|---|---|---|
| Shows | **Rates**: coverage, cases per 1,000 | **Numbers**: cases, children not reached |
| Danger | With numbers, large areas look bad only because many people live there | Bubbles overlap in towns |
| Use | Where is the risk high? | Where are most of the people? |

::diagram map | Penta 3 coverage: where is the share low?
title: Penta 3 coverage, July to September (%)
classes: 0-49 | 50-79 | 80-100
Kora: 88
Lako: 66
Wote: 58
Tamba: 81
::

::diagram map | The same period: where do most of the missing children live?
title: Children without Penta 3
bubble: yes
Kora: 72
Lako: 164
Wote: 97
Tamba: 121
::

Both maps are true. Wote has the lowest share, and Lako has the most children. If you decide with only one of the two maps, you give the outreach team the wrong address.

### Classes make politics
A map with four colours needs limits. DHIS2 offers several ways: equal intervals, equal counts, natural breaks, "pretty" breaks, logarithmic, standard deviation, or a **legend set** that was agreed on. For programme data use the agreed legend, for example below 50, 50 to 79, 80 and more. Then all the maps of the year are comparable. "Equal counts" always paints a quarter of the districts red, also when all are above 90%.

Show **"No data"** in its own pattern. White or the lowest colour would hide the missing report.

### Layers for a decision
With **Add layer** you put several things on top of each other: thematic layer (coverage), facilities, organisation units with names, events from tracker programs, and **Earth Engine** layers such as population density, buildings, elevation, land cover or precipitation (these need a key that your administrator has set up). A **buffer** around the facilities, for example 5,000 metres, shows who lives within an hour on foot. Rivers and mountains do not care about circles: ask the drivers.

The **timeline** and **split map** display show the change over months. The data table below the map can be filtered, for example `<50`. For a report, use Download, with the name, the description and the legend.

::steps A map for outreach planning
1. Maps › Add layer › Thematic: indicator "Penta 3 coverage", last quarter, level facility or area.
2. Style: choose the legend of your programme; switch on "No data".
3. Add a second thematic layer as bubbles: "Children not reached".
4. Add the layer "Facilities" with names, and a buffer of 5,000 m.
5. Add population or buildings, if available.
6. Look for people outside of the circles.
7. Open the data table, and sort by the number of children.
8. Save it, share it, and discuss it with somebody who knows the roads.
::

::example Seven kilometres of water
On the map the village of Yari lies 4 kilometres from Lako Health Centre, well inside the circle. The coverage there is 20%. The driver laughs: "There is a river in between. In the rainy season it is 35 kilometres over the bridge." The team draws the river into the map, and the circle becomes a half-circle. From July to October the session now takes place on the other side, in the school.
::

::exercise What is wrong with this map?
A national map shows "number of malaria cases" with coloured areas. The two largest regions are dark red, and three regions are white. The title: "Malaria is worst in the north." Name three improvements.
::answer
Cases per 1,000 people for coloured areas, or bubbles for the numbers. A pattern "No data" for the white regions, if reports are missing there. A title with period and source, and only a statement that the map proves. A legend with limits that were agreed on.
::

::check
? You want to show where the risk of malaria is highest. What do you map?
* Cases per 1,000 people, as coloured areas
- The number of cases, as coloured areas
- The number of hospitals
> Rates belong on areas, numbers in bubbles.

? Every quarter your map paints a different district red, although the values hardly change. What is probably the reason?
* The classes are calculated new each time, for example with equal counts
- The districts move
- The population is wrong
> Use a fixed legend for comparisons.
::

::summary
- A map is right when the place explains something.
- Rates as coloured areas, numbers as bubbles; often you need both.
- Fixed legends make maps comparable; show "No data" clearly.
- Circles do not know rivers. Ask those who know the roads.
::

::read dhis2-maps, dhis2-use, qgis

@lesson Line lists: from a number to people | 45 | Line Listing; Tracker data; Data protection
obj:
- Choose the right input for a list
- Set conditions, columns and time dimensions
- Use a list with personal data safely

### Three inputs
**Line Listing** shows single records from tracker and event programs. First choose what one line should be:

| Input | One line is | Example |
|---|---|---|
| **Event** | One visit or one report | All malaria cases of the week |
| **Enrollment** | One enrolment in a program | Each pregnancy, with its visits |
| **Tracked entity** (since 2.41) | One person, also across several programs | A child in the immunization and the nutrition program |

If you choose "Event" for a list of children, a child with three visits appears three times. For follow-up you usually need **Enrollment**.

### Build the list
On the left you find the **program dimensions**: data elements, attributes, program indicators, and time dimensions such as date of enrolment, incident date or last update. Drag them to **Columns** or to **Filter**. A filter works without being visible in the list.

A click on a dimension opens the **conditions**: a number (`less than 3`), a choice of options, a date, "is empty" or "is not empty". With **repeated events** you see, for example, the last two weights of a child in two columns.

Every list also needs a place and a time. The **event status** and the **program status** decide whether completed or cancelled records appear. Many "missing" patients are only filtered out.

### The most sensitive page in DHIS2
A line list shows people. So the rule of data protection is stricter here than anywhere else:

1. **Only the columns that the task needs.** For a home visit: name, village, name of the mother, telephone, the missing dose. Not the HIV status, and not the identity number.
2. **Only the people who carry out the task.** Share with named users or a small group, never "public".
3. **Prefer no paper and no file.** The health worker sees the record in the app. If paper is necessary: number the copies, collect them, destroy them, and write it down.
4. **Never** by normal email or in a chat group.
5. **Look at small numbers in reports as well:** "one girl, 13, village X" is a person.

::video v-d-line

::steps A list of children without the third dose
1. Line Listing › input **Enrollment** › choose the immunization program.
2. Columns: name, name of the mother, village, telephone, date of birth, date of Penta 1, date of Penta 3.
3. Condition for Penta 1: "is not empty". Condition for Penta 3: "is empty".
4. Time: date of birth or enrolment, so that the children are old enough for the third dose.
5. Place: your facility or your area. Update.
6. Check the number with the chart in Data Visualizer. Explain a difference.
7. Save the list with a clear name, and share it with the three health workers.
8. After the visits, let the health workers enter the doses, and look: does the list become shorter?
::

::lab dhis2-linelist-sim

::example 23 becomes 9
The chart says that 23 children have not received Penta 3. The list shows 23 names. The community health workers know the families: six have moved away, five were vaccinated in another place and the card proves it, three are too young. Nine children are really waiting. After ten days eight of them have been vaccinated. The team also corrects the 14 other records. The next chart is right, and the next list is short.
::

::exercise Which columns?
A programme asks for a list "with all the data" of 600 women on HIV treatment for a survey. (a) What do you ask? (b) Which columns might be enough? (c) How do you hand it over?
::answer
(a) What for, who works with it, which consent and which approval are there, how long is it kept, how is it destroyed? (b) Perhaps no names at all: a code, the age group, the facility, the months on treatment. (c) Through a protected system with access for named persons, after a written decision of the person responsible, and never by email. Often a table with totals answers the question better.
::

::check
? You want one line per pregnancy, with the dates of all visits in it. Which input?
* Enrollment
- Event
- Data element
> With "Event" every visit would be a line of its own.

? A health worker needs a list for home visits. Which column does not belong there?
* HIV status of the mother
- Village
- Date of the missing dose
> The task can be done without it.
::

::summary
- One line per event, enrolment or person: choose this first.
- Conditions such as "is empty" find the people who are missing.
- As few columns, people and copies as possible.
- Compare the list with the chart, and use it to correct the data.
::

::read dhis2-ll, dhis2-use, digital-principles

@lesson A dashboard for the review meeting | 40 | Dashboards; Review meetings; Data storytelling
obj:
- Build a dashboard that follows the agenda of a meeting
- Set filters, sharing and printing correctly
- Measure whether a dashboard is used

### The dashboard is the agenda
In DHIS2 201 you learned how a dashboard is built. For a review meeting it follows the order of the conversation, from top to bottom:

1. **Text:** purpose, period, contact, how to read the colours.
2. **Actions of the last review** as a table or text, with the state: done, running, open.
3. **Quality:** reporting rate, and the sentence "usable for …".
4. **Three questions**, and for each one a **pair**: rate and number, or coverage and drop-out.
5. **Map**, if the place matters.
6. **Text:** the questions for the discussion.

Eight to ten items are enough. Give every chart a title that is a question or a message.

### Details that decide
- **Fixed columns** as the layout looks tidy on every screen; **Freeflow** gives you freedom.
- Restrict filters: in the settings you can choose "Only allow filtering by selected dimensions", so that nobody filters by something that makes no sense.
- Share with **groups**, and choose "Apply sharing to dashboard items", because otherwise some people see empty boxes.
- **Printing:** "Dashboard layout" for a poster, "One item per page" for a presentation. **Slideshow** for the projector.
- **Offline:** "Make available offline" the evening before, on the computer that is used in the meeting.
- Text items understand simple formatting: headings, lists, bold.

### Is it used?
Ask after three months: Who opened it? Which decision came from it? Which chart did nobody ever mention? DHIS2 has statistics on the use (Usage Analytics). Delete charts that nobody misses. A dashboard is a garden and not a museum.

::diagram layers | A review dashboard from top to bottom
Orientation: Purpose, period, contact
Look back: Actions of the last review
Trust: Reporting rate and quality statement
Three questions: Rate and number side by side
Place: Map with facilities
Next step: Questions for the discussion
* Trust: If the quality is weak, say so before the first result appears.
* Three questions: More than three nobody can discuss in one morning.
::

::steps Build the dashboard for your next review
1. Take the analysis plan and its three questions.
2. Make the charts with relative periods, for example "Last 4 quarters".
3. New dashboard › layout Fixed columns › title "Quarterly review Kora District".
4. Insert text, quality, pairs of charts, map, questions.
5. Save, and set the allowed filters.
6. Share it with the group, and apply the sharing to the items.
7. Let two participants test it: What do you understand in 30 seconds?
8. Make it available offline, and print a copy for the case that the power fails.
::

::example From 24 to 9
The old dashboard of Kora had 24 charts. In the review the officer scrolled up and down, and half of the participants looked at the wrong one. The new one has nine items in the order of the agenda. The usage statistics show: the old one was opened four times in a quarter, always by the officer himself. The new one was opened 61 times, by 17 people. The most used item is the text with the open actions.
::

::exercise Order the items
Bring them into a good order, and delete two: map of the coverage; pie chart with 14 health problems; reporting rate; actions of the last quarter; photo of the district office; Penta 1 and drop-out by facility; questions for the discussion; purpose and period.
::answer
Purpose and period; actions of the last quarter; reporting rate; Penta 1 and drop-out by facility; map of the coverage; questions for the discussion. Delete the pie chart with 14 pieces and the photo.
::

::check
? Several participants see empty boxes on your dashboard. What have you forgotten?
* To apply the sharing to the items on the dashboard
- To switch on the slideshow
- To choose the fixed columns
> Dashboard and charts have their own sharing settings.

? What should stand directly below the title and the purpose?
* The actions of the last review and their state
- The oldest chart
- The longest table
> The review begins with what was promised.
::

::summary
- The dashboard follows the agenda of the meeting.
- Quality before results, pairs instead of single numbers.
- Restrict filters, share with groups, apply to items, test with others.
- Look at the use, and remove what nobody needs.
::

::read dhis2-dash, dhis2-viz, dhis2-use

@quiz
? Which visualization type compares the malaria season of this year with earlier years most clearly?
* Year over year (line)
- Stacked column with 12 colours
- Gauge
- Single value
> The months lie on top of each other, and the difference is visible at once.

? You map the number of children not reached as coloured areas. What is the problem?
* Large districts look worse only because more children live there
- Maps cannot show numbers
- The colours are not printed
- The legend is missing the title
> Numbers belong in bubbles, rates on areas.

? A line list contains 40 lines for 18 children. What is the most likely reason?
* The input "Event" was chosen, so every visit is a line
- The children have twins
- The filter for the village is missing
- The list was sorted wrongly
> With "Enrollment" each child appears once.

? Match the option with its effect.
Target line == Horizontal line with a value and a title
Cumulative values == Adds up the periods
Percentage of row total == Shows shares in a pivot table
Limit values == Shows only cells above or below a limit
> All four are in the options of Data Visualizer.

? Which two rules are right for a list with names?
* Only the columns that the task needs
* Share it with named users or a small group
- Send it as an email to all partners
- Keep it on the desktop for the next year
> A list with names is a health record.

? What is the disadvantage of the classification "equal counts" on a map that is made every quarter?
* The limits change, so the colours of two quarters cannot be compared
- It is too slow
- It needs an extra licence
- It shows only two colours
> Use a fixed legend set for comparisons over time.

@module From the analysis to the finding
Three methods turn charts into findings: the fair comparison, the cascade, and the view through several sources.

@lesson Fair comparison, trends and inequality | 45 | Benchmarking; Trends; Equity
obj:
- Check four conditions before you compare
- Describe a trend with numbers, period and uncertainty
- Make inequality visible that an average hides

### Before you compare
1. **Same definition** and same age group?
2. **Same period**, and is there a season?
3. **Similar completeness?**
4. **Similar kind of place?** A referral hospital does not compete with a health post.

Then choose the **right yardstick**: the target, the same place last year, the average of similar places, or the best similar place. "The best similar place" is the most useful one, because it shows what is possible under the same conditions, and you can call and ask how they do it.

### Trends
A trend needs time. For yearly values WHO recommends looking at **three to five years**; for the season, at the months. Describe four things: direction, size, period, and whether it goes on. "Facility deliveries rose from 48% in 2023 to 61% in 2026, that is about four percentage points per year; since 2025 the increase has been slower."

Be careful with the word "because". Something else always happened at the same time. Ask: did it also rise **where the action did not take place**? If deliveries rose by 13 points with the new transport fund and by 12 points without it, the fund was probably not the reason.

### The average hides
A district average of 80% can consist of 95% in the town and 45% behind the river. So look at the **distribution**: the lowest and the highest, the number of areas below the limit, and the people behind them.

Routine data contains only a few characteristics for inequality: place, sex, age, sometimes disability or refugee status. Income and education usually come from surveys. But the place is often enough: remote, border, slum, island.

| Measure | Calculation | Eight areas of the training region |
|---|---|---|
| Difference | Highest − lowest | 90% − 44% = 46 points |
| Ratio | Highest ÷ lowest | 90 ÷ 44 = 2.0 |
| Areas below 80% | Count | 4 of 8 |
| People behind them | Children not reached there | 171 of 233 (73%) |

The last line is the strongest one: **three quarters of the children who were not reached live in half of the areas.** This is where the work is.

### What you gain is not always fair
If the average rises while the gap grows, the services have reached those who were easy to reach. Show both numbers in every review.

::steps A fair comparison of eight facilities
1. Check definition, period, completeness, type of facility.
2. Bar chart, sorted, with the target line.
3. Mark the type of facility, or make two charts.
4. Calculate difference, ratio and the number below the limit.
5. Add the number of people not reached.
6. Look for the best similar facility, and call it.
7. Compare with last year: has the gap become smaller?
8. Write the finding: who is behind the average?
::

::example The good average
Coverage in the district rises from 76% to 80%. The target is reached, and there is applause. Then the officer shows a second chart: the town rose from 85% to 95%, and the three river villages fell from 52% to 45%. The outreach team had been working in the town since March, because the sessions there are better attended. In the next quarter it goes back to the river. The average falls to 78%, and nobody complains, because the reason stands below the chart.
::

::exercise Judge the comparison
"Tamba Hospital has a mortality of 48 per 1,000 discharges, Kora Health Centre 3 per 1,000. Tamba must improve." (a) What is wrong? (b) What would be a better comparison?
::answer
(a) The hospital receives the most severely ill people, also from Kora. The kind of facility and of patients is different. (b) The hospital with itself over several years, with similar hospitals, or by diagnosis, for example the mortality of severe malaria in children; and the time between arrival and treatment.
::

::check
? Which comparison is fair?
* The same health posts in the same quarter of this year and last year, with complete reports
- A hospital with a health post
- January with August for malaria
> Same place, same season, same completeness.

? The average coverage has risen, and the lowest areas have fallen. What do you report?
* Both: the average and the growing gap
- Only the average, because the target was reached
- Only the lowest area
> An average without its distribution is half of the truth.
::

::summary
- Definition, period, completeness and type of place must match.
- The best similar place is the most helpful yardstick.
- "Because" needs a comparison with places without the action.
- Show the gap and the number of people behind the average.
::

::read who-general, who-integrated, who-district

@lesson Cascades and bottlenecks | 45 | Cascade analysis; Bottleneck analysis; Missed opportunities
obj:
- Build a cascade from service data
- Calculate loss between the steps in two ways
- Say what a cascade from totals cannot show

### Steps that depend on each other
A **cascade** shows how many people reach each step of a service: from pregnancy to the postnatal check, from fever to treatment, from the HIV test to a suppressed virus. The bars become smaller, and the largest step down shows where to work.

::diagram bar | Maternal care cascade in Lako, July to September (invented data)
x: Expected pregnancies | First visit | Fourth visit | Birth in a facility | Check within two days
Women: 340 | 231 | 139 | 178 | 96
unit: women
highlight: Fourth visit
::

Two percentages belong to each step, and they answer different questions:

| Step | Women | Of all pregnancies | Of the previous step |
|---|---|---|---|
| Expected pregnancies | 340 | 100% | |
| First visit | 231 | 68% | 68% |
| Fourth visit | 139 | 41% | 60% |
| Birth in a facility | 178 | 52% | 128% (!) |
| Check within two days | 96 | 28% | 54% of the births |

The share **of all** shows the coverage. The share **of the previous step** shows where people are lost. And the 128% shows a trap: more women give birth in a facility than came four times. This is possible, because the steps do **not** depend on each other. Women can give birth in a facility without four visits. So always ask whether a step really requires the one before.

### What totals cannot show
In aggregate data the 139 women of the fourth visit are **not necessarily** the same as the 231 of the first one. Some first visits belong to pregnancies that will only reach the fourth visit in the next quarter. In a stable situation the difference is small. After a sudden change, for example a strike, it is large. If you need exact answers, follow a **group of persons** in tracker data, for example with Line Listing: "all women with a first visit in January: what happened to them by September?"

### From the cascade to the cause
The bar tells you **where** people are lost. Then look at the conditions for this step: supplies, staff, access, demand, quality. Tests and medicine out of stock? Midwife present? Waiting time? Way of speaking? For each condition look for **one** number and **one** voice.

**Missed opportunities** are the cheapest gain: people who were there and did not receive what they needed. A child who was brought because of a cough and whose missing vaccine nobody noticed. If 40% of the children without Penta 3 were in the health centre in the same quarter, you do not need a motorbike. You need a look at the card.

::steps Build a cascade for one service
1. Write the steps in the order in which a person goes through them.
2. Ask for each step: does it require the step before?
3. Choose a data element for each step, with the same period and the same place.
4. Enter the numbers in a table, and calculate both percentages.
5. Draw bars in the order of the steps, and highlight the largest loss.
6. Look at the largest loss by facility: everywhere, or only in two?
7. Look for numbers on supplies, staff and access for this step.
8. Talk with three people who were lost, before you propose something.
::

::example The test that nobody saw
In Wote 91% of the people with fever are tested, and 97% of the positive ones receive medicine. A perfect cascade. Only the first bar surprises the officer: 0.3 outpatient visits per person and year. In the neighbouring district it is 1.1. Most people with fever never come. They buy tablets at the market. The bottleneck lies **before** the first bar of the usual chart. Since then his cascades have always begun with the population.
::

::exercise Read the cascade
Tuberculosis, one year: estimated cases 400; notified 260; started treatment 247; treated successfully 206. (a) Calculate the share of the previous step for each. (b) Where is the largest loss? (c) What does it mean for the plan?
::answer
(a) 65%, 95%, 83%. (b) Between the estimated and the notified cases: 140 people are not found. (c) More active search, contact examination and testing help more than more medicine. The loss during treatment (41 people) comes second. Remember that the first number is an estimate.
::

::check
? Which percentage shows where people are lost?
* The share of the previous step
- The share of the total population
- The average of all steps
> It compares neighbouring steps.

? Why can "birth in a facility" be higher than "fourth antenatal visit"?
* The second step does not require the first one
- The data must be wrong
- Women give birth twice
> Cascade steps are only strict if one is a condition for the next.
::

::summary
- A cascade shows how many people reach each step.
- Use two percentages: of all, and of the previous step.
- Totals do not follow persons; tracker data does.
- Look before the first bar, and look for missed opportunities.
::

::read who-integrated, who-mncah, who-programmes

@lesson Several sources, one picture: triangulation | 40 | Triangulation; Surveys; Qualitative information
obj:
- Choose sources that complete each other
- Handle contradictions between sources
- Write a finding with a degree of certainty

### Why one source is not enough
Every source has blind spots. Routine data does not know the people who never come. Surveys come every few years and are too coarse for a health centre. Reports from supervision describe one day. Community voices are rich and not representative. **Triangulation** means to look at the same question from at least three sides.

| Source | Strong | Weak |
|---|---|---|
| Routine data (DHIS2) | Every month, every facility | Only users; quality varies |
| Household surveys | The whole population, also non-users | Every few years, no small areas |
| Facility surveys and supervision | Quality, equipment, observation | A sample, one point in time |
| Stock and laboratory data | An independent count | Another purpose, other periods |
| Community voices, complaints, radio | Reasons, early signs | Not representative |
| Weather, prices, roads, conflict | Context | Not a health measurement |

### In five steps
1. **Write the question** in one sentence.
2. **Collect** from each source the one statement that belongs to it, with period, place and quality.
3. **Lay them side by side**: do they agree, complete or contradict each other?
4. **Look for an explanation of contradictions**: other definition, other time, other people, or a mistake.
5. **Write the finding with a degree of certainty:** "certain" if several good sources agree, "probable", or "open".

### Contradictions are gold
DHIS2 shows 92% of children with Penta 3. The survey shows 68%. The stock shows that the vaccine was enough for 71%. Two of three independent sources agree. The routine value is probably too high, and the difference has a reason: old population data, double counting, or pressure to report good numbers. This is more important for the district than the third digit after the point.

### Ask people, in a simple way
You do not need a study. Three short conversations each with mothers, health workers and village leaders, with the same four questions, bring reasons that no chart knows. Write down sentences and not only opinions. Do not promise anything that you cannot keep.

::diagram flow | Three sides of one question
Why few births in the facility? > DHIS2
Why few births in the facility? > Supervision
Why few births in the facility? > Conversations
DHIS2 > Low at night and in the rainy season
Supervision > No light, one midwife
Conversations > Women fear the way at night
Low at night and in the rainy season > Waiting home and solar light
No light, one midwife > Waiting home and solar light
Women fear the way at night > Waiting home and solar light
::

::steps A triangulation table
1. Draw a table: source, statement, period, quality, agrees with.
2. Fill in one line per source, with a number or a quotation.
3. Mark contradictions in red.
4. Look for an explanation for each contradiction, and check the simplest one first.
5. Write the finding in one sentence.
6. Add: certain, probable or open, and why.
7. Write what would make it more certain, and whether it is worth the effort.
8. Discuss it with two people who know the place.
::

::example Fewer cases, more fever
DHIS2: confirmed malaria falls by 40% in Bira. Stock: no rapid tests for 23 days. Supervision: 18 people with fever in the waiting room on one morning. A shop owner: "I have never sold so many tablets." Four sources, one picture: malaria did not fall, testing did. The finding is "certain", and the proposal is a delivery of tests, today. The chart alone would have led to a celebration.
::

::exercise Contradiction
DHIS2 shows that 96% of the women receive iron tablets during pregnancy. In a survey 54% say that they took iron for at least 90 days. Is one of the two sources wrong?
::answer
Not necessarily. They measure different things: DHIS2 counts women who received tablets at a visit, and the survey asks whether they were taken for 90 days. Finding: the tablets are given out, but many women do not take them for long enough. Possible reasons: side effects, one packet instead of three, no explanation. This is a question for conversations.
::

::check
? Three sources: DHIS2 90%, survey 65%, vaccine used is enough for 68%. What is the most probable statement?
* The coverage is about 65 to 70%, and the routine value is too high
- 90%, because DHIS2 is the official system
- 74%, the average of the three
> Two independent sources agree. An average of right and wrong is wrong.

? Which source best tells you why women do not come back?
* Conversations with these women
- The reporting rate
- A map
> Reasons are in the heads of people.
::

::summary
- Look at a question from at least three sides.
- Contradictions show different definitions, times, people, or a mistake.
- Never take the average of contradictory sources.
- Say how certain a finding is, and why.
::

::read who-general, who-district, who-rhis

@quiz
? Highest coverage 92%, lowest 46%. Which two statements are right?
* The difference is 46 percentage points
* The highest is twice as high as the lowest
- The average must be 69%
- The lowest area is half the size
> The average depends on the size of all areas.

? You want to know what happened to the women who had their first visit in January. Which data do you need?
* Tracker data that follows each woman
- The total of first visits per month
- The stock of iron tablets
- The population of the district
> Totals of different months contain different women.

? Match the source with its blind spot.
Routine data == Does not know people who never come
Household survey == Is rare and not detailed enough for one health centre
Supervision visit == Shows only one day
Community voices == Are not representative
> Together they give a picture.

? Expected 500, first visit 400, fourth visit 180. What is the share of the previous step for the fourth visit?
# 45 | 45% | 45 %
> 180 ÷ 400 = 45%. Of all pregnancies it is 36%.

? What does "missed opportunity" mean?
* A person was in the facility and did not receive a service that was due
- A meeting was cancelled
- A report arrived too late
- A person never came
> It is the cheapest way to more coverage, because the person is already there.

? Deliveries rose by 10 points in districts with a new transport fund, and by 9 points in districts without it. What do you conclude?
* The fund was probably not the main reason for the increase
- The fund explains 10 points
- The fund does harm
- The data is useless
> Without the comparison the fund would have got all the praise.

@module The quarterly review
Now you bring everything together: a review that leads to decisions, and the work that follows.

@lesson Lead a review that decides | 45 | Performance review; Facilitation; Action tracking
obj:
- Plan a review with roles, agenda and material
- Lead a discussion from the finding to the decision
- Follow up actions until they are completed

### Before the review
The review is decided in the two weeks before it.

| When | What |
|---|---|
| Day −14 | Data export is frozen; quality check begins |
| Day −10 | Calls to facilities about outliers and gaps |
| Day −7 | Each facility receives its page: "Please check, and tell us the reason" |
| Day −5 | Team chooses **three** topics with the management |
| Day −3 | Two pages to all participants |
| Day 0 | Review, half a day |
| Day +7 | One page back to each facility |

The most important point is day −7. A facility manager who has seen the numbers of the own facility a week earlier comes with an explanation. Without this, there is an excuse.

### Half a day, three topics
1. **Look back (20 min):** actions of the last quarter, one minute each.
2. **Trust (10 min):** the quality statement.
3. **Three topics (40 min each):** finding in three minutes, questions to understand it (5), causes in small groups (15), proposals (10), decision (7).
4. **Decide (15 min):** the action table is read aloud.
5. **End:** the next date, and thanks to the best improvement, not to the best rank.

Facility teams speak first, the district speaks last. A person who asks questions leads the discussion, and another one writes.

### The action table
| What | Who | By when | Money | Sign that it worked | State |
|---|---|---|---|---|---|
| Repair the boat of Lako | Mr Diallo | 14 Nov | District fund, 1,200 | 8 of 8 sessions held | Open |
| Deliver tests to Bira | Pharmacist | 20 Oct | Regional store | 0 days without tests | Done |

At most seven actions per quarter. The table hangs next to the dashboard, and it is looked at **every month**, for ten minutes. An action that has been "running" for three quarters is either too large or has no owner. Cut it into pieces, or delete it honestly.

### When it becomes difficult
- **"The data is wrong."** "Which value do you have? Let us note both, and check on Thursday."
- **One person talks all the time.** "Thank you. I would like to hear the midwives now."
- **A quarrel about guilt.** "What would have to be different, so that it works with anybody?"
- **No money.** "What can we do without money until the next quarter?"

::steps Plan the review for your district
1. Fix the dates for the whole year, and give them to everybody.
2. Agree with the management on three topics.
3. Freeze the data, check it, and write the statement.
4. Send each facility its page.
5. Build the dashboard in the order of the agenda.
6. Assign the roles: lead, time, writer, technology.
7. Lead the review: ask first, propose later, decide aloud.
8. Send the action table on the same day.
9. Look at the state every month.
::

::lab dhis2-district-review

::example Seven minutes for the decision
In the old reviews the time was always over before the decisions. The new officer writes the times on a large sheet and gives the clock to the driver, who takes his task very seriously. After 33 minutes he says: "Decide now." At first the doctors are amused. In the evening there are six decisions with names on the wall. In the quarter before there were none. Three months later five of the six have been carried out, and everybody wants to keep the driver as timekeeper.
::

::exercise Who says what?
A manager says in the review: "In our area the people are just like that, they do not come." Write a friendly question that leads on.
::answer
For example: "Which people come least often, and what do they tell you when you ask them?" Or: "In the neighbouring area with the same people the share is 20 points higher. What do they do differently?" Both questions lead away from a judgement and towards something that can be checked.
::

::check
? What is the most important step in the week before the review?
* Every facility receives its own numbers and can explain them
- The projector is cleaned
- The ranking is printed
> Surprised people defend themselves, and prepared people explain.

? An action has been "running" for nine months. What do you do?
* Cut it into smaller steps with an owner and a date, or delete it honestly
- Leave it in the table
- Print it in red
> An action that never ends hides that nobody is responsible.
::

::summary
- The two weeks before decide about the quality of the review.
- Three topics, facilities speak first, seven minutes for each decision.
- At most seven actions, with owner, date, money and a sign of success.
- Look at the table every month.
::

::read who-district, who-rhis, dhis2-academy

@lesson Feedback, bulletin and supportive supervision | 40 | Feedback; Bulletins; Supportive supervision
obj:
- Write a one-page feedback for a facility
- Produce a quarterly bulletin that is read
- Use data to prepare and document a supervision visit

### The page for the facility
Every facility that sends data should get something back every quarter. One page is enough:

1. **Your numbers:** five indicators, with last quarter, last year and the target.
2. **What went well:** something concrete. "All reports on time for the third time in a row."
3. **One question:** "Your drop-out rose from 8% to 19% in August. What was going on?"
4. **What we do for you:** "The new refrigerator will arrive on 3 November."
5. **Name and telephone number** of a person who helps.

Compare the facility with itself and with a **group** of similar ones. Do not print a ranking with names. Rankings produce two reactions: shame, and beautiful numbers.

### The bulletin
A bulletin is for everybody: staff, partners, local politics, community. Two pages, four times a year, always with the same structure: one main message, three charts with messages as titles, one map, one story from a facility, the quality statement, the open actions. Write short sentences. Explain abbreviations. Leave out everything that nobody needs. And look at small numbers: no case may be recognised.

### Supervision with data
Supportive supervision is a conversation at the place of work, and not an inspection. Data helps to use the short time well:

- **Before:** look at the last six months in DHIS2. Choose the facility by **need** and not by the distance to the restaurant. Write down two strengths and two questions.
- **During:** begin with what works. Look at the register together, verify one number, watch one service (with the consent of the patient), solve one problem at once.
- **After:** write down two agreements, one for the facility and one for the district. Enter the visit in DHIS2 if there is a program for it. Look at the same numbers before the next visit.

::diagram cycle | Data and supervision help each other
Look at the data and choose a facility by need
Visit, verify, watch, solve one problem
Agree on two actions
Follow them up by telephone
See in the data whether something has changed
::

::steps Prepare a supervision visit in 30 minutes
1. Open the dashboard with the filter for this facility, last 12 months.
2. Write down two good developments.
3. Write down two questions, with numbers.
4. Look at the open outliers and the last verification factor.
5. Read the agreements from the last visit.
6. Pack what was promised. Nothing destroys trust as quickly as forgotten batteries.
7. Call: "We are coming on Tuesday, and these are our two questions."
::

::example Two sentences
For two years the health posts of Tamba had received an email with a table of 60 columns every quarter. Nobody ever answered it. The new officer sends a page with five numbers and one question. Eleven of twelve facilities answer within a week. Nele writes: "The drop-out is high because our only nurse was ill for five weeks. Nobody had asked us before." The district organises a replacement, and writes the rule for the future into the plan.
::

::exercise Improve the feedback
"Your facility is in place 11 of 12. Coverage is insufficient. You are requested to improve it immediately."
::answer
For example: "Thank you for three complete reports on time. Penta 1 rose from 71% to 78%. Fourteen children began and have not come back; in the first half of the year it was five. What has changed since July? We can finance two additional outreach days in November if this helps. Please call Mr Bako by Friday, 0700 000 000."
::

::check
? Which facilities do you visit first?
* Those whose data shows the greatest need or open questions
- Those next to the main road
- The best ones, because it is pleasant there
> Data helps to use the few days well.

? Why should a bulletin not contain a ranking with names?
* It produces shame and embellished numbers instead of improvement
- It needs too much ink
- It is not allowed in DHIS2
> Compare each facility with itself and with a group of similar ones.
::

::summary
- One page back: five numbers, praise, one question, one promise.
- A bulletin always has the same structure and one main message.
- Prepare supervision with data, and agree on two actions.
- Keep your promises, because trust is the basis of good data.
::

::read who-district, who-rhis, cdc-surv

@quiz
? Put it in the right order: what comes first in a review?
* The actions of the last review
- The new results
- The action table for the next quarter
- The bulletin
> Whoever asks about old promises is taken seriously with the new ones.

? How many topics fit into half a day, if each one should end with a decision?
* About three
- Twelve
- All the programmes
- One for each participant
> Forty minutes per topic, from the finding to the decision.

? Which three columns must an action table have at least?
* What
* Who
* By when
- Who is to blame
- Number of the page in the report
> Money and a sign of success make it even better.

? A participant says: "Your number is wrong; we had 60 and not 41." What is the best reaction?
* Write both numbers down, agree when they will be checked, and go on
- Defend the number
- Stop the review
- Change it to 60 at once
> The meeting is not the place to count registers.

? Match the product with its readers.
Page with five numbers and one question == One facility
Bulletin with one main message == All staff, partners, community
Dashboard in the order of the agenda == Participants of the review
Action table == Owners of the actions and the management
> One analysis, four products.

? Supportive supervision begins with a list of the mistakes.
= false
> It begins with what works, and it solves at least one problem on the spot.

@exam
? The coverage with Penta 1 is 131% in the town and 58% in the three villages around it. What do you do first?
* Look at the whole area together, and find out where the village children are vaccinated
- Order more vaccine for the villages
- Cut the value of the town to 100%
- Send a warning to the villages
> Movement between areas often explains neighbours with opposite values.

? Reports received: 97%. The data element "Stillbirths" is empty in 60 of 140 reports. What does this mean?
* The completeness of reports is good, and the completeness of this data element is poor
- There were no stillbirths in 60 facilities
- The 60 reports are missing
- The data element is not needed
> Empty is not zero. Ask whether zeros are entered or left out.

? In which case is the modified z-score better than the z-score?
* When the series already contains one or two extreme values
- When all values are equal
- When only one month is available
- When the values are percentages
> The median hardly reacts to extreme values.

? District A rose by 45% compared with the three years before, and the whole country by 4%. What do you conclude?
* The development differs strongly from the country, so look for the reason
- A works ten times better
- The country has wrong data
- This is normal variation
> The ratio 1.45 ÷ 1.04 = 1.39 lies outside of ±33%.

? You publish a chart with the number of patients on HIV treatment as the sum of twelve months: 58,000. The real number is about 4,900. What was wrong?
* A stock was added up over the months
- The population was too small
- The wrong colour was chosen
- The reports were late
> For stocks take the last value of the period.

? Which map helps most to decide where the outreach team drives next month?
* Bubbles with the number of children not reached, together with roads, rivers and facilities
- Coloured areas with the number of inhabitants
- A satellite picture without data
- A map of the national coverage by region
> The team drives to children and not to percentages.

? What is it called when you look at one question with several independent sources?
# triangulation | data triangulation | triangulating
> Contradictions between the sources are often the most interesting finding.

? Which three facts does a facility need before a review so that it can prepare itself?
* Its own numbers
* The question that will be asked
* The date and the agenda
- The names of the last ones in the ranking
- The opinion of the district about its manager
> Nobody should see the own numbers for the first time in front of others.

? A proposal says: "Training for all 12 facilities." The analysis shows that 8 of 12 outreach sessions in one area were not held because of a broken boat. What do you recommend?
* Repair the boat, because it is the cause that was found
- Training, because it is fair to all
- Both, in twelve equal parts
- Wait for the next quarter
> The action must fit the cause.

@assignment A quarterly review for one district | 100 | 12
Prepare a complete quarterly review with data of your own area (totals only, with permission) or with the synthetic data set of the training country. Submit one document of six to ten pages and the link to, or pictures of, your dashboard.

1. **Analysis plan** on one page: decision, three questions, indicators, comparisons, expected weaknesses.
2. **Data quality:** completeness by area, outliers with the result of the investigation, one pair of related indicators, the denominator test, and the statement "usable for / not usable for".
3. **Analysis:** for each question a chart or a map with a message as its title. At least one pair of rate and number, one cascade with both percentages, and one measure of inequality.
4. **Triangulation table** for one question with at least three sources, and a finding with its degree of certainty.
5. **Review:** agenda with times and roles, the page for one facility, and the action table with at most seven actions.
6. **Reflection:** half a page: what would you do differently, and which question could the data not answer?

No line lists and no data about single persons may be part of the submission.

@rubric
- Analysis plan | 10 | Decision, questions, comparisons and expected weaknesses fit together
- Data quality | 25 | Correct calculations, investigation documented, honest statement
- Analysis | 30 | Right types and options, fair comparison, correct reading, cascade and inequality
- Triangulation and finding | 15 | Three sources, contradictions explained, degree of certainty
- Review and actions | 15 | Realistic agenda, friendly facility page, actions with owner, date and sign of success
- Reflection | 5 | Limits of the data named clearly

@checklist Quarterly desk review
- The decision and three questions are agreed on with the management
- Completeness and timeliness were calculated by area and by facility type
- The last incomplete month is not shown as a trend
- The ten outliers with the greatest effect have been investigated with the facilities
- Pairs of related indicators and the development over time were compared
- The source and the year of the denominators are named
- Every map has a fixed legend and shows "No data"
- Line lists contain only the necessary columns and are shared with named users
- Each facility has received its page one week before the review
- The action table has an owner, a date and a sign of success for each action

@trainer
Plan five days, or ten half days over two months. The course is demanding, and it needs participants who already work with Data Visualizer. Check this with a small task before the course: a line chart with two data items and a target line, in ten minutes.

Preparation: accounts with rights for Data Visualizer, Maps, Line Listing, Data Quality and Dashboard on the training system; a synthetic tracker program with invented children; the list of national indicators with definitions; the last survey report of the country; the national limits for data quality, if they are different from those of WHO. For the lesson about line lists use only invented people.

Suggested days: day 1 plan and indicators; day 2 data quality, with real telephone calls between two rooms; day 3 Data Visualizer and Maps; day 4 line lists, dashboard, comparison and cascade; day 5 triangulation, and a complete review with roles, observed by the other half of the group.

Let the groups work with the **same** data and compare their findings: they will differ, and the reasons are the best lesson of the course. Watch for these mistakes: beginning with the software instead of the question; correcting values without the facility; colouring numbers on a map; two axes; adding up stocks; twenty actions. After the course, agree on a video call after the next real review of every participant.

@glossary
- Annualised indicator: an indicator in which a monthly number is converted to a year, so that it fits a yearly population
- Cascade: the number of people at each step of a service, shown as bars
- Choropleth map: a map with coloured areas, suitable for rates
- Desk review: assessment of data quality with the data in the system, without a visit
- Enrollment: the entry of a person into a DHIS2 tracker program
- Interquartile range: the distance between the lower and the upper quarter of the values
- Legend set: agreed limits and colours for tables, charts and maps
- Missed opportunity: a person was present and did not receive a service that was due
- Modified z-score: a measure of the distance of a value from the median
- Pivot table: a table whose rows and columns can be exchanged and grouped
- Stock and flow: a stock is counted at one point in time (patients on treatment), a flow during a period (new patients)
- Triangulation: looking at one question with several independent sources
- Verification factor: number in the source divided by the number in DHIS2
