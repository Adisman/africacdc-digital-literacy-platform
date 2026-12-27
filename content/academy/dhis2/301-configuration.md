@course dhis2-301
academy: dhis2
code: DHIS2 301
level: 3
levelname: Level 3 · Configuration and customization
title: DHIS2 Configuration and Customization
difficulty: Advanced
version: DHIS2 2.41 to 2.43; the Maintenance app of older versions is explained where it differs
reviewed: December 2026
tags: configuration, metadata, organisation units, data elements, data sets, indicators, validation rules, tracker, program rules, program indicators, sharing, user roles, import, export
professions: data_officer, public_health, other
summary: Design and build aggregate and tracker metadata, set up access, and manage changes safely from test to production.
description: This course turns a trained user into a configurator. You translate a paper form into data elements, categories, data sets, indicators and validation rules, and you build a tracker program with program rules and program indicators. You also learn how roles, groups and sharing work together, and how to move metadata from a test system to production without surprises.
audience: HMIS officers, metadata managers, digital health officers and implementers who configure DHIS2.
prereq: DHIS2 201 or the same experience; Access to a DHIS2 test system with configuration rights, or a local DHIS2 as described in the labs; Never use a production system for the exercises

@intro
Configuration decides whether a national system is easy or painful to use. A clumsy form costs every facility ten minutes each month, for years. A wrong category combination cannot be changed any more when data exists. Good configurators therefore spend more time with paper, questions and tests than with the software.

You work in the order of a real project. First you agree on names, rules and the hierarchy. Then you build the aggregate side: data elements, categories, data sets, indicators and validation rules. In the third module you build a small antenatal care program for individual data. In the last module you decide who may see and do what, and you learn to move, back up and clean metadata.

The screens are described for the **Metadata Management** app, which replaces the older **Maintenance** app from version 2.41. If your system still uses Maintenance, the objects and fields are the same. They are only placed differently.

@outcomes
- Translate a reporting form into correct aggregate metadata
- Apply naming rules, codes and a change procedure
- Build the organisation unit hierarchy with groups and group sets
- Choose between data elements, categories and separate forms
- Create indicators and validation rules that users understand
- Build an event program and a tracker program with stages and attributes
- Write and test program rules and program indicators
- Combine user roles, organisation units, groups and sharing
- Move metadata between systems and keep a DHIS2 instance clean

@competencies
- Designs metadata that can be maintained by another person
- Builds and tests aggregate and tracker configurations on a test system
- Protects data with the least access that people need
- Manages metadata changes with testing, approval and documentation

@module Planning and foundations
A good start saves years of repair. This module covers system settings, design rules and the hierarchy.

@lesson System settings that matter | 35 | System Configuration
obj:
- Find the main groups of system settings and explain their effect
- Set the relative period, analytics limits and look of the system
- Decide which settings need a written agreement

### Settings belong to everybody
The **System Settings** app changes the behaviour of the whole system for all users. Only a few administrators should have access. The settings are grouped.

| Group | Examples | Why it matters |
|---|---|---|
| General | Lifetime of the cache, organisation unit for infrastructure data, feedback recipients | Decides who receives questions of users |
| Analytics | Default relative period, digit separator, maximum years of history | Every chart uses these defaults |
| Server | Number of processor cores, address of the server | Links in e-mails and speed of analytics |
| Appearance | Title, language, logo, start page | First impression and help for users |
| Email | Mail server for invitations and password resets | Without it, users cannot reset passwords |
| Access | Password rules, self-registration, two-factor authentication | Security |
| Calendar | Type of calendar and date format | Cannot be changed safely after data exists |
| Data import | Strictness of checks during imports | Protects against wrong data |

### Settings to decide at the beginning
**Calendar.** Choose the calendar before any data is entered. A change later would move the periods of existing data.

**Start of the financial year** and the **default relative period** should match the reporting culture of the country. If reports arrive in the second week, "Last 12 months" is a better default than "This month".

**Language.** DHIS2 separates the language of the **interface** from the language of the **database** (names of your metadata). In a country with two official languages, translate the names of data elements, indicators and options as well.

### Appearance
A short title such as "National HMIS" and "TEST SYSTEM" is more than decoration. Use a different title and a different colour for the test system. Many accidents happen because two browser windows look the same.

::warning Do not copy settings from another country's system without checking them. The number of days for passwords, the calendar and the analytics limits are local decisions.

::diagram tree | Who decides which settings
System settings
  Ministry decides
    Calendar and financial year
    Languages
    Password rules
  Technical team decides
    Cache and analytics limits
    E-mail server
  Programme teams advise
    Default periods
    Start page and dashboard
::

::steps Prepare a new test system
1. Log in with an administrator account and change its password.
2. Open **System Settings** and set the title to "TEST · National HMIS".
3. Choose a colour that is clearly different from production.
4. Set the calendar, the date format and the default relative period.
5. Enter the e-mail server and send a test message to yourself.
6. In **Access**, set the minimum length of passwords and require two-factor authentication for administrators.
7. Write each decision with date and reason into a settings document.
8. Ask a second person to compare the document with the screen.
::

::example The wrong window
On a Friday evening a configurator deletes twenty old data elements on the "test" system. On Monday the phone does not stop ringing: it was production. Both windows had the same title and the same logo. Today the test system has a red bar, the word TEST in the title, and different passwords.
::

::exercise Sort the settings
Who should decide each item: the ministry, the technical team or both? (a) The minimum password length; (b) the calendar; (c) the number of processor cores for analytics; (d) the start page after login.
::answer
(a) Both: a security rule of the ministry with advice from the technical team. (b) The ministry. (c) The technical team. (d) The HMIS unit or programme teams, because it is about daily work.
::

::check
? Which setting should never be changed after data has been collected?
* The calendar type
- The title of the system
- The logo
> Periods of existing data depend on the calendar.

? Why should the test system look different from production?
* To avoid changes in the wrong system
- Because DHIS2 requires it
- To save memory
> People confuse windows that look the same.
::

::summary
- System settings change the work of all users.
- Decide calendar, languages and periods before data entry starts.
- Make the test system look clearly different.
- Write down every decision with a reason.
::

::read dhis2-use, dhis2-manage

@lesson Designing metadata before you build it | 45 | Metadata Management
obj:
- Turn a paper form into a design table
- Apply a naming standard with names, short names and codes
- Use a change procedure from request to production

### Begin on paper
Take the official form and sit down with a nurse and a programme officer. For each number on the form ask three questions. Who uses it? For which decision? Is it already collected somewhere else? In almost every country some numbers have no user. It is cheaper to remove them now.

Then write a **design table** with one row for each number.

| Form text | Data element | Disaggregation | Type | Rule |
|---|---|---|---|---|
| Malaria RDT done, by age | MAL - RDT performed | Under 5, 5 and over | Zero or positive integer | |
| Malaria RDT positive, by age | MAL - RDT positive | Under 5, 5 and over | Zero or positive integer | Not above RDT performed |

The table is easy to discuss, and the people who approve it do not need to understand DHIS2.

### Names, short names and codes
Each object has several names. Give each one a job.

- **Name**: complete and understandable without the form, for example "MAL - Malaria RDT positive".
- **Short name**: up to 50 characters, used in charts.
- **Code**: short and stable, for example `MAL_RDT_POS`. Integrations use it. Never change it.
- **Description**: the definition: what is counted, what is not, and the source.
- **UID**: created by DHIS2. Keep it the same on test and production.

Start names with the programme (MAL, EPI, ANC). In a list of 2,000 data elements this order helps everybody.

### Where you build
Metadata is created in the **Metadata Management** app. It is available from version 2.41 and replaces the **Maintenance** app. The sidebar groups the objects: categories, data elements, data sets, indicators and predictors, organisation units, programs, validation and others.

### From request to production
1. A programme sends a request with a reason.
2. The metadata group checks whether something similar exists.
3. A configurator builds the change on the **test** system.
4. Two or three real users test it with real (anonymous) forms.
5. The group approves it.
6. The change is moved to production in a quiet hour, after a backup.
7. Users are informed, and the documentation is updated.

::diagram flow | The life of a metadata change
Request > Check for duplicates > Build on test > User test > Approve > Move to production > Inform users
* Check for duplicates: The most common problem in old systems is the same data element with three names.
* User test: Two or three people who fill in the form every month.
::

::steps Turn a form into a design table
1. Photograph or copy the official form.
2. Number every cell on the paper.
3. Write each number into a table with form text, proposed name, disaggregation, type and rule.
4. Mark cells that are totals. DHIS2 calculates them, so they need no data element.
5. Search the existing system for similar data elements and note their UID.
6. Discuss the table with the programme and cross out what nobody uses.
7. Let the responsible person sign the final version.
::

::example Three names for one thing
An assessment finds "Malaria cases", "Confirmed malaria" and "MAL conf. total" in one system. Facilities fill in all three, with different numbers. Nobody knows which one is used for the national report. The team keeps the element with the longest history, moves the others to an "Archive" group, removes them from the forms and documents the decision.
::

::exercise Write good names
Improve the names: (a) "Cases <5"; (b) "Number of women who came for the first antenatal visit during the reporting month at the health facility"; (c) "Test new version final".
::answer
(a) "MAL - Confirmed malaria cases" with an age disaggregation; the age does not belong in the name. (b) Name "ANC - 1st visit", short name "ANC 1", and the long text as the description. (c) Delete it from production; test objects belong on the test system.
::

::check
? Which identifier should an integration with another system use?
* A stable code or the UID
- The short name
- The position in the form
> Names change. Codes and UIDs should not.

? Who tests a new form before it goes to production?
* People who fill in the form in their daily work
- Only the configurator
- Nobody, because DHIS2 checks it
> Users notice problems that a configurator does not see.
::

::summary
- Design on paper with the people who use the numbers.
- Names explain, short names fit into charts, codes stay the same for ever.
- Search before you create.
- Build on test, test with users, approve, then move.
::

::read dhis2-use, dhis2-implement

@lesson Organisation units, levels, groups and group sets | 40 | Organization Units
obj:
- Build a hierarchy with levels, codes and dates
- Use groups and group sets for facility type and ownership
- Handle openings, closures, moves and duplicates

### The hierarchy is the backbone
Every value, user and report depends on the organisation units. Get the official facility list, or **master facility list**, before you start. If two lists exist, solve the differences first. Adding the wrong list to DHIS2 only makes the conflict permanent.

For each unit you enter the name, short name, **code** from the master list, **opening date**, parent and, if possible, coordinates and a contact. The opening date is important: DHIS2 refuses data for periods before it.

### Levels
Levels get a name, such as Country, Region, District, Facility. All facilities should be on the same level. If one region has an additional level, reports by level become difficult.

Wards of a hospital are not organisation units in most systems. They would make the tree very large. Use categories or a separate system for wards.

### Groups and group sets
A **group** collects units with a common feature, for example "Hospital" or "Private". A **group set** joins groups that answer one question, for example "Facility type" with the groups Hospital, Health centre and Health post. Each unit belongs to at most one group in each set. A set can be **compulsory**, so that a unit without a group is reported as an error.

Group sets appear as extra dimensions in all analysis apps. With them you can compare public and private facilities without changing the tree.

### When the world changes
| Change | What you do |
|---|---|
| New facility | Create the unit with its opening date, assign data sets and groups |
| Facility closes | Set the closed date. Never delete a unit with data |
| Facility moves to another district | Move it in the tree. Its history moves as well |
| Two districts become one | Merge the units with the Web API function `/api/organisationUnits/merge` |
| One district becomes two | Split the unit with `/api/organisationUnits/split` |

These two functions need special rights and technical support. Before a merge or a split, make a backup and inform the analysts, because past totals will change.

::steps Add a new health post
1. Check the code and the name in the master facility list.
2. Open **Metadata Management** and choose **Organisation units**.
3. Select the correct district as parent and click **New**.
4. Enter name, short name, code, opening date and coordinates.
5. Assign the data sets and programs that this type of facility reports.
6. Add the unit to its groups: facility type, ownership, urban or rural.
7. Save, then log in with a test user of the district and open a form for the new unit.
8. Send the login instructions to the facility.
::

::example The invisible hospital
A new hospital enters data for weeks and does not appear in the report "Coverage by facility type". The unit exists, the data exists, but nobody added it to the group "Hospital". The team makes the group set compulsory and runs the data integrity check every month. The next missing group is found within days.
::

::exercise What do you do?
(a) A health centre burned down and will open again next year. (b) A clinic is listed twice with the names "St. Mary Clinic" and "Saint Mary's". Both have data for different months. (c) A district wants to see results for "facilities with electricity".
::answer
(a) Close it with a date and open it again, or stop the expectation of reports for this time; do not delete it. (b) Decide which unit is correct, then merge the units on the test system first; check the months, then repeat on production after a backup. (c) Create a group set "Electricity" with the groups "Yes" and "No", and define who updates it.
::

::check
? How do you compare public and private facilities without changing the tree?
* With an organisation unit group set for ownership
- With two countries in the tree
- With two DHIS2 systems
> Group sets are extra dimensions for analysis.

? A facility closes. What is correct?
* Set a closed date
- Delete the organisation unit
- Move it to the top of the tree
> Its history stays available, and new data entry stops.
::

::summary
- Start with the official facility list and its codes.
- Keep facilities on one level.
- Group sets describe type, ownership and other features.
- Close, move, merge and split with a plan; never delete units with data.
::

::read dhis2-use, dhis2-implement

@quiz
? Which name is best for a data element?
* EPI - Penta 3 doses given
- Penta3 <1 facility+outreach total
- New data element 7
- Column 14
> The name starts with the programme and says what is counted.

? Match the object with its job.
Code == Stable identifier for integrations
Short name == Text for charts and tables
Description == Definition of what is counted
Group set == Extra dimension such as facility type
> Each field has its own reader: the code is for machines, the short name for charts, and the description for people.

? A form has a cell "Total outpatients". The parts are collected by age and sex. What do you do?
* No data element for the total, because DHIS2 calculates it
- A data element for the total
- An organisation unit for the total
- A second form
> Two numbers for the same thing will disagree one day.

? The calendar of a system can be changed at any time without consequences.
= false
> The periods of existing data depend on it.

? Which three steps belong to a safe metadata change?
* Build it on the test system
* Let real users test it
* Make a backup before the move to production
- Change production first to save time
- Delete the old element at once
> The order protects data and users.

? A user enters data for a new health post and DHIS2 refuses the period January. What is the most likely cause?
* The opening date is after January
- The name is too long
- The user has no e-mail address
> No data is accepted before the opening date.

? Two districts are joined into one by law. Which DHIS2 function helps?
* Merge organisation units
- Delete both districts
- Create a new country
- Export the dashboard
> A merge moves data and assignments to the target unit.

@module Aggregate configuration
Now you build the metadata for monthly reports, from single numbers to rules.

@lesson Data elements and categories | 45 | Data Elements; Categories
obj:
- Create a data element with the correct value type and aggregation
- Decide when to use a category combination
- Explain default categories and attribute combinations

### The settings of a data element
| Setting | Meaning | Typical choice |
|---|---|---|
| Domain type | Aggregate or tracker | Aggregate for monthly forms |
| Value type | What can be typed | Zero or positive integer for counts |
| Aggregation type | How values are added | Sum for services, Last value or Average for stock and staff |
| Store zero data values | Whether zero is saved | On, when zero has a meaning |
| Category combination | Disaggregation | Default, or for example Age and sex |

The **aggregation type** is the setting with the most serious mistakes. The number of beds is not a sum over time: 50 beds in January and 50 in February are not 100 beds. For such values use "Last value" over time and sum over places. DHIS2 calls this "Last value (sum in org unit hierarchy)".

### Building a disaggregation
You create it from the bottom to the top:

1. **Category options**: "Under 5", "5 and over"
2. **Category**: "Age (under 5, 5+)" with these two options
3. **Category combination**: "Age and sex" with the categories "Age" and "Sex"
4. Assign the combination to the data element

DHIS2 then creates the cells, called **category option combinations**, automatically.

### One element with categories, or several elements?
Use categories when the parts add up to a meaningful total: cases by age and sex. Use separate data elements when the parts are different things: "Tests done" and "Tests positive" do not add up.

Keep the number of combinations small. Four categories with four options each give 256 cells for each element.

::warning You cannot change the category combination of a data element after data has been entered without losing the link to the old values. Decide it on paper. If it must change, create a new data element and close the old one.

### Attribute combinations
A category can also describe the whole form and not one element, for example the implementing partner or the project. Then its type is **Attribute** and it is assigned to the **data set**. The clerk chooses it once at the top of the form.

::diagram tree | From options to cells
Age and sex (combination)
  Age (category)
    Under 5
    5 and over
  Sex (category)
    Female
    Male
* Age and sex (combination): Gives 2 x 2 = 4 cells for each data element that uses it
::

::steps Create a disaggregated data element
1. In **Metadata Management** open **Categories** and search for existing options "Under 5" and "5 and over".
2. Create missing options with a code.
3. Create the category "Age (under 5, 5+)" of the type **Disaggregation** and put the options in the correct order.
4. Create the category combination "Age (under 5, 5+)" with this category.
5. Open **Data elements** and click **New**.
6. Enter name, short name, code and description from your design table.
7. Choose the domain type Aggregate, the value type and the aggregation type Sum.
8. Choose the category combination and save.
9. Add the element to a data element group, for example "Malaria".
::

::example 600 beds
A hospital reports 50 beds every month. In the yearly report it has 600. The data element had the aggregation type "Sum". The configurator changes it to "Last value (sum in org unit hierarchy)". After the next analytics update the hospital has 50 beds again, and the district shows the sum of its hospitals.
::

::exercise Categories or elements?
Decide: (a) new outpatients by age and sex; (b) syringes received, used and remaining; (c) deliveries by type: normal, caesarean, assisted; (d) HIV tests done and HIV tests positive.
::answer
(a) One data element with a category combination. (b) Three data elements: the parts do not add up to a useful total, and "remaining" needs "Last value". (c) One data element with the category "Type of delivery", because the total is the number of deliveries. (d) Two data elements, because positives are a part of the tests.
::

::check
? Which aggregation type suits "Number of beds"?
* Last value over time, sum over places
- Sum
- None
> Beds are a state, not an event.

? When can you change the category combination of a data element without problems?
* Before any data has been entered
- At any time
- Only at night
> Existing values are linked to the old cells.
::

::summary
- Choose value type and aggregation type with care.
- Use categories when the parts add up.
- Create options, category, combination, then assign.
- The category combination is a decision for the lifetime of the element.
::

::read dhis2-use, dhis2-manage

@lesson Data sets and forms | 40 | Data Sets
obj:
- Create a data set with period type, assignments and deadlines
- Choose between default, section and custom forms
- Test a form on a computer and on a phone

### A data set is a form with rules
The **data set** joins data elements with facilities and a period type. Important settings:

- **Period type**: weekly, monthly, quarterly, yearly. It cannot be changed sensibly after data exists.
- **Expiry days**: the number of days after the period when the form closes. Zero means that it never closes.
- **Days after period to qualify for on-time submission**: the basis for timeliness.
- **Open future periods**: allows data entry before the period ends, for example for targets.
- **All fields must be filled before completion** and **Complete only if validation passes**: strict options. Use them with care. If a rule is wrong, facilities cannot finish their report.
- **Assigned organisation units**: only these facilities see the form and are expected to report.

### Three kinds of forms
| Form | How it looks | Advantage | Disadvantage |
|---|---|---|---|
| Default | A simple list, created automatically | No work | Hard to read when it is long |
| Section form | Sections with tables | Works on web and Android, easy to change | Limited design |
| Custom form | Your own HTML | Can look like the paper form | More work, limited support on Android, must be tested after upgrades |

Choose **section forms** whenever possible. In sections you can hide cells that make no sense ("grey fields"), for example pregnant men, and show totals for rows and columns.

### Order like the paper
Clerks read from the paper and type. If the order differs, they jump back and forth and make mistakes. Follow the paper, even if another order looks more logical to you.

::steps Build a monthly data set
1. Open **Data sets** in Metadata Management and click **New**.
2. Enter the name, short name, code and the period type **Monthly**.
3. Set the expiry days and the days for on-time submission according to the reporting calendar.
4. Add the data elements from the design table.
5. Assign the facilities. Use the group "Health centre" to select them quickly.
6. Save, then create the sections in the order of the paper form.
7. Grey out cells that must stay empty and switch on totals.
8. Open **Data Entry** with a test user, fill in the form with a real paper report and measure the time.
9. Open the same form in the Android app.
10. Correct problems before you assign more facilities.
::

::example Ten minutes for 900 facilities
In a new form the age groups are in the rows, but on the paper they are in the columns. A clerk needs 25 minutes and not 15. This looks small. For 900 facilities and 12 months it is 1,800 hours a year. One hour of redesign on the test system saves a full year of work for one person.
::

::exercise Set the rules
A country wants facilities to report by the 10th, and districts to correct data until the end of the month. Which values do you choose for the on-time days and the expiry days of a monthly data set? What happens to a report that is entered on day 40?
::answer
On-time days: 10. Expiry days: about 30, so that the form closes 30 days after the end of the period. On day 40 the form is locked, and the facility needs a lock exception from the administrator.
::

::check
? Which form type works best on both web and Android?
* Section form
- Custom HTML form
- A PDF
> Section forms are drawn by each app in its own way.

? What does the assignment of a data set to facilities control?
* Who sees the form and who is expected to report
- The language of the form
- The colour of the map
> Expected reports are counted from the assignments.
::

::summary
- The period type, deadlines and assignments are part of the data set.
- Prefer section forms and follow the order of the paper.
- Be careful with strict completion rules.
- Measure the time with a real clerk.
::

::read dhis2-use, dhis2-android

@lesson Indicators and validation rules | 45 | Indicators; Validation Rules
obj:
- Create an indicator with a correct type, numerator and denominator
- Write validation rules with a helpful instruction
- Choose how missing values are treated

### Building an indicator
First choose or create the **indicator type** with its factor: percentage (100), per 1,000, per 10,000. Then write the two formulas. In expressions a data element appears as `#{uid}` and a single cell as `#{uid.categoryoptioncombo}`. The editor inserts them for you.

Write the **numerator description** and the **denominator description** in normal words. Users see these texts. "Penta 3 doses given to children under one" helps, "NUM1" does not.

Set **Annualized** when you divide monthly services by a yearly population. Do not set it for rates that use two service numbers, such as a drop-out rate.

A denominator can also be `1`, for simple sums of several data elements.

### Validation rules
A rule compares a left side with a right side using an **operator**: equal, not equal, greater, less, and so on. Two special operators exist: **compulsory pair** (both or none must have a value) and **exclusive pair** (only one may have a value).

| Setting | Advice |
|---|---|
| Name | Write the condition that should be true: "RDT positive must not exceed RDT performed" |
| Instruction | Tell the clerk what to do, not what is wrong: "Compare both numbers with the laboratory register" |
| Importance | High only for rules that are always true |
| Missing value strategy | Decide what happens if one side is empty |

**Missing values** need thought. With "Never skip", an empty cell counts as zero. The rule "Cases ≤ Tests" then fails when tests are empty, which can be useful. With "Skip if any value is missing" the rule is silent until both values exist.

### Few rules, good rules
Every rule that is broken for a good reason teaches clerks to ignore all rules. Start with about ten rules for a form. Look at the results after three months. Remove or correct rules that are broken in many facilities for understandable reasons.

::lab dhis2-metadata-json

::steps Create and test a rule
1. Open **Validation** in Metadata Management and choose **Validation rules**.
2. Click **New** and enter the name as a positive statement.
3. Write the instruction for the clerk.
4. Choose importance, period type and operator.
5. Build the left side with the expression editor and write its description. Do the same for the right side.
6. Choose the missing value strategy for each side.
7. Save and add the rule to a group, such as "Malaria rules".
8. Open a form with known values. Enter one case that breaks the rule and one that does not.
9. Run a validation rule analysis for last year. How many cases appear? If there are hundreds, study the reason before you publish the rule.
::

::example A rule that nobody believed
"Deliveries must equal live births" was broken every month in every hospital, because twins and stillbirths exist. Clerks learned to click the message away, also when Penta 3 was higher than Penta 1. The rule was replaced: "Live births plus stillbirths must not be lower than deliveries." Now a message means something again.
::

::exercise Repair three rules
What is wrong? (a) Name: "Rule 12", instruction: "Error!". (b) "ANC 4 visits must be equal to ANC 1 visits." (c) "Outpatients must be greater than 0", importance high, for all health posts.
::answer
(a) Neither the name nor the instruction helps. Example: "ANC 4 must not exceed ANC 1 of the last months", instruction "Check the antenatal register". (b) Women drop out, so equality is wrong, and within one month ANC 4 can even be higher than ANC 1; use a longer period or medium importance. (c) A small post can have a month without patients, for example when it was closed. Use a warning with low importance, or none.
::

::check
? When do you set an indicator to "Annualized"?
* When monthly services are divided by a yearly population
- For every percentage
- For drop-out rates
> The numerator is adjusted to a full year.

? What belongs in the instruction of a validation rule?
* What the clerk should do now
- The technical formula
- The name of the configurator
> The text appears when somebody needs help.
::

::summary
- Descriptions of numerator and denominator are for users.
- Annualise only population-based indicators.
- Rules state what should be true and tell the clerk what to do.
- A few good rules are better than many noisy ones.
::

::read dhis2-use, who-dqa

@quiz
? A stock element shows 1,200 for the year although the store never had more than 100. What is wrong?
* The aggregation type is Sum
- The value type is Number
- The name is too short
- The data set is monthly
> Stock needs "Last value" over time.

? In which order do you create a disaggregation?
* Options, category, category combination, data element
- Data element, combination, category, options
- Data set, options, organisation unit
- Indicator, category, option
> Each object needs the one before it.

? Match the form setting with its effect.
Expiry days == The form closes this number of days after the period
On-time days == Decides whether a report counts as timely
Assigned organisation units == Decides who is expected to report
Open future periods == Allows entry before the period ends
> Expiry closes the form, and on-time days only judge the date. The assigned units are the denominator of the reporting rate.

? A country uses many phones for reporting. Which form type do you choose?
* Section form
- Custom HTML form with colours
- An Excel file
- No form
> It works in the web app and in the Android app.

? Which two statements about validation rules are correct?
* A rule that is often broken for good reasons should be changed
* The instruction should say what to do
- Every rule must have high importance
- Rules change wrong values automatically
> Rules only inform. People correct.

? The drop-out rate from Penta 1 to Penta 3 must be annualised.
= false
> Both parts are service numbers of the same period.

? How is a single cell of a disaggregated data element written in an expression?
* `#{dataElementUid.categoryOptionComboUid}`
- `A{dataElementUid}`
- `V{cell}`
- `SELECT cell`
> The first part is the element, the second part is the combination.

@module Tracker and event programs
Some questions need data about single people or events. In this module you design a small antenatal care program.

@lesson Event programs and tracker programs | 40 | Program Configuration; Tracker Configuration
obj:
- Decide between aggregate, event and tracker data
- Name the objects of a tracker program
- Estimate the cost of collecting individual data

### Three levels of detail
| | Aggregate | Event program | Tracker program |
|---|---|---|---|
| Unit | A total for a month | One event without a person | A person followed over time |
| Example | 41 first visits | One death with its cause | One pregnancy with all visits |
| Question | How many? | What kinds of events? | What happened to this person? |
| Work for staff | Low | Medium | High |
| Privacy risk | Low | Medium | High |

Do not collect individual data because it is possible. Each registration takes minutes, devices, connection and trust. Use a tracker program when somebody will act on the individual record: call the mother who missed a visit, or follow a contact.

### The objects of a tracker program
- **Tracked entity type**: what is followed, usually "Person". It can also be a sample or a device.
- **Attributes**: features that stay with the person, such as name, sex, date of birth, national identifier.
- **Program**: the service, for example "Antenatal care". A person is **enrolled** in it, with a date.
- **Program stages**: the steps, for example "First visit", "Follow-up visit" (repeatable), "Delivery".
- **Data elements** with the domain type **tracker**: the questions within a stage.
- **Event**: one completed stage for one person on one date.

One person can be enrolled in several programs. The attributes are shared, so the name is entered once.

### Search before registration
Duplicates are the most common problem. Decide which attributes can be searched and how many the user must enter before a search starts. Make one identifier **unique** if a reliable one exists. The Capture app then asks the user to search first.

### Access levels
A tracker program has an **access level**. **Open**: users with rights can see records within their search area. **Audited**: access outside the own area is recorded. **Protected**: a user must give a reason to open the record of another area for a limited time ("break the glass"). **Closed**: no access outside the own area. For HIV or gender-based violence choose Protected or Closed.

::diagram tree | The parts of an antenatal care program
Antenatal care (program)
  Person (tracked entity type)
    Name
    Date of birth
    Identifier
  First visit (stage)
    Last menstrual period
    Blood pressure
  Follow-up visit (stage, repeatable)
    Blood pressure
    Weight
  Delivery (stage)
    Date and outcome
::

::video x-tracker

::steps Decide what you really need
1. Write the action that each question will trigger. Remove questions without an action.
2. Choose aggregate, event or tracker for the rest.
3. List the attributes and mark which ones are needed to find a person.
4. Draw the stages in the order of the service and mark repeatable stages.
5. Estimate the work: people per day × minutes per record.
6. Ask who will replace the paper register, or whether staff will do both.
7. Choose the access level together with the programme and a data protection officer.
::

::example Twelve minutes per client
A programme plans 85 questions for each antenatal visit. A clinic sees 40 women in the morning. With 12 minutes per client, two nurses would need four hours each just for typing. The team removes all questions that nobody uses. The final form has 18 questions and takes three minutes.
::

::exercise Which type of data?
Choose aggregate, event or tracker for: (a) monthly number of family planning clients; (b) each maternal death with its causes; (c) tuberculosis treatment over six months; (d) inspection of water points, with many visits to the same point.
::answer
(a) Aggregate. (b) Event program, or tracker if a review process follows. (c) Tracker with stages for each month. (d) Tracker with the tracked entity type "Water point", or an event program if the history of each point is not needed.
::

::check
? When is a tracker program justified?
* When somebody will act on the individual record
- When tablets are available
- Whenever a donor asks for more data
> Individual data costs time and carries risk.

? What is a program stage?
* A step of the service, such as the first visit
- A level of the hierarchy
- A type of user
> Each completed stage for a person is an event.
::

::summary
- Aggregate answers "how many", tracker answers "what happened to this person".
- A tracker program has a tracked entity type, attributes, stages and data elements.
- Search rules prevent duplicates.
- The access level protects sensitive programs.
::

::read dhis2-use, dhis2-academy

@lesson Building a tracker program step by step | 50 | Tracker Configuration
obj:
- Create attributes, the program and its stages in the correct order
- Configure enrolment dates, repeatable stages and scheduling
- Test the program on web and Android

### The correct order
Objects depend on each other. Build in this order:

1. **Option sets**, for example "Pregnancy outcome"
2. **Tracked entity attributes**
3. **Tracked entity type** with its attributes
4. **Data elements** with the domain type tracker
5. **Program** with details, enrolment settings and attributes
6. **Program stages** with data elements and forms
7. **Access**: organisation units, roles and sharing
8. **Program rule variables and rules**
9. **Notifications**, if you need them

### Important choices in the program
**Dates.** Each enrolment has an enrolment date. You can add an **incident date**, for example the date of the last menstrual period. Give both a clear label. "Date of first visit" is better than "Enrolment date".

**Only enrol once.** Switch this on for a programme that a person enters once in life, such as childhood immunisation. For antenatal care leave it off, because a woman can have several pregnancies.

**Validation strategy.** With "On update and insert", a required question blocks every save. With "On complete", users can save an unfinished visit. In busy clinics the second option prevents false entries such as "999".

### Important choices in a stage
- **Repeatable**: the stage can happen many times.
- **Scheduled days from start** and **standard interval days**: DHIS2 proposes the next due date.
- **Auto-generate event**: creates the first event at enrolment.
- **Ask user to create new event when stage is complete**: supports the appointment for the next visit.
- **Form**: basic, sections or custom. Use sections.

### Offline identifiers
For attributes that are generated automatically, set a pattern. For example, `"ANC-" + ORG_UNIT_CODE(...) + "-" + SEQUENTIAL(#####)` joins a fixed text, the code of the facility and a number that counts up. The Android app downloads reserved values so that it can register people offline.

::sim d-tracker

::video v-d-tracker

::steps Build "Antenatal care (training)"
1. Create the option sets you need, such as "Yes, no, unknown".
2. Create the attributes "First name", "Family name", "Date of birth" and "ANC number". Make the number unique.
3. Check that the tracked entity type "Person" contains them, and mark which ones are searchable.
4. Create the tracker data elements: last menstrual period, systolic and diastolic pressure, weight, danger sign.
5. In **Programs** click **New**, choose **Tracker** and enter name, short name and access level.
6. Choose the enrolment dates and their labels, then add the attributes in the order of the paper card.
7. Create the stage "First visit" with a section form.
8. Create the stage "Follow-up visit", repeatable, with a standard interval of 28 days.
9. Assign two test facilities and give your test role access.
10. Save, then register three invented women in **Capture**, one of them with a second visit.
11. Repeat on an Android device.
::

::example The number 999
A required question "Weight" blocked saving when the scale was broken. The nurses typed 999. Months later the average weight in the report was 140 kg. The team changed the validation strategy to "On complete", added the option "Not measured", and wrote a program rule that rejects weights above 200.
::

::exercise Choose the settings
A programme for child immunisation: every child is enrolled once. The first visit is at birth, then after 6, 10 and 14 weeks. Which settings do you choose for enrolment, stages and scheduling?
::answer
"Only enrol once" is on. The incident date is the date of birth. Either one repeatable stage "Immunisation visit" with suggested due dates, or separate stages for birth, 6, 10 and 14 weeks with scheduled days from the start of 0, 42, 70 and 98. The first event is generated automatically.
::

::check
? Which object must exist before you create a program stage?
* The program
- The dashboard
- The data set
> A stage belongs to a program.

? What does the validation strategy "On complete" allow?
* Saving a visit before all required questions are answered
- Deleting the program
- Skipping the registration
> Required questions are only checked when the visit is completed.
::

::summary
- Build option sets, attributes, entity type, data elements, program, stages, access, rules.
- Label dates in the language of the clinic.
- Do not force answers that staff cannot give.
- Test with invented people on web and Android.
::

::read dhis2-use, dhis2-android

@lesson Program rules | 45 | Program Rules
obj:
- Explain variables, conditions and actions
- Write rules that hide, warn, calculate and make fields mandatory
- Test rules at their limits and on both apps

### Three parts
A **program rule variable** gives a short name to a value, for example `systolic` for the data element "Systolic blood pressure". You also choose the **source**: the current event, the newest event of the program, the previous event, an attribute or a calculated value.

A **program rule** has a **condition**. When the condition is true, one or more **actions** happen.

Frequent actions:

| Action | Use |
|---|---|
| Hide field / Hide section | Show questions only when they matter |
| Make field mandatory | Ask for a reason when a test was refused |
| Show warning | Remind, but allow saving |
| Show error | Stop saving |
| Warning on complete / Error on complete | Check at the end of the visit |
| Assign value | Calculate age, weeks of pregnancy or a score |
| Display text / Display key-value pair | Show advice next to the form |
| Schedule message / Send message | Send a reminder |

### Order
Each rule has a **priority**. Lower numbers run first, and rules without a number run last. If rule B uses a value that rule A calculates, A needs the lower number. From version 2.43 single actions can also have a priority.

### Good habits
- Name rules by their purpose: "Warn: high blood pressure".
- Hide instead of forbidding: a question that is not visible cannot be answered wrongly.
- If a rule hides a field that already has a value, the value is removed. Test this case.
- Use `d2:hasValue()` before you compare values that can be empty.
- Look up whether an action is supported by the Android app. The Android documentation has a table.

### Rules support people, they do not replace them
A rule can say "Refer the woman now". It must follow the national guideline, and a clinician must approve the text. Write the version of the guideline into the description of the rule.

::lab dhis2-program-rules

::steps Create a warning for high blood pressure
1. In **Metadata Management** open **Programs**, then **Program rule variables**.
2. Create the variable `systolic` with the source "Data element in current event" and choose the data element.
3. Open **Program rules** and click **New**.
4. Enter the name "Warn: systolic 140 or higher", choose the program and, if needed, the stage.
5. Click **Set up condition expression** and enter `#{systolic} >= 140`. Click **Validate**, then **Apply**.
6. Save the rule. Actions can only be added to a saved rule.
7. Click **Add action**, choose **Show warning**, choose the data element and write: "High blood pressure. Measure again after 5 minutes and follow the guideline."
8. Test with 139, 140 and an empty value on web and on Android.
::

::example Silent data loss
The rule "Hide HIV result if tested = No" worked well. One day a nurse changed "Yes" to "No" by mistake and back to "Yes". The result was empty, because hiding a field removes its value. The team added a message in the action, so that the user sees that a value was removed.
::

::exercise Write the logic
Describe variable, condition and action for: "If the woman refuses the HIV test, a reason must be given."
::answer
Variable `hiv_tested` (data element in current event) and the question "Reason for refusal". Condition: `#{hiv_tested} == 'Refused'`. Action: **Make field mandatory** for "Reason for refusal". A second rule hides the reason when `#{hiv_tested} != 'Refused'`.
::

::check
? In which order do rules with the priorities 2, 1 and no priority run?
* 1, then 2, then the rule without priority
- No priority, 1, 2
- 2, 1, no priority
> Lower numbers run first.

? What happens to the value of a field when a rule hides it?
* It is removed
- It is sent to the national level
- It stays visible in grey
> This can surprise users, so test it and show a message.
::

::summary
- Rules have variables, a condition and actions.
- Lower priority numbers run first.
- Test below, at and above the limit, and with empty values.
- Clinical messages follow an approved guideline.
::

::read dhis2-use, dhis2-android

@lesson Program indicators: from cases to numbers | 40 | Program Indicators
obj:
- Explain how a program indicator turns records into a number
- Write an expression, a filter and boundaries
- Connect tracker data with aggregate reports

### Why program indicators?
A tracker program contains single visits. Managers need numbers: how many women had a first visit in March? How many had severe anaemia? A **program indicator** counts or calculates these values from events or enrolments. It appears in Data Visualizer like any other data item, and it can be used in normal indicators.

### The parts
- **Analytics type**: *Event* counts visits. *Enrollment* counts people in the program.
- **Expression**: what is calculated. `V{event_count}` counts events, `V{enrollment_count}` counts enrolments, `#{stageUid.dataElementUid}` uses a value.
- **Aggregation type**: count, sum, average and others.
- **Filter**: which records are included, for example `#{A1b.C2d} == 'Yes'`.
- **Period boundaries**: which date decides the period: the event date, the enrolment date or the incident date.

### Two easy mistakes
**Counting visits and calling them women.** If a woman comes four times in a month, the type *Event* counts four. For the number of women choose *Enrollment*.

**Wrong dates.** "Women enrolled in March who delivered later" needs the enrolment date for the boundary, not the date of the delivery.

### Data flows after analytics
Like all analysis, program indicators use the analytics tables. New records appear after the next update. Some systems update the event tables more often than the aggregate tables. This is called continuous analytics.

### From tracker to the monthly report
If a facility uses the tracker for all clients, the monthly report can be filled from program indicators. DHIS2 offers methods for this transfer, such as **predictors** or the **Aggregate Data Exchange** app. Do it only when the tracker is complete. If half of the clients are only in the paper register, the calculated report is half empty.

::diagram flow | From one visit to a national number
Visit in Capture > Event tables > Program indicator > Data Visualizer
Program indicator > Monthly report > National indicator
* Event tables: Filled by the analytics update.
* Monthly report: Only when all clients are in the tracker.
::

::steps Count women with high blood pressure
1. Open **Indicators and Predictors**, then **Program indicators**, and click **New**.
2. Choose the program and enter the name "ANC - Women with systolic 140 or higher".
3. Choose the analytics type **Enrollment** and the aggregation type **Count**.
4. Expression: `V{enrollment_count}`.
5. Filter: use the editor to insert the data element, then write `#{stage.element} >= 140`.
6. Check the boundaries: enrolment date at the start and at the end of the reporting period.
7. Save and run the analytics update on the test system.
8. Compare the result with a line list of the same period. Count by hand.
::

::example 120 or 45?
A report says that 120 women had high blood pressure in one health centre with 90 clients. The indicator used the type *Event*: some women had three visits with a high value. With the type *Enrollment* the result is 45. Both numbers can be useful, but the title must say "visits" or "women".
::

::exercise Choose the type
Event or enrolment? (a) Number of antenatal visits in May; (b) number of pregnant women registered in May; (c) average weight gain between the first and the last visit; (d) number of visits with a danger sign.
::answer
(a) Event. (b) Enrolment. (c) Enrolment, because it needs two events of the same person. (d) Event.
::

::check
? You want to count people, not visits. Which analytics type do you choose?
* Enrollment
- Event
- Data set
> One enrolment is one person in the program.

? Why should you compare a program indicator with a line list?
* To check that the filter and the dates work as intended
- To make the report longer
- Because program indicators are always wrong
> Counting ten records by hand finds most mistakes.
::

::summary
- Program indicators turn records into numbers.
- Event counts visits; enrolment counts people.
- Boundaries decide which date counts.
- Transfer to monthly reports only when the tracker is complete.
::

::read dhis2-use, dhis2-dev

@quiz
? A ministry wants to know the monthly number of outpatients. Which type of data do you recommend?
* Aggregate data
- A tracker program for every patient
- An event program with 40 questions
- A photo of the register
> The question is "how many?".

? Match the object with an example.
Tracked entity attribute == Date of birth
Program stage == Follow-up visit
Tracker data element == Blood pressure at this visit
Option set == Yes, no, unknown
> An attribute describes the person and is asked once. A data element belongs to one event in a stage.

? For which program do you leave "Only enrol once" switched off?
* Antenatal care
- Birth registration
- Childhood immunisation
- Death notification
> A woman can be pregnant more than once.

? A rule must warn at 38.0 degrees and above. Which test values do you use first?
* 37.9, 38.0, 38.1 and empty
- 20 and 50
- Only 40
- Any three values
> Mistakes happen at the limit and with empty fields.

? Which two actions stop the user?
* Show error
* Error on complete
- Show warning
- Display text
> Warnings and texts inform but allow the user to continue.

? The access level "Closed" lets every nurse in the country open the record after giving a reason.
= false
> That is "Protected". With "Closed" there is no access outside the own area.

? A program indicator with the type Event and the expression `V{event_count}` counts women in a program.
= false
> It counts visits.

? Which expression checks that the variable `weight` has a value?
# d2:hasValue(#{weight}) | d2:hasValue('weight')
> Use it before you compare a value that can be empty.

@module Access, change and maintenance
A good configuration needs protection and care. You decide who may do what, and you keep the system clean.

@lesson User roles, groups and sharing | 45 | User Roles; Permissions; Data Sharing
obj:
- Explain the three gates that decide what a user can do
- Design roles and groups for typical jobs
- Find the reason when a user cannot see something

### Three gates
A user must pass three gates before an action is possible.

1. **User role**: Which **functions**? A role is a list of authorities, for example "Add data value" or "Use the Dashboard app".
2. **Organisation units**: Which **places**? Each account has units for data entry, for data output and for search in tracker programs.
3. **Sharing**: Which **objects**? Data sets, programs, dashboards and other objects can be shared with users and user groups. For data sets and programs you set access to the **metadata** (see the form) and to the **data** (see or capture values) separately.

If one gate is closed, the action fails. When a user reports a problem, check the gates in this order.

### Roles for jobs, groups for access
Create roles for **jobs**: data clerk, data analyst, configurator, user administrator. Give each one only the authorities that the job needs. Do not create one role for each person.

Create **user groups** for teams: "Malaria programme", "Kora district team". Use them for sharing and for messages.

A person changes the job: change the role. A person changes the team: change the group. Nothing else must be touched.

### The dangerous authority
The authority **ALL** gives every right, also those of future versions. Very few people need it. An administrator should have two accounts: one with high rights for configuration, and one normal account for daily work.

### Accounts of people who leave
Accounts have an expiry date and can be disabled. Disable an account on the last working day and keep it for the history. Check every quarter who has not logged in for 90 days.

::diagram layers | Three gates for every action
Request: "Enter malaria data for Kora Health Centre"
Gate 1 · User role: Add data value | Use Data Entry
Gate 2 · Organisation unit: Kora Health Centre is in the data entry units
Gate 3 · Sharing: Data set "Malaria monthly" shared with the group, data can be captured
Result: The form opens and accepts values
::

::steps Give a new district officer access
1. Collect a signed request with name, job, district and end date.
2. In **Users** search for the person first, to avoid a second account.
3. Create the user with a personal e-mail address, or send an invitation.
4. Give the role "District data analyst".
5. Set the organisation units: data output for the district, no data entry.
6. Add the user to the groups "Kora district team" and "HMIS officers".
7. Set the account to expire on the end date of the contract.
8. Log in with a test account that has the same settings and check what is visible.
9. Ask the person to change the password and to set up two-factor authentication.
::

::example "I cannot see the dashboard"
A user reports an empty dashboard list. Gate 1: the role includes the Dashboard app. Gate 2: the organisation unit is correct. Gate 3: the dashboard is shared with the group "HMIS officers", and the user is not in this group. One click in the group solves the problem. Without the three gates, somebody would have given the user the authority ALL.
::

::exercise Find the closed gate
(a) A clerk sees the form "Malaria monthly" but all cells are read-only. (b) A user cannot find the Maps app. (c) An analyst sees data for Kora but not for Lako.
::answer
(a) Sharing: the group can see the metadata and view data, but not capture data; or the form is locked or approved. (b) User role: the authority for the Maps app is missing. (c) Organisation units: Lako is not part of the units for data output.
::

::check
? Which gate decides for which facilities a user can enter data?
* The organisation units of the account
- The language
- The sharing of the dashboard
> Places are set in the user account.

? Why should an administrator have a second, normal account?
* To avoid accidents and limit damage in daily work
- To have more messages
- Because DHIS2 needs two accounts
> High rights are only used when they are needed.
::

::summary
- Role, organisation unit and sharing must all allow an action.
- Roles describe jobs; groups describe teams.
- Hardly anybody needs the authority ALL.
- Disable accounts on the last working day.
::

::read dhis2-use, dhis2-manage, nist-csf

@lesson Moving, cleaning and maintaining metadata | 45 | Import and Export; Metadata Management; System Maintenance
obj:
- Export metadata with its dependencies and import it safely
- Run data integrity checks and act on the result
- Schedule the regular jobs of a DHIS2 system

### From test to production
Building the same change twice by hand creates different identifiers. Instead, **export** it from the test system and **import** it into production with the **Import/Export** app.

- **Metadata export** exports all objects of the types you choose.
- **Metadata export with dependencies** takes one data set, program, category combination or dashboard and everything it needs. This is the better choice for a single change.

Before the import into production, use the option **Dry run** (validate only). Read the report: created, updated, ignored, errors. If the numbers surprise you, stop.

::warning An import overwrites objects with the same identifier. An old export file can bring back old names, sharing settings or formulas. Import only files that were made today for this purpose.

### Keep the system clean
Open the **Data Administration** app and run the **data integrity** checks. They find, for example, data elements without a group, data sets that are not assigned, indicators with invalid formulas, organisation units without groups and program rules without actions.

Work through the list every month. Begin with checks marked as critical. Duplicates can be joined with the merge functions, which exist for several object types in recent versions.

### Regular jobs
The **Scheduler** app runs jobs automatically:

| Job | Typical time | Purpose |
|---|---|---|
| Analytics table | Every night | Charts show the data of the day |
| Validation results notification | After the deadline | Messages about broken rules |
| Predictor | After analytics | Calculated thresholds |
| Remove used reserved values | Every night | Cleans up |

Check once a week that the jobs finished. If the analytics job fails, the dashboards keep old data, and nobody notices for days.

### Documentation
Keep a change log with date, object, reason, person and approval. Keep each import file with the date in its name. Write a one-page overview of naming rules, groups and sharing for your successor.

::steps Move a new data set to production
1. Finish the tests on the test system and get the approval.
2. Export the data set with its dependencies as JSON.
3. Look into the file: are test users or test groups in the sharing settings? Remove them.
4. Make a backup of the production database.
5. On production choose **Metadata import**, select the file and the dry run.
6. Read the report. Solve every error before you continue.
7. Import without dry run in a quiet hour.
8. Check assignments and sharing, open the form with a normal user and enter one value.
9. Update the analytics tables if new indicators are included.
10. Write the change log and inform the users.
::

::example The return of the old name
In May a team changed the name of an indicator. In August a configurator imported a file from March to add one data set. The file also contained the indicator with its old name and old formula. Dashboards showed wrong numbers for two weeks. Since then, export files are created on the same day and deleted after the import.
::

::exercise Read an import report
A dry run shows: created 14, updated 3, ignored 0, errors 0. You expected 14 new objects and no updates. What do you do?
::answer
Find out which three objects would be updated. Compare their current version on production with the file. If the differences are not part of your change, remove these objects from the file and run the dry run again.
::

::check
? What does a dry run do?
* It checks the file and saves nothing
- It deletes old metadata
- It creates a backup
> Read the report before the real import.

? The dashboards show the data of last week. What do you check first?
* Whether the nightly analytics job finished
- The colour of the charts
- The number of users
> Failed jobs are visible in the Scheduler app.
::

::summary
- Move changes with export and import, never by typing them twice.
- Dry run, backup, import, check, document.
- Run the data integrity checks every month.
- Watch the nightly jobs.
::

::read dhis2-use, dhis2-manage, dhis2-implement

@quiz
? A user can open the form but cannot save values, although the period is open. Which gate do you check?
* Sharing: the right to capture data in this data set
- The language of the database
- The size of the screen
- The title of the system
> Seeing a form and capturing data are separate rights.

? Which design is easiest to maintain?
* A few roles for jobs and user groups for teams
- One role for each person
- One role with ALL for everybody
- No roles, only groups
> People change. Jobs and teams change less often.

? Match the problem with the tool.
A user has too many rights == User role
A data element has no group == Data integrity check
A change must go to production == Metadata export with dependencies
Charts are not up to date == Scheduler
> Look first for the tool that was made for the problem. A quick change by hand often returns with the next import.

? An import file from last year can be used again without checking.
= false
> It would overwrite newer changes.

? Which two things do you do before a real metadata import on production?
* Run a dry run
* Make a backup
- Delete all users
- Change the calendar
> Both allow you to stop or go back.

? A project ends and ten external users leave. What is the best practice?
* Disable their accounts on the last day
- Delete their data
- Let the accounts expire some day
- Give the accounts to new staff
> Accounts are personal. The history must show who did what.

? What is the name of the app that runs jobs such as the analytics update automatically?
# Scheduler | Scheduler app | Job scheduler
> Check it every week for failed jobs.

@exam
? A programme wants the category "Partner" for each monthly report, so that one facility can send one report per partner. How do you configure it?
* As an attribute category combination on the data set
- As a category on every data element
- As an organisation unit below each facility
- As a new user role
> It describes the whole form and not single numbers.

? A national list shows the same clinic twice with data in both. What is the safest way?
* Test a merge on the test system, make a backup, then merge on production
- Delete the unit with less data
- Rename one of them to "do not use"
- Copy the data by hand
> The merge keeps data and assignments.

? Indicator: monthly outpatients per person. Population: 24,000. Outpatients in March: 2,000. Which setting gives the rate for a full year?
* Annualized
- Decimals
- Factor 1,000,000
- Aggregation type Count
> 2,000 in one month corresponds to about 24,000 in a year, so the annual rate is about 1 per person.

? You need to know how many **women** had at least one visit with a danger sign. What do you create?
* A program indicator of the type Enrollment with a filter on the danger sign
- A program indicator of the type Event that counts visits
- A data set with weekly periods
- A validation rule
> Enrolments count people.

? A rule should calculate the body mass index before another rule uses it. What do you set?
* A lower priority number for the calculation
- A longer name for the calculation
- The access level Closed
- Two programs
> Lower numbers run first.

? The new form has 15 data elements with a combination of 6 age groups, 2 sexes and 4 risk groups. How many cells must a clerk see?
* 720
- 48
- 180
- 27
> 15 × 6 × 2 × 4 = 720. This is a reason to discuss the design again.

? Which reason speaks against a custom HTML form?
* It needs more tests after upgrades and has limited support on Android
- It cannot show numbers
- It is forbidden by DHIS2
- It can only be used by administrators
> Section forms are the safer choice.

? A configurator needs to test a program with many invented patients. Where?
* On the test system
- On production with the name "Test Test"
- On production at night
- In the national report
> Test records on production end up in statistics.

? An HIV programme asks who may open records from other clinics. Which access level do you recommend first?
* Protected or Closed, after discussion with the programme
- Open, because it is simple
- No access level, because HIV is confidential
- Audited only
> Sensitive programs need the strictest level that still allows care.

? Which three facts should be written into the change log?
* What was changed and why
* Who approved it
* The date
- The password of the administrator
- The weather
> The log explains a change to people who were not there.

? A validation rule compares "RDT positive" with "RDT performed". Tests are empty and positives are 5. The strategy is "Skip if any value is missing". What happens?
* The rule is not evaluated, so there is no message
- The rule fails
- DHIS2 fills in zero
- The form is deleted
> Choose "Never skip" if you want to see this case.

? The metadata of a system can be cleaned once, and then the work is finished.
= false
> New problems appear with every change. Check integrity regularly.

@assignment Configure a small reporting system | 100 | 12
You configure a complete small solution on a DHIS2 **test** system or on a local DHIS2 (see the lab "Run DHIS2 on your own computer with Docker"). Do not use production and do not use real patient data. If you have no system, write the configuration as metadata JSON and explain it.

### Part 1. Design
Take a real paper form with 10 to 20 numbers. Write a design table with names, short names, codes, disaggregation, value types, aggregation types and rules. Mark the numbers that you removed and why.

### Part 2. Aggregate
Build three organisation units with a group set, the data elements, one category combination, one data set with a section form, two indicators and three validation rules with instructions.

### Part 3. Tracker or event
Build a program with at least two stages or, for an event program, with sections. Add three program rules (one hides, one warns, one calculates) and one program indicator.

### Part 4. Access and change
Create one role and one user group. Show how a normal user sees the form and what the user cannot do. Export the data set with its dependencies and explain how you would move it to production.

### Submit
A document of five to eight pages with the design table, screenshots or JSON extracts, your test cases with results, and the change log. Attach the exported JSON file if possible.

@rubric
- Design table and names | 20 | Clear names and codes, correct value and aggregation types, unnecessary numbers removed with reasons
- Aggregate configuration | 25 | Data set, section form, indicators and rules work; instructions help the clerk
- Program with rules and program indicator | 25 | Logical stages or sections; rules tested at the limits and with empty values; the program indicator counts what its name says
- Access design | 15 | Least rights, role and group used correctly, shown with a normal user
- Testing and change management | 15 | Test cases with expected and real results; a safe way to production with dry run, backup and log

@checklist Before a new configuration goes to production
- The request has a reason and an owner
- Existing metadata was searched for duplicates
- Names, short names, codes and descriptions follow the standard
- Aggregation types were checked with an example
- Two real users filled in the form with real forms
- The form was opened on Android if facilities use phones
- Rules were tested below, at and above the limit and with empty values
- Sharing uses user groups, and test users were removed
- Backup made and dry run without errors
- Analytics updated and one result checked by hand
- Users informed and change log written

@config DHIS2 configuration reference
Use this guide next to the screen. It lists the order of work and the settings that cause most problems.

### Order of work for aggregate data
1. Category options
2. Categories (type: Disaggregation or Attribute)
3. Category combinations
4. Data elements and data element groups
5. Data sets, sections, assignments
6. Indicator types, indicators and indicator groups
7. Validation rules and groups
8. Sharing, then a test with a normal user

### Order of work for programs
1. Option sets
2. Tracked entity attributes and tracked entity type (tracker only)
3. Tracker data elements
4. Program, enrolment settings, attributes
5. Program stages and section forms
6. Organisation units, roles, sharing
7. Program rule variables, rules, actions
8. Program indicators and notifications

### Settings to check twice
| Object | Setting | Question |
|---|---|---|
| Data element | Aggregation type | Is this an event (sum) or a state (last value, average)? |
| Data element | Category combination | Will this disaggregation be right for the next five years? |
| Data set | Expiry days | Does it match the reporting calendar? |
| Data set | Complete only if validation passes | Is every rule always true? |
| Indicator | Annualized | Is the denominator a yearly population? |
| Program | Access level | Who may see records of other facilities? |
| Program | Validation strategy | May staff save an unfinished visit? |
| Attribute | Unique | Is the identifier really reliable? |
| Program indicator | Analytics type | Do we count visits or people? |

### Expressions
| Purpose | Syntax |
|---|---|
| Data element in an indicator | `#{dataElement}` |
| One cell of a data element | `#{dataElement.categoryOptionCombo}` |
| Program rule variable | `#{name}` |
| Attribute in a rule | `A{name}` |
| Standard variable | `V{event_date}`, `V{current_date}`, `V{enrollment_date}` |
| Value exists | `d2:hasValue(#{name})` |
| Years between two dates | `d2:yearsBetween(#{birth}, V{event_date})` |
| Program indicator value | `#{programStage.dataElement}` |
| Count | `V{event_count}`, `V{enrollment_count}` |

@trainer
**Suggested plan for five days.** Day 1: module 1, with a real paper form of the participants; nobody opens DHIS2 before the design table is finished. Day 2: data elements, categories and data sets. Day 3: indicators, validation rules and the JSON lab, then the design of a program on paper. Day 4: tracker program, program rules and the expression lab. Day 5: access, metadata export, integrity checks and presentations of the assignments.

**What participants find difficult.** Aggregation types: use beds, stock and visits as three examples. The difference between category, category option and combination: build one with paper cards. Program indicator types: let three participants play women with several visits and count "visits" and "women". Sharing: draw the three gates on the board and solve real support cases.

**Preparation.** Each participant or pair needs an own DHIS2 with administrator rights. A shared system leads to conflicts, because everybody creates the same names. Local installations with Docker or several small test instances work well. Prepare a database with an organisation unit tree and a few users. Test all exercises with the exact version you use, because menus differ between Maintenance and Metadata Management.

**Discussion questions.** Which numbers in your national form have no user? How long does it take from a request to production in your country? Who can change metadata today, and who should?

**Assessment.** Look at the test cases first: they show whether the participant understands limits and empty values. A small and clean configuration is better than a large one. Typical mistakes are "Sum" for stock, test users in sharing settings, and program indicators that count visits but are called "women".

@glossary
- Aggregation type: The rule that says how values are combined over time and place
- Annualized: A setting that adjusts the numerator of an indicator to a full year
- Attribute category combination: Categories that describe a whole form, such as a partner
- Authority: A single right inside a user role
- Data integrity check: An automatic search for incomplete or invalid metadata
- Dependencies: All objects that another object needs
- Dry run: A test import that saves nothing
- Enrolment: The registration of a person in a program
- Expiry days: The number of days after a period when a form closes
- Group set: A collection of groups that answers one question, such as facility type
- Incident date: An extra date of an enrolment, such as the date of birth or symptom onset
- Option set: A list of allowed answers
- Program indicator: A value calculated from events or enrolments
- Program rule variable: A short name for a value used in program rules
- Program stage: A step in a program, such as a visit
- Sharing: Settings that decide who can see or change an object and its data
- Tracked entity type: What is followed in a tracker program, usually a person
