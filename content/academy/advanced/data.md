@course adv-data
academy: advanced
code: ADH 630
level: 6
levelname: Advanced · Data science
title: Health Data Science and Artificial Intelligence
difficulty: Expert
version: Python 3 with pandas and scikit-learn, SQL, Power BI, QGIS and DHIS2 analytics. The Python examples were run with pandas 3.0 and scikit-learn 1.9
reviewed: December 2026
tags: Python, SQL, Power BI, DHIS2, data cleaning, statistics, machine learning, AI, surveillance, GIS, visualization
professions: data_officer, public_health, other
summary: Turn health data into decisions with Python, SQL, statistics, maps, surveillance methods, predictive models and a careful use of artificial intelligence.
description: This course follows one invented outbreak and one set of routine data from the raw file to the decision. You clean data with Python, analyse it with SQL, use rates and confidence intervals, build dashboards with DHIS2 and Power BI, draw honest charts and maps, detect an outbreak early, train and judge a predictive model, and decide when artificial intelligence helps and when it harms. All numbers in the examples come from the training data of the academy, so you can repeat each step.
audience: Data managers, epidemiologists, HMIS officers, analysts, researchers, and developers who work with health data.
prereq: DHIS2 201 or equal experience with health indicators; Basic use of a spreadsheet; A computer for the optional Python exercises
icon: 📊

@intro
On 4 August a nurse in Kora writes 24 cases into her weekly report. Is this many? In the same week of the last year there were 6. In the week before there were 17. In the neighbouring district nobody has reported for two weeks. These three sentences are already data science: compare, look at the trend, and notice what is missing.

Many people think that data science begins with a clever algorithm. In health it begins with a question of a person who must decide: Do we send a team? Do we order more vaccines? Do we call this patient? This course teaches the tools, but always in this order: question, data, doubt, method, decision. You will find that most of the work is cleaning, that a simple rate often beats a complicated model, and that the sentence "we do not know" can be the most professional result of an analysis.

@outcomes
- Plan an analysis from the question to the decision
- Clean and document data with Python
- Analyse line lists and routine data with SQL
- Use rates, confidence intervals and tests correctly
- Combine DHIS2 analytics and Power BI in a data product
- Design honest charts and maps
- Detect an outbreak, and describe it by time, place and person
- Train, judge and monitor a predictive model
- Assess an artificial intelligence tool for health

@competencies
- Asks who will decide what with the result
- Documents each step, so that another person gets the same number
- Communicates uncertainty in normal words
- Protects people in small numbers, maps and models

@module Prepare the data
80% of the work, and 100% of the trust.

@lesson The question, the process and Python | 50 | Python
obj:
- Formulate a question that leads to a decision
- Describe the steps of an analysis
- Use pandas for the first look at a file

### A good question
"Make an analysis of malaria" is not a question. Ask the person: What will you do differently if the number is high? If the answer is "nothing", you can save the work. A good question has four parts: **who, what, compared with what, for which decision**. For example: "Which health centres had fewer malaria tests than fever cases in the last three months, so that we can send tests there on Monday?"

### The process
1. **Question** and decision
2. **Data**: source, period, definition, permission
3. **First look**: size, columns, missing values, strange values
4. **Cleaning**, with a written list of all changes
5. **Analysis**: first simple, then complex only if needed
6. **Check**: a second person, a second way, a second source
7. **Communication**: one message, one chart, one recommendation
8. **Storage**: code, data version and result together

### Why Python?
A spreadsheet is good for a quick look. But after 40 clicks nobody knows what was done. A program is a **recipe**: it runs again next month, and another person can read it. Python with the library **pandas** is free, and is used everywhere. R is an equally good choice for statistics.

```python
import pandas as pd

df = pd.read_csv("surveillance-messy.csv")
print(df.shape)                  # (163, 10): 163 rows, 10 columns
print(df.dtypes)                 # which type has each column?
print(df.isna().sum())           # how many values are missing?
print(df["sex"].value_counts())  # F 79, M 77, male 4, female 3
```

Four lines, and you already know that somebody wrote the sex in two ways. The file is a part of this academy: a list of cases of an invented outbreak.

### Work so that others can repeat it
- The raw file is never changed. Write results into a new file.
- One folder for each project: `data-raw`, `data-clean`, `code`, `results`, and a file `README`.
- Set the *seed* for random numbers.
- Write the versions of the libraries into a file.
- Never put names of patients into a notebook that is shared.

::diagram cycle | From the question to the decision
Question of a person who decides
Data with definition and permission
First look and cleaning
Simple analysis
Check by a second person
Message and recommendation
Decision and new question
* Question of a person who decides: No decision, no analysis.
* Check by a second person: Finds what you cannot see any more.
::

::steps Begin an analysis
1. Talk with the person who will decide. Write the question in one sentence.
2. Ask: which result would change your decision?
3. Find the data, its definition and the permission to use it.
4. Create the folder with the raw data, and make it read-only.
5. Look at shape, types, missing values and the frequency of categories.
6. Write a list of everything that surprises you.
7. Show this list to a person who collects the data, before you clean anything.
8. Agree on the form of the result: one page, one chart, one meeting.
::

::example 0 is not nothing
An analyst compares the number of deliveries of 60 health centres. Nine have the value 0. He writes: "Nine centres have no deliveries and should be closed." The head of the district knows them. Four are really without a maternity. Three did not report, and the export replaced the empty value by 0. Two had sent the report too late. "0", "not reported" and "not applicable" are three different things. The first question after each import is: what does an empty cell mean here?
::

::exercise Improve the question
Rewrite: (a) "Give me all data about vaccinations." (b) "Is our programme good?" (c) "Find something interesting with artificial intelligence."
::answer
(a) "In which health centres did more than 10% of the children start the vaccination but not finish it, from January to June, so that the supervisor visits the ten worst ones in July?" (b) "Did the percentage of women with four antenatal visits increase in the districts with home visits, compared with the districts without them, in the last 12 months, so that the ministry can decide about the extension?" (c) "Which patients with tuberculosis treatment will probably miss the next appointment, so that a health worker can call 30 of them each week?" The third question names the decision and the capacity: 30 calls. Then you know which model is useful.
::

::check
? What do you ask before you begin an analysis?
* Which decision depends on the result?
- Which colour do you like?
- How many slides?
> Without a decision, the work has no use.

? Why do you never change the raw file?
* Every step must be possible to repeat
- It is too large
- It is forbidden by Python
> Results go into new files.
::

::summary
- A question has a person, a comparison and a decision.
- Look at the shape, types, missing values and categories first.
- A program is a recipe that others can repeat.
- Empty, zero and "not applicable" are different.
::

::read python, pandas, who-rhis

@lesson Data cleaning and quality | 55 | Data Cleaning; Data Quality
obj:
- Find duplicates, impossible values and mixed formats
- Clean with rules, and document each change
- Separate correction from invention

### What is wrong in this file?
The file `surveillance-messy.csv` has 163 rows. A systematic look finds:

| Problem | Rows | Rule |
|---|---|---|
| Identical rows | 3 | Remove the copy |
| Date as `22/06/2026` instead of `2026-06-22` | 7 | Convert with an explicit format |
| District in capital letters | 5 | Write in one way |
| `male`, `female` instead of `M`, `F` | 7 | Translate |
| `pos` instead of `Positive` | 4 | Translate |
| Negative age | 5 | Set to missing, **and ask** |
| Report before the beginning of the illness | 4 | Do not guess. Ask |

The first five can be repaired by a rule. The last two cannot. An age of −11 may be 11, or 1, or a typing error in another field. If you simply remove the minus, you **invent** data.

### The code
```python
df = df.drop_duplicates()
df["district"] = df["district"].str.title()
df["sex"] = df["sex"].replace({"male": "M", "female": "F"})
df["lab_result"] = df["lab_result"].replace({"pos": "Positive"})

iso = pd.to_datetime(df["date_onset"], format="%Y-%m-%d", errors="coerce")
dmy = pd.to_datetime(df["date_onset"], format="%d/%m/%Y", errors="coerce")
df["date_onset"] = iso.fillna(dmy)
df["date_report"] = pd.to_datetime(df["date_report"], format="%Y-%m-%d")

to_verify = df[(df["age_years"] < 0) | (df["date_report"] < df["date_onset"])]
to_verify.to_csv("to-verify.csv", index=False)      # 9 cases for the telephone
```

Two formats are read with two **explicit** rules. If you let the program guess, 03/07 becomes 7 March in one row and 3 July in the next.

### Three lists
A clean project has three outputs: the clean file, the list for verification with the source, and the **log of changes** (rule, number of rows, date, name). If somebody asks "Why 160 and not 163?", you answer in ten seconds.

### Missing values
Why is a value missing? If people with severe disease have fewer laboratory results, the average of the available results is wrong. Say how many are missing, look whether they are different from the others, and be careful with every method that fills gaps.

### Quality at the source
The best cleaning is the one that you do not need next month. If 7 of 163 dates have another format, look at the form. One telephone had another language setting. Correcting it takes one minute.

::diagram flow | Rule or question?
Strange value > Is the correct value certain?
Is the correct value certain? > Repair with a rule: yes
Is the correct value certain? > List for verification: no
List for verification > Answer from the source
Answer from the source > Corrected
Answer from the source > Stays missing: nobody knows
* Is the correct value certain?: If you must guess, the answer is no.
* Repair with a rule: For example male to M. Write rule, number of rows, date and name into the log of changes.
* Corrected: This also goes into the log, with the source.
::

::steps Clean a line list
1. Copy the raw file, and count rows and columns.
2. Remove identical rows, and look at rows with the same ID and different content.
3. List the different values of each category, and translate them with a table.
4. Convert dates with explicit formats. Count the rows that could not be read.
5. Check the limits: age 0 to 110, dates in the correct period, coordinates in the country.
6. Check pairs of values: report after onset, pregnancy only for women in the possible age.
7. Write the list for verification, and call the source.
8. Save the clean file, the log and the code with one version number.
::

::lab adv-cleaning
::lab adv-python-local

::example The coldest patient
A file contains body temperatures. 3% of them are between 96 and 104. A program removes all values above 45 as "impossible". Exactly the patients with fever from two clinics disappear, because these clinics measure in Fahrenheit. The analysis says that fever is rare in the south. The correct rule would have been: values between 90 and 110 are converted, and marked. An "impossible" value is a message. First ask what it wants to tell you.
::

::exercise Rule or question?
Decide: (a) weight `7,4` with a comma. (b) weight 74 kg for a child of eight months. (c) village "Mandi", "mandi " and "MANDI". (d) two rows with the same name, date of birth and village, but another date of onset, 30 days apart.
::answer
(a) Rule: replace the comma by a point, if the whole column was made in a country that uses the comma. Check that nobody used it for thousands. (b) Probably 7.4, but you do not know. Put it on the list, or set it to missing if nobody can be asked. If you correct 40 such cases by dividing by ten, say so in the report. (c) Rule: remove spaces, and write in one way. (d) Question: it can be a second illness, a second visit for the same illness, or two people. Use the definition of the case: after how many days is it a new case? Do not delete automatically.
::

::check
? An age is −11. What do you do?
* Set it to missing, and ask the source
- Change it to 11
- Leave it
> If you guess, you invent data.

? What belongs into the log of changes?
* Rule, number of rows, date and name
- Only the final number
- The password
> Then every number can be explained.
::

::summary
- Repair with a rule only what is certain.
- Use explicit formats for dates.
- Clean file, verification list and log belong together.
- Look for the reason at the source.
::

::read pandas, who-dqa, python

@lesson SQL for analysis | 50 | SQL
obj:
- Build tables by time, place and person with SQL
- Calculate rates with a denominator
- Use window functions for trends

### The training database
The table `linelist` has 360 cases with district, date of onset, date of the report, age, sex, laboratory result and outcome. The table `population` has the number of people in each district.

### Time, place, person
```sql
SELECT CASE WHEN age_years < 5 THEN '0-4'
            WHEN age_years < 15 THEN '05-14'
            WHEN age_years < 50 THEN '15-49'
            ELSE '50+' END AS age_group,
       COUNT(*) AS cases,
       SUM(outcome = 'Died') AS deaths
FROM linelist
GROUP BY age_group;
```

`CASE` creates groups. `SUM(outcome = 'Died')` counts, because a true condition has the value 1. In other databases write `SUM(CASE WHEN outcome = 'Died' THEN 1 ELSE 0 END)`.

### A number needs a denominator
Kora has 79 confirmed cases and Lako 44. Is Kora worse? Compare per 100,000 people:

```sql
SELECT l.district, COUNT(*) AS confirmed,
       ROUND(COUNT(*) * 100000.0 / p.population, 1) AS per_100000
FROM linelist l
JOIN population p ON p.district = l.district
WHERE l.lab_result = 'Positive'
GROUP BY l.district, p.population
ORDER BY per_100000 DESC;
```

The result: Kora 43.4, Lako 36.4, Wote 24.5, Tamba 13.5. The difference between Kora and Lako becomes much smaller, and Wote, with only 24 cases, comes before Tamba.

### Window functions
A window function looks at neighbouring rows without grouping them. The moving average over three weeks makes a trend visible:

```sql
WITH weekly AS (
  SELECT strftime('%Y-%W', date_onset) AS week, COUNT(*) AS cases
  FROM linelist GROUP BY week
)
SELECT week, cases,
       cases - LAG(cases) OVER (ORDER BY week) AS change,
       ROUND(AVG(cases) OVER (ORDER BY week ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS mean_3_weeks
FROM weekly;
```

`LAG` takes the value of the row before. `WITH` gives a name to a step, so that people can read the query. (PostgreSQL uses `to_char(date_onset, 'IYYY-IW')` for the week.)

### The trap of the last weeks
The last weeks always look better than they are, because the reports are not complete. The delay between onset and report is 3.7 days on average here, and up to 12 days. Mark the last two weeks in every chart as "not complete".

::diagram layers | Time, place and person in SQL
Time: Week of onset | Change | Moving average
Place: District | Cases per 100,000
Person: Age group | Sex | Outcome
Quality: Delay | Missing results | Duplicates
* Place: Always with the population as the denominator.
* Quality: Look at it before you interpret the rest.
::

::steps Describe an outbreak with SQL
1. Count the cases, the tested ones and the confirmed ones.
2. Group by week of onset, not by week of the report.
3. Add the change to the week before and the moving average.
4. Join the population, and calculate cases per 100,000.
5. Create age groups that match the available population data.
6. Calculate the deaths among cases with a **known** outcome.
7. Calculate the delay between onset and report for each district.
8. Write under each table: definition, date of the data, and what is not complete.
::

::lab adv-surveillance-sql

::example Two mortality rates
9 people have died in the line list of 360 cases. The first report says: case fatality 2.5%. The second says 2.8%. Both are correct calculations: 9 of 360, and 9 of 322 with a known outcome. 38 patients are still ill, or nobody knows how they are. At the beginning of an outbreak this difference is large, because many outcomes are open. The team writes both numbers with the explanation, and the discussion takes one minute and not one week.
::

::exercise Which query is wrong?
A colleague calculates the positivity rate: `SELECT SUM(lab_result='Positive')*100.0/COUNT(*) FROM linelist` and gets 46.7%. What would you change?
::answer
82 of the 360 people were not tested. They are in the denominator, although they cannot be positive. The positivity rate is positive among **tested**: `SELECT SUM(lab_result='Positive')*100.0/SUM(lab_result IN ('Positive','Negative')) FROM linelist` gives 168 of 278 = 60.4%. In addition, show how many were not tested, by district and week. If tests become rare, the positivity rate rises, because only the most severe cases are tested. Then it says something about the supply and not about the disease.
::

::check
? Why do you divide by the population?
* A large district has more cases also with the same risk
- To make the number smaller
- It is not necessary
> Rates make districts comparable.

? Why do the last weeks of a curve always look better?
* Reports arrive with a delay
- The disease is afraid of statistics
- The query is slow
> Mark them as not complete.
::

::summary
- Describe by time, place and person.
- Rates need the correct denominator.
- Window functions show changes and moving averages.
- The last weeks are not complete.
::

::read postgres, cdc-surv, who-rhis

@quiz
? Match the problem with the action.
Identical rows == Remove the copy with a rule
Age of −11 == Set to missing and ask the source
Date as 22/06/2026 == Convert with an explicit format
Village with a space at the end == Remove the space with a rule
> Certain things get a rule, uncertain things get a question.

? A district has 40 cases and 80,000 people. How many cases per 100,000?
# 50 | fifty
> 40 / 80,000 × 100,000 = 50.

? Which question leads to a decision?
* Which ten health centres need malaria tests on Monday?
- How is malaria?
- Can you do something with AI?
- Which chart is the most colourful?
> A person, a comparison and an action.

? What belongs to a repeatable analysis?
* The raw file stays unchanged
* The code and the log are stored
- Changes are made by hand in the final table
- Only one person knows the steps
> Another person must get the same number.

? 60 of 200 patients were not tested, and 70 were positive. What is the positivity rate?
* 50%
- 35%
- 70%
- 30%
> 70 of the 140 tested people.

? If a value is missing, it is best to write 0.
= false
> Zero is a value. Missing means that we do not know.

@module Understand and show
Numbers with their uncertainty, and pictures that do not lie.

@lesson Statistics for health decisions | 55 | Statistical Analysis
obj:
- Describe data with suitable measures
- Interpret confidence intervals and p-values in normal words
- Recognise confounding and other errors

### Describe
For values with a few extreme numbers, the **median** is better than the mean. The delay in reporting: median 3 days, mean 3.6, maximum 11. "Half of the cases are reported within three days" is a sentence that everybody understands.

### Uncertainty
In a survey, 45 of 100 children were fully vaccinated. The truth in the district is probably not exactly 45%. The **95% confidence interval** goes from about 35% to 55%. If we repeated the survey many times, about 95% of such intervals would contain the true value. With 1,000 children and the same percentage, the interval is 42% to 48%.

For a proportion `p` and `n` people you can calculate roughly: `p ± 1.96 × √(p(1−p)/n)`. With small numbers or values near 0% or 100%, use a better method, for example the one of Wilson.

### Compare
Two groups: in the villages with home visits, 62 of 100 women had four visits, and in the others 48 of 100.

- **Difference**: 14 percentage points
- **Risk ratio**: 0.62 / 0.48 = 1.29
- **p-value**: how surprising would this difference be if there were no real difference? Here about 0.05.

A p-value is **not** the probability that the hypothesis is true. "Significant" does not mean "important". With 100,000 people, a difference of 0.3 points can be significant and useless. Always show the size of the effect with its interval.

### Three traps
1. **Confounding**: people who drink coffee have more lung cancer, because they smoke more often. The third factor explains both. In our example: do home visits happen in the richer villages?
2. **Selection**: hospital data shows people who come to the hospital. Those who are too far away are invisible.
3. **Many tests**: if you compare 20 districts, one of them will look "significant" by chance.

### Time and cause
A new programme starts in March, and in June the numbers are better. Perhaps they improve every June, because the rain has ended. Compare with the same months of earlier years, and with districts without the programme.

::diagram flow | Is the programme the reason?
Numbers are better after the start > Better in the same months of earlier years?
Better in the same months of earlier years? > Season: yes
Better in the same months of earlier years? > Better in other districts too?: no
Better in other districts too? > General trend: yes
Better in other districts too? > Did the way of counting change?: no
Did the way of counting change? > New definition: yes
Did the way of counting change? > The programme is a possible reason: no
* The programme is a possible reason: Possible, not proven. Say it like this.
::

::steps Compare two groups honestly
1. Write the question, and which difference would be important in practice.
2. Describe both groups: size, age, sex, distance, season.
3. Calculate the difference and its 95% confidence interval.
4. Ask whether the interval contains values that would change your decision.
5. Look for a third factor. Compare within similar groups.
6. Count how many comparisons you have made in total.
7. Write the result in one sentence without technical words.
8. Write what the data cannot say.
::

::example The best hospital
Hospital A has a mortality of 4%, hospital B 9%. The newspaper calls B "the hospital of death". An analyst divides the patients by severity. Among light cases, A has 2% and B 1%. Among severe cases, A has 20% and B 14%. B is better in **both** groups. But 60% of the patients of B are severe, because A sends them there. This surprise has a name, Simpson's paradox. It is a good reason to ask "Who are these patients?" before you compare two numbers.
::

::exercise Interpret
A report says: "The new reminder by SMS increased the attendance from 71% to 74% (95% confidence interval of the difference: −2 to +8 points, p = 0.24). The method does not work." Is this conclusion correct? What would you write?
::answer
No. "Not significant" does not mean "no effect". The interval contains a small loss of 2 points, no effect, and a gain of 8 points, which would be useful. The study was too small to decide. A better text: "In this study, the attendance was 3 points higher with the reminder. The data fits with an effect between −2 and +8 points. If a gain of 5 points would justify the cost, we need a larger study." Also ask: were both groups similar, and did all people receive the message?
::

::check
? What does a wide confidence interval tell you?
* The estimate is uncertain, often because of small numbers
- The result is wrong
- The effect is large
> More data makes it narrower.

? p = 0.03. Which sentence is correct?
* Such a difference would be surprising if there were no real difference
- The hypothesis is true with 97%
- The effect is important
> Look at the size of the effect too.
::

::summary
- Use the median for skewed data, and always show the size of the groups.
- Confidence intervals say more than p-values.
- Look for confounding, selection and chance.
- Better after the start does not prove the reason.
::

::read cdc-surv, python, sklearn

@lesson DHIS2 analytics and Power BI | 50 | DHIS2 Analytics; Power BI
obj:
- Decide what belongs in DHIS2 and what in Power BI
- Connect data in a repeatable and safe way
- Build a model with correct measures

### Two tools, two tasks
**DHIS2** is close to the source. Dashboards, maps and tables are ready for every user with the correct rights, also in a district. **Power BI** is strong when you combine several sources: DHIS2, stock, finance, population, and when you need a special model. Before you build something in Power BI, ask: could the standard dashboard do it? A second system needs a licence, an owner and updates.

### How data comes out of DHIS2
The analytics interface returns aggregated data for *what, when, where*:

```
GET /api/analytics.json?dimension=dx:iPenta3cov1&dimension=pe:LAST_12_MONTHS&dimension=ou:LEVEL-3;USER_ORGUNIT
```

Rules:
1. Use an own account with only the rights that are needed, and a personal access token. Never the password of a person.
2. Take **indicators** from DHIS2 and do not calculate them again. Otherwise two definitions exist.
3. Load once per day, after the analytics tables were built. Not every five minutes.
4. Store the date of the data and show it on the page.

### The model in Power BI
Think in a **star**: one table with facts (values), and around it tables that describe them: date, place, indicator. Do not put everything into one wide table.

A frequent error is the average of percentages. District A: 10 of 20 children = 50%. District B: 900 of 1,000 = 90%. The average is not 70%. It is 910 of 1,020 = 89%. In DAX, write the calculation with the sums:

```
Coverage = DIVIDE ( SUM ( Facts[numerator] ), SUM ( Facts[denominator] ) )
```

### Rights and publication
Row-level security shows each district only its own data. "Publish to web" makes a report public for everybody in the world, without a sign-in. It is the wrong button for health data. Decide before the first publication: who may see what?

### Repeatable
Document sources, steps in Power Query, measures and owner on one page. If the owner leaves, the dashboard must live on.

::diagram flow | A data product with several sources
DHIS2 analytics > Daily load
Stock system > Daily load
Population table > Daily load
Daily load > Checks: counts and dates
Checks > Star model
Checks > Message to the owner: failed
Star model > Report with row-level security
Report with row-level security > Decision in the weekly meeting
* Checks: An empty load must not replace the data of yesterday.
* Decision in the weekly meeting: Without it, the report is decoration.
::

::steps Build a small data product
1. Name the meeting in which it will be used, and the three questions of this meeting.
2. Draw the pages on paper with the people who will use it.
3. Decide for each number: source, definition, owner.
4. Build in DHIS2 first. Continue in Power BI only for what is missing.
5. Create the star model, and write the measures with sums.
6. Compare ten numbers by hand with the source.
7. Set rights, daily update, and an alarm if it fails.
8. After four weeks, ask which page nobody opened, and delete it.
::

::lab adv-analytics-api

::example 43 dashboards
A ministry has 43 dashboards. An analyst counts the visits: five are used every week, eleven once per quarter, and 27 have not been opened for half a year. Three of them show different numbers for the same coverage, because each one had its own formula. The ministry keeps nine, with an owner and a definition page. The analysts have two more days per week, and use them for the questions that the districts ask. Deleting is a part of data science.
::

::exercise Correct the measure
A report shows the coverage of a region as the average of the coverage of its districts: 62%, 88%, 35%, 91% = 69%. The numbers behind them are 124 of 200, 880 of 1,000, 70 of 200 and 546 of 600. What is the correct value, and which question does the wrong number answer?
::answer
Correct: (124 + 880 + 70 + 546) / (200 + 1,000 + 200 + 600) = 1,620 / 2,000 = 81%. This is the percentage of children in the region who were reached. The value 69% answers another question: how is the average **district** doing, if each district counts the same, small or large? Both can be useful, but the name must be clear. For the supply of vaccines you need the children. For the support of the weak districts, look at 62% and 35%, not at an average at all.
::

::check
? Where do you take the definition of a coverage indicator from?
* From DHIS2, one definition for all
- You calculate it again in each report
- From the newspaper
> Two definitions create two truths.

? Which function is dangerous for health data?
* Publish to web
- Row-level security
- Save
> Everybody with the link can see it.
::

::summary
- DHIS2 for routine use, Power BI for combined sources and special models.
- Own account, daily load, date of the data, one definition.
- Calculate rates with sums, and not with averages of percentages.
- Protect with row-level security, and delete what nobody uses.
::

::read dhis2-api, dhis2-use, powerbi

@lesson Charts that tell the truth | 45 | Data Visualization
obj:
- Choose the chart for the message
- Remove everything that distracts or misleads
- Make charts accessible

### One message
Before you draw, finish this sentence: "This chart shows that …". If you cannot, do not draw yet. The sentence becomes the title: not "Malaria 2026", but "Malaria cases doubled in Kora in August".

| Message | Chart |
|---|---|
| Change over time | Line |
| Cases of an outbreak | Bars without gaps (epidemic curve) |
| Comparison of categories | Horizontal bars, sorted |
| Part of a whole | One bar with parts, or simply the number |
| Relation of two values | Points |
| Distribution | Histogram or box plot |
| Place | Map with rates |
| A few exact values | Table |

A pie with nine pieces answers no question. A 3D chart changes the sizes.

### How charts lie
1. The axis of a **bar** chart does not begin at 0. A difference of 2% looks like the double.
2. Two axes with different scales create a relation that does not exist.
3. Only the good months are shown.
4. Absolute numbers on a map: you see where many people live.
5. The last incomplete week looks like a success.

### Clean
Remove borders, shadows, most of the grid lines and the legend, if you can write the name directly at the line. Use grey for everything that is context, and **one** strong colour for the message.

### For everybody
- About one man in twelve cannot distinguish red and green well. Use blue and orange, and write labels.
- Text at least 12 points, contrast high.
- Describe the message in the text below, for people who use a screen reader or a small telephone.
- Numbers with units, and the source with a date.

### Tell a story
Beginning: what is the situation? Middle: what has changed? End: what should we do? Three charts are enough for most meetings.

::diagram flow | From the message to the chart
Message in one sentence > Change over time: line
Message in one sentence > Comparison: sorted bars
Message in one sentence > Relation: points
Message in one sentence > Place: map with rates
Change over time > Title is the message
Comparison > Title is the message
Relation > Title is the message
Place > Title is the message
* Title is the message: The reader knows it after three seconds.
::

::steps Improve a chart
1. Write the message as a sentence. Make it the title.
2. Check whether the kind of chart fits the message.
3. Begin the axis of bars at 0.
4. Sort by value, not by the alphabet.
5. Remove everything that is not needed: border, shadow, 3D, most colours.
6. Write names directly at the lines, and one important number.
7. Print it in black and white. Is it still understandable?
8. Show it to a colleague for five seconds, and ask: "What did you see?"
::

::example The red arrow
A poster shows the number of measles vaccinations as three syringes. The second one is twice as high as the first one, because the number has doubled. But it is also twice as wide. The eye sees an area that is four times larger. The people in the meeting remember "four times". The next poster has two plain bars, 4,100 and 8,300, and the title: "Vaccinations doubled after the evening opening hours". Nobody praises the design. Three districts extend their opening hours.
::

::exercise Choose
Which chart and which title? (a) Coverage of 14 districts in this year. (b) Cases of an outbreak per week by laboratory result. (c) Distance to the health centre and the number of visits of 300 women. (d) The budget: 82% salaries, 11% medicines, 7% others.
::answer
(a) Horizontal bars, sorted, with a line for the target. Title: "Five of 14 districts are below 80%". The five in the strong colour. (b) Epidemic curve with stacked bars per week of onset, confirmed at the bottom, others in grey. Title: "Cases peaked in the week of 24 August", with a mark for the incomplete weeks. (c) Points with a trend line. Title: "Women who live more than 10 km away come half as often" if the data shows it. (d) One bar with three parts, or a sentence. Three numbers do not need a pie.
::

::check
? The axis of a bar chart begins at 90. What happens?
* Small differences look large
- Nothing
- The chart becomes more exact
> The length of a bar is its message, so it needs the zero.

? What is a good title?
* "Malaria cases doubled in Kora in August"
- "Chart 7"
- "Data"
> The title is the message.
::

::summary
- One chart, one message, and the title says it.
- Bars begin at zero, and rates belong on maps.
- Remove decoration, and use one strong colour.
- Test with five seconds, in black and white, and with colour blindness in mind.
::

::read who-rhis, dhis2-use, powerbi

@quiz
? The delays are 1, 2, 2, 3 and 40 days. Which value describes the typical case?
* The median, 2 days
- The mean, 9.6 days
- The maximum
- The sum
> One extreme value pulls the mean.

? A confidence interval of a difference goes from −2 to +8 points. What does it mean?
* No effect and a useful effect are both possible
- The method does not work
- The method certainly works
- The calculation is wrong
> The study was too small to decide.

? District A: 5 of 10. District B: 95 of 100. What is the coverage of both together, in percent, rounded?
# 91 | 91%
> 100 of 110 = 90.9%.

? Match the message with the chart.
Change over 24 months == Line
Comparison of 14 districts == Sorted bars
Cases of an outbreak per week == Epidemic curve
Distance and number of visits == Points
> The message chooses the chart.

? What makes a chart accessible?
* Colours that also work for colour-blind people
* A text that describes the message
- Very small letters
- 3D effects
> Think of a small telephone in the sun.

? If hospital B has a higher mortality than hospital A, B is worse.
= false
> Perhaps B receives the more severe patients.

@module Detect, predict and decide
Outbreaks, maps, models and artificial intelligence.

@lesson Disease surveillance and early detection | 55 | Disease Surveillance
obj:
- Explain indicator-based and event-based surveillance
- Detect an unusual increase with a threshold
- Describe an outbreak and estimate its growth

### Two ways to hear about an outbreak
- **Indicator-based**: weekly numbers from facilities. Complete, but slow.
- **Event-based**: a rumour, a call of a teacher, many dead birds, a message in the media. Fast, but it needs a check.

A good system has both, and answers within a short time. A common target is **7-1-7**: detect within 7 days, notify within 1 day, complete the first response within 7 days.

### Case definitions
*Suspected*, *probable*, *confirmed*. The definition decides who is counted. If it changes during the outbreak, the curve jumps. Mark the date of the change in the chart.

### Threshold
How do you know that 24 cases are too many? Compare with the same weeks of the last five years. A simple alarm limit is **mean plus two standard deviations**. With earlier values of 6, 8, 5, 9 and 7, the mean is 7, the standard deviation about 1.6, and the limit about 10. 24 is far above it. For rare diseases such as measles, Ebola or cholera, **one** confirmed case is an alarm.

### Look at the curve
In the training data, the cases per week are 1, 1, 2, 3, 3, 5, 8, 12, 17, 24, 33, 41, 48, and then they fall. From week 6 to week 10 they grow from 5 to 24. The **doubling time** can be estimated: ln(2) × 4 weeks / ln(24/5) = 0.693 × 4 / 1.57 ≈ 1.8 weeks. If nothing changes, the number doubles in about 12 days. This sentence convinces a budget committee better than a table.

### R
**R** is the average number of people whom one case infects. Above 1, the outbreak grows. Below 1, it disappears. Estimates need the time between generations and complete data, so use tools such as *EpiEstim* and speak about uncertainty.

### Act with incomplete data
You will never have complete data at the right moment. Write: what we know, what we do not know, what we do now, and when the next report comes.

::diagram flow | From the signal to the response
Weekly number or rumour > Check within 24 hours
Check within 24 hours > False alarm: closed with a note
Check within 24 hours > Is it above the threshold?
Is it above the threshold? > Watch daily: no
Is it above the threshold? > Notify: yes
Notify > Field team: samples, line list, first measures
Field team > Describe by time, place and person
Describe by time, place and person > Measures and next report
* Check within 24 hours: A telephone call is often enough.
* Notify: Do not wait for perfect data.
::

::video y-outbreak

::steps React to a signal
1. Write down the source, time, place, number and symptoms.
2. Call the facility: is it real, are there more cases, are health workers ill?
3. Compare with the threshold and with neighbouring facilities.
4. Notify on the same day after the national rule.
5. Agree on a case definition, and start a line list with a unique number for each case.
6. Take samples, and protect the staff.
7. Draw the curve by date of onset, a map and a table by age and sex.
8. Send a report with known, unknown, action and time of the next report.
::

::lab adv-outbreak

::example The silent district
During the outbreak, Kora, Lako and Wote report every week. The curve of Tamba shows zero for three weeks. The newspaper writes: "Tamba is safe." The analyst looks at the completeness of the reports: 2 of 19 facilities have reported. The network of Tamba was damaged by a storm. A team drives there and finds 31 cases. On a surveillance map, "no report" needs an own colour. It is not green.
::

::exercise Calculate
In the same week of the last five years there were 12, 15, 11, 14 and 13 cases. This week there are 19. Is this an alarm with the rule "mean plus two standard deviations"? What else do you want to know?
::answer
Mean 13. The standard deviation of the five values is about 1.6. Limit: 13 + 2 × 1.6 ≈ 16.2. 19 is above the limit, so there is an alarm, and you check it. Ask: is the number of reporting facilities the same as in earlier years? Has the case definition or the test changed? Are the cases in one place or spread out? Which age? Is there a severe case or a death? What do the neighbours report? A threshold does not say "outbreak". It says "look today".
::

::check
? A district has reported zero cases for three weeks. What do you check first?
* The completeness of its reports
- Nothing, zero is good
- The colour of the map
> No report is not the same as no case.

? What is a doubling time?
* The time in which the number of cases becomes twice as large
- The time for two reports
- The length of the illness
> It helps to explain the urgency.
::

::summary
- Use indicators and events, and check signals within a day.
- Thresholds say "look", not "outbreak".
- Describe by onset, place and person, with known and unknown.
- No report has its own colour.
::

::read cdc-surv, who-rhis, dhis2-who

@lesson Maps and geospatial analysis | 50 | GIS; Geospatial Health Analysis
obj:
- Explain points, lines, areas, layers and coordinate systems
- Create an honest map of rates
- Analyse distance and access

### The building blocks
A **GIS** (geographic information system) shows layers: health facilities (points), roads (lines), districts (areas), population or elevation (raster, a grid of cells). **QGIS** is free and strong. DHIS2 contains simple maps. In Python, *GeoPandas* helps.

### Coordinates
Latitude (north and south) and longitude (east and west), for example 9.0157, 11.9839. Three frequent errors:

1. The two numbers are exchanged. The health centre lies in the sea.
2. `0, 0` as a replacement for "unknown". Hundreds of points in the Gulf of Guinea.
3. Different **coordinate systems**. GPS uses WGS 84 (EPSG:4326) in degrees. For distances in metres you need a projected system that fits your region, for example a UTM zone.

### A map of areas
For a choropleth map (areas in colours) four rules apply:

- Show **rates**, not numbers.
- Use one colour from light to dark for an ordered value.
- Choose the classes with thought. Five classes of equal size and "natural" classes tell different stories. Write the limits.
- "No data" gets its own pattern or grey.

A large and empty district dominates the picture, although few people live there. Add the number of cases as a circle, or put a table next to it.

### Access
"How many people live more than 5 km from a health facility?" Draw a circle (buffer) of 5 km around each facility, and count the people outside with a population grid such as WorldPop. Real access depends on roads, rivers and the season. Tools such as AccessMod calculate the travel time.

### Privacy
A point on a map can be a house. Never publish the location of patients. Show areas, or move the points by a random distance, and suppress small numbers. In a village with one new case, everybody knows who it is.

::diagram layers | The layers of a health map
Top: Title | Legend | Scale | Source and date
Points: Health facilities | Laboratories
Lines: Roads | Rivers
Areas: Districts with rates | No data in grey
Grid: Population | Elevation
* Areas: Rates with the correct denominator.
* Points: Never the houses of patients.
::

::steps Make a map for a decision
1. Write the question, for example "Where do we build the next vaccination point?"
2. Collect the layers, with source, date and licence.
3. Check the coordinates: inside the country, not 0, not exchanged.
4. Bring all layers into one coordinate system.
5. Calculate the rate or the distance.
6. Choose one colour scale and five or fewer classes.
7. Add title, legend, scale, source, date and the mark for missing data.
8. Show it to a person who knows the region. She will find the bridge that no longer exists.
::

::example The river
On the map, the village of Lako lies 4 km from the new health centre. The planning team marks it as "good access". But the women do not come. A nurse draws a blue line: the river. From June to October the way is 31 km, over the only bridge. The team repeats the analysis with travel time for the dry and the rainy season. 14,000 people move from "good access" to "no access" for five months of the year. The money for a second health centre becomes money for a boat and a midwife in Lako.
::

::exercise Find the errors
A map shows the number of tuberculosis cases per district in eleven rainbow colours, without legend and date. The capital is dark red. Two districts are white. The author says: "We must act in the capital." What do you improve?
::answer
(1) Use rates per 100,000 people. The capital has the most people, and therefore the most cases. (2) One colour from light to dark with four or five classes. A rainbow has no natural order. (3) Legend with limits, unit, source and date. (4) White: is it zero or no report? Use grey with a pattern for "no data". (5) The conclusion changes: perhaps a rural district has twice the rate. (6) Also show how many tests were done. More tests find more cases, so a high rate can be a sign of a good programme.
::

::check
? Why do you show rates on a map and not numbers?
* Otherwise the map only shows where many people live
- Rates have nicer colours
- It is a rule of QGIS
> The denominator is the population.

? Many points lie at 0, 0. What happened?
* Unknown coordinates were replaced by zero
- There is a hospital in the sea
- The GPS is very exact
> Remove them, and mark them as missing.
::

::summary
- GIS works with layers of points, lines, areas and grids.
- Check coordinates and coordinate systems before the analysis.
- Maps show rates, clear classes, and missing data.
- Access is time and not only distance, and patients stay invisible.
::

::read qgis, dhis2-use, who-rhis

@lesson Machine learning and prediction | 60 | Machine Learning; Predictive Analytics
obj:
- Explain training, test and overfitting
- Judge a model with sensitivity, specificity and predictive value
- Decide whether a model is useful and fair

### What is it?
A program learns a pattern from examples, and uses it for new cases. "Which patients will miss the next appointment?" The model gives a probability for each one. It does not know **why**, and it does not know what is right.

### The way
1. **Goal and action**: we can call 30 people per week.
2. **Data**: history with a known result.
3. **Features**: what do we know **at the time of the prediction**? If a feature contains the future, the model looks brilliant and is useless. This is called *leakage*.
4. **Split**: 75% for training, 25% for the test. The model never sees the test data before the end. With data over time, train on the past and test on the later months.
5. **Begin simple**: a rule of a nurse, then a logistic regression. Only then something complex.
6. **Judge**, decide the limit, test in practice, watch it.

### An example with 2,000 invented patients
```python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X = d[["distance_km", "missed_before", "age"]]
Xa, Xb, ya, yb = train_test_split(X, d["missed"], test_size=0.25, random_state=1, stratify=d["missed"])
model = LogisticRegression(max_iter=1000).fit(Xa, ya)
risk = model.predict_proba(Xb)[:, 1]
```

23% of the patients missed the appointment. The test group has 500 people, and 114 of them missed it. The result with two limits:

| Limit | Found (TP) | False alarm (FP) | Missed (FN) | Correct no (TN) | Sensitivity | Specificity | PPV |
|---|---|---|---|---|---|---|---|
| 0.50 | 37 | 19 | 77 | 367 | 32% | 95% | 66% |
| 0.25 | 68 | 83 | 46 | 303 | 60% | 78% | 45% |

- **Sensitivity**: how many of the real cases are found? TP / (TP + FN)
- **Specificity**: how many without the problem are left in peace? TN / (TN + FP)
- **Positive predictive value (PPV)**: how many alarms are right? TP / (TP + FP)

The model is the same. The **limit** decides, and it depends on the cost: a call costs two minutes, a lost patient can cost a life. So the lower limit is probably better here.

### The trap of accuracy
In a disease with 1% patients, a program that always says "healthy" is right in 99% of the cases, and useless. Never accept accuracy as the only number.

### Overfitting
A model that learns the training data by heart is perfect there and bad in reality. A large difference between training and test is the sign.

### Fair and safe
Check the numbers for groups: women and men, young and old, city and village. A model trained in the capital can fail in a village. And ask what happens to people whom the model does not choose.

::diagram flow | From the idea to a model in use
Decision and capacity > Data with known results
Data with known results > Split: training and test
Split > Simple model
Simple model > Test: better than the rule of the nurse?
Test > Stop: no
Test > Small trial with people: yes
Small trial with people > In use, with monitoring
In use, with monitoring > Train again or stop: quality falls
* Test: Compare with what people already do.
* In use, with monitoring: The world changes, and the model does not notice it.
::

::steps Judge a model that somebody offers you
1. Ask: which decision does it support, and who decides at the end?
2. On which people was it trained? Are they similar to yours?
3. How was it tested, and by whom? On later data, in another place?
4. Ask for sensitivity, specificity and PPV with **your** frequency of the disease.
5. Ask for the numbers of women, children, rural and other groups.
6. Try it for a month in the background, without an influence on care.
7. Compare with a simple rule.
8. Agree who watches it, how often, and when it is switched off.
::

::lab adv-metrics

::example Learning the scanner
A model recognises pneumonia on X-ray pictures with 96%. In the next hospital it falls to 61%. The researchers find the reason: in the first hospital, severe patients were examined in bed with a mobile device that writes the word "PORTABLE" into the picture. The model had learned to read this word. It never looked at the lungs. A model learns what is easy, and not what is true. Therefore the test in another place is not a luxury.
::

::exercise Calculate and decide
A tool for tuberculosis screening has a sensitivity of 90% and a specificity of 90%. You use it for 10,000 people. (a) In a clinic with 10% patients, and (b) in a village with 0.5% patients. How many alarms are right?
::answer
(a) 1,000 patients: 900 are found. 9,000 healthy people: 900 false alarms. PPV = 900 / 1,800 = 50%. (b) 50 patients: 45 are found. 9,950 healthy people: 995 false alarms. PPV = 45 / 1,040 = 4.3%. The tool is the same, but in the village 96 of 100 alarms are wrong. This can still be acceptable, if a second and exact test is cheap and quick, and if people are told the truth: "This is only a first look." Without a second test, the tool causes fear and cost. Always calculate with your own frequency.
::

::check
? A model is right in 99% of the cases for a disease with 1% patients. Is it good?
* Not necessarily. Always saying "healthy" gives the same number
- Yes, 99% is excellent
- No model is ever good
> Ask for sensitivity and PPV.

? What is leakage?
* The model uses information that is not known at the time of the prediction
- Water in the server
- Lost data
> It looks perfect in the test and fails in practice.
::

::summary
- Begin with the decision and the capacity, not with the algorithm.
- Separate training and test, and begin with a simple model.
- Sensitivity, specificity and PPV matter, and the limit is a human decision.
- Test in other places and groups, and watch the model in use.
::

::read sklearn, who-ai, python

@lesson Artificial intelligence in health | 50 | Artificial Intelligence
obj:
- Distinguish kinds of artificial intelligence and their limits
- Use language models safely in health work
- Assess an AI tool before it is bought

### Kinds
- **Prediction**: risk of a missed appointment, need for medicines
- **Recognition**: parasites in a picture, cough sounds, X-ray
- **Language models**: write, summarise, translate, answer in normal language
- **Assistants** that carry out several steps with tools

They have one thing in common: they calculate probabilities from examples. They do not understand like a person, and they can be wrong in a convincing way.

### Language models in daily work
Useful: a first draft of a training text, a summary of a long report that **you** have read, a translation that a colleague checks, help with SQL or Python, simple language for patients.

Dangerous: a diagnosis or a dose without a professional, sources that do not exist, old guidelines, languages with few examples, and private data in a public service.

Five rules:
1. **No patient data** in a public tool. Also no combination that identifies a person.
2. **Check** every fact, number and source.
3. **A person decides**, and is responsible.
4. **Say** that you used it, where this matters.
5. **Stop** if the answer sounds perfect and you cannot check it.

### Principles
The World Health Organization has published guidance on the ethics of artificial intelligence for health. Its main ideas: protect autonomy, promote safety and the public interest, ensure transparency, responsibility, inclusion, and sustainability. For the African continent, there is a continental strategy of the African Union, and many countries write own rules. Ask your data protection authority.

### Questions before you buy
| Topic | Question |
|---|---|
| Problem | Which decision becomes better, and how do we measure it? |
| Evidence | Where was it tested, with which people, by whom? |
| Languages and context | Does it work in our languages, with our devices, without network? |
| Data | Where does the data go? Is it used for training? Can we delete it? |
| Responsibility | Who is responsible for an error? |
| Cost | What does it cost after the pilot, per year and per patient? |
| Exit | What happens if the company disappears? |

### The people
A tool changes work. If nurses trust it blindly, they lose skills. If they do not trust it, it is a waste. Train both: how to use it, and when to say no.

::diagram flow | May I use this tool for this task?
Task > Does it contain patient data?
Does it contain patient data? > Only an approved and protected system: yes
Does it contain patient data? > Can I check the result?: no
Can I check the result? > Do not use it: no
Can I check the result? > Can an error harm somebody?: yes
Can an error harm somebody? > Use it as a draft: no
Can an error harm somebody? > A professional decides and signs: yes
* Only an approved and protected system: Ask your data protection officer.
* A professional decides and signs: The tool never signs.
::

::steps Introduce an AI tool responsibly
1. Describe the problem and the number of today.
2. Look for a simpler solution first: a checklist, a call, a better form.
3. Check law, data flow and contract with the data protection officer.
4. Test in the background with your own data, and compare with professionals.
5. Look at the errors one by one. Who would have been harmed?
6. Train the users: strengths, limits, and how to refuse.
7. Start small, with a person who decides, and a way to report errors.
8. Measure after three and twelve months, and publish the result, also a bad one.
::

::example The invented study
A manager asks a language model for "five studies about SMS reminders in rural clinics". He gets five beautiful references with authors, journals and years, and puts them into a proposal for 400,000. A reviewer looks for them. Three do not exist, one is about dentists in another continent, and one is real, but says the opposite. The proposal is rejected. The model did not lie. It wrote what such a list usually looks like. A reference that you have not opened is not a reference.
::

::exercise Yes, no or with conditions?
(a) A nurse wants to translate a leaflet about hand washing into a local language with an online tool. (b) A clinician copies a discharge letter with name and diagnosis into a public chat program for a summary. (c) A programme wants to use pictures of blood smears to find malaria parasites automatically. (d) A chat program should answer questions of pregnant women at night.
::answer
(a) With conditions: no patient data, so it is allowed. A person who speaks the language must check it, best with two mothers. Local languages have few examples, and errors are frequent. (b) No. It contains patient data in a public system. Use an approved system inside the institution, or write the summary yourself. (c) With conditions: test with your own microscopes and staining, compare with experts, keep a person for doubtful pictures, and check the quality monthly. (d) Only with strict conditions: danger signs lead immediately to a telephone number of a person, the texts are approved by midwives, the limits are clear for the users, and the errors are read every day. Begin with fixed answers and not with free text.
::

::check
? What do you never enter into a public AI tool?
* Data of patients
- A question about Excel
- A text about hand washing
> You do not control where it is stored.

? Who is responsible for a decision that was supported by AI?
* The professional and the institution
- The program
- Nobody
> The tool never signs.
::

::summary
- AI calculates probabilities and can be wrong in a convincing way.
- No patient data in public tools, check facts, and let a person decide.
- Ask for evidence with your people, languages and devices.
- Compare with a simpler solution, and measure the benefit.
::

::read who-ai, sklearn, africacdc-dts

@quiz
? A test finds 80 of 100 patients and gives 50 false alarms among 900 healthy people. What is the sensitivity in percent?
# 80 | 80%
> 80 of 100 real cases.

? With the same numbers, what is the PPV in percent, rounded?
# 62 | 62%
> 80 / (80 + 50) = 61.5%.

? Match the term with its meaning.
Overfitting == The model has learned the training data by heart
Leakage == A feature contains information from the future
Threshold == The limit at which an alarm is given
Confounding == A third factor explains the relation
> These four words prevent many bad projects.

? A district shows zero cases on the map. What must the map also show?
* Whether the district has reported
- The name of the mayor
- The weather
- The number of schools
> No report needs its own colour.

? Which statements about a language model are correct?
* It can invent sources
* A professional must check medical content
- It knows the current national guideline for certain
- It is responsible for its answers
> It writes what is probable, not what is true.

? The weekly number is above the threshold. So an outbreak is proven.
= false
> It is a signal. Check it within 24 hours.

@exam
? Which sentence is the best beginning of an analysis?
* "Which ten facilities should the supervisor visit in July because children do not finish the vaccination?"
- "Please analyse everything."
- "Make a dashboard."
- "Use the newest algorithm."
> It contains a person, a comparison and a decision.

? A file has dates such as 03/07/2026 and 2026-07-03. What do you do?
* Read each format with an explicit rule
- Let the program guess
- Delete these rows
- Change all to 1 January
> Guessing creates wrong dates that nobody notices.

? A district with 50,000 people has 30 cases, another with 200,000 people has 80. Which one has the higher rate?
* The first one, 60 per 100,000 compared with 40
- The second one
- Both are equal
- It cannot be calculated
> 30/50,000 = 60 per 100,000 and 80/200,000 = 40 per 100,000.

? Which sentences about a p-value of 0.24 are correct?
* The data does not show a clear difference
* A useful effect may still exist
- It is proven that there is no effect
- The study was a complete waste
> Look at the confidence interval.

? A dashboard shows the average of the percentages of all districts. What is the problem?
* Small and large districts count the same
- Nothing
- Percentages are forbidden
- The colours are wrong
> Calculate with the sums of numerators and denominators.

? Which axis must begin at zero?
* The axis of a bar chart
- The axis of every line chart
- The axis with the months
- None
> The length of the bar is the message.

? The cases grow from 10 to 40 in four weeks. What is the doubling time in weeks?
# 2 | two
> 10 → 20 → 40: two doublings in four weeks.

? In the last week of the curve, the number falls strongly. What do you write?
* The last week is not complete because reports arrive late
- The outbreak is over
- The measures have worked
- Nothing
> Mark incomplete weeks.

? Match the measure with the question.
Sensitivity == How many real cases are found?
Specificity == How many healthy people are left in peace?
PPV == How many alarms are right?
Prevalence == How frequent is the disease?
> The PPV depends on the prevalence.

? You must publish a map of 14 cases of a disease with stigma. What do you do?
* Show districts and suppress small numbers
- Show the houses
- Show the names
- Show exact coordinates with a small point
> A point can identify a person.

? A model with 99% accuracy is always useful.
= false
> For rare events, accuracy says almost nothing.

? A colleague copies patient letters into a public chat program. What is your first step?
* Stop it, inform the data protection officer, and offer an approved way
- Ask for the best prompt
- Ignore it
- Publish it as an innovation
> Patient data has left the protected system. This must be reported.

@assignment From raw data to a recommendation | 100 | 12
Work through one complete analysis with the training data of this academy (line list of the invented outbreak, routine data, organisation units) or with an own data set that contains no personal data and that you are allowed to use.

Hand in: (1) the question with the person, the comparison and the decision, (2) a description of the data with source, period, definitions and permission, (3) the cleaning: code or steps, the log of changes, and the list for verification, (4) five results by time, place and person, with rates and the correct denominator, (5) one comparison with a confidence interval, in normal words, (6) three charts and one map, each with a message as the title, (7) a surveillance part with a threshold and the doubling time, (8) either a simple predictive model with a confusion matrix for two limits, or a written assessment of an AI tool that is offered in your country, with the seven questions, and (9) a page for the decision maker: what we know, what we do not know, what we recommend, and what it costs to be wrong. Store code, data version and results in one folder, so that another person can repeat everything.

@rubric
- Question and data | 15 | The question leads to a decision, and the data is described
- Cleaning | 20 | Every change has a rule, and doubtful values are not invented
- Analysis and statistics | 25 | Denominators, intervals and limits are correct
- Charts and maps | 15 | Each one has a message, and nothing misleads
- Model or AI assessment | 10 | Usefulness, errors and fairness are judged
- Communication and repeatability | 15 | The page is clear, honest and can be repeated

@checklist Before you show a number
- The question and the decision are written down
- The definition and the denominator stand under the number
- The date of the data is visible
- Empty, zero and "not reported" are separated
- A second person has checked the calculation
- The number was compared with another source
- Incomplete weeks are marked
- Groups with fewer than five people are protected
- The title of the chart is the message
- The limits of the analysis are written in normal words
- Code, data version and result are stored together

@trainer
Plan six days, or twelve half days. People come with very different knowledge, so work in pairs: one person who knows the health programme and one who likes computers. Install Python and QGIS before the course, or use the SQL and expression laboratories of the academy, which run in the browser.

Follow one story through all days: the invented outbreak in Kora. Day 1: question and cleaning. Give each group the messy file, and pay with a point for each error that they find. Day 2: SQL and statistics. Day 3: DHIS2, Power BI and charts. Let the groups make a chart that lies, and then exchange it: who finds the trick? This is the most popular exercise of the course. Day 4: surveillance with cards that arrive every ten minutes. Day 5: maps and models. Day 6: presentation in front of a "minister", who has seven minutes and asks one question: "So what do I do on Monday?"

Speak about uncertainty as something normal. Praise the group that writes "we do not know". In the discussion about artificial intelligence, avoid both enthusiasm and fear, and use tools live with invented data only. For the assessment, run the code of the group on another computer, and check three numbers by hand.

@glossary
- Accuracy: The part of all decisions that is right. Misleading for rare events
- Confidence interval: The range of values that fits with the data
- Confounding: A third factor explains a relation
- Denominator: The number below the line, for example the population
- Doubling time: The time in which cases become twice as many
- Epidemic curve: Cases by date of onset
- GIS: A system for data with a place
- Leakage: A model uses information from the future
- Line list: A table with one row per case
- Overfitting: A model learned the examples by heart
- PPV: The part of alarms that is right
- Sensitivity: The part of real cases that is found
- Specificity: The part of healthy people who get no alarm
- Threshold: The limit at which an alarm is given
