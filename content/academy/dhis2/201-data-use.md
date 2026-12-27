@course dhis2-201
academy: dhis2
code: DHIS2 201
level: 2
levelname: Level 2 · Data use and analytics
title: DHIS2 Data Use and Analytics
difficulty: Intermediate
version: DHIS2 2.40 to 2.43 (screens described for 2.42 and 2.43)
reviewed: December 2026
tags: data quality, data visualizer, pivot tables, maps, dashboards, indicators, interpretation, Android, export, API
professions: data_officer, public_health, nurse, midwife, clinical_officer, other
summary: Check routine data, analyse it with tables, charts, maps and dashboards, and turn the result into decisions.
description: This course takes you from entering data to using it. You check the quality of a data set, build pivot tables, charts and maps, choose correct indicators and denominators, and design a dashboard that answers real questions. You also learn how Android devices collect data offline, how to export data, and how another system can read DHIS2 through its API.
audience: District and national HMIS officers, programme managers, monitoring and evaluation staff and facility managers who analyse data.
prereq: DHIS2 101 or the same skills; An account on a DHIS2 training system with access to the analysis apps, or the simulators in this course

@intro
Most health systems collect more data than they use. Reports arrive, dashboards exist, and still the monthly meeting discusses the same points as last year. The missing step is rarely technology. It is the habit of asking a clear question, checking whether the data can answer it, and writing down what will change.

This course follows that habit from start to finish. You begin with quality, because a beautiful chart of wrong numbers is worse than no chart. Then you learn each analysis tool of DHIS2 and when to choose it. You practise interpretation with the numbers of a small training country with four districts and twelve facilities. In the last module you work with mobile data capture, with exports and with a first look at the Web API, so that you can talk to technical colleagues with confidence.

@outcomes
- Plan a reporting cycle that gives complete and timely data
- Measure completeness, timeliness and consistency and explain what each one means
- Run validation analysis and outlier detection and follow up the results
- Build pivot tables, charts, maps and line lists with the right layout
- Choose numerators, denominators and periods that make an indicator fair
- Recognise common mistakes in the interpretation of routine data
- Design and share a dashboard for one audience
- Explain how Android devices work offline and how they synchronise
- Export data and make a simple request to the DHIS2 Web API

@competencies
- Produces correct DHIS2 outputs that answer a defined question
- Judges whether the quality of the data is good enough for a decision
- Interprets routine data with completeness and denominators in mind
- Turns findings into actions with a person and a date
- Protects personal data when analysing and exporting

@module Good data before analysis
Analysis starts with the question "Can I trust these numbers?". This module gives you a repeatable way to answer it.

@lesson The reporting cycle and aggregate data capture | 35 | Aggregate data capture
obj:
- Describe the steps and roles of a monthly reporting cycle
- Set a reporting calendar with clear deadlines
- Explain the difference between saved, complete and approved data

### A cycle, not an event
Aggregate data capture is a chain of small tasks. If one person does not know the next step, the chain breaks and the report is late. A **reporting calendar** makes the chain visible. It says who does what, and by which day.

| Day of the next month | Task | Who |
|---|---|---|
| 1 to 3 | Close the registers, count, fill in the tally sheets | Service providers |
| 3 to 5 | Fill in and sign the monthly report | Head of each unit |
| 5 to 7 | Enter the data, run validation, mark the form complete | Data clerk |
| 8 to 10 | Check completeness, call missing facilities | District HMIS officer |
| 11 to 14 | Review outliers and validation results with facilities | District HMIS officer |
| 15 | Approve the data, if your system uses approval | District manager |
| 16 to 20 | Discuss the results in the monthly meeting | District team |

The days are an example. Use the dates of your own country, and write them where everybody can see them.

### Three states of the same number
A value can be **saved**, which means that the server has it. The form can be **complete**, which means that the facility says it has finished. In some countries the data can also be **approved**, which means that a manager accepts it. Approval has a technical effect. Approved data is locked for data entry, and depending on the settings, users at higher levels only see data that was approved at the levels below.

These states matter for analysis. If a national chart shows a gap for one district, the reason may be missing data, a form that was not marked complete, or data that waits for approval. Each reason needs a different action.

### Late data is still data
Many teams stop entering a report when the deadline has passed. This is a mistake. Late reports reduce timeliness, but missing reports damage every total and every trend. Enter the data, and then discuss the delay.

A data set can be closed automatically a number of days after the period ends. If a form is locked, ask the administrator for a **lock exception** for that facility and month. Do not type the data into another month.

::diagram cycle | The monthly reporting cycle
Count and tally > Report and sign > Enter and validate > Complete > Review and approve > Use in a meeting > Give feedback
* Complete: The facility states that it has finished. This is the basis of the reporting rate.
* Review and approve: The district checks. Approval is optional and depends on the national design.
* Give feedback: Facilities that receive feedback report better next month.
::

::steps Prepare a reporting calendar for your district
1. Write the deadline of the national level at the bottom of a page.
2. Work backwards. Give the district three working days for checks and calls.
3. Set the facility deadline for data entry before those three days.
4. Write the name and phone number of the person responsible at each facility.
5. Add one back-up person for each task, because people take leave.
6. Print the calendar, send it to all facilities, and put it on the dashboard as a text item.
7. After three months, compare the calendar with the real dates and change it where needed.
::

::example Two weeks that were never planned
Lako District reports late every quarter. The HMIS officer thinks that the facilities are slow. Together with the nurses she writes down what happens each day. The registers are closed on day 2, and the reports are signed on day 4. Then the paper waits until day 13 for the only motorcycle that goes to town. The problem is transport, not motivation. The facilities now send a photo of the signed form on day 4 and the clerk enters it the same day. The paper follows later for the archive.
::

::exercise What is the reason?
A national officer sees no malaria data for Wote District in February. Name three possible reasons that are not "the facilities did not work", and say how you would check each one.
::answer
Possible reasons: (1) the values were not entered yet, which you check in Data Entry; (2) the values were entered on a computer without connection and not sent, which you ask the clerk; (3) the data was entered but not approved, which you check in the approval status; (4) the analytics tables have not been updated since the entry, which you check with the date of the last update; (5) the data was typed into another month, which you see as a double value in January or March.
::

::check
? What does "complete" mean for a DHIS2 form?
* The facility declares that it has finished the report
- All numbers are correct
- The national level has approved the report
> Completeness is a statement by the person who marks the form. It does not prove quality.

? A form is locked because the deadline has passed. What is the right way to enter the late report?
* Ask the administrator for a lock exception
- Enter the numbers in the next month
- Send the numbers by phone and forget the form
> A lock exception opens one form for one facility and period.
::

::summary
- A reporting calendar shows who does what by which day.
- Saved, complete and approved are different states.
- A late report is better than a missing report.
- Look for the real cause of delays before you blame people.
::

::read dhis2-use, dhis2-implement, who-rhis

@lesson What good data quality means | 40 | Data quality
obj:
- Name four dimensions of data quality and give an example of each
- Calculate completeness and timeliness
- Decide when data is good enough for a purpose

### Four questions
WHO and its partners describe the quality of routine data with a small number of dimensions. You can turn each one into a question.

| Dimension | Question | Example of a problem |
|---|---|---|
| Completeness and timeliness | Did all reports arrive, and on time? | 9 of 12 facilities reported |
| Internal consistency | Do the numbers agree with each other and with the past? | Penta 3 is higher than Penta 1 |
| External consistency | Do the numbers agree with another source? | A survey shows 78% coverage, routine data shows 131% |
| Consistency of population data | Are the denominators sensible? | Two districts use different sources for the number of children |

Behind all four stands **accuracy**: is the number in DHIS2 the same as the number in the register? You can only find out by visiting a facility and counting again. This is called data verification, and it is part of a data quality review.

### Completeness and timeliness
Completeness is the number of reports received divided by the number expected. Timeliness is the number received before the deadline divided by the number expected. Both are percentages, and both can be calculated for a facility, a district or the country.

In our training country, 12 facilities should send 12 monthly reports, so 144 reports are expected in the year. Seven were never sent. Completeness is 137 ÷ 144 = 95%. That looks good. But three of the missing reports come from one facility, Ruvi Health Post, for September, October and November. For the national trend the effect is small. For Wote District it is large, because Ruvi is one of only three facilities.

> A national average hides local gaps. Always look one level lower.

### Good enough for what?
Perfect data does not exist. The right question is whether the data is good enough **for this decision**. To see whether outpatient visits are rising, a small error does not matter. To decide which of two villages gets the only ambulance, you need more certainty. Write the known problems next to the result, so that the reader can judge.

::diagram tree | Data quality dimensions and what you check
Data quality
  Completeness and timeliness
    Reporting rate
    Reports on time
  Internal consistency
    Validation rules
    Outliers
    Trends over time
  External consistency
    Surveys
    Programme reports
  Population data
    Source and year
::

::steps Write a data quality statement
1. Choose the data set, the places and the period.
2. Calculate completeness and timeliness for each district.
3. List the facilities with missing reports and the months.
4. Run the validation rules and count the violations that are still open.
5. List unusual values and what you did about them.
6. Name the source and the year of the population data.
7. Write two sentences: what the data can be used for, and what it cannot.
::

::example A statement for a meeting
"The 2026 routine data covers 95% of expected reports. Three reports from Ruvi Health Post (September to November) are missing, so results for Wote District in these months are too low. One outpatient value of Tamba Health Centre for May (4,510) is about ten times higher than usual and is being checked. The data can be used to compare districts for the first half of the year. It should not be used to rank facilities in Wote District."
::

::exercise Calculate
Sefa Health Post sent reports for all months except March and April. Of the ten reports it sent, eight arrived before the deadline. Calculate completeness and timeliness for the year. Then write one sentence for the head of the health post.
::answer
Completeness: 10 ÷ 12 = 83%. Timeliness: 8 ÷ 12 = 67%, because the expected number is always the denominator. A possible sentence: "Thank you for ten reports this year, eight of them on time; can we find out together what happened in March and April so that these two months can still be entered?"
::

::check
? Which denominator is used for timeliness?
* The number of reports expected
- The number of reports received
- The number of facilities in the country
> Late and missing reports both count as "not on time".

? Immunisation coverage in the routine system is 131%. Which dimension should you check first?
* Population data, because the denominator may be too small
- The colour of the chart
- The speed of the server
> Coverage above 100% often means a denominator that is too low, or children from other areas.
::

::summary
- Check completeness and timeliness, internal consistency, external consistency and population data.
- The expected number of reports is the denominator for both rates.
- Look one level below every average.
- Write the known problems next to the result.
::

::read who-dqa, who-rhis, dhis2-use

@lesson Finding problems with the Data Quality app | 45 | Data quality; Data validation
obj:
- Run a validation rule analysis for a district
- Detect outliers and choose a suitable method
- Follow up suspicious values without damaging the data

### Three tools in one app
Validation during data entry checks one form. The **Data Quality** app checks many facilities and months at once.

1. **Validation rule analysis** runs all or selected validation rules for the places and dates you choose. It lists each case in which a rule is broken.
2. **Outlier detection** looks for values that are far from the usual values of the same facility.
3. **Follow-up analysis** lists the values that somebody marked for follow-up in Data Entry, so that they are not forgotten.

Validation rules can also run automatically at night and send a message to a user group. An administrator sets this up.

### How outlier detection works
The app compares each value with the other values of the same data element at the same facility. You choose the method:

- **Z-score** measures how many standard deviations a value is away from the **mean**.
- **Modified Z-score** uses the **median**. It is a better choice when the data already contains extreme values, because one very large value changes the mean but hardly changes the median.
- **Min-max** compares the value with limits that were stored for this facility.

You also choose a **threshold**. A threshold of 3 means that only values more than three standard deviations away are shown. A lower number finds more cases, and more false alarms.

### An outlier is a question
An outlier is not an error. It is a value that needs an explanation. A vaccination campaign, an outbreak or a new doctor can all produce a true value that looks strange. In small health posts, normal months can look extreme because the numbers are small: from 2 to 6 deliveries is three times more, and still normal.

::warning Never delete or "smooth" an outlier because it spoils a chart. Find the source document first. If the value is true, add a comment. If it is wrong, the facility corrects the paper and the system.

::diagram flow | From a suspicious value to a clean one
Run analysis > Suspicious value > Call facility > Value is wrong > Correct paper and DHIS2
Call facility > Value is true > Add comment
Call facility > No answer yet > Mark for follow-up
* Call facility: The people who counted know the reason.
* Mark for follow-up: The value appears in the follow-up list until it is solved.
::

::steps Run an outlier analysis
1. Open the **Data Quality** app and choose **Outlier Detection**.
2. Select one data set, for example the monthly facility report.
3. Select the parent organisation unit, for example one district.
4. Set the start and end date. Use at least twelve months, because the method needs history.
5. Choose **Modified Z-score** and keep the threshold at 3 for the first run.
6. Start the analysis and sort the list by the score.
7. For the first five results, open the history of the value in Data Entry.
8. Call the facility, then correct the value or add a comment. Mark open cases for follow-up.
9. Download the list as CSV and keep it with your monthly notes.
::

::example 4,510 outpatients
The analysis of Tamba District shows one value with a very high score: 4,510 new outpatient visits at Tamba Health Centre in May. The other months are between 289 and 619. The officer does not change it to 451, although this looks obvious. She calls. The nurse reads the register: 451 visits. The clerk had typed a zero too many. The value is corrected, and a comment explains the change.
::

::exercise Choose the method
Kora Health Centre has these numbers of measles doses: 61, 58, 640, 57, 63, 60. (a) What are the mean and the median? (b) Which one describes a normal month? (c) Which outlier method would you use, and why?
::answer
(a) The mean is 939 ÷ 6 = 156.5. The median is 60.5, the middle between 60 and 61. (b) The median, because the mean is pulled up by 640. (c) Modified Z-score, because it uses the median and is not disturbed by the extreme value that you want to find.
::

::check
? Which method is least disturbed by one extreme value?
* Modified Z-score, which uses the median
- Z-score, which uses the mean
- Adding all values
> One very high value moves the mean a lot and the median only a little.

? An outlier turns out to be true, because there was a campaign. What do you do?
* Keep the value and add a comment
- Replace it with the average
- Delete it before the meeting
> The comment saves the next person the same phone call.
::

::summary
- Validation analysis finds broken rules; outlier detection finds unusual values.
- The modified Z-score works better when extreme values are present.
- An outlier is a question, not an error.
- Correct at the source and document what you did.
::

::read dhis2-use, who-dqa

@quiz
? Which statement about approval in DHIS2 is correct?
* Approved data is locked, and approval can decide who sees the data
- Approval is required in every country
- Approval changes the values to rounded numbers
- Approval replaces the "Mark complete" button
> Approval is optional. When it is used, it protects data and can limit what higher levels see.

? 40 facilities are expected to report. 34 reports arrive, 28 of them before the deadline. What are completeness and timeliness?
* 85% and 70%
- 85% and 82%
- 70% and 85%
- 34% and 28%
> 34 ÷ 40 = 85% and 28 ÷ 40 = 70%.

? A district is 98% complete, but one health centre never reports deliveries. What is the best conclusion?
* The average hides a gap that matters for maternal health
- 98% means that nothing needs to be done
- The health centre should be removed from DHIS2
- Deliveries should not be reported
> Look one level lower and at each service.

? Match the tool with its use.
Validation rule analysis == Find values that break a rule, such as Penta 3 above Penta 1
Outlier detection == Find values far away from the usual level
Follow-up analysis == List values that somebody marked for checking
Data verification visit == Compare DHIS2 with the register
> The first three work inside DHIS2, and only the visit compares the numbers with the source.

? You run outlier detection with a threshold of 1.5 instead of 3. What will happen?
* You get more results, including many normal values
- You get fewer results
- Only errors are shown
- The data is corrected automatically
> A lower threshold is more sensitive and less specific.

? A late report should be typed into the next month so that the data is not lost.
= false
> It would make two months wrong. Ask for a lock exception.

? Which two situations can produce a true outlier?
* A vaccination campaign
* An outbreak
- A decimal point in the wrong place
- The same report entered in two months
> Campaigns and outbreaks change real numbers. The others are errors.

@module Tables, charts and maps
DHIS2 offers several analysis apps. In this module you learn the ideas that they share and what each one does best.

@lesson Dimensions, periods and layout | 35 | Data analysis; Data Visualizer
obj:
- Name the three main dimensions of every analysis
- Tell fixed periods from relative periods
- Decide what goes into series, category and filter

### Every output answers three questions
All analysis apps in DHIS2 work with the same three **dimensions**: **data** (what), **period** (when) and **organisation unit** (where). You select at least one item in each. A missing dimension is the most common reason for an empty or confusing result.

You can add more dimensions, such as age group, sex, facility type or ownership. They come from categories, option sets and group sets that your administrators created.

### Data items
The data dimension offers more than data elements. You can also choose **indicators**, **reporting rates** of a data set, **program indicators** and **event data items**. In recent versions you can create a **calculation** yourself with the "+ Calculation" button in the data window. It is useful for a quick test, but a formula that others will use belongs in an official indicator with a written definition.

### Fixed and relative periods
A **fixed period** never changes: March 2026 is always March 2026. A **relative period** moves with the calendar: "Last 12 months" shows other months in January than in June.

Use relative periods for dashboards and monthly reviews, because the chart updates itself. Use fixed periods for reports that you will quote later, because the numbers must stay the same.

"Last month" means the last finished month. In December it shows November, even if the facilities have not reported yet. Many "sudden drops" on dashboards are only late reports.

### Organisation units
You can pick units one by one in the tree, or choose a **level** (for example all districts) or a **group** (for example all hospitals) inside an area. For dashboards that many people use, choose **User organisation unit** and **User sub-units**. Then every user sees the own area with the same chart.

### Layout
The **layout** decides where each dimension appears.

| Position | In a chart | In a pivot table | Put here |
|---|---|---|---|
| Series | Lines or coloured bars, explained in the legend | Columns | What you compare |
| Category | The horizontal axis | Rows | Usually time or places |
| Filter | Not drawn; limits the data | Not drawn; limits the data | Everything that is the same for the whole output |

Changing the layout often helps more than changing the chart type. If a chart is hard to read, first exchange series and category.

::diagram layers | From question to layout
Question: Is the drop-out rate falling in each district?
Data: Penta 1 to Penta 3 drop-out rate
Period: Last 12 months
Places: Districts in my region
Layout: Series = districts | Category = months | Filter = drop-out rate
::

::steps Build an analysis from a question
1. Write the question in one sentence. Include what, where and when.
2. Open **Data Visualizer** and choose a type, for example **Line**.
3. Open the data dimension and select one indicator.
4. Open the period dimension and select **Last 12 months**.
5. Open the organisation unit dimension and choose the level "District" inside your region.
6. Place months in the category, districts in the series and the indicator in the filter.
7. Click **Update** and read the chart. Can it answer the question in ten seconds?
8. Save it with a name that contains the question, for example "Drop-out by district, last 12 months".
::

::example The chart that changed by itself
A manager puts a chart with "Last 6 months" into the annual report in July. In September a colleague opens the same chart to check a number and finds different months. Nothing is broken: the relative period has moved. For the report the manager should have used the fixed months January to June.
::

::exercise Place the dimensions
You want to compare three data elements (malaria tests, confirmed cases, treated cases) for one district over four quarters. (a) What is in the series, the category and the filter? (b) Which chart type fits? (c) How would you change the layout to compare four districts for one quarter?
::answer
(a) Series: the three data elements. Category: the four quarters. Filter: the district. (b) A column chart with three columns for each quarter, or a line chart. (c) Series: data elements. Category: the four districts. Filter: the quarter.
::

::check
? You need a chart that shows the correct months every time it opens. Which period do you choose?
* A relative period, such as "Last 12 months"
- A fixed period, such as "2026"
- No period
> Relative periods move with the calendar.

? Which dimension belongs in the filter?
* The one that is the same for the whole chart
- The one that you want to compare
- Always the period
> The filter limits the data and is not drawn.
::

::summary
- Every analysis needs data, period and organisation unit.
- Relative periods suit dashboards; fixed periods suit written reports.
- Series is what you compare, category is usually time or place, filter is the rest.
- "User organisation unit" makes one chart useful for everybody.
::

::read dhis2-use, dhis2-academy

@lesson Pivot tables | 40 | Pivot Tables
obj:
- Build a pivot table with rows, columns and totals
- Use legends and percentages to make a table readable
- Know when totals in a table are wrong

### When a table is better than a chart
Use a **pivot table** when the reader needs exact numbers, or when you compare many facilities with several data elements. In current DHIS2 versions you create pivot tables in the **Data Visualizer** app by choosing the type "Pivot table". Older versions have a separate Pivot Table app.

In a pivot table, columns are the series and rows are the categories. You can put more than one dimension on each side. A table with districts and facilities in the rows and months in the columns is a good base for a monthly review.

### Options that matter
Open **Options** to change how the table looks and calculates.

- **Row and column totals** add up the visible values.
- **Number type** can show the percentage of the row or of the column instead of the value.
- **Hide empty rows** makes a large table shorter. Be careful: an empty row can be the most important result, because it shows a facility that did not report.
- **Legend** colours the cells by value, for example red below 60%, yellow from 60% to 79% and green from 80%. This turns a table into a **scorecard**.
- **Show hierarchy** adds the names of the parent units, so that two facilities with the same name can be told apart.

### Totals that make no sense
Totals work for data elements that can be added, such as visits. They do not work for percentages. If four districts have coverage of 80%, 90%, 70% and 85%, the total is not 325%, and the average of 81% is only correct if the districts have the same population. For indicators, switch off the totals and add the higher level (for example the region) as an extra row. DHIS2 then calculates the indicator correctly from its numerator and denominator.

The same is true for values that describe a state at one moment, such as stock on hand or the number of beds. Adding the stock of January, February and March gives a number without meaning.

::steps Make a facility scorecard
1. In Data Visualizer choose **Pivot table**.
2. Put four to six indicators into the columns.
3. Put the facilities of one district into the rows. Use the level selection, so that new facilities appear by themselves.
4. Put one period into the filter, for example "Last quarter".
5. Open **Options** and switch off the totals.
6. Open the **Legend** tab and use the legend that is defined for each data item.
7. Click **Update**. Check that each colour means the same thing in every column: green must always be good.
8. Save and share it with the group that will use it.
::

::example An empty row
A national officer removes the empty rows from the immunisation table, because "it looks nicer". At the meeting everybody congratulates Kora District for 100% complete data. Only the nurse from Mandi Health Post knows that her December report was never entered. The row was hidden, and so was the problem.
::

::exercise Repair the table
A table shows "ANC 4 coverage (%)" for four districts with a column total of 252%. (a) What is wrong? (b) How do you show the correct value for the whole region? (c) Which two options would you change?
::answer
(a) Percentages cannot be added. (b) Add the region as an organisation unit in the rows, so that DHIS2 calculates the indicator from the summed numerators and denominators. (c) Switch off the column totals, and add a legend that marks low coverage.
::

::check
? Where do you create a pivot table in current versions of DHIS2?
* In the Data Visualizer app, with the type "Pivot table"
- In the Data Entry app
- In the Users app
> The separate Pivot Table app belongs to older versions.

? Which total makes sense?
* Outpatient visits of twelve months
- Coverage percentages of four districts
- Stock on hand on the last day of twelve months
> Only counts of events can be added over time and place.
::

::summary
- Tables show exact numbers for many places at once.
- A legend turns a table into a scorecard.
- Do not add percentages or stock levels.
- Think twice before you hide empty rows.
::

::read dhis2-use, dhis2-online

@lesson Charts in Data Visualizer | 40 | Data Visualizer
obj:
- Match a question with a chart type
- Add a target line and a clear title
- Avoid charts that mislead

### Start with the question
DHIS2 offers many chart types. Most questions need only four of them.

| Question | Chart type |
|---|---|
| How does it change over time? | Line |
| How do places or groups compare? | Column or bar |
| What are the parts of a total? | Stacked column |
| Is this year different from earlier years? | Year over year |
| What is the current value? | Single value or gauge |
| Are two things related? | Scatter |

Use **bar** charts, with horizontal bars, when the names of the places are long. Avoid **pie** charts with more than four parts, because the eye cannot compare many angles. Radar charts look interesting and are hard to read.

### Year over year
Many health problems follow the seasons. If malaria falls from August to November, this may be the end of the rainy season and not the result of your work. A **year over year** chart puts the same months of several years on top of each other. It separates the season from the real change.

### Help the reader
In **Options** you can add a **target line**, for example at 90% coverage, or a **base line** that shows where you started. A **trend line** shows the general direction when the values jump up and down.

Give every chart a title that says what, where and when. Start the vertical axis at zero for column and bar charts. If the axis starts at 80, a difference between 82% and 86% looks enormous.

Colours carry meaning. Use the same colour for the same thing in all charts of a dashboard, and do not use red for a good result. About one man in twelve cannot tell red from green, so never use colour as the only signal.

::diagram flow | Choosing a chart in four steps
What is my question? > Time > Line or year over year
What is my question? > Comparison > Bar or column
What is my question? > Parts of a total > Stacked column
What is my question? > One number > Single value
* Time: More than about four points in time. For fewer points, use columns.
* Comparison: Sort the bars by value, not by alphabet, when order does not matter.
::

::steps Create a year over year chart
1. Open Data Visualizer and choose **Year over year (line)**.
2. Open the data dimension and select "Malaria confirmed cases".
3. Choose the years you want to compare, for example this year and the last two years.
4. Choose the category "Months per year".
5. Select your district as organisation unit.
6. Click **Update**. Each year is one line.
7. Look for months where the current line leaves the usual pattern.
8. Save the chart and write a short interpretation in the details panel.
::

::example A success that was only the season
A project reports: "Malaria cases fell by 60% from September to December after our training." The year over year chart shows the same fall in each of the last three years. The training may still have been good, but this chart does not prove it. The team changes the sentence to: "Cases fell after the rainy season as in earlier years; the level in December is 15% lower than in the same month last year."
::

::exercise Choose a type
Choose the best type for: (a) coverage of ten districts in one quarter; (b) stillbirths for each month of three years; (c) outpatient visits by age group for each quarter; (d) the current reporting rate on a screen in the entrance hall.
::answer
(a) Bar chart, sorted by value, with a target line. (b) Year over year or a line chart. (c) Stacked column: each column is a quarter, and the colours are age groups. (d) Single value or gauge.
::

::check
? Why is a year over year chart useful for malaria?
* It separates the season from real change
- It shows more colours
- It works without data
> The same months of several years are compared.

? A column chart starts at 80% instead of 0%. What is the effect?
* Small differences look very large
- The chart becomes more honest
- The values are changed
> The length of a column must represent the whole value.
::

::summary
- Line for time, bar or column for comparison, stacked for parts.
- Compare with the same month of last year when seasons matter.
- Titles say what, where and when.
- Start columns at zero and do not rely on colour alone.
::

::read dhis2-use, dhis2-academy

@lesson Maps | 35 | Maps
obj:
- Build a thematic map in the Maps app
- Choose between a coloured area map and a bubble map
- Explain why some facilities do not appear on a map

### What maps are good for
A map answers the question "where?". It shows neighbours, distance, roads and borders. This can explain why three districts with a common border have the same problem. If position does not matter for your question, a sorted bar chart is easier to read.

The **Maps** app builds a map from **layers**. A layer is a transparent sheet with one kind of information. You can put several layers on top of each other:

- **Thematic layer**: aggregate values or indicators for organisation units
- **Events layer**: single events, for example cases with coordinates
- **Facility and organisation unit layers**: positions and borders
- **Earth Engine layers**: population, land cover, rainfall or elevation, if your administrator has connected this service

### Choropleth or bubble
A **choropleth** map colours whole areas. Use it only for values that already consider the size of the population, such as coverage or incidence. If you colour districts by the **number** of cases, the largest district is always the darkest, even when its risk is low.

A **bubble map** draws a circle for each place, and the size of the circle shows the value. Use it for counts, such as the number of cases or deliveries.

### Classes and legends
The legend divides values into classes. With **equal intervals** every class has the same width. With **equal counts** every class has the same number of places. The same data can look calm or alarming with different classes. For regular reports use a predefined legend, so that colours have the same meaning every month.

### When places are missing
A place appears on the map only if it has coordinates and a value. The option "Count org units without coordinates" shows how many places are missing. A map without the three poorest health posts can lead to a wrong decision, so mention missing places in the text.

::warning A map of single cases can show where a sick person lives. Use such maps only for the response team, never on a public dashboard, and never with a stigmatised disease.

::steps Make a map of drop-out by district
1. Open **Maps** and click **Add layer**, then choose **Thematic**.
2. On the **Data** tab select the indicator "Penta 1 to Penta 3 drop-out rate".
3. On the **Period** tab choose "This year".
4. On the **Org units** tab choose the level "District".
5. On the **Style** tab choose **Choropleth**, a predefined legend and labels with the name.
6. Add the layer and check whether every district has a colour.
7. Add a second layer with facilities, so that people recognise their area.
8. Save the map. Then add it to a dashboard.
::

::example The dark district
A map of measles cases shows Tamba District in the darkest colour. The team prepares to send all reserve vaccines there. A colleague changes the data item from "cases" to "cases per 10,000 children". Now the small Lako District is the darkest. Tamba has more children, not more risk.
::

::exercise Choose the map type
Which map type do you use for each item: (a) number of facility deliveries; (b) ANC 1 coverage; (c) malaria incidence per 1,000 people; (d) number of cholera cases by facility?
::answer
(a) Bubble map, because it is a count. (b) Choropleth, because it is a percentage. (c) Choropleth, because it is a rate. (d) Bubble map.
::

::check
? You want to map the number of confirmed cases. Which style is suitable?
* Bubble map
- Choropleth with district colours
- Pie chart
> Counts depend on population size. Coloured areas would mislead.

? A health post has data but is not on the map. What is the most likely reason?
* It has no coordinates in DHIS2
- Its values are too small
- It reported too early
> Ask the administrator to add the coordinates.
::

::summary
- Use a map when position matters.
- Colour areas for rates; draw bubbles for counts.
- Keep the same legend from month to month.
- Report the places that are missing on the map.
::

::read dhis2-use, qgis

@lesson Line lists and standard reports | 35 | Reports
obj:
- Tell when you need a line list instead of a table
- Create a line list with filters
- Run the main reports of the Reports app

### Lists of single records
Charts and pivot tables show totals. Sometimes you need the records behind a total: which children missed the second dose, or which cases have no laboratory result. The **Line Listing** app shows one row for each event or enrolment of a program. It replaces the line list function of the older Event Reports app.

You choose a **program**, then the columns you need. Each column can have a condition, for example "Result is empty" or "Age is below 5". You can sort by a column and save the list.

Line lists contain personal data. Ask for the smallest list that solves the task. A follow-up nurse needs the name and village. A national analyst does not.

### The Reports app
The **Reports** app holds ready-made outputs:

- **Reporting rate summary** shows expected reports, actual reports, reports on time and the two rates for each place.
- **Data set report** prints the form of one data set with the values of one place and period. If you choose a district, DHIS2 adds up the facilities.
- **Standard reports** are designed by administrators for repeated use, for example the official monthly bulletin.
- **Resources** store files and links, such as guidelines.
- **Organisation unit distribution** counts facilities by group, for example hospitals and health posts in each district.

### Which output for which reader?
A nurse who must call patients needs a line list. A clerk who checks a form needs a data set report. A manager needs a chart with a target line. Before you build something new, ask what the person will do with it.

::steps Make a follow-up list
1. Open **Line Listing** and choose the input **Event**.
2. Select the program and the program stage, for example "Child health" and "Immunisation visit".
3. Add the columns: visit date, facility, child identifier, dose given.
4. Set a condition on the dose, for example "Penta 1", and a period, for example "Last 3 months".
5. Set the organisation unit to the facility that will do the follow-up.
6. Click **Update** and check that the list contains only what the nurse needs.
7. Save it. Share it only with the users who do the follow-up.
::

::example Privacy by design
A district officer sends a list of all clients with a positive HIV test to twelve facilities, "so that everybody can check". Eleven of the twelve receive data about people they do not treat. The correct way is one list for each facility, with access only for the staff of the HIV clinic, and no file by e-mail.
::

::exercise Which tool?
Choose Data Visualizer, Line Listing or Reports for: (a) the reporting rate of all districts in October; (b) children who have not come back for Penta 2; (c) the trend of caesarean sections; (d) a printed copy of the June form of one hospital.
::answer
(a) Reports: reporting rate summary, or a reporting rate in Data Visualizer. (b) Line Listing, because names or identifiers are needed. (c) Data Visualizer: line chart. (d) Reports: data set report.
::

::check
? What does one row of a line list represent?
* One event or one enrolment
- One district
- One year
> A line list shows single records.

? Which report shows how many facilities reported on time?
* Reporting rate summary
- Organisation unit distribution
- Resources
> It has columns for actual reports and for reports on time.
::

::summary
- A line list shows records; a table shows totals.
- Take only the columns and rows that the task needs.
- The Reports app holds reporting rates, form print-outs and official reports.
- Personal data stays in the system and does not travel by e-mail.
::

::read dhis2-use, dhis2-community

@quiz
? You want one dashboard chart that shows each district officer the own district. What do you select as organisation unit?
* User organisation unit
- The national level
- All facilities, one by one
- A fixed district
> The chart uses the unit of the person who opens it.

? A table shows the reporting rate for 12 facilities. Which option can hide the most important information?
* Hide empty rows
- Show hierarchy
- Dimension labels
- Legend
> Empty rows are facilities without data.

? Match the question with the output.
Which children missed Penta 2? == Line list
How did deliveries change over two years? == Line chart
Where is coverage below 60%? == Choropleth map
What are the exact values for 15 facilities? == Pivot table
> Choose the output after the question: names in a line list, change over time in a line chart, places on a map, exact values in a table.

? A choropleth map is a good way to show the number of births in each district.
= false
> Counts follow population size. Use a bubble map, or map a rate.

? Which period is best for a printed annual report?
* A fixed period
- "Last 12 months"
- "This month"
- "Last 3 months"
> The numbers in a printed report must stay reproducible.

? Which two values cannot be added across months?
* Stock on hand at the end of the month
* Coverage in percent
- Outpatient visits
- Vaccine doses given
> Stock is a state and coverage is a ratio. Visits and doses are events that can be added.

? In December, the chart for "Last month" shows a sharp fall. What do you check first?
* The reporting rate of November
- The colour of the line
- Whether to delete the chart
- The number of users
> Late reports are the most common reason for a fall at the end of a line.

? What is the name of the DHIS2 app that shows one row per event or enrolment?
# Line Listing | Line listing app | Line list
> It replaces the line list function of Event Reports.

@module From numbers to decisions
Tools show numbers. People give them meaning. This module is about correct calculations, careful interpretation and useful dashboards.

@lesson Indicators and fair denominators | 40 | Indicators
obj:
- Read the definition of an indicator
- Choose a denominator that fits the question
- Explain coverage above 100%

### The parts of an indicator
An indicator has a **numerator**, a **denominator** and a **factor**. The factor is 100 for a percentage, 1,000 or 10,000 for a rate. DHIS2 calculates the indicator each time from the data, for any place and period that you choose.

**Penta 3 coverage** = Penta 3 doses given ÷ children under one year × 100

Before you use an indicator, open its description. The details in the data window show the formula and the data elements. Two indicators with nearly the same name can have different denominators.

### Three kinds of denominators
| Denominator | Example | Good for | Weakness |
|---|---|---|---|
| Population estimate | Children under one year in the district | Coverage | Depends on the census and on growth estimates |
| Service data | Penta 1 doses given | Drop-out, quality of care | Says nothing about people who never come |
| Reports expected | Number of facilities | Reporting rate | Depends on a correct facility list |

A good analysis uses more than one. A facility can have a low drop-out rate and still reach only half of the children in its area.

### Annualised indicators
A population estimate covers a whole year. If you calculate monthly coverage with the full number of children, the result is far too low: one month of doses against one year of children. **Annualised** indicators solve this. DHIS2 adjusts the numerator to a full year, so that monthly and yearly coverage can be compared. Ask your administrator which indicators have this setting.

### Why is coverage above 100%?
It happens often, and it is not always an error. Check these reasons in this order:

1. The population estimate is too low.
2. People from outside the area use the service, as in cities and near borders.
3. Doses for older children were counted.
4. The numbers were counted twice or typed wrongly.

For a hospital that serves several districts, coverage at facility level has no meaning. Use it for districts and larger areas.

::steps Check an indicator before you use it
1. Open the data window in Data Visualizer and find the indicator.
2. Click the information symbol and read the numerator, the denominator and the type.
3. Write down which data elements are used and whether they are in your data set.
4. Find the source and the year of the population data.
5. Calculate the value by hand for one place and one year.
6. Compare your result with DHIS2. If they differ, look at the period, the factor and the annualisation.
7. Note the definition below your chart.
::

::example The same data, two messages
In the training country, Kora District gave 2,365 first doses and 2,026 third doses of Penta. The drop-out rate is (2,365 − 2,026) ÷ 2,365 = 14.3%. Wote District gave 1,126 and 1,003 doses, so its drop-out rate is 10.9%. Wote looks better. But if Wote has 1,600 children under one and Kora has 2,450, the Penta 3 coverage is 63% in Wote and 83% in Kora. Kora loses more children on the way, and Wote never sees many of them. The two districts need different actions.
::

::exercise Calculate and judge
Tamba District: 2,363 Penta 1 doses, 1,987 Penta 3 doses, 2,300 children under one. (a) Calculate the drop-out rate and Penta 3 coverage. (b) Calculate Penta 1 coverage. (c) What do you say about the result of (b)?
::answer
(a) Drop-out: (2,363 − 1,987) ÷ 2,363 = 15.9%. Penta 3 coverage: 1,987 ÷ 2,300 = 86.4%. (b) 2,363 ÷ 2,300 = 102.7%. (c) Slightly above 100%: the estimate may be a little low, or children from other districts come to Tamba Hospital. It is not a reason to change the data. Mention it in the text.
::

::check
? Which denominator belongs to a drop-out rate from Penta 1 to Penta 3?
* Penta 1 doses given
- Children under one year
- All facilities
> The question is how many children who started did not finish.

? Why are coverage indicators often annualised?
* A monthly numerator is compared with a yearly population
- To make the result look better
- Because DHIS2 only stores years
> Without the adjustment, monthly coverage would be about twelve times too low.
::

::summary
- Read the numerator, the denominator and the factor before you use an indicator.
- Coverage needs population; drop-out and quality need service data.
- Annualised indicators make months and years comparable.
- Coverage above 100% needs an explanation, not a correction.
::

::read dhis2-use, who-rhis

@lesson Interpreting data and avoiding traps | 45 | Data interpretation
obj:
- Describe a result without exaggeration
- Recognise five common traps
- Write a finding with a possible reason and a next step

### Describe, explain, decide
Good interpretation has three separate steps.

1. **Describe** what the numbers show, with values, place and time.
2. **Explain** possible reasons, and say which one you can check.
3. **Decide** what happens next, with a name and a date.

Many meetings jump from step 1 to step 3 and skip the check. Then a district receives training although it needed a refrigerator.

### Five traps
**Trap 1: Late reports.** The last month on a chart is usually incomplete. Look at the reporting rate before you talk about a fall.

**Trap 2: Small numbers.** Maternal deaths rise from 1 to 2: this is "100% more", and it can be chance. For rare events, use longer periods and discuss each case.

**Trap 3: Averages.** A regional average of 80% can hide one district at 45%. Show the range as well.

**Trap 4: Two things at the same time.** After a radio campaign, more women came to antenatal care. In the same month a new road was opened. Two events at the same time do not prove that one caused the other.

**Trap 5: Changed definitions.** If "fever cases" changed to "confirmed malaria cases" in January, the fall in January is a change on paper. Keep a list of such changes and show it next to long trends.

### Talk with the people who collected the data
Numbers show where to look. The reason is usually known at the facility: a nurse on leave, a flooded bridge, a missing form. Ask open questions such as "What was different in August?". Do not ask "Why was your work bad in August?".

DHIS2 supports this discussion. You can write an **interpretation** below a chart or map and mention a colleague. The comment stays with the chart, so the knowledge is not lost when people move.

::diagram sequence | A good conversation about data
actors: District officer | DHIS2 | Nurse in charge
District officer > DHIS2: Sees a fall in deliveries at one facility
District officer > DHIS2: Checks the reporting rate and last year
District officer > Nurse in charge: Asks what was different in August
Nurse in charge > District officer: The midwife was on leave for four weeks
District officer > DHIS2: Writes the reason under the chart
District officer > Nurse in charge: Agrees a back-up plan for the next leave
::

::steps Write a finding
1. State the fact with numbers: "Deliveries at Sunrise Health Centre fell from 48 in July to 21 in August."
2. Add the comparison: "In August last year there were 46."
3. State the quality: "The report was complete and on time."
4. Name one or two possible reasons and how you will check them.
5. Name the action, the person and the date.
6. Read the text to a colleague. If the colleague asks "so what?", improve step 5.
::

::example Before and after
Before: "Deliveries are bad at Sunrise." After: "Deliveries at Sunrise Health Centre fell from 48 to 21 in August, while other facilities did not change. The report was complete. The midwife was on leave and no replacement came. The district matron will prepare a leave roster for all maternity units by 15 October."
::

::exercise Find the trap
Name the trap in each statement: (a) "Cases fell by half this month, although only 6 of 12 facilities have reported." (b) "Neonatal deaths rose by 200%: from 1 to 3." (c) "Since we bought new computers, coverage has improved, so computers save lives." (d) "The region reached 85%, so all districts are fine."
::answer
(a) Late or missing reports. (b) Small numbers. (c) Two things at the same time: this does not prove a cause. (d) Averages hide differences.
::

::check
? Which sentence describes without explaining?
* Deliveries fell from 48 in July to 21 in August
- Deliveries fell because the midwife is lazy
- Deliveries will rise next month
> A description contains only what the data shows.

? Maternal deaths rose from 1 to 2 in one quarter. What is the best reaction?
* Review each case and look at a longer period
- Announce that mortality has doubled
- Ignore it, because two is a small number
> Small numbers change by chance, but every death deserves a review.
::

::summary
- Describe first, then explain, then decide.
- Check late reports, small numbers, averages, coincidence and changed definitions.
- Ask open questions; the reason is often known at the facility.
- A finding ends with an action, a person and a date.
::

::read who-rhis, dhis2-academy

@lesson Designing and sharing dashboards | 40 | Dashboards
obj:
- Plan a dashboard for one audience and one purpose
- Build a dashboard with items, text and filters
- Set sharing so that the right people can see it

### One dashboard, one purpose
A dashboard with thirty charts answers no question. Plan it on paper first:

- **Who** will use it? For example the district health management team.
- **When** will they use it? For example in the monthly review.
- **Which decisions** will they take? For example where to send supervision.

Six to ten items are enough. Put the most important one at the top left, because readers start there.

### A structure that works
1. **Text** at the top: purpose, period, contact person.
2. **Data quality**: the reporting rate. If it is low, readers should be careful with the rest.
3. **Overview**: two or three single values or a scorecard.
4. **Trends and comparisons**: two or three charts.
5. **Place**: one map, if position matters.
6. **What to do**: a text item with the questions for the meeting.

### Building in DHIS2
Open **Dashboard** and click the **+** button. Search for saved charts, tables, maps, line lists and reports and add them. In the **Freeflow** layout you move and resize items with the mouse. In the **Fixed columns** layout DHIS2 arranges them for you. Text boxes accept simple formatting, such as headings and lists.

Readers can apply **filters** for period and organisation unit. A filter replaces the selection in all charts for this reader until it is removed, and it is not saved. You can limit the filters that readers may use.

A dashboard can also be made available **offline**, shown as a slideshow, and printed.

### Sharing
A dashboard and the charts on it have separate sharing settings. If you share the dashboard but not a chart, the reader sees an empty box with an error. When you share a dashboard, you can apply the same sharing to the items on it. Share with **user groups**, not with single persons, so that new staff get access by joining the group.

::video v-d-dash

::sim d-dash

::steps Build a dashboard for a monthly review
1. Write the audience, the meeting and three questions on paper.
2. Create and save the charts first. Use relative periods and "User sub-units".
3. Open **Dashboard**, click **+** and give a title such as "District monthly review".
4. Add a text item with the purpose and the name of the contact person.
5. Add the reporting rate, then the scorecard, then the trend charts.
6. Click **Save changes** and look at the dashboard as a reader.
7. Open the sharing settings, choose the user group and give view access. Apply the same access to the items.
8. Ask one user from the group to open it and tell you what is missing.
9. Use it in one meeting, then improve it.
::

::example Less is more
A national programme had a dashboard with 28 items. It took a minute to open on a slow connection, and nobody used it. The team asked five district officers what they needed. The new version has seven items and opens in a few seconds. Three months later it is opened every week in most districts.
::

::exercise Improve a dashboard
A dashboard for facility managers contains: a national trend of HIV tests, a pie chart with 14 districts, a table with 300 facilities, and no text. Suggest four improvements.
::answer
Examples: use "User organisation unit" so that managers see their own facility; replace the pie chart with a sorted bar chart of facilities in the same district; remove the table or limit it to the own district; add a text item with the purpose and a contact person; add the reporting rate at the top.
::

::check
? A reader sees your dashboard, but one chart shows an error. What is the most likely reason?
* The chart was not shared with this user
- The chart has too many colours
- The reader has a small screen
> Dashboards and charts have separate sharing settings.

? What belongs near the top of every dashboard with routine data?
* The reporting rate
- The names of all users
- The oldest chart
> It tells the reader how far to trust the rest.
::

::summary
- Plan for one audience and one meeting.
- Show the reporting rate before the results.
- Use relative periods and user organisation units.
- Share with user groups, and share the items as well.
::

::read dhis2-use, digital-principles

@quiz
? A district has 85% Penta 3 coverage and a drop-out rate of 4%. Which statement is correct?
* Most children who start also finish, and about 15% of the children are not fully reached
- 4% of all children are vaccinated
- The district has no problem at all
- The denominator of both values is the same
> Coverage uses the population, drop-out uses the first doses.

? Coverage in a city hospital is 340%. What should you do?
* Use the district level, because the hospital serves people from many areas
- Change the number of doses
- Delete the hospital from the indicator
- Multiply the population by three
> Coverage needs a population. A hospital has no clear population of its own.

? Match the trap with the example.
Late reports == The last month falls, and half of the facilities have not reported
Small numbers == Deaths rise by 100%, from 1 to 2
Average == The region has 80%, one district has 45%
Changed definition == Fever cases became confirmed malaria cases in January
> Check completeness, the size of the numbers, the differences behind an average, and the definition before you speak about a trend.

? The best place for the reporting rate is on a separate dashboard for data clerks only.
= false
> Every reader needs it to judge the results.

? A new officer joins the district team. How does she get access to the dashboards?
* She is added to the user group that has access
- Each chart is shared with her name
- She uses the password of a colleague
- She receives screenshots
> Sharing with groups makes changes of staff easy.

? Which three parts belong to a good finding?
* A fact with numbers, place and time
* A comparison
* An action with a person and a date
- The name of the person who is to blame
- As many charts as possible
> Findings lead to decisions, not to blame.

? You apply a period filter on a dashboard. What happens for other users?
* Nothing, because the filter is only for you and is not saved
- They see the same filter for ever
- Their charts are deleted
- They must confirm the filter
> Filters are temporary and personal.

@module Mobile data, exports and the API
Data does not only come from desktop computers, and it does not only stay in DHIS2. This module shows the way in and the way out.

@lesson Android data capture and working offline | 40 | Android Data Capture; Offline Data Collection
obj:
- Explain how the DHIS2 Android app stores and sends data
- Synchronise a device and read the sync status
- Prevent the loss of data in the field

### One app for three kinds of data
**DHIS2 Capture** for Android works with **data sets** (aggregate reports), **event programs** (single events without a person) and **tracker programs** (people followed over time). The app shows the data sets and programs that the user may access and that are assigned to the user's organisation units.

### How offline work functions
After the first login the app downloads the **configuration** (forms, places, rules) and part of the existing data to the device. From then on the user can search, register and enter data without a network. New records stay on the device until the app sends them. This is **synchronisation**.

The first login needs a good connection, because the configuration can be large. Later, small updates are enough. Two kinds of synchronisation exist: **data sync**, which should run often, and **configuration sync**, which can run once a day or once a week. An administrator can set the intervals for all devices with the Android Settings app.

Users can also synchronise a single record, a program or a data set. This is called **granular sync**. It helps when the connection is weak and one urgent record must go out.

### Reading the status
Icons show whether a record is synchronised, waiting, or in error. An error means that the server refused the record, for example because a required value is missing or because the user has no access to that organisation unit. Open the error, correct the cause and synchronise again. Waiting is normal in the field. An error never solves itself.

### Unique identifiers offline
If a program creates identifiers automatically, the app downloads a number of **reserved values** in advance. By default this is 100 for each attribute. A team that registers 300 people a week without a connection will run out. Administrators can raise the number, and users can refill it when they are online.

### Devices are part of the system
Phones are lost, stolen and shared. Use a screen lock and the PIN of the app. Never log out or delete the local data while records are waiting, because they exist only on this device.

::warning "Delete local data" and "Reset app" remove everything that was not sent. Check the sync status first, every time.

::diagram sequence | A day of offline work
actors: Health worker | Android app | DHIS2 server
DHIS2 server > Android app: Configuration and data in the morning
Health worker > Android app: Registers visits without network
Android app > Android app: Stores the records and shows "to post"
Health worker > Android app: Starts sync in the evening
Android app > DHIS2 server: Sends the waiting records
DHIS2 server > Android app: Accepts records or returns errors
Android app > Health worker: Shows which records need correction
::

::sim d-android

::video v-d-android

::steps Prepare a device for a field day
1. Charge the device and a power bank.
2. Connect to the internet and open the app.
3. Go to **Settings** and run a configuration sync, then a data sync.
4. Check that your programs and organisation units are visible.
5. Check the number of reserved values if you register new people.
6. Switch on flight mode, open one form and enter a test record on the **training** server only.
7. In the evening, connect and synchronise. Look for records in error.
8. Correct the errors the same day, while you remember the visit.
::

::example Three weeks of work in one phone
A team registers 420 children during a campaign. The connection is bad, so they decide to synchronise "when we are back". On the last day the phone falls into a river. All records are lost. The next team synchronises every evening from the hotel, and each phone keeps only one day of work at risk.
::

::exercise Solve the field problems
What do you advise? (a) A user sees "No more identifiers available". (b) A record shows an error, "User has no access to organisation unit". (c) A user wants to log out because a colleague needs the phone, and 15 records are waiting.
::answer
(a) Connect and refill the reserved values; ask the administrator to increase the number. (b) The user's account is not assigned to this place; ask the administrator, then synchronise the record again. (c) Synchronise first. If there is no connection, do not log out; use another phone for the colleague.
::

::check
? Where is a new record before synchronisation?
* Only on the device
- On the server and on the device
- On the SIM card
> If the device is lost, the record is lost.

? A record is in "error". What is true?
* Somebody must correct the cause before it can be sent
- It will be sent automatically tomorrow
- It was saved twice
> The server refused the record. Waiting does not help.
::

::summary
- The app works offline after the first complete synchronisation.
- Synchronise data every day and configuration regularly.
- "Waiting" is normal; "error" needs action.
- Never delete local data while records are waiting.
::

::read dhis2-android, dhis2-implement

@lesson Exporting data and a first look at the API | 45 | Data Export; Introduction to APIs
obj:
- Download data from the analysis apps and the Import/Export app
- Explain what the DHIS2 Web API is and when to use it
- Read a simple API request and its answer

### Why export?
You may need data in a spreadsheet, in a report, or in another system. Choose the smallest and safest way.

| Need | Way |
|---|---|
| A table for a report | Data Visualizer: open a pivot table, then **Download** as Excel or CSV |
| A picture of a chart or map | **Download** as an image |
| Raw values of a data set | **Import/Export** app: data export as JSON, CSV or XML |
| The same data every day in another system | Web API with its own account |

An exported file is a copy. It does not change when the data is corrected, it has no access control, and it can be sent to anybody. Write the date into the file name. Do not export personal data unless you have a clear reason and permission.

### Raw values or calculated values
The Import/Export app exports **raw data values**, exactly as they were entered, without indicators. The analysis apps export **aggregated** values from the analytics tables, including indicators. If two exports of the same month differ, this is often the reason: the raw value was changed today, and analytics will follow tonight.

### What is an API?
An **API** (application programming interface) is a door for programs. A person uses screens. A program sends a **request** to an address and receives an **answer** in a fixed format. In DHIS2 every app uses the same Web API that is open to other systems. The answer is usually **JSON**, a text format with names and values.

A request has four parts:

- a **method**: `GET` reads, `POST` creates, `PUT` replaces, `DELETE` removes
- an **address**, for example `/api/dataElements`
- **parameters** after the question mark, for example `?filter=name:ilike:malaria&fields=id,name`
- **headers**, for example for the login

The answer has a **status code**. `200` means success. `401` means that you are not logged in. `404` means that the address does not exist. `409` means a conflict, for example a wrong value in the request.

### Reading results with analytics
The analytics address uses the same three dimensions that you know:

```
GET /api/analytics?dimension=dx:fbPenta3dos&dimension=pe:LAST_3_MONTHS&dimension=ou:bKoraDstr01
```

`dx` is the data, `pe` the period and `ou` the organisation unit. Each item is written with its identifier (UID). You now understand why correct identifiers matter.

::warning Never put your own password into a script. Use a **personal access token** with an end date and only the rights that the script needs, or a separate account for the integration.

::steps Export a clean table for a report
1. Open your saved pivot table in Data Visualizer.
2. Check the period: use a fixed period.
3. Click **Download** and choose the Excel format.
4. Open the file and compare two values with the screen.
5. Add a sheet with the source: system name, date of the export, indicator definitions, reporting rate.
6. Save the file with the date in the name, for example `penta-dropout-2026_export-2026-12-15.xlsx`.
7. Store it in the shared folder of the team, not on a private phone.
::

::lab dhis2-api-first

::example Two exports, two numbers
An analyst exports the May data from the Import/Export app at 14:00 and from a pivot table at 14:10. Tamba Health Centre has 451 outpatients in the first file and 4,510 in the second. The clerk corrected the value at 13:30. The raw export contains the correction, and the analytics tables will contain it after the update at night.
::

::exercise Read a request
Explain this request in one sentence: `GET /api/organisationUnits?filter=level:eq:3&fields=id,name&paging=false`. Then say what you would change to get the facilities at level 4 whose name contains "Hospital".
::answer
It reads the identifiers and names of all organisation units at level 3, without dividing the answer into pages. For the hospitals: `GET /api/organisationUnits?filter=level:eq:4&filter=name:ilike:Hospital&fields=id,name&paging=false`.
::

::check
? Which method only reads data?
* GET
- POST
- DELETE
> GET does not change anything on the server.

? You receive the status 401. What does it mean?
* You are not logged in or the login is wrong
- The data was saved
- The server is too slow
> 401 is about authentication.
::

::summary
- Choose the smallest export that solves the task and date the file.
- Raw exports show values as entered; analysis exports show calculated values.
- The Web API lets other programs read and write DHIS2 data.
- Use tokens or separate accounts for scripts, never a personal password.
::

::read dhis2-api, dhis2-use, dhis2-dev

@quiz
? What must happen before a health worker can use the Android app offline?
* A first login and a complete synchronisation with a connection
- Nothing, the app always works
- A letter from the ministry
- The purchase of a licence
> The app needs the configuration on the device.

? Records are waiting on a device and the user chooses "Delete local data". What happens?
* The waiting records are lost
- They are sent automatically
- They are printed
- The server restores them
> They existed only on the device.

? Match the status code with its meaning.
200 == The request was successful
401 == Login is missing or wrong
404 == The address or object was not found
409 == The content of the request conflicts with the rules
> 2xx means success, and 4xx means that something in the request must be corrected. For 409, read the import summary.

? Which request reads the last three months of a data element for one district?
* `GET /api/analytics?dimension=dx:UID1&dimension=pe:LAST_3_MONTHS&dimension=ou:UID2`
- `DELETE /api/analytics?dimension=dx:UID1`
- `GET /api/users?dimension=pe:LAST_3_MONTHS`
- `POST /api/me`
> The three dimensions are dx, pe and ou.

? An export file with patient names can be sent by e-mail if the subject line says "confidential".
= false
> A label does not protect a file. Leave personal data in the system.

? Which two reasons can explain different numbers in two exports of the same month?
* One export contains raw values and the other analytics values
* A value was corrected and analytics has not been updated yet
- CSV files always change numbers
- Excel adds 10%
> Compare the type of export and the date of the last analytics update.

? How many reserved values does the Android app download for each automatic identifier by default?
# 100 | one hundred
> Administrators can increase the number for teams that work offline for a long time.

@exam
? Kora District: 2,586 first and 1,603 fourth antenatal visits in the year. What is the drop-out rate from ANC 1 to ANC 4?
* About 38%
- About 62%
- About 98%
- About 16%
> (2,586 − 1,603) ÷ 2,586 = 38%. 62% is the share that returned.

? A dashboard for all district teams should show each team its own facilities. Which selection do you use?
* User sub-units
- A fixed list of all facilities
- The national level
- The name of the largest district
> The chart adapts to the person who opens it.

? Malaria cases fell from August to December. Which chart shows best whether this is more than the normal season?
* Year over year
- Pie chart
- Gauge
- Radar chart
> The same months of earlier years show the normal pattern.

? A validation rule says that confirmed malaria cases must not exceed tests. Wote Health Centre has 132 confirmed cases and 123 tests in February. What is the best first step?
* Compare both numbers with the laboratory and outpatient registers
- Change 132 to 123
- Delete the February report
- Lower the threshold
> Both numbers could be wrong. Only the source can tell.

? You need the number of facility deliveries for 40 facilities and 12 months with exact values. What do you create?
* A pivot table
- A choropleth map
- A line chart with 40 lines
- A pie chart
> Many exact values belong in a table.

? Which statement about an indicator shown in a pivot table is correct?
* For the regional value, add the region as a row instead of using totals
- The column total of percentages is the regional value
- The average of the districts is always the regional value
- Indicators cannot be shown in tables
> DHIS2 calculates the region from the numerators and denominators.

? A manager wants to publish a map that shows the homes of people with cholera. What do you answer?
* The map may only be used by the response team; for the public, show totals by district
- It is fine because cholera is not a secret
- It is fine if the names are removed
- Publish it for one day only
> A point on a map can identify a household, even without a name.

? A team uses 40 devices without a connection for ten days and registers about 25 people per device each day. What must be prepared?
* More reserved values than the default of 100 for each device
- A new password for every person
- A separate DHIS2 for each device
- Nothing, because identifiers are created on paper
> 25 people for 10 days are 250 registrations for each device.

? An analyst writes: "The training caused the higher coverage, because it happened in the same quarter." What is the problem?
* Two events at the same time do not prove a cause
- Coverage cannot be measured in a quarter
- Training is not a health topic
- The sentence is too short
> Look for other changes and compare with places without the training.

? A national chart shows "Last month" in the first week of the month. Values are 70% lower than usual. What do you do before you inform the minister?
* Check the reporting rate for that month
- Send the chart immediately
- Change the chart to a pie chart
- Ask the facilities to report higher numbers
> In the first week most reports have not arrived.

? Which two outputs should not contain names of patients?
* A dashboard for the national level
* A CSV file for a presentation
- The follow-up list of the treating nurse
- The register in the clinic
> Only people who treat the patient need the name.

? The modified Z-score is based on the median.
= true
> That is why one extreme value disturbs it less than the Z-score.

@assignment A data review for one district | 100 | 8
You prepare the quarterly review of one district. Use the dataset `hmis-monthly.csv` of this course (Kora, Lako, Tamba or Wote District), or your organisation's DHIS2 with the permission of your supervisor and without personal data.

### Part 1. Quality
Write a data quality statement of about 200 words. Include completeness, at least two consistency problems, what you would do about each one, and what the data can be used for.

### Part 2. Analysis
Create one pivot table, two charts and one map or a second table. Each output needs a title with what, where and when. Explain in one sentence why you chose each type. If you work without DHIS2, use a spreadsheet; for the map you can describe layers and legend in words.

### Part 3. Findings
Write three findings. Each one has a fact with numbers, a comparison, a possible reason, a way to check it, and an action with a person and a date.

### Part 4. Dashboard plan
Draw a dashboard for the monthly meeting on one page. Show the position of six to eight items and explain the order. State who may see it.

Submit one document of four to six pages with screenshots or pictures of your outputs.

@rubric
- Data quality statement | 20 | Completeness is calculated correctly, real problems are named with place, month and value, and the limits of use are clear
- Tables, charts and map | 25 | The types fit the questions; titles, periods and units are complete; no misleading axes or totals
- Findings | 30 | Three findings with correct numbers, comparison, plausible reason, check and a concrete action
- Dashboard plan | 15 | One audience, a logical order, the reporting rate is shown, sharing is described
- Clarity and data protection | 10 | Short sentences, sources and dates, no personal data

@checklist Monthly data review checklist
- Reporting rate and reports on time checked for every facility
- Missing reports followed up by phone, with the reason written down
- Validation rule analysis run and results corrected or explained
- Outlier detection run for the last twelve months
- Corrections made in the paper form and in DHIS2
- Comments added to unusual but true values
- Charts compared with the same month of last year
- Findings written with action, person and date
- Results shared with the facilities within two weeks
- Decisions of the last meeting checked

@trainer
**Suggested plan for three days.** Day 1: module 1 with the real reporting calendar of the participants and the outlier exercise. Day 2: module 2 with one analysis app per session; let each participant bring one question from work and build an output for it. Day 3: indicators and interpretation in the morning, dashboard planning on paper before anybody opens DHIS2, then Android and the API lab in the afternoon.

**What participants find difficult.** Series, category and filter: draw the empty chart on the board and place cards with the three dimensions on it. Totals of percentages: let the group calculate the regional value by hand. Relative periods: ask what "Last month" means on the first day of January. The API: start with the address bar of the browser on the training system, for example `/api/me`, before you use the lab.

**Preparation.** You need a training DHIS2 with at least two years of data, indicators with population data, and coordinates for the districts. If you use the online demo of DHIS2, remember that it is reset regularly and that other people can change it. Check that every participant can open Data Visualizer, Maps, Data Quality and Dashboard.

**Discussion questions.** Which decision in your district was changed by data in the last six months? Which chart do you show every month without any effect? Who should receive feedback and does not?

**Assessment.** In the assignment, accept different charts if the choice is explained. The dataset contains these planted problems: Tamba Health Centre, outpatients in May (4,510); Lako Health Centre, Penta 3 above Penta 1 in August; Wote Health Centre, malaria cases above tests in February; Kora Health Centre, no deliveries in June; missing reports from Duma (July), Mandi (December), Sefa (March, April) and Ruvi (September to November). Completeness is 95% for the country, 97% for Kora District, 94% for Lako, 100% for Tamba and 89% for Wote.

@glossary
- Annualised indicator: An indicator that adjusts a short period to a full year so that it can use yearly population data
- API: A door for programs that lets one system read or write data in another
- Base line: A line in a chart that shows the starting level
- Bubble map: A map with circles whose size shows a count
- Choropleth map: A map that colours areas by a rate or percentage
- Data dimension: What you analyse: data elements, indicators, reporting rates or event items
- Drop-out rate: The share of people who start a service and do not finish it
- Filter: A selection that limits the data of an output without being drawn
- Granular sync: Synchronising one record, program or data set instead of everything
- JSON: A text format with names and values that programs exchange
- Legend: A set of value classes with colours
- Line list: A table with one row for each event or enrolment
- Median: The middle value of a sorted list
- Relative period: A period that moves with the calendar, such as "Last 12 months"
- Reserved values: Identifiers that a device downloads in advance for offline registration
- Timeliness: The share of expected reports that arrived before the deadline
