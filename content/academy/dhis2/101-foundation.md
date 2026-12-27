@course dhis2-101
academy: dhis2
code: DHIS2 101
level: 1
levelname: Level 1 · Foundation
title: DHIS2 Foundation
difficulty: Beginner
version: DHIS2 2.40 to 2.43 (screens described for 2.42 and 2.43)
reviewed: December 2026
tags: HMIS, routine data, data entry, metadata, organisation units, data elements, validation, dashboards
professions: nurse, midwife, data_officer, public_health, clinical_officer, lab_tech, pharmacist, other
summary: What DHIS2 is, how its data model works, and how to enter, check and read routine health data with confidence.
description: This course gives you the shared vocabulary that every DHIS2 user needs. You learn what a routine health information system does, how DHIS2 stores the "what, where and when" of each number, how a paper form becomes a data set, and how to enter, validate and read data. You practise in a simulated DHIS2 and with a small synthetic database, so mistakes are safe.
audience: Data clerks, health workers who report data, new HMIS officers, programme staff and anyone who will take a higher DHIS2 course.
prereq: Basic use of a computer, a mouse and a web browser; No previous DHIS2 experience

@intro
A clinic counts 41 first antenatal visits in March. That number is only useful when someone else can find it, trust it and compare it with last month, with the clinic next door and with the number of pregnant women in the area. DHIS2 exists to make this possible. It is free, open-source software used by ministries of health in many countries as the main system for routine health data.

In this course you follow one number on its journey: from the register, to the monthly report, to the data entry screen, through the checks, and onto a dashboard where a manager uses it to decide something. By the end you will know the names of the parts, you will have entered and corrected data yourself, and you will be able to explain to a colleague why a chart shows what it shows.

@outcomes
- Explain what a routine health information system does and where DHIS2 fits
- Describe the three dimensions of every DHIS2 data value: what, where and when
- Recognise organisation units, data elements, categories, data sets and indicators
- Enter, validate and complete a monthly data set
- Find and correct common data-quality problems
- Read a chart, a pivot table and a dashboard correctly
- Protect accounts and data when you use DHIS2

@competencies
- Records routine data in DHIS2 completely, on time and without transcription errors
- Uses validation results and data history to correct data at the source
- Uses the correct DHIS2 terms when working with colleagues and support staff
- Reads basic DHIS2 outputs and states what they do and do not show

@module DHIS2 and the health information system
Before you open the software, it helps to know what problem it solves and how its parts fit together.

@lesson What DHIS2 is and why it is used | 30 | Introduction to DHIS2; Digital health information systems
obj:
- Explain the purpose of a routine health information system
- Say what DHIS2 is, who maintains it and what it costs to use
- Tell aggregate data from individual data

### Why health systems count
A **health information system** collects, checks, analyses and shares data so that people can make better decisions about health. The part that runs every day in every facility is the **routine health information system** (RHIS). It answers questions such as: How many children were vaccinated this month? Is malaria rising in one district? Which facilities have not reported?

Surveys answer deeper questions, but only every few years. Routine data is available every month, for every facility, so it is the basis for planning and for early warning.

### What DHIS2 is
DHIS2 is a web-based platform for collecting, checking, analysing and presenting data. Its development is coordinated by the HISP Centre at the University of Oslo with a network of partners around the world. The software is open source under a BSD licence: there is no licence fee. Running it is not free, however. A country still pays for servers, internet, training and staff.

DHIS2 is **generic**. It does not come with fixed forms for malaria or maternal health. Each organisation designs its own forms, places and calculations inside the software. That is why the DHIS2 of one ministry looks different from that of another, although the software is the same.

### Two kinds of data
| | Aggregate data | Individual data |
|---|---|---|
| What is stored | A total for a place and a period | A record about one person, sample or event |
| Example | 41 first antenatal visits in March | One woman, her visit dates and her results |
| Main app | Data Entry | Capture |
| Privacy | Low risk if numbers are not very small | High: names and health details |

This course concentrates on aggregate data, because every DHIS2 user meets it. Individual data (also called **tracker** data) is covered in DHIS2 201 and 301.

::version The Data Entry app was rebuilt during the 2.39 and 2.40 releases, and older screens look different. The steps in this course describe the current app. If your country still uses the older one, the ideas are the same but some buttons are in other places.

::diagram flow | How one number travels from the patient register to a decision
Patient register > Tally sheet > Monthly report > DHIS2 Data Entry > Validation > Analytics tables > Dashboard > Decision
* Patient register: The source. Every later number should be traceable to entries here.
* Monthly report: The paper or digital form that sums the register for one month.
* DHIS2 Data Entry: The app where the monthly totals are typed, once.
* Validation: Automatic checks that compare numbers with each other.
* Analytics tables: Special tables that DHIS2 rebuilds, usually every night, so that charts open fast.
* Decision: The reason for all the other steps.
::

::video x-dataflow

::steps See DHIS2 for yourself
1. Ask your supervisor for the address of your organisation's DHIS2 **training** system. Never practise on the live system.
2. Open the address in an up-to-date browser such as Firefox, Chrome or Edge.
3. Log in with your own user name. Do not borrow an account.
4. Look at the header bar: it shows the system name, a search button for apps, messages and your profile.
5. Open the apps menu and read the list of apps you can use. What you see depends on your role.
6. Open your profile and check your name, email address and interface language.
::

::example The same number, three uses
In March, Kora Health Centre reports 41 first antenatal visits and 18 fourth visits. The nurse in charge uses the two numbers to see that many women do not return. The district officer compares Kora with five other facilities. The national programme adds all facilities together to follow the country target. Nobody re-typed the numbers: one entry in DHIS2 served three levels.
::

::exercise Aggregate or individual?
Decide for each item whether it is aggregate or individual data: (a) 212 outpatient visits in May; (b) the blood pressure of Mrs Banda on 4 June; (c) the number of malaria tests done by a laboratory last week; (d) a list of children due for a second measles dose with their mothers' phone numbers.
::answer
(a) and (c) are aggregate: totals for a place and a period. (b) and (d) are individual: they describe identifiable people, so they need stronger protection.
::

::check
? Which statement about DHIS2 is correct?
* It is open-source software that each organisation configures for its own needs
- It is a paid product with ready-made forms for every disease
- It is a paper reporting system managed by WHO
> DHIS2 has no licence fee and no fixed forms. The organisation designs the content.

? DHIS2 is free of licence fees, so a national DHIS2 costs nothing to run.
= false
> Servers, connectivity, support staff and training still need a budget.
::

::summary
- Routine data is available every month for every facility, so it supports planning and early warning.
- DHIS2 is a generic, open-source platform; your organisation decides what it contains.
- Aggregate data are totals; individual data describe a person and need stronger protection.
- Practise on a training system, never on live data.
::

::read dhis2-use, dhis2-academy, who-rhis

@lesson The parts of DHIS2: architecture and apps | 30 | DHIS2 architecture; DHIS2 ecosystem; DHIS2 applications
obj:
- Name the main layers of a DHIS2 system
- Match common tasks with the right DHIS2 app
- Explain why a chart may not show data that you entered today

### Layers of the system
When you open DHIS2, several parts work together. Your browser shows an **app**. The app asks the **Web API** for information. The API talks to the **database**, where everything is stored. Because every app uses the same API, a phone, a browser and another computer system all work with the same data.

::diagram layers | The layers of a DHIS2 system
People: Data clerk | Facility manager | District officer | National team
Apps: Data Entry | Capture | Data Visualizer | Dashboard | Android app
Web API: One set of rules for reading and writing data
Server: Java application on a web server
Database: PostgreSQL stores metadata, data values and users
* Web API: Apps, phones and other systems all use this one door. Security rules are applied here.
* Database: The only place where the data lives. If it is lost without a backup, everything is lost.
* Server: Usually looked after by a national or regional technical team.
::

### Apps you will meet
DHIS2 is divided into apps, each with one job. You only see the apps that your user role allows.

| If you want to... | Open this app |
|---|---|
| Type the totals of a monthly report | Data Entry |
| Register a person or record one event | Capture |
| Check data for errors and outliers | Data Quality |
| Make a chart or a pivot table | Data Visualizer |
| Show data on a map | Maps |
| List individual events or enrolments | Line Listing |
| See prepared charts in one place | Dashboard |
| See who reported and who did not | Reports |
| Create data elements, forms and places | Maintenance, or Metadata Management in new versions |
| Create user accounts | Users |

### Why today's data may be missing from the chart
When you save a value it is stored at once. Charts, however, do not read the raw values. They read **analytics tables**, a prepared copy that makes large queries fast. These tables are usually rebuilt at night. So data entered this morning normally appears in charts tomorrow. This is the most common "error" reported by new users, and it is not an error.

### The wider ecosystem
Around the software there is a community: the documentation site, the Community of Practice forum, the App Hub where extra apps are shared, the Android app, and regional HISP groups that support countries. When you have a question, somebody has probably asked it before.

::steps Find your way around the apps
1. Log in to the training system and open the apps menu in the header bar.
2. Type the first letters of an app name to filter the list, for example "data".
3. Open **Data Entry**, look at the top bar, then go back to the menu.
4. Open **Data Visualizer** and find the list of dimensions on the left.
5. Open **Dashboard** and choose one of the dashboards at the top.
6. Write down two apps that you cannot open. Ask your supervisor whether you need them.
::

::example "The system lost my data"
A clerk enters the March report at 10:00 and opens the district dashboard at 10:05. The chart still shows a gap for March. The clerk enters everything again. Nothing changes. The next morning, the chart is correct. The data was saved the first time; the analytics tables were rebuilt during the night. A quick look in the Data Entry app would have shown the saved values.
::

::exercise Which app?
Name the app you would open to: (a) enter the monthly immunisation report; (b) find facilities whose report is missing; (c) see on a map which districts have low coverage; (d) check a value that looks ten times too high.
::answer
(a) Data Entry. (b) Reports, where the reporting rate is shown. (c) Maps. (d) Data Quality, then correct the value in Data Entry.
::

::check
? You saved data this morning, but the dashboard does not show it. What is the most likely reason?
* The analytics tables have not been rebuilt yet
- The data was lost and must be entered again
- The dashboard only shows data from the previous year
> Charts read the analytics tables, which are usually updated at night. Check the saved values in Data Entry first.

? Match each task with the app.
Enter a monthly total == Data Entry
Register a patient == Capture
Draw a chart == Data Visualizer
Look for outliers == Data Quality
> Each app has one main job. Your role decides which ones you can open.
::

::summary
- Apps talk to the Web API, and the API talks to the database.
- You see only the apps that your role allows.
- Charts read analytics tables, so new data usually appears the next day.
- Check Data Entry before you decide that data was lost.
::

::read dhis2-use, dhis2-community

@lesson What, where and when: the DHIS2 data model | 35 | Metadata concepts
obj:
- Explain the difference between data and metadata
- Describe a data value by its data element, organisation unit and period
- Explain why changing metadata affects every report

### Data and metadata
**Data** are the values: 41, 18, 212. **Metadata** describe what the values mean: the name of the thing counted, the list of facilities, the form, the calculation. A number without metadata is useless. If someone tells you "41", you ask: 41 of what? Where? When?

DHIS2 is built on those three questions.

- **What** was counted? The **data element**, for example "ANC 1st visit".
- **Where** was it counted? The **organisation unit**, for example "Kora Health Centre".
- **When** was it counted? The **period**, for example "March 2026".

Every data value in DHIS2 has all three. Many values also have a **disaggregation**, for example "under 25 years, female". You learn about that in the next module.

::diagram flow | One data value needs all three answers
What (data element) > Data value 41
Where (organisation unit) > Data value 41
When (period) > Data value 41
Disaggregation, if used > Data value 41
* What (data element): For example, ANC 1st visit
* Where (organisation unit): For example, Kora Health Centre
* When (period): For example, March 2026
* Disaggregation, if used: For example, under 25 years
::

### Why the model matters to you
Because each value carries its what, where and when, DHIS2 can answer questions that nobody planned. It can add all facilities of a district, compare two months, or show one facility over five years. The same model also explains the most common mistakes: a value typed for the wrong month or the wrong facility is not "missing". It is in the wrong place, and it makes two reports wrong at the same time.

### Identifiers
Each metadata object has a name that people read, a **code** that your organisation may choose, and a **UID**, an 11-character identifier such as `fbfJHSPpUQD` that DHIS2 creates. You do not need UIDs for daily work. You will meet them in web addresses, in exports and when systems exchange data.

### Metadata is shared
Metadata belongs to everyone. If a district officer changes the name of a data element, the change appears in every form, chart and report in the country. For this reason only a small, trained team may change metadata, and they test each change first.

::steps Describe a value completely
1. Take any number from last month's report of a facility.
2. Write the exact name of the item that was counted. This is the data element.
3. Write the full name of the facility. This is the organisation unit.
4. Write the month and year. This is the period.
5. If the number is for a group (age, sex), write the group. This is the disaggregation.
6. Check: could a colleague find the same number again with only your notes? If not, something is missing.
::

::example The wrong month
A clerk opens the form for February instead of March and types the March totals. February now shows March's numbers, and March looks like a missing report. The district officer calls the facility about the "late" March report. Correcting the error means restoring the February values and entering March. Checking the period before typing would have taken two seconds.
::

::exercise Find the three parts
Read this sentence: "In the second quarter of 2026, Tamba Hospital performed 96 caesarean sections." Write the data element, the organisation unit and the period. Then write what extra information you would need to compare Tamba with another hospital.
::answer
Data element: caesarean sections. Organisation unit: Tamba Hospital. Period: second quarter of 2026 (April to June). To compare fairly you also need the number of deliveries in each hospital, because a larger hospital does more operations. The proportion of deliveries by caesarean section is an indicator.
::

::check
? Which of these are metadata? 
* The list of health facilities
* The name of a data element
- The number 41 typed for March
- The number of visits yesterday
> Metadata describe the values. The values themselves are data.

? Every aggregate data value in DHIS2 belongs to one data element, one organisation unit and one period.
= true
> Those three answers, plus a disaggregation when one is used, identify the value.
::

::summary
- Data are values; metadata give the values meaning.
- Each value answers what, where and when.
- A value in the wrong period or place makes two reports wrong.
- Metadata is shared by the whole country, so changes are controlled and tested.
::

::read dhis2-use, dhis2-implement

@quiz
? A district officer asks "How many children received the third dose of pentavalent vaccine in Lako District in May?" Which part of the question is the organisation unit?
* Lako District
- Third dose of pentavalent vaccine
- May
- Children
> The organisation unit is the "where". The vaccine dose is the data element and May is the period.

? What is the main advantage of routine data compared with a survey?
* It is available for every facility at regular intervals
- It is always more accurate
- It needs no training
- It covers people who never visit a facility
> Routine data is frequent and local. Surveys are better for people who do not use services.

? A nurse wants to record details of each pregnant woman and follow her visits. Which kind of data is this?
* Individual (tracker) data
- Aggregate data
- Metadata
- Analytics data
> Following one person over time needs individual records.

? Which part of DHIS2 do all apps, phones and other systems use to read and write data?
* The Web API
- The Dashboard app
- The Reports app
- The App Hub
> The API is the single door to the data, and permissions are checked there.

? Changing the name of a data element affects only the facility where you work.
= false
> Metadata is shared across the whole system.

? Match each DHIS2 term with its question.
Data element == What was counted?
Organisation unit == Where was it counted?
Period == When was it counted?
> What, where and when identify every aggregate value.

? What is the usual name for the prepared tables that charts read, which are often rebuilt at night?
# analytics tables | analytics | analytic tables
> Because they are rebuilt on a schedule, new data may appear in charts the next day.

@module The building blocks: places, data elements and forms
Now you look inside the metadata: how places are arranged, how things are counted and how a form is put together.

@lesson The organisation unit hierarchy | 30 | Organisation unit hierarchies
obj:
- Describe how organisation units are arranged in levels
- Explain how data adds up through the hierarchy
- Explain what happens when a facility moves, opens or closes

### A tree of places
DHIS2 arranges places in a **hierarchy**, like a family tree. At the top is usually the country. Below it are regions or provinces, then districts, then facilities, and sometimes communities. Each place has exactly one parent. Each step in the tree is a **level**, and your organisation gives names to the levels.

::diagram tree | An organisation unit hierarchy with four levels
Training Country
  North Region
    Kora District
      Kora Health Centre
      Mandi Health Post
    Lako District
      Lako Health Centre
  South Region
    Tamba District
      Tamba Hospital
* Training Country: Level 1, national
* North Region: Level 2, region
* Kora District: Level 3, district
* Kora Health Centre: Level 4, facility. Data is entered here.
::

### Data adds up
Data is normally entered at the lowest level, the facility. DHIS2 adds the values of all facilities below a district to produce the district total, then the region, then the country. Nobody types a district total. If a district total looks wrong, look for the facility that caused it.

Some items must not be added. The number of beds or the population should not be summed over twelve months. Each data element therefore has an **aggregation type**, such as sum, average or last value, which tells DHIS2 how to combine values. The configuration team chooses it.

### Groups
The tree answers "where". Sometimes you want to compare facilities by another feature: all hospitals, all private clinics, all rural facilities. For this DHIS2 has **organisation unit groups**. A facility can belong to one ownership group and one facility type group while it stays in one place in the tree.

### Access follows the tree
Your account is linked to one or more organisation units. A clerk at Kora Health Centre can enter data only for that facility. A district officer linked to Kora District can work with every facility below it.

### When facilities change
Facilities open, close, move to another district and change names. Do not delete a facility that has data: its history would be lost. Instead the administrator gives it a **closed date**. DHIS2 then stops new data entry but keeps the past.

::warning Two facilities with the same name are a common cause of wrong data. Check the district name in the tree before you enter anything.

::steps Find a facility in the tree
1. Open the Data Entry app and choose any data set, because the data set comes first in the current app.
2. Open the organisation unit control in the top bar.
3. Type part of the facility name in the search box, or open the tree level by level.
4. Look at the district above the name to be sure it is the right one.
5. Select the facility.
6. If you cannot find it, check with your supervisor whether your account covers it.
::

::example A facility that moved
Bira Health Post was moved from Lako District to Kora District in July. The administrator moved it in the tree. From that day, all of Bira's data, including the first half of the year, counts for Kora. The yearly total of Lako dropped although services did not. The HMIS team wrote a note on both district dashboards so that nobody would draw the wrong conclusion.
::

::exercise Read the tree
Use the diagram above. (a) Which facilities contribute to the total of North Region? (b) A user account is linked to Kora District. Can this user enter data for Lako Health Centre? (c) Tamba Hospital closes. What should the administrator do?
::answer
(a) Kora Health Centre, Mandi Health Post and Lako Health Centre. (b) No. Lako Health Centre is under Lako District. (c) Set a closed date on the hospital. Do not delete it, because its past data is still needed.
::

::check
? How does DHIS2 usually produce the total for a district?
* It adds the values of the facilities below the district
- The district officer types the total
- It copies the largest facility's value
> Data is entered at the lowest level and added up through the tree.

? A health post has closed. What is the right action?
* Set a closed date so that its history is kept
- Delete it from the hierarchy
- Move it to another district
> Deleting would destroy history. A closed date stops new entry and keeps old data.
::

::summary
- Organisation units form a tree; each unit has one parent.
- Data is entered at the lowest level and added upwards.
- Groups compare facilities by type or ownership.
- Close facilities, do not delete them.
::

::read dhis2-use, dhis2-implement

@lesson Data elements, categories and disaggregation | 40 | Data elements; Categories and category combinations
obj:
- Explain what a data element is and how it should be named
- Explain categories, category options and category combinations with an example
- Calculate how many cells a disaggregated data element produces

### The data element
A **data element** is the thing that is counted or measured: "Malaria confirmed cases", "BCG doses given", "Facility deliveries". It is the most important object in DHIS2, because every aggregate value belongs to one.

A good data element is clear without extra explanation. "Malaria" is not good: is it suspected, tested, confirmed or treated? "Malaria confirmed cases" is better. It should count one thing only, and it should count **raw numbers**, not percentages. Percentages are calculated later by indicators.

Each data element has a **value type**. Most routine items use "zero or positive integer". Others are numbers with decimals, yes/no, dates or text. The value type stops you from typing "ten" in a field that expects 10.

### Why disaggregation?
A total of 80 malaria cases hides an important question: how many were children under five? To answer it, the form asks for the number by age and sex. This splitting is called **disaggregation**.

You could create four separate data elements: "Malaria cases, under 5, female", "Malaria cases, under 5, male" and so on. With 100 data elements this becomes hard to manage. DHIS2 offers a better way: categories.

### Categories step by step
- A **category option** is one group, for example "Female" or "Under 5".
- A **category** is a set of options, for example Sex = Female, Male.
- A **category combination** joins one or more categories, for example Sex and Age.
- A **category option combination** is one cell of the resulting table, for example "Female, under 5".

::diagram tree | From options to cells: the category combination "Age and sex"
Age and sex (category combination)
  Age (category)
    Under 5
    5 years and over
  Sex (category)
    Female
    Male
* Age and sex (category combination): 2 age options x 2 sex options = 4 cells for each data element
::

The data element "Malaria confirmed cases" with this combination has 2 × 2 = 4 cells:

| Malaria confirmed cases | Female | Male |
|---|---|---|
| Under 5 | 14 | 12 |
| 5 years and over | 30 | 24 |

DHIS2 adds the cells for you: the total is 80. You should never type the total as well, because two numbers for the same thing will soon disagree.

### Do not split too much
Each extra category multiplies the cells. Age in 6 groups, sex in 2 and HIV status in 3 give 36 cells for one data element. In a small clinic most of those cells are zero, and the clerk loses time and makes mistakes. Collect a disaggregation only when somebody will use it.

::steps Work out the cells of a form
1. Write the name of the data element.
2. List its categories.
3. Count the options in each category.
4. Multiply the numbers. The result is the number of cells for one data element.
5. Multiply by the number of data elements that use the same combination.
6. Ask: who will use each split? Remove the ones without an answer.
::

::example A better form
A programme asks facilities for HIV tests by 12 age groups, 2 sexes and 3 results: 72 cells every month. The HMIS team shows that the programme uses only 4 age groups in its reports. The new form has 4 × 2 × 3 = 24 cells. Reports arrive on time more often, and data quality improves.
::

::exercise Count the cells
A form has 5 data elements about outpatient visits. Each one is disaggregated by sex (2 options) and by age (under 5, 5 to 14, 15 to 49, 50 and over). How many cells must the clerk fill in? The programme also wants to add "new or repeat visit". How many cells would there be then?
::answer
Sex × age = 2 × 4 = 8 cells for each data element, so 5 × 8 = 40 cells. With new or repeat visit: 2 × 4 × 2 = 16 cells for each, so 80 cells. The extra question doubles the work.
::

::check
? Which name is best for a data element?
* Malaria confirmed cases
- Malaria
- % of malaria cases treated
- Malaria report March
> It counts one clear thing, uses raw numbers, and does not contain a period or a percentage.

? A category combination has Sex (2 options) and Age (5 options). How many cells does one data element have?
# 10 | ten
> 2 × 5 = 10.

? Match the DHIS2 term with the example.
Category option == Female
Category == Sex
Category combination == Sex and age
Category option combination == Female, under 5
> Options form categories, categories form combinations, and each cell is an option combination.
::

::summary
- A data element counts one clear thing in raw numbers.
- Categories split a data element without creating many separate ones.
- The number of cells is the product of the options.
- Collect a split only if someone will use it. Never type totals that DHIS2 can calculate.
::

::read dhis2-use, dhis2-implement

@lesson Data sets, periods and data entry forms | 35 | Data sets
obj:
- Explain what a data set is and what it controls
- Recognise period types and expiry rules
- Explain the difference between an empty cell and a zero

### The data set is the form
A **data set** is a collection of data elements that are reported together, by the same facilities, at the same frequency. In daily life we call it "the monthly report" or "the immunisation form". The data set controls:

- **which** data elements appear on the screen
- **who** reports it: the organisation units it is assigned to
- **how often**: the period type, such as weekly, monthly or quarterly
- **until when** data can be changed: the expiry days
- **how the screen looks**: default, section or custom form

If a facility cannot find a form in the list, the data set is probably not assigned to that facility, or the user's role does not include it.

### Periods
Each data set has one **period type**. A monthly data set accepts only months. Weekly data are used for surveillance, because an outbreak cannot wait for the end of the month. In DHIS2 a period is a fixed span of calendar time. You cannot enter "from 15 March to 14 April" in a monthly form. The facility must count by calendar month.

DHIS2 stores the period in a short form, for example `202603` for March 2026, `2026Q1` for the first quarter and `2026W12` for week 12. You will see these codes in exports and in the API.

### Deadlines
The **timely submission** setting says how many days after the end of the period a report still counts as on time, for example 15 days. The **expiry days** setting closes the form for ordinary users later, for example after 30 days. Closing protects old numbers from accidental changes. A supervisor with the right permission can still correct a mistake.

### Empty is not zero
An empty cell says "we do not know" or "we did not report". A zero says "we looked, and there were none". The difference matters. If a facility had no maternal deaths, zero is good news. If the cell is empty, somebody must check. Some data elements are configured to store zeros and others are not. Follow the rule of your ministry, and enter zero where the form asks for it.

::diagram flow | What a data set brings together
Data elements > Data set (monthly report)
Facilities that report it > Data set (monthly report)
Period type, monthly > Data set (monthly report)
Deadline and expiry rules > Data set (monthly report)
Data set (monthly report) > Data entry screen
* Period type, monthly: One data set has one period type
* Deadline and expiry rules: Used for the timeliness report and to lock old data
::

::steps Read a data set before you use it
1. Open the Data Entry app and choose the data set.
2. Choose your facility and the period.
3. Scroll through the form without typing. Note the sections.
4. Compare the order with your paper report. Mark differences.
5. Find the cells that you will leave empty and ask what to enter there.
6. Note the deadline of the report on the wall calendar of the facility.
::

::example Three missing reports
The district officer sees that three health posts never send the nutrition report. She calls them. All three say the form does not exist in their DHIS2. The data set was created in January, but these new posts opened in March and were never added to the list of reporting facilities. The HMIS team assigns the data set and explains that the posts were not late. Next month all three report.
::

::exercise Empty or zero?
A small health post had no deliveries in June. The register for family planning was lost, so the number of visits is unknown. What should be entered for deliveries, and what for family planning visits?
::answer
Deliveries: enter 0, because the post knows there were none. Family planning visits: leave the cell empty and add a comment that the register was lost. Do not guess and do not enter zero, because zero would mean that nobody came.
::

::check
? A clerk cannot find the immunisation data set for a new facility. What is the most likely cause?
* The data set is not assigned to that facility
- The internet is too slow
- The facility has too few patients
> A data set appears only for the organisation units it is assigned to, and only if the user's role allows it.

? An empty cell and a zero mean the same thing in a monthly report.
= false
> Zero means "none". Empty means "not known" or "not reported".

? How does DHIS2 write the period March 2026?
# 202603
> Year, then month with two digits.
::

::summary
- A data set is the digital form: it groups data elements, facilities and a period type.
- Weekly forms support surveillance; monthly forms support planning.
- Expiry days protect old data from accidental changes.
- Zero means none. Empty means unknown.
::

::read dhis2-use

@quiz
? Kora District has three facilities. In May they reported 40, 22 and 0 deliveries. What does DHIS2 show for the district?
* 62
- 40
- 22
- Nothing, because one facility reported zero
> DHIS2 adds the facilities: 40 + 22 + 0 = 62.

? Which object would you use to compare all hospitals with all health centres?
* Organisation unit groups
- Category options
- Period types
- Data set sections
> Groups classify facilities by type or ownership, across the tree.

? A programme wants malaria cases by 2 sexes, 6 age groups and 2 types of patient. How many cells will one data element have?
* 24
- 10
- 12
- 36
> 2 × 6 × 2 = 24.

? Which change to a form is most likely to improve data quality?
* Removing disaggregations that nobody uses
- Adding a cell for each total
- Splitting every data element by five age groups
- Asking for percentages instead of raw numbers
> Shorter forms are filled in more carefully. Totals and percentages are calculated by DHIS2.

? A facility that has closed should be deleted from DHIS2 so that totals are correct.
= false
> Give it a closed date. Its past data must stay available.

? Which settings belong to a data set?
* The period type
* The facilities that report it
* The number of days before it closes
- The password rules of the users
- The colour of the charts
> A data set decides what is reported, by whom, how often and until when.

? Match the code with the period.
202604 == April 2026
2026Q1 == January to March 2026
2026W10 == Week 10 of 2026
> DHIS2 uses short period codes in exports and in the API.

@module Entering and checking data
This module is about daily work: typing a report correctly, checking it and correcting problems at the source.

@lesson Entering a monthly report | 40 | Data entry
obj:
- Enter a complete monthly report with the keyboard
- Recognise the status of a cell
- Work safely when the connection is weak

### Prepare before you type
Good data entry starts on paper. Check that the report is signed, that the month is right, and that totals on the form agree with the register. Correcting a mistake now takes a minute. Correcting it after three months takes a meeting.

### The screen
The current Data Entry app has four parts:

1. The **top bar**, where you choose the data set, then the organisation unit, then the period. Some forms ask for one more choice, such as a project.
2. The **data workspace** in the middle, with the form.
3. The **bottom bar**, with the buttons for validation, completion and details.
4. The **details sidebar** on the right, with history, comments, limits and the audit log of a cell.

### Working with the keyboard
Use the Tab key or the down arrow to go to the next cell, and Shift+Tab or the up arrow to go back. The value is saved as soon as you leave the cell. There is no Save button. The colour or marker of the cell tells you what happened:

| Status | Meaning | What you do |
|---|---|---|
| Saved | The server has the value | Continue |
| Waiting to sync | The value is only on this computer | Stay online, or reconnect before you finish |
| Invalid | The value was not accepted | Read the message and correct it |
| Locked | You cannot edit this cell | Ask your supervisor if it must change |

::video v-d-entry

### Weak or no connection
You can enter data without internet if you opened the app while you were online. The values stay in the browser of this computer and go to the server when the connection comes back. Until then nobody else can see them. Do not clear the browser history, do not use a private window, and do not switch to another computer.

::warning On a shared computer, unsent data can be lost when another person clears the browser. Always wait until every cell shows that it was saved before you log out.

::steps Enter a monthly report
1. Log in with your own account and open **Data Entry**.
2. Choose the data set, then your facility, then the month. Read the three choices aloud.
3. Click the first cell. Type the value from the paper form and press Tab.
4. Work through the form from top to bottom. Do not skip a cell without a reason.
5. If a value looks strange, open the details sidebar and compare it with the history.
6. Add a comment when an unusual value is correct, for example "vaccination campaign".
7. When you reach the end, compare every tenth value with the paper form.
8. Run validation. You learn what to do with the result in the next lesson.
::

::sim d-entry

::example A comment saves a phone call
In April, Mandi Health Post reports 260 measles doses. The usual number is 25. The clerk writes the comment "campaign 12 to 16 April". In May, the district officer sees the high value, reads the comment and moves on. Without it, she would have called the facility, or worse, deleted the value.
::

::exercise What do you do?
(a) You have typed twelve values and the connection drops. (b) You type 1200 and the cell shows that the value is above the maximum. The paper form says 120. (c) You type a value and the cell says it is locked.
::answer
(a) Continue if the form is open. Check that the values show "waiting to sync", keep the browser open and wait for the connection before you log out. (b) You typed one zero too many. Correct it to 120. If the paper really said 1200, check the register before you do anything else. (c) The period has probably closed or the form is complete. Tell your supervisor. Do not enter the value in another month.
::

::check
? When is a value saved in the current Data Entry app?
* As soon as you leave the cell
- When you press the Save button at the end
- When the supervisor approves it
> There is no Save button. Each value is saved when you move to the next cell.

? You entered data offline. What must happen before a colleague at the district can see it?
* The computer must reconnect and send the values to the server
- You must print the form
- You must create a new account
> Offline values stay on the computer until they are synchronised.
::

::summary
- Check the paper report before you type.
- Choose data set, facility and period in that order, and check them twice.
- Values are saved cell by cell; look at the cell status.
- Offline data stays on one computer until it is sent.
::

::read dhis2-use

@lesson Validation and correcting errors | 40 | Data validation; Data quality
obj:
- Run validation and read the results
- Trace an error back to its source and correct it
- Use history, limits and comments to judge an unusual value

### What validation does
A **validation rule** compares two things that should agree. For example: "Penta 3 doses must not be higher than Penta 1 doses", or "Malaria confirmed cases must not be higher than malaria tests". When you select **Run validation**, DHIS2 checks all rules for the form and lists the ones that fail in the details sidebar, sorted by importance: high, medium and low.

A failed rule does not prove that the data is wrong. It says: look here. Sometimes the numbers are unusual but true.

### Kinds of errors
| Error | Example | How to find it |
|---|---|---|
| Typing error | 1200 instead of 120 | Limits, history |
| Numbers exchanged | Penta 1 typed under Penta 3 | Validation rule |
| Wrong period or facility | March data in February | History, supervisor's review |
| Counting error | The tally sheet was added wrongly | Compare with the register |
| Different definitions | Repeat visits counted as new | Talk to the health worker |

### Correct at the source
When a value is wrong, go back to the paper form, then the tally sheet, then the register. Correct it everywhere. If you change only DHIS2, the register and the system will disagree, and the next audit will find it. Never change a number just to make a rule pass. That hides the problem, and it is falsification.

::diagram flow | What to do with a failed validation rule
Rule fails > Compare with the paper form
Compare with the paper form > Typing error, correct DHIS2
Compare with the paper form > Form agrees, check tally and register
Form agrees, check tally and register > Counting error, correct all documents
Form agrees, check tally and register > Number is true, add a comment
* Number is true, add a comment: Explain why, so that the next person does not ask again
::

### Limits and history
The details sidebar shows the last values of the cell. If the last months were 38, 41 and 36, then 380 is probably a typing error. Some cells have a minimum and maximum. DHIS2 does not accept a value outside these limits unless a person with permission changes them.

::version In earlier versions the Data Entry app showed limits and history in a pop-up window after a double-click. In the current app they are in the details sidebar.

::steps Check and correct a form
1. Click **Run validation** in the bottom bar.
2. Read each result. Start with the high-importance ones.
3. Open the paper form and compare both numbers in the rule.
4. If DHIS2 is wrong, correct the cell.
5. If the paper is wrong, find the entry in the register, correct the paper with a signature and date, then correct DHIS2.
6. If the numbers are true, add a comment that explains them.
7. Click **Run validation again** until only explained results remain.
8. If you cannot solve a problem, use **Mark for follow-up** and tell your supervisor.
::

::example Exchanged columns
At Lako Health Centre, validation says that Penta 3 (62) is higher than Penta 1 (48). The clerk checks the paper form: Penta 1 is 62 and Penta 3 is 48. The two values were typed in the wrong rows. The correction takes ten seconds. Without validation, the drop-out rate of the district would have been wrong.
::

::exercise Judge the results
Validation shows three results for Sefa Health Post: (1) malaria confirmed 91, tests 82; (2) fourth antenatal visits 12, first visits 10; (3) outpatient visits 40, last month 420. Which one can be true, and what do you check in each case?
::answer
(1) Cannot be true if every confirmed case needs a test: check the laboratory register and the form. (2) Can be true in one month, because women who come for a fourth visit had their first visit months ago. In a small facility this happens. Add a comment. (3) Compare with the paper form. If a zero is missing, correct it. If the post was closed for two weeks, add a comment.
::

::check
? A validation rule fails. What does this mean?
* The numbers need to be checked, but they may be correct
- The data is wrong and must be deleted
- The software has a fault
> A failed rule is a question, not a verdict.

? You find that the paper form contains a counting error. Where do you make the correction?
* In the register or tally sheet, on the paper form and in DHIS2
- Only in DHIS2
- Only on the paper form
> All documents must agree, or the error will come back.

? Changing a value so that a validation rule passes, without checking the source, is acceptable when time is short.
= false
> It hides the problem and makes the data false.
::

::summary
- Validation compares numbers that should agree and lists the failures.
- A failed rule is a question. Check paper, tally and register.
- Correct errors in every document, not only in DHIS2.
- Explain true but unusual values with a comment.
::

::read dhis2-use, who-dqa

@lesson Completing the report, timeliness and follow-up | 35 | Data entry; Reports
obj:
- Mark a report as complete at the right time
- Explain reporting rate and timeliness
- Follow up missing reports politely and effectively

### What "complete" means
After you have entered and checked the data, select **Mark complete** in the bottom bar. This tells DHIS2: "This report is finished. Empty cells are empty on purpose." DHIS2 records the date and your user name.

Completing is a statement, not a technical step. If you mark an empty form as complete, the national report will say that your facility reported. Managers will then believe that zero services were given.

If you find an error later, select **Mark incomplete**, correct the value, run validation again and mark it complete.

### Reporting rate and timeliness
Two numbers describe how well a district reports:

- **Reporting rate** = completed reports ÷ expected reports × 100
- **Reporting rate on time** = reports completed before the deadline ÷ expected reports × 100

Expected reports come from the data set assignment. If a data set is assigned to 12 facilities, DHIS2 expects 12 reports each month. If a facility closed but is still assigned, the reporting rate can never reach 100%.

::diagram flow | The life of a monthly report
Data entered > Validation run > Problems corrected > Marked complete > Counted in the reporting rate
* Marked complete: DHIS2 stores the date and the user. The date decides whether the report is on time.
::

### Always read the rate next to the result
Suppose deliveries in a district fell from 300 to 210. Is this a real change? If the reporting rate fell from 100% to 70%, the "fall" may only be missing reports. Always look at both.

### Following up
A list of missing reports is useful only if somebody acts on it. Good follow-up is quick, specific and kind. Call the facility within two days after the deadline. Ask what stopped them. The answer is often a practical problem: no power, a sick clerk, a lost password, no paper forms. Solve that problem and the reports will come.

::steps Check the reporting rate of your district
1. Open the **Reports** app and choose the reporting rate summary.
2. Choose the data set, the period and your district.
3. Read the number of expected and actual reports, the percentage, and the percentage on time.
4. List the facilities without a report.
5. Call each one. Write down the reason and the agreed date.
6. Check again after the agreed date and thank those who reported.
7. Tell the administrator about facilities that are closed or that should not report this form.
::

::example The reporting rate hides a problem
Tamba District shows a reporting rate of 100% for June. The programme officer is pleased, until she sees that Nele Health Post reported zero for every item. She calls. The clerk had completed an empty form to "avoid being on the list". The officer explains why this is worse than a late report, and helps the clerk to enter the real numbers.
::

::exercise Calculate
A data set is assigned to 25 facilities. By the deadline 18 are complete. One week later 23 are complete. Two of the 25 facilities closed last year but were never removed from the data set. Calculate the reporting rate on time and the final reporting rate. What would the final rate be if the two closed facilities were removed?
::answer
On time: 18 ÷ 25 = 72%. Final: 23 ÷ 25 = 92%. Without the closed facilities: 23 ÷ 23 = 100%. The district was reporting perfectly, but wrong metadata made it look worse.
::

::check
? Which number is the expected number of reports based on?
* The number of facilities the data set is assigned to
- The number of users in the district
- The number of reports in the previous month
> The assignment tells DHIS2 who should report.

? Deliveries fell by 30% and the reporting rate also fell by 30%. What is the best first conclusion?
* The fall may be caused by missing reports
- Fewer women give birth
- The dashboard is broken
> Check completeness before you explain a trend.
::

::summary
- Mark complete only when the data has been entered and checked.
- Reporting rate = completed ÷ expected reports.
- Read every trend together with the reporting rate.
- Follow up quickly, ask for the reason and solve it.
::

::read dhis2-use, who-rhis

@quiz
? You must enter the April report. In which order do you make the choices in the top bar?
* Data set, organisation unit, period
- Period, data set, organisation unit
- Organisation unit, password, period
- It does not matter
> The data set decides which facilities and periods are available, so it comes first.

? A cell shows that the value is waiting to sync. What is true?
* The value is only on this computer so far
- The value was rejected
- The value is locked
- The value was approved by the district
> Reconnect, and wait until it is saved on the server.

? Validation shows "Malaria confirmed cases (45) are higher than malaria tests (38)". What is the best first step?
* Compare both numbers with the paper form
- Change 45 to 38
- Delete both values
- Mark the form as complete
> Start with the source document.

? A value is unusual but correct. What should you do?
* Add a comment that explains it
- Replace it with last month's value
- Leave the cell empty
- Ask the administrator to delete the rule
> A comment answers the next person's question.

? In a district, 40 reports are expected, 30 arrive before the deadline and 36 in total. What is the reporting rate on time, in percent?
# 75 | 75% | 75 %
> 30 ÷ 40 = 75%.

? Marking an empty form as complete is better than sending a late report.
= false
> It tells everyone that no services were given.

? Match each problem with the best way to find it.
A typing error such as 380 for 38 == Compare with the history and limits
Two rows exchanged == Validation rule
A facility did not report == Reporting rate summary
> Different tools find different problems.

@module Accounts, analysis and dashboards
The last module covers safe use of accounts, then shows how the data you entered becomes information.

@lesson Users, roles and safe use of DHIS2 | 30 | Users and roles
obj:
- Explain how role, organisation unit and sharing together decide what a user can do
- Protect an account and the data on a screen
- Report a security problem

### Three things decide what you can do
When you open DHIS2, three settings of your account work together:

1. **User role**: which actions you may do, for example enter data, run validation or create users. A role is a list of permissions, called authorities.
2. **Organisation units**: where you may do it. DHIS2 has separate settings for entering data, for viewing results and for searching.
3. **Sharing and user groups**: which objects you may see, for example a dashboard that is shared only with the malaria programme.

If one of the three is missing, the action fails. This explains most "I cannot see it" questions.

::diagram layers | Three filters between you and the data
User role: What may you do? Enter data, analyse, manage users
Organisation units: Where may you do it? Your facility or district
Sharing: Which items may you see? Dashboards, data sets, programs
Result: Only what passes all three filters appears on your screen
* User role: A clerk needs few permissions. More than needed is a risk.
* Sharing: Set on each dashboard, data set or program by its owner.
::

### One person, one account
A shared account makes it impossible to know who changed a number. If you leave the job, somebody else could still act in your name. Each person needs an own account, and accounts of people who left must be disabled on the same day.

### Protect your account
- Use a long password that you use nowhere else. Three or four random words are easy to remember.
- Turn on two-factor authentication if your system offers it.
- Never write the password on the wall or send it by message.
- Log out when you leave the desk.
- DHIS2 staff never ask for your password. Such a message is a fraud.

### Protect the data
Aggregate numbers look harmless, but a table that shows "1 new HIV case, female, 15 to 19" in a small village can identify a person. Treat small numbers with care, and do not publish them. Individual data needs even more care: export it only when you must, and delete the file when you finish.

::steps Check your own account
1. Open your profile from the header bar.
2. Check your name, telephone number and email address.
3. Change your password if it is old or if somebody else knows it.
4. Turn on two-factor authentication if it is available.
5. Open Data Entry and note which facilities you can use.
6. If you can see more than your work needs, tell the administrator. This is a service, not a complaint.
::

::video x-privacy

::example "I cannot see the dashboard"
A new malaria officer cannot find the national malaria dashboard. Her role allows dashboards, and her organisation unit is the whole country. The administrator looks at the third filter: the dashboard is shared with the group "Malaria team", and she is not a member yet. Adding her to the group solves it in one minute.
::

::exercise Which filter is the problem?
(a) A clerk can enter data for Kora but not for Mandi. (b) An officer can open Data Visualizer but gets "no access" in the Users app. (c) A supervisor sees all charts except those of the TB programme.
::answer
(a) Organisation units: the account covers only Kora. This is probably correct. (b) User role: the role has no permission to manage users. (c) Sharing: the TB items are shared with another group.
::

::check
? Which settings decide what a user can see and do in DHIS2?
* User role
* Organisation units
* Sharing and user groups
- The speed of the internet
- The type of computer
> All three filters must allow the action.

? Two clerks share one account because it is quicker. What is the main problem?
* Nobody can know who entered or changed a value
- The screen becomes too small
- DHIS2 stops working
> The audit log is only useful when each person has an own account.
::

::summary
- Role, organisation units and sharing work together as three filters.
- One person, one account. Disable accounts on the day a person leaves.
- Very small numbers can identify people, so do not publish them.
- Report wrong access, lost devices and suspicious messages at once.
::

::read dhis2-use, nist-csf

@lesson Indicators and basic analysis | 40 | Basic analytics; Indicators
obj:
- Explain why indicators are used instead of raw counts
- Calculate a simple indicator with numerator, denominator and factor
- Read a pivot table and a chart without common mistakes

### From counts to indicators
Tamba Hospital reports 63 deliveries and Mandi Health Post 11. Is Tamba better? The question makes no sense, because the hospital serves more people. To compare, we need an **indicator**: a calculated value that relates two numbers.

> Indicator = numerator ÷ denominator × factor

For example: Penta 3 coverage = (Penta 3 doses given ÷ children under one year) × 100.

- The **numerator** is what we count: doses given.
- The **denominator** is the group it is compared with: children under one year.
- The **factor** makes it readable: 100 for a percentage, 1,000 or 100,000 for a rate.

DHIS2 stores the formula once and applies it to any facility, district and period.

### When a result looks wrong
Coverage above 100% is common. Possible reasons are: the population estimate is too low, children from the next district come to your clinic, or doses are counted twice. The formula is right; one of the inputs is not. Do not hide it. Explain it.

### Pivot tables and charts
In **Data Visualizer** you choose what, where and when, just as in data entry. A **pivot table** shows exact numbers in rows and columns. A **line chart** shows change over time. A **column chart** compares places. Choose the form that answers the question.

| Question | Good choice |
|---|---|
| Is it rising or falling? | Line chart by month |
| Which district is lowest? | Column or bar chart, sorted |
| What is the exact value? | Pivot table |
| Where is the problem? | Map |

::steps Make your first chart
1. Open **Data Visualizer**.
2. Choose **Data** and select an indicator, for example Penta 3 coverage.
3. Choose **Period** and select the last 12 months.
4. Choose **Organisation unit** and select your district.
5. Choose the type "Line" and select **Update**.
6. Read the title and the vertical axis before you look at the line.
7. Check the reporting rate for the same months.
8. Save the chart with a clear name, for example "Kora: Penta 3 coverage, last 12 months".
::

::example A fair comparison
Last year Lako had 480 institutional deliveries and Wote 390. Lako expects 800 births per year and Wote 500. The rates are 60% and 78%. The ranking changes completely. The district team sends support to Lako, not to Wote.
::

::exercise Calculate two indicators
Kora District gave 1,560 first and 1,170 third doses of pentavalent vaccine in a year. There are 1,800 children under one year. Calculate (a) Penta 3 coverage and (b) the drop-out rate from Penta 1 to Penta 3.
::answer
(a) 1,170 ÷ 1,800 × 100 = 65%. (b) (1,560 − 1,170) ÷ 1,560 × 100 = 25%. One in four children who started did not finish. The access to services (Penta 1 coverage 87%) is better than the follow-up.
::

::check
? What is the denominator of "ANC 1 coverage"?
* The estimated number of pregnant women
- The number of first antenatal visits
- The number of midwives
> The denominator is the target group. The visits are the numerator.

? A district shows 112% measles coverage. What is the best explanation to check first?
* The population estimate may be too low, or children came from outside the district
- The vaccine is stronger than expected
- DHIS2 cannot calculate percentages
> Look at the inputs: population, borders and double counting.

? 45 deaths among 900 admissions. What is the hospital mortality in percent?
# 5 | 5% | 5 %
> 45 ÷ 900 × 100 = 5%.
::

::summary
- Raw counts show workload. Indicators allow comparison.
- Indicator = numerator ÷ denominator × factor.
- Coverage above 100% points to a problem in the inputs.
- Choose the chart that answers the question, and check the reporting rate.
::

::read dhis2-use, dhis2-academy

@lesson Dashboards and reports: from data to action | 40 | Dashboards and reports
obj:
- Read a dashboard in a fixed order
- Turn a finding into a question and an action
- Prepare a short feedback message for a facility

### What a dashboard is
A **dashboard** is a page with saved charts, tables, maps and text. It opens quickly and always shows the latest available data. Different groups use different dashboards: a facility looks at its own services, a district compares facilities, the national programme follows targets.

### Read in a fixed order
People often look at the most colourful item first. A fixed order avoids wrong conclusions:

1. **Title and filter**: which place and which period?
2. **Completeness**: is the reporting rate high enough?
3. **Level**: what is the value now, compared with the target?
4. **Trend**: better or worse than before?
5. **Variation**: which facilities are very different from the others?
6. **Meaning**: what could explain it?

::diagram cycle | The data-use cycle
Collect
Check quality
Analyse
Interpret
Decide and act
Give feedback
* Give feedback: People who collect data work better when they see that it is used
::

### From finding to action
A good finding is specific: "Penta 3 coverage in Mandi fell from 80% to 55% since June". It leads to a question: why? The dashboard cannot answer this. You ask the people who know: the nurse, the community health worker, the logistician. Then you agree on an action, a person and a date. In the next meeting you look at the same chart again.

::sim d-dash

### Printed and automatic reports
Besides dashboards, DHIS2 can produce standard reports, data set reports (the filled-in form of a facility) and the reporting rate summary. Many programmes also export the data to a spreadsheet. If you share an export, write the date of the data on it, because the numbers in DHIS2 may change later.

::steps Use a dashboard in a monthly meeting
1. Open the dashboard one day before the meeting and check that the last month is included.
2. Set the filter to your district and period.
3. Read the reporting rate. If it is below 80%, treat the results as provisional.
4. Choose two findings: one success and one problem.
5. For the problem, list the possible reasons and the person who can check them.
6. In the meeting, agree on one action, one name and one date.
7. Send the facility a short message with the chart, the finding and thanks for the report.
::

::example Feedback that works
"Dear team at Mandi, thank you for reporting on time six months in a row. Penta 3 fell from 32 to 21 doses since June, while Penta 1 stayed the same. Did something change, for example the vaccination day? Can we call on Thursday?" The team answers that the vaccination day was moved to a market day. They change it back. The next month, 30 children receive the third dose.
::

::exercise Write a finding
A dashboard shows for Tamba District: reporting rate 96%; malaria positivity 22% in May, 31% in June, 44% in July; the usual value for July is 25%. Write one sentence with the finding, one question and one action.
::answer
Example: "Malaria positivity in Tamba District reached 44% in July, compared with a usual 25%, with 96% of reports received." Question: "Which facilities cause the rise, and since which week?" Action: "The surveillance officer checks the weekly data by facility and visits the two highest facilities by Friday; the pharmacy checks the stock of medicines and tests."
::

::check
? What should you check on a dashboard before you interpret a trend?
* The period, the place and the reporting rate
- The colours of the chart
- The name of the person who made it
> Without completeness and the right filter, the trend can mislead you.

? What is the best result of a data review meeting?
* An agreed action with a responsible person and a date
- A list of facilities to blame
- A longer data collection form
> Data use means that something changes.
::

::summary
- Read a dashboard in a fixed order: place, period, completeness, level, trend, variation.
- The dashboard shows what happened. People explain why.
- End every review with an action, a name and a date.
- Give feedback to those who collected the data.
::

::read dhis2-use, dhis2-academy, who-rhis

@quiz
? A user can enter data in Kora but not in Mandi. Which setting explains this?
* The organisation units of the account
- The user's password
- The sharing of a dashboard
- The period type
> Organisation units decide where a user may work.

? Coverage of 118% in a district means that the formula in DHIS2 is broken.
= false
> The inputs are usually the cause: a low population estimate, clients from outside or double counting.

? A district has 2,000 children under one year and gave 1,500 measles doses. What is the coverage in percent?
# 75 | 75% | 75 %
> 1,500 ÷ 2,000 × 100 = 75%.

? You want to show whether outpatient visits rose or fell in the last 24 months. Which form is best?
* A line chart by month
- A pie chart by district
- A map of last month
- A pivot table with one total
> A line shows change over time.

? Which are good habits for account security?
* Use a different password for each system
* Log out when you leave the desk
* Tell the administrator when a colleague leaves
- Share the password with your team leader in case you are sick
- Use the same account for the whole facility
> One person, one account, one secret.

? A dashboard shows a fall in deliveries, and the reporting rate for the same month is 58%. What do you conclude?
* The fall cannot be interpreted until the missing reports arrive
- Women have stopped using the facilities
- The target should be lowered
- The chart type is wrong
> Low completeness makes trends unreliable.

? Match each part of the formula "Penta 3 coverage" with its content.
Numerator == Penta 3 doses given
Denominator == Children under one year
Factor == 100
> Doses divided by children, multiplied by 100.

@exam
? Mandi Health Post enters 0 for "Maternal deaths" every month. A new clerk wants to leave the cell empty to save time. What do you advise?
* Keep entering 0, because it shows that the post checked and there were none
- Leave it empty, because zero and empty are the same
- Enter 1 so that the system notices the facility
- Remove the data element from the national form
> Zero is information. Empty raises a question.

? The national team renames the data element "OPD visits" to "OPD new visits" without changing the definition on paper. What is the biggest risk?
* Facilities continue to count all visits, so the name and the data disagree
- The database will be deleted
- The dashboard will open more slowly
- Users lose their passwords
> Metadata changes need clear communication and changed instructions.

? At 9:00 you correct a wrong value. At 9:30 the chart still shows the old value. What should you do?
* Wait for the next analytics update and check again tomorrow
- Enter the correction in the next month as well
- Delete the data set
- Ask every user to log out
> The raw value has changed. The analytics tables follow at the next run.

? A supervisor wants to know who changed the malaria value of March and when. Where is this information?
* In the audit log of the cell, in the details sidebar
- In the organisation unit tree
- In the period selector
- On the login page
> Each cell keeps a log of changes with the user and the time.

? A new district was created last month from five facilities of another district. A user says that last year's total of the old district has changed. What is the best explanation?
* DHIS2 uses the current hierarchy, so the history of the moved facilities counts for the new district
- Somebody deleted last year's data
- The analytics tables are always wrong for old years
- The user looked at a different country
> When facilities move in the tree, their past data moves with them.

? Which situation can be solved without any change in DHIS2?
* A clerk forgot to choose the right month and has not typed anything yet
- A data set is not assigned to a new health centre
- A user who left still has an active account
- A closed facility still counts as expected
> The clerk only needs to choose the correct period. The other three need an administrator.

? Two facilities report 90% and 40% for "ANC clients tested for HIV". The first had 10 clients and the second 300. What is the most careful statement?
* The second facility matters more for the district, because many more women were not tested
- The first facility should train the second
- The result is the same in both
- Percentages should never be used
> 90% of 10 leaves 1 woman untested. 40% of 300 leaves 180. Look at the numbers behind a percentage.

? A clerk works offline for two days, enters the report, then the browser history is cleared by a colleague. What happens?
* Values that were not sent to the server are lost
- The server restores the values automatically
- The values appear in another facility
- Nothing, because offline data is always on the server
> Unsent values live only in that browser.

? Which three facts identify one aggregate data value?
* The data element
* The organisation unit
* The period
- The name of the clerk
- The colour of the cell
> What, where and when.

? A health centre asks to add six new age groups to the outpatient form "because it may be useful one day". What should the HMIS team ask first?
* Who will use the additional detail, and for which decision?
- Which colour should the cells have?
- Can we add twelve groups instead?
- Can the clerk type faster?
> Every disaggregation costs time in every facility every month.

? The reporting rate of a district cannot reach 100%, although every working facility reports. What is the most likely cause?
* The data set is still assigned to a closed facility
- The deadline is too short
- The facilities use different browsers
- The dashboard is shared with too many people
> Expected reports come from the assignment list.

? DHIS2 decides by itself which facility needs a supervision visit.
= false
> DHIS2 shows information. People decide.

@assignment Enter, check and use one month of routine data | 100 | 5
You act as the data officer of a small district for one month. Use the simulated DHIS2 in this course, your organisation's DHIS2 **training** system, or the downloadable dataset `hmis-monthly.csv`. Do not use live data or real patient information.

### Part 1. Enter and complete
Enter one monthly report for one facility, or take the values of Kora Health Centre for June 2026 from the dataset. Describe the steps you followed and the checks you made before you marked the report complete.

### Part 2. Find problems
Look at the data of all facilities for the year. Find at least three data-quality problems. For each one write: the facility, the month, the data element, the value, why it is suspicious, and what you would do to find the truth.

### Part 3. Use the data
Calculate Penta 3 drop-out (from Penta 1 to Penta 3) for each district for the year. Make one chart. Write a finding, a question and an action.

### Part 4. Give feedback
Write a message of five to eight sentences to one facility. Thank them, show one finding and ask one question.

Submit a document of two to four pages, or a link to it.

@rubric
- Data entry and completion | 20 | Steps are in the right order; period, facility and data set are checked; validation is run before completion
- Data-quality findings | 30 | At least three real problems with place, period, value, reason and a sensible way to verify
- Calculation and chart | 25 | Drop-out is calculated correctly for each district; the chart has a title, a period and a suitable type
- Interpretation and action | 15 | The finding is specific, completeness is considered, and the action has a person and a date
- Feedback message | 10 | Respectful, specific and short; ends with a clear question

@checklist Facility checklist for good routine data
- The register is up to date before counting starts
- The tally sheet and the monthly report are signed and dated
- Data set, facility and period are checked before typing
- Every cell is filled in, or left empty for a known reason
- Validation is run and each result is corrected or explained
- The report is marked complete before the deadline
- Unusual but true values have a comment
- The paper report is filed where a colleague can find it
- Last month's results were discussed in the facility

@trainer
**Suggested plan for two days in class.** Day 1: modules 1 and 2 in the morning with the tree and category exercises on paper; module 3 in the afternoon with the data entry simulator. Day 2: validation cases in pairs, reporting rate calculation, then module 4 with a real (anonymised) district dashboard and the feedback message.

**What participants find difficult.** The difference between a category and a category combination: draw the table on the board and let participants write the option names on cards. The delay between data entry and charts: repeat the example of the clerk who entered the data twice. Zero and empty: collect examples from the participants' own forms.

**Preparation.** You need a training system with at least one monthly data set, one account per participant and a projector. If there is no internet, use the simulator and the printed workbook. Check that participants can log in before the first session.

**Discussion questions.** Which numbers in your facility are never used, and why are they collected? When did you last receive feedback on your data? What would make reporting easier next month?

**Assessment.** The practical assignment is more important than the quiz. Accept different answers in Part 2 if the reasoning is sound. The dataset contains these planted problems: Tamba Health Centre, outpatient visits in May (4,510, about ten times the usual value); Lako Health Centre, Penta 3 above Penta 1 in August (71 and 57); Wote Health Centre, confirmed malaria cases above tests in February (132 and 123); Kora Health Centre, no value for deliveries in June; and missing reports for Duma (July), Mandi (December), Sefa (March and April) and Ruvi (September to November). The drop-out rates for the year are 14% in Kora, 11% in Lako, 16% in Tamba and 11% in Wote. Participants who remove the wrong Lako value first get a slightly higher rate for Lako; accept both if they explain it.

@glossary
- Aggregate data: Totals for a place and a period, without personal details
- Analytics tables: Prepared tables that make charts fast; usually rebuilt every night
- Category combination: One or more categories that split a data element, for example age and sex
- Completeness: The share of expected reports that were completed
- Data element: The thing that is counted or measured
- Data set: A group of data elements reported together; the digital form
- Disaggregation: Splitting a number into groups such as age and sex
- Indicator: A calculated value with a numerator, a denominator and a factor
- Metadata: Information that describes the data, such as names, places and formulas
- Organisation unit: A place in the DHIS2 hierarchy, for example a facility or a district
- Period: A fixed span of time, for example a week, a month or a quarter
- UID: The 11-character identifier that DHIS2 gives to each object
- Validation rule: A comparison of two values that should agree
