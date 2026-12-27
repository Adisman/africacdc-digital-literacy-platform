@course adv-goods
academy: advanced
code: ADH 650
level: 6
levelname: Advanced · Open-source tools
title: Open-Source Global Goods for Digital Health
difficulty: Advanced
version: ODK Central and Collect 2025 and 2026 releases, KoboToolbox help centre of December 2026, OpenELIS Global 3, OpenHIM Core 8.5, Android FHIR SDK and WHO SMART Guidelines as published in December 2026
reviewed: December 2026
tags: global goods, open source, ODK, KoboToolbox, XLSForm, RapidPro, OpenELIS, OpenConceptLab, OpenHIM, Open Health Stack, Android FHIR SDK, SMART Guidelines
professions: hmis, manager, developer, itsupport, lab, admin
summary: Choose, test and use the open-source tools around the big platforms: forms, text messages, laboratory, terminology, exchange, and the building blocks of WHO SMART Guidelines.
description: The large platforms of this academy do not do everything. A survey team needs a form tomorrow. A programme wants to send reminders by text message. A reference laboratory needs its own system. A developer wants to build an app that works without a network. For each of these needs there is an open-source tool with an active community. In this course you learn what each tool does well, where it stops, how you test it in two weeks, and how it exchanges data with the systems that you already have.
audience: HMIS and programme officers, laboratory managers, developers, implementers, and people who decide about tools.
prereq: Experience with one health information system, for example one academy of this platform; ADH 610 is useful for the lessons about OpenHIM and FHIR
icon: 🧰

@intro
On Monday morning, a cholera cluster is reported in the invented district of Kora. By Tuesday, twelve people must visit 140 water points with the same questions, and by Wednesday evening the district officer wants a map. Nobody can configure a national system in one day, and nobody should. A form with ten questions, twelve telephones and one server are enough.

This course is about the right tool for a clear task. All tools here are open source, used in many countries, and free to download. "Free to download" is not "free to run", and "used in many countries" is not "right for you". You will therefore learn a method first, and the tools afterwards. In the labs you write the logic of a real form, plan a message service that respects people, repair a mapping between two code lists, build a FHIR questionnaire and turn a table of the World Health Organization into logic that a computer can test.

@outcomes
- Explain what a global good is, and read an open-source licence for the decision
- Compare tools with a test of two weeks instead of a presentation
- Build a form with XLSForm logic, and run it with ODK or KoboToolbox
- Plan a message service with consent, a way out and a budget
- Describe the way of a sample in OpenELIS Global, and connect it with a record
- Use OpenConceptLab for code lists and mappings, and OpenHIM for a safe exchange
- Explain what Open Health Stack, the Android FHIR SDK and SMART Guidelines give to a developer

@competencies
- Begins with the task, not with the tool
- Tests with real users before a promise is made
- Plans the end of a project before its start
- Contributes corrections and experience to the community

@module Choose well
Before you install anything: what is it, who takes care of it, and what will it cost?

@lesson Global goods and open source | 45 | Other relevant open-source health information systems
obj:
- Explain the words global good, digital public good and open source
- Read four licences for a decision
- Know the map of the most important tools

### Three words
**Open source** means that everybody can read, use, change and share the program under a licence. It says nothing about quality.

A **digital public good** is open-source software, open data or open content that follows a public standard with nine indicators, for example a clear owner, documentation, privacy and "do no harm". A public registry lists what was checked.

A **global good for health** is a tool that is used in several countries, has a community and more than one source of money, works together with others, and can be adapted. The word is used by the network around Digital Square. A global good is usually open source, but not every open-source program is a global good.

### Licences in one table
This is a guide for the conversation with your lawyer, not legal advice.

| Licence | In simple words | Examples |
|---|---|---|
| Apache 2.0, BSD | Use and change it, keep the notices | ODK, Android FHIR SDK |
| MPL 2.0 | Changed files stay open when you pass them on | OpenHIM, OpenELIS Global, OpenCRVS |
| LGPL 3.0 | Changes of the library stay open | iHRIS |
| AGPL 3.0 | Also people who use your changed version over the network can ask for its source | RapidPro, KoboToolbox, CHT, openIMIS |

For a ministry that uses a tool without changes, all of them are easy. If a company builds a closed product on top of it, the difference is important. The licence is **not** a contract for support. Nobody must answer the telephone because you downloaded a file.

### The map
| Need | Tools |
|---|---|
| Aggregate and case data | DHIS2 |
| Medical records | OpenMRS 3, Bahmni, OpenClinic GA |
| Community health | OpenSRP, CommCare, Community Health Toolkit (CHT) |
| Forms and surveys | ODK, KoboToolbox |
| Messages | RapidPro |
| Laboratory | OpenELIS Global |
| Medicines and supply | OpenLMIS |
| Health workforce | iHRIS |
| Births and deaths | OpenCRVS |
| Insurance | openIMIS |
| Exchange and terminology | OpenHIM, OpenConceptLab, HAPI FHIR |
| Building blocks | Open Health Stack, Android FHIR SDK, SMART Guidelines |

This list is a map of the area, not a shopping list. A country with one tool from each row has twelve projects.

::diagram layers | Where the tools stand
People: health worker | patient | manager
Applications: ODK, KoboToolbox | RapidPro | OpenELIS | DHIS2 | OpenMRS
Exchange: OpenHIM
Shared services: OpenConceptLab | facility list | client registry
Building blocks: SMART Guidelines | Android FHIR SDK | HAPI FHIR
* Exchange: One door for all connections, with a log.
* Shared services: Each list has one owner.
::

::steps Look at a project from the outside in 20 minutes
1. Open the website, and write down the latest version with its date.
2. Open the source code, and look at the last changes. Are there several people, or only one?
3. Find the licence file, and write its name into your notes.
4. Open the forum. Read the last ten questions. How many have an answer, and after how many days?
5. Find two countries that use it, and write to one person there.
6. Look for the page about security: how do you report a weakness?
7. Write three sentences for your team: what it is, who takes care of it, what worries you.
::

::example "It is free"
A programme chooses a tool because "it is free". The first year costs: a server and domain 2,400 US dollars, a part-time administrator 6,000, training for 80 people 9,600, telephones 11,200, internet 4,300, a consultant 7,500. Together 41,000. The licence costs 0. In the budget for the second year stands: 0. The tool is not wrong. The sentence was wrong. The new sentence is: "The licence is free, and the operation costs 41,000 in the first year and about 19,000 in each following year."
::

::exercise Which question do you ask?
A partner says: "We use an open-source system, so there is no dependence on a company." The system was changed by one developer in Tamba. The changes are on his laptop. He has a contract until March. What do you see, and what do you ask for?
::answer
The licence is open, but the dependence on one person is larger than on a company. Ask for: (1) the changed source code in a repository of the ministry, this week; (2) a list of the changes with their reason, and which of them can be given back to the project, so that updates stay possible; (3) an installation by a second person from the documents only; (4) a decision about what happens in April. A copy with many own changes is called a fork. It is a promise to repair everything alone.
::

::check
? What does an open-source licence give you?
* The right to use, change and share the program under conditions
- A telephone number for support
- A server without costs
> Rights, not services.

? A tool has the licence AGPL 3.0. You change it, and other organisations use your version over the internet. What can they ask for?
* The source code of your changed version
- Your password
- Money
> This is the special rule of this licence.

? A tool is open source. Is it automatically a global good?
* No, it also needs use in several countries, a community and care
- Yes
- Only if it is new
> The community makes the difference.
::

::summary
- Open source describes rights. Global good describes use, community and care.
- The licence is free. The operation is not.
- Look at activity, answers in the forum, and two real users.
- A fork is a promise to repair everything alone.
::

::read global-goods, dpg, digital-principles, openimis, cht, openlmis, ihris, opencrvs

@lesson Choose and test a tool | 55 | Other relevant open-source health information systems
obj:
- Write the task and the criteria before you look at tools
- Run a test of two weeks with real users
- Decide, and plan the end

### The order
Most wrong tools were chosen in this order: a presentation, a friendly person, a contract, and then the question "What do we need it for?". Turn it around:

1. **Task** in one sentence with a number: "12 people visit 140 water points in two days, and the district sees the results the same evening."
2. **Must** and **can**. A must is something without which the task fails. At most seven.
3. **What we have**: does a tool that already runs do it well enough? This is the cheapest answer.
4. **At most three candidates**.
5. **A test** with real users, real places and invented data.
6. **Decision** with reasons, cost for three years, and the plan for the end.

### Criteria that are often forgotten
| Criterion | Test question |
|---|---|
| Without network | What happens on day three without a connection? |
| Language | Can a user change the language on the screen? |
| Export | Can I get all data in an open format, without help? |
| Where the data are | In which country is the server, and does our law allow it? |
| People | Who can repair it next year, and what do they earn? |
| End | How do we stop, and what stays? |

### A scorecard, but with stops
Give 0 to 3 points for each criterion, and a weight. But first look at the musts. A candidate that fails one must is out, also with the most beautiful points. Otherwise a nice map can win against a missing backup.

::diagram flow | From the task to the decision
Task in one sentence with a number > Does an existing system do it?
Does an existing system do it? > Use it: yes
Does an existing system do it? > At most seven musts: no
At most seven musts > At most three candidates
At most three candidates > Two weeks of test with real users
Two weeks of test with real users > Decision with cost and end
* Use it: The best new system is often no new system.
* Two weeks of test with real users: Users decide about use. Experts decide about safety.
::

::steps Test a tool in two weeks
1. Day 1: write the task, the musts and three test cases with invented data on one page.
2. Days 2 and 3: install or open the tool. Count the hours, and write down each problem.
3. Day 4: configure the smallest useful version. Stop after one day.
4. Days 5 to 9: five real users work with it in a real place. You watch and do not help for the first ten minutes.
5. Day 10: switch off the network for four hours. What is lost?
6. Day 11: export all data, and open them with another program.
7. Day 12: delete the server, and restore it from the backup.
8. Days 13 and 14: write one page: works, does not work, cost for three years, recommendation.
::

::example Two candidates for water points
The team of Kora compares two tools for a form. Both do the task. Tool A has a better map. Tool B stores the data on a server in the country, and the law requires this for data with positions of households. The water points are public places, but the form also asks for the name of the caretaker. The team removes the name, because nobody needs it. Now both tools are allowed. They choose tool A, because three people already know it. The most useful result of the test was not the choice. It was the removed question.
::

::exercise A decision with a stop
Three candidates for reminders by text message have these points out of 60: A 51, B 47, C 38. Candidate A cannot export the list of people who said "stop". Candidate B needs a contract with a telephone company, which takes six weeks. Candidate C is already used by the immunisation programme. The start is in ten weeks. What do you recommend?
::answer
A is out, because the wish "stop" is a must: without this list you will write to people who do not want it. This is a question of respect and in many countries of law. Between B and C, first ask whether C can do the task with an existing contract. If C fulfils all musts, it is the better choice despite its 38 points, because contract, people and experience exist. If it fails a must, choose B: six weeks fit into ten, but only if the contract begins today. Write the reasons down, and publish them for the three candidates.
::

::lab adv-choose-good

::check
? What do you write first?
* The task in one sentence with a number
- The name of the best tool
- The budget line
> The tool answers a question. Without a question, every answer looks good.

? A candidate has the most points but fails one must. What happens?
* It is out
- It wins
- It gets an extra point
> Musts are not balanced by points.

? Why do you restore the test server from a backup?
* Because only a restored backup is a proven backup
- To use the time
- Because the users want it
> You also learn who is able to do it.
::

::summary
- Task, musts, existing systems, three candidates, test, decision: in this order.
- Musts are stops. Points only compare the rest.
- Test the network, the export and the restore, not only the beautiful screens.
- Plan the end at the beginning.
::

::read who-diig, digital-principles, global-goods

@quiz
? Which statement about "global good" is correct?
* It is used in several countries, has a community, and can be adapted
- It is every program without a price
- It is a program of one ministry only
- It is a brand of telephones
> Use, community and care.

? A tool is open source. Which cost does the licence remove?
* The price for the right to use it
- The server
- The training
- The administrator
> All other costs remain.

? Where do you see that a project is alive?
* Recent changes by several people, and answers in the forum
- A colourful logo
- A long name
- An old conference paper
> Look at what people did last month.

? Put the need and the tool together.
Survey tomorrow with 12 telephones == ODK or KoboToolbox
Reminders by text message == RapidPro
Samples of a reference laboratory == OpenELIS Global
List of health workers == iHRIS
> The task decides.

? In a scorecard, tool X has 55 of 60 points, but it cannot export data. Export is a must. What do you do?
* Remove tool X from the list
- Choose tool X
- Give the must a small weight
- Ask for a better logo
> A must is a stop.

? A copy of an open-source program with own changes is easy to update for ever.
= false
> With each own change, updates become harder. Give good changes back to the project.

@module Collect and communicate
Forms that check themselves, and messages that people want to receive.

@lesson ODK and XLSForm | 60 | Open Data Kit
obj:
- Name the parts of ODK and what each one does
- Read and write the logic of an XLSForm
- Publish a form with a draft, a version and a review

### The parts
ODK is a family of tools around forms:

- **XLSForm**: a form as a spreadsheet. A standard that several tools understand.
- **ODK Central**: the server. It keeps projects, forms, users and submissions.
- **ODK Collect**: the Android app. It works without a network and sends later.
- **Web forms**: the same form in a browser.

Central is free for your own server with Docker Compose, and it needs a domain name, because it does not work with only an IP address. The makers also offer it as a paid cloud service.

### A form is a table
The sheet `survey` has one row for each question. Three columns are necessary: `type`, `name`, `label`. The sheet `choices` holds the answers of the lists. The sheet `settings` holds the title, the identifier and the version.

| type | name | label | required |
|---|---|---|---|
| select_one village | village | In which village is the water point? | yes |
| integer | households | How many households use it? | yes |
| decimal | chlorine | Free chlorine in mg per litre | yes |
| select_multiple problem | problems | What do you see within 10 metres? | yes |

### Logic in four columns
| Column | Question that it answers | Example |
|---|---|---|
| `relevant` | Is this question shown? | `${treated} = 'yes'` |
| `constraint` | Is this answer possible? | `. >= 1 and . <= 500` |
| `calculation` | What does the form work out? | `if(${chlorine} < 0.2, 'yes', 'no')` |
| `choice_filter` | Which answers of the list are shown? | `district = ${district}` |

`${name}` is the answer of another question. The dot `.` is the answer of this question. For a question with several answers use `selected(${problems}, 'waste')`, and never `=`.

A constraint is only checked when there is an answer. An empty answer passes. If it must not be empty, also write `yes` into `required`.

### Lists that grow: Entities
A visit to a water point is not the end. Next week somebody comes back. **Entities** solve this: a first form creates an entry in a list, for example `water_points`, and a second form chooses from the list and updates it. In the spreadsheet you add a sheet `entities` with the name of the list and a label, and a column `save_to` for the properties. Two limits are important for the plan: all properties are stored as text, and when one entry of a list changes, the telephones download the complete list again.

### Users and rights
People with an account on the website can have the roles Administrator, Project Manager, Project Viewer or Data Collector. Telephones usually use an **App User**: a QR code without a password, for one project. If a telephone is lost, you remove this one App User.

::diagram flow | The life of an ODK form
Spreadsheet > Draft on Central
Draft on Central > Test with five cases
Test with five cases > Spreadsheet: problem found
Test with five cases > Published version
Published version > Collect on 12 telephones
Collect on 12 telephones > Submissions
Submissions > Review by the office
Review by the office > Export or OData: approved
* Draft on Central: Test submissions stay separate from the real data.
* Published version: Each change needs a new version.
* Review by the office: Approved, has issues, or rejected.
::

::video y-form

::steps Bring a form to twelve telephones
1. Write the question sheet on paper with the people who will use the answers. Remove each question without a user.
2. Fill the sheets `survey`, `choices` and `settings`. Use short names without spaces, for example `households`.
3. Convert the file and correct the errors. The message names the row.
4. Upload it to Central as a draft, and test it on one telephone with five cases: normal, smallest, largest, empty, and wrong on purpose.
5. Ask a person who has never seen it. Watch where the finger stops.
6. Publish. From now on, each change gets a new version number.
7. Create one App User for each telephone, and scan the QR code.
8. On the first evening, read all submissions, and write to the team what you changed.
::

::example The word "none"
In the first draft, the question "What do you see within 10 metres?" had the answers cracks, animals, waste and nothing. On the test day, a tired visitor chose *nothing* **and** *waste*. The office cannot know which one is true. The new constraint is `not(selected(., 'none') and count-selected(.) > 1)` with the message: "Nothing cannot be combined with a problem." It took ten minutes to write. Without it, somebody would have called 23 people on the telephone.
::

::exercise Read the logic
A group has the condition `${low_chlorine} = 'yes' or not(selected(${problems}, 'none'))`. When is the group shown? A visitor reports chlorine 0.4, treated, and problems "none". A second one reports not treated and "none". A third one reports 0.5 and "animals".
::answer
The group is shown if the chlorine is low **or** if at least one problem was seen. First visitor: the chlorine is not low, and "none" was chosen, so `not(...)` is false. The group is hidden, and there is nothing to do. Second visitor: not treated, so `low_chlorine` is yes. The group is shown. Third visitor: the chlorine is good, but "none" was not chosen. The group is shown because of the animals.
::

::lab adv-xlsform

::check
? What does the dot mean in `. <= 500`?
* The answer of this question
- The end of the sentence
- The previous question
> `${name}` is another question, and the dot is this one.

? You change a published form. What must be new?
* The version
- The project
- All telephones
> The form identifier stays, the version changes.

? A telephone was stolen. What do you do in Central?
* Remove the App User of this telephone
- Delete the project
- Wait for one week
> One App User for each telephone makes this easy.
::

::summary
- A form is a spreadsheet with questions, lists and settings.
- `relevant`, `constraint`, `calculation` and `choice_filter` carry the logic.
- Draft, test, publish: each change is a new version.
- Entities carry information from one visit to the next one.
::

::read odk, xlsform

@lesson KoboToolbox | 50 | KoboToolbox
obj:
- Explain what KoboToolbox shares with ODK and what is different
- Set rights for a project
- Change a running form without damage to the data

### The same standard, another house
KoboToolbox is run by the non-profit organisation Kobo, and many humanitarian teams use it. It understands XLSForm, so the form of the last lesson works here too. In addition, it has a **form builder** in the browser for people who do not like spreadsheets, a library for questions, reports, a map and tools for text and audio answers.

| | ODK Central | KoboToolbox |
|---|---|---|
| Make a form | Spreadsheet | Form builder or spreadsheet |
| App | ODK Collect | KoboCollect, or web forms |
| Typical start | Own server or paid cloud | Public server with a free plan for non-profit work |
| Lists between visits | Entities | Connected projects with dynamic data attachments |
| Good for | Long projects with an own server | Quick surveys and small teams |

Both are good tools. The question is who runs the server, and where the data may be.

### Where are the data?
There are two public servers: the global one in the United States, and the one of the European Union in Ireland and Germany. Projects cannot be shared between them. Large organisations can have a private server. Ask your data protection officer **before** the first submission, because later you must move everything.

### Limits of the free plan
The Community Plan has limits for submissions per month and for the storage of files, at the time of writing 1 GB. If a limit is reached, new submissions are not accepted until the next cycle or an upgrade. The telephones keep the forms. If the storage stays over the limit for more than 90 days, the oldest photos and files are deleted, but not the answers. So calculate: 3,000 visits with one photo of 0.3 MB are 900 MB. Two photos do not fit.

### Rights
In **Settings > Sharing** you give rights to each user: view the form, edit the form, view, add, edit, validate or delete submissions, or manage the project. You can also limit rights to rows, for example "only the submissions of these users" or "only where district = Lako". This is the difference between "everybody sees everything" and a professional project.

::diagram tree | Rights in one project
Project "Water points"
  Manager: manage project
  Data officer
    View and validate submissions
    Edit submissions
  Supervisor Lako: view, only district = Lako
  Visitors: add submissions, view own ones
::

::steps Prepare a project in KoboToolbox
1. Choose the server with your data protection officer.
2. Create a project, and upload the XLSForm, or build the form in the browser.
3. Look at the preview. Test the constraints with wrong answers.
4. Choose **Deploy**. Only now the form can receive data.
5. In **Sharing**, add people with the smallest right that is enough. Keep the setting that visitors must sign in.
6. Send three test submissions from KoboCollect, and three from the web form. Look at the table, and then delete them.
7. During the work, use the validation status: approved, not approved, on hold.
8. At the end, export the data, store the file in the archive, and archive the project.
::

::example A small word in a running form
On day three, a manager changes the name of the question from `households` to `hh_number`, because it looks better. He does not know that the name is the column. After the new deployment, the table has two columns: one with 61 numbers, and one with the numbers since then. The map shows only half of the water points. It takes one evening to repair the export. The rule of the team now is: labels may be changed at any time, names never.
::

::exercise Which change is safe?
A form runs for one week with 400 submissions. Judge these changes: (a) correct a spelling error in a label, (b) change the name of a question, (c) add a new required question, (d) remove an answer from a list, (e) turn 1 = yes and 0 = no around.
::answer
(a) is safe. The old data also show the new label. (b) is not safe: it makes a new column. (c) is possible, but the old submissions have no answer, and whoever edits one of them must fill it in. Write down the date of the change. (d) is risky: old submissions keep the value, but its label can be missing. Better hide it with a filter. (e) is forbidden: the same number would mean two different things, and nobody can repair this later. In all cases: test, deploy again, tell the team to update the form, and write one line into the log.
::

::lab adv-odk-local

::check
? What does "deploy" mean?
* The form is active and can receive submissions
- The data are deleted
- The project is closed
> After each change, you deploy again.

? Which part of a question must never change during a running survey?
* Its name
- Its label
- Its hint
> The name is the column of the data.

? The monthly limit of submissions is reached. What happens with forms on the telephones?
* They stay on the telephone and can be sent later
- They are deleted
- They go to another project
> Nobody should delete the app in this moment.
::

::summary
- KoboToolbox uses the same form standard, with a form builder and a public server.
- Clarify the place of the data and the limits before the start.
- Give the smallest right that is enough, also for rows.
- Labels may change. Names, types and meanings may not.
::

::read kobo, xlsform

@lesson RapidPro: conversations by text message | 55 | RapidPro
obj:
- Explain flows, triggers, contacts, groups and campaigns
- Plan a message service with consent and a way out
- Calculate cost, and read results

### What it does
RapidPro is a platform for conversations over text messages, WhatsApp, voice and other channels. You draw a conversation as a **flow**: a message, a question, an answer, a decision, the next message. No program code is necessary. It was made by UNICEF and the company Nyaruka. The software is open source under AGPL 3.0. Nyaruka offers a hosted version with the name TextIt.

| Word | Meaning |
|---|---|
| Channel | The connection to a telephone company or a service such as WhatsApp |
| Contact | A person with a number, a name and fields, for example `due_date` |
| Group | A list of contacts, by hand or by a rule |
| Flow | The conversation |
| Trigger | What starts a flow: a keyword, a time, a missed call, any other message |
| Campaign | Messages relative to a date, for example 3 days before `next_visit` |
| Ticket | A person takes over the conversation |

### Respect comes first
A text message arrives in the pocket of a person, often on a telephone that the family shares. Therefore:

- **Consent**: the person says yes, knows who writes, how often and for how long.
- **A way out**: the word STOP works at any time, in all languages of the service, and it is confirmed once.
- **No secrets**: no diagnosis, no name of a programme that reveals one. "Please come to the health centre on Tuesday" is enough.
- **Time**: not at night, not during prayer times.
- **A person**: if somebody writes "I am bleeding", no machine may answer "Thank you for your message". A keyword list sends an urgent instruction, and a person is informed. The service must say from the beginning that it is not an emergency number.

### Money
Messages cost money, and you pay for each part of 160 characters. With letters outside the simple alphabet, a part has only 70 characters. A service for 8,000 women with 14 messages each is 112,000 messages. At 0.02 US dollars this is 2,240. If the text has 180 characters instead of 150, it is 4,480. A shorter sentence is worth 2,240 dollars.

::diagram flow | A reminder that listens
Health worker registers with consent > Welcome message
Welcome message > STOP received?
STOP received? > Remove from all campaigns: yes
STOP received? > Reminder 3 days before the visit: no
Reminder 3 days before the visit > Answer 1 = I come, 2 = I need help
Answer 1 = I come, 2 = I need help > Thank you: 1
Answer 1 = I come, 2 = I need help > Ticket for a person: 2
* Ticket for a person: Somebody must have time to read it. Plan the working hours.
* Remove from all campaigns: One confirmation, then silence.
::

::steps Plan a message service
1. Write the aim with a number: "The percentage of children who come for the second visit rises from 61 to 75."
2. Ask 20 people whether they want messages, in which language, at what time, and who else reads their telephone.
3. Write all messages on one page. At most 150 characters. Read them aloud to three mothers.
4. Draw the flow with all wrong answers: empty, a photo, "yes please", an angry word.
5. Write the consent text and the STOP text. Test both first.
6. Name the people who answer tickets, with hours and a deputy.
7. Calculate the cost for one year, and sign the contract for the short number. It can take weeks.
8. Start with 50 people for four weeks. Compare the number from step 1, and then decide.
::

::example 3 a.m.
A campaign was set to "8 hours after midnight", and the server was in another time zone. On the first night, 1,900 people received a friendly message about vaccination at 3 o'clock in the morning. 212 people wrote STOP. The team apologised with one message at 10 o'clock, and it corrected the time zone of the workspace. Since then, a new campaign first goes to a group with the name "team", for two days. The team also sleeps better.
::

::exercise Improve the message
"Dear Madam! This is to kindly remind you that your HIV treatment follow-up appointment at the ART clinic of Kora District Hospital is scheduled for Tuesday the 14th at 09:00 hours. Please do not forget to bring your card. Thank you very much for your cooperation!" What is wrong, and what do you write?
::answer
It reveals a diagnosis to everybody who can see the telephone. This can destroy a life. It also has more than 250 characters, so each message is paid twice, and it offers no answer. Better: "Hello from Kora Hospital. Your visit is on Tue 14 at 9:00. Please bring your card. Reply 1 = I come, 2 = other day. STOP = no more messages." This has fewer than 150 characters. The person knows which visit it is. Nobody else needs to know. Before sending, check that the hospital may write at all: with a consent that says how private messages are handled.
::

::lab adv-rapidpro-flow

::check
? What is a campaign in RapidPro?
* Messages at a time relative to a date of the contact
- An election
- A list of telephones
> For example 3 days before the next visit.

? Which information must never be in a text message?
* A diagnosis, or a word that reveals it
- The day of the visit
- The name of the hospital
> Telephones are shared.

? A text has 170 simple characters. How many parts do you pay?
* 2
- 1
- 170
> One part has 160 characters.
::

::summary
- Flows are conversations. Triggers start them, campaigns follow a date.
- Consent, STOP, no secrets, good hours, and a real person behind the machine.
- Count the characters, because each part costs money.
- Test wrong answers more than right ones.
::

::read rapidpro

@quiz
? In an XLSForm, which column decides whether a question is shown?
* relevant
- constraint
- required
- label
> A constraint checks the answer. `relevant` checks whether the question is asked.

? The question `age` may accept 0 to 120. Which constraint is correct?
* . >= 0 and . <= 120
- ${age} = 0 to 120
- 0 < 120
- age between 0 - 120
> The dot is the answer of this question.

? A question with several answers is called `problems`. How do you test whether waste was chosen?
* selected(${problems}, 'waste')
- ${problems} = 'waste'
- problems == waste
- waste in problems
> With `=`, the test fails when two answers were chosen.

? Which of these changes is safe in a running form?
* A better text in a label
- A new name for a question
- A new meaning for the value 1
- A new type for the same question
> Labels are for people. Names, types and values are the data.

? Which rules belong to a message service for patients? Choose three.
* The person has agreed
* STOP works at any time
* The text contains no diagnosis
- Messages are sent at night, because the network is free
- Everybody in the village receives a copy
> Respect is part of the design.

? A project has reached its storage limit in the free plan of KoboToolbox. The answers of the survey are deleted at once.
= false
> New submissions are not accepted. After more than 90 days over the limit, the oldest files are deleted, but not the answers.

@module Laboratory, codes and exchange
Three tools behind the scenes: they are rarely seen, and always missed when they stop.

@lesson OpenELIS Global | 50 | OpenELIS
obj:
- Follow a sample from the order to the validated report
- Explain the role of quality events
- Connect the laboratory with a record system

### Why an own system for the laboratory?
A record system can store a result. A **laboratory information system** controls the way to it: which tube belongs to which person, who worked on it, with which device, was the control good, who confirmed the result, and how long did it take. This is necessary for accreditation, and for the trust of the doctor.

OpenELIS Global is open source under MPL 2.0. It is used from small hospital laboratories to national reference laboratories. It is installed with Docker Compose.

### The way of a sample
| Step | In OpenELIS Global | Who |
|---|---|---|
| Order | **Order**: patient, samples, tests, a laboratory number and a barcode label | Reception |
| Electronic order | **Incoming Orders**: the order of a record system is found and accepted | Reception |
| Work | **Workplan**: by test, panel, unit or priority | Technician |
| Result | **Results**: by unit, patient, order number or date, by hand or from an analyser | Technician |
| Validation | **Validation**: accept or reject | Second person, for example a biologist |
| Report | **Reports**: only accepted results are on the report of the patient | Laboratory |

A rejected result goes back to the unit for a new test. The person who enters a result should not be the person who validates it.

### When something is wrong
A tube without a name, too little blood, a control outside its limits: this is a **non-conforming event**. OpenELIS has a module for it with four steps: report, plan the correction, follow it, close. The aim is not to punish. Ten reports about unlabelled tubes from the same ward in one month are a wonderful gift: now you know where a one-hour training helps.

### Connections
Analysers send results over a bridge, and results are stored after a check. Orders and results can be exchanged with a record system by FHIR. Both sides need the **same test codes**, usually LOINC, and the same patient identifier. You can run OpenELIS without the FHIR server and the bridge if you have no such connections. Fewer parts are easier to maintain.

::diagram sequence | Order and result between ward and laboratory
actors: Ward record | Exchange | OpenELIS | Technician | Biologist
Ward record > Exchange: Order with patient and LOINC code
Exchange > OpenELIS: Incoming order
Technician > OpenELIS: Sample received, label printed
Technician > OpenELIS: Result entered
Biologist > OpenELIS: Result validated
OpenELIS > Exchange: Report with result
Exchange > Ward record: Result at the patient
::

::steps Follow one sample
1. Search the patient first. Create a new one only after two different searches.
2. Enter the order, choose the sample type and the tests, and print the labels.
3. Compare the label with the tube and the person **before** you put it on the tube.
4. Open the workplan of your unit, and do the control of the day.
5. Enter the result with its unit. Look at the normal range on the screen.
6. If the result is critical by the rules of your laboratory, call the ward now, and write down who answered and when.
7. A second person opens **Validation**, and accepts or rejects with a note.
8. The report goes to the ward. Look at the time between the order and the report once a week.
::

::example Two tubes, one name
At 10:15, two tubes arrive with the same name, Awa Diallo, and different handwriting. The clerk is sure that they belong together. The technician is not. She reports a non-conforming event and calls the ward: there are two women with this name, one of them is waiting for blood. The ward takes both samples again. It costs 25 minutes. In the monthly meeting, nobody asks "Who was it?". The question is "Why can two tubes arrive without a birth date?". Since the next Monday, the label has a second identifier.
::

::exercise Where are the four hours?
The average time from the order to the report is 5 hours 40 minutes. The parts are: order to arrival of the sample 2 h 10, arrival to work plan 25 min, analysis 45 min, result to validation 1 h 55, validation to report 25 min. The manager wants to buy a second analyser. What do you say?
::answer
The analysis takes 45 of 340 minutes, so a second analyser saves almost nothing. The largest parts are the transport, 130 minutes, and the waiting for validation, 115 minutes. Together this is 72% of the time. Ideas without a large investment: fixed times when a messenger collects the samples, for example each hour; a list of open validations on a screen; a second person who may validate normal results; a rule for urgent samples. Measure again after four weeks. Then you can still buy a device, but with a reason.
::

::check
? Which results are on the report of the patient?
* Accepted results after validation
- All entered results
- Results of the last year only
> The validation is the last safety step.

? What is a non-conforming event?
* A step that did not follow the rule, for example an unlabelled tube
- A holiday
- A new test
> It is reported to improve the work.

? What do both sides need for an electronic order?
* The same codes for tests, and the same patient identifier
- The same screen colours
- The same brand of computer
> Codes and identity are the heart of the exchange.
::

::summary
- A laboratory system controls the way of the sample, not only the result.
- Enter and validate: two people.
- Non-conforming events show where help is needed.
- For a connection you need the same codes and the same identifier.
::

::read openelis, loinc

@lesson OpenConceptLab: one meaning for all | 50 | OpenConceptLab
obj:
- Explain source, concept, mapping, collection and version
- Prepare a national code list for several systems
- Read a mapping, and find typical errors

### The problem
In the record, malaria is `116128`. In the laboratory, the smear is `MAL-01`. In the national report, there is a cell with the name "Malaria confirmed". Three systems and three words. As long as the translation sits in the head of one person, each new system begins at zero.

**OpenConceptLab** (OCL) is a service for terminology. Teams manage code lists there, connect them, publish versions, and other systems download them.

### Five words
| Word | Meaning | In FHIR |
|---|---|---|
| Source | A list in which concepts and mappings are written and maintained | CodeSystem, ConceptMap |
| Concept | One meaning, with names in several languages | A code in a CodeSystem |
| Mapping | A directed relation from one concept to another | Part of a ConceptMap |
| Collection | A selection from one or more sources, for example "tests of a health centre" | ValueSet |
| Version | A frozen state with a name, for example `v2026-12` | Version |

The working state of a source is called **HEAD**. It changes every day. Systems should use a **released version**, otherwise yesterday's report has a different meaning today.

### Mappings have a direction and a type
`SAME-AS` is the strongest statement: both concepts mean exactly the same. `NARROWER-THAN` says that the first one is more specific. (These are the names in the OpenMRS world. Other lists use other names for the same idea.) A mapping goes **from** your concept **to** the other one. If you turn it around, the statement is wrong.

If your concept is "malaria, confirmed by a smear" and the other one is "malaria", they are not the same. If you write SAME-AS, a clinical diagnosis without a test counts as a confirmed case from this day on. The table looks perfect, and the number is wrong.

### Where does it run?
There is an online service. Reading and publishing public lists is free, and private lists need a paid plan. You can also run it on your own servers, because the code is open source under MPL 2.0. Programs use an interface with a personal token, and there is a FHIR service, which is marked as beta at the time of writing.

::diagram flow | From three words to one list
List of the ministry > Source with concepts and names
Source with concepts and names > Mappings to LOINC and ICD
Mappings to LOINC and ICD > Review by two people
Review by two people > Released version
Released version > Collection for the health centre
Collection for the health centre > Record, laboratory and DHIS2
* Review by two people: One person knows the disease, the other one knows the code system.
* Released version: Systems never use the daily working state.
::

::steps Build a small national list
1. Choose one area, for example 30 laboratory tests of a health centre.
2. Collect the names that are used today, in all systems and on paper.
3. Write one row for each **meaning**: code, name in each official language, data type, unit.
4. Look for the international code. If you are not sure, leave it empty, and ask.
5. Write the type of the mapping: same, narrower or broader. Say it aloud as a sentence.
6. Two people check each row. They sign with their names.
7. Release a version, and tell all systems which version they must use from which day.
8. Collect wishes for changes, and release again after three months. Never change a code silently.
::

::example The haemoglobin with two units
A laboratory reports haemoglobin in g/dL, for example 11.2. A new analyser sends g/L, for example 112. Both arrive with the same LOINC code, because the code describes what is measured, and not the unit in your country. For three days, the record shows a patient with "112 g/dL". The doctor laughs. For a machine that sends alarms, it is not funny. The team adds the unit to the national list, and the exchange converts or refuses results with another unit. A code without a unit is only half of a number.
::

::exercise Same, narrower or broader?
Say the relation from the local concept to the other one: (a) "Weight of the baby at birth" to "Body weight", (b) "Malaria test positive or treated without a test" to "Confirmed malaria", (c) "Haemoglobin in blood, g/dL" to LOINC 718-7 "Hemoglobin [Mass/volume] in Blood".
::answer
(a) is narrower: each birth weight is a body weight, but not the other way round. (b) is broader: it contains confirmed cases, but also others. Do not use it for the indicator "confirmed". (c) is the same: the code means the mass per volume in blood, and g/dL is such a unit. Write the unit additionally into your list. The best test is always to read the sentence aloud in both directions. If one direction sounds wrong, it is not "same as".
::

::lab adv-ocl-map

::check
? What is a collection in OCL?
* A selection of concepts from one or more sources
- A group of users
- A backup
> In FHIR, it corresponds to a ValueSet.

? Which version should a running system use?
* A released version
- HEAD, because it is the newest
- No version
> HEAD can change at any minute.

? When may you write SAME-AS?
* When both concepts mean exactly the same, in both directions
- When the words are similar
- When you have little time
> A wrong mapping is a wrong number.
::

::summary
- A source holds concepts and mappings, and a collection selects from them.
- Mappings have a direction and a type.
- Released versions protect the meaning of old data.
- Two people check each row, and the unit belongs to the list.
::

::read ocl, loinc, icd11

@lesson OpenHIM: operate the exchange | 50 | OpenHIM
obj:
- Explain clients, channels, transactions and mediators
- Find and repeat failed messages safely
- Set up alerts and access for a small team

### The door with a book
In ADH 610 you designed a channel. This lesson is about the days after that. **OpenHIM** is the door between systems. Each system knocks, shows who it is, and is led to the right place. And the door writes a book: who came, when, with what, and what the answer was.

| Word | Meaning |
|---|---|
| Client | A system that may send, with its own identifier, secret and roles |
| Channel | A rule: which path leads to which system, and who may use it |
| Transaction | One message with question, answer, time and status |
| Mediator | A small program that translates or combines messages |
| Console | The website for the administrator |

### Read the status
| Status | Meaning | What to do |
|---|---|---|
| Successful | The target answered with success | Nothing |
| Completed | The target answered, but not with success, for example 404 or 400 | Read the answer. Usually the content is wrong |
| Completed with error(s) | The main route worked, but another one had a problem | Look at the other route |
| Failed | No useful answer: target not reachable, or an error on its side | Look at the target, then repeat |
| Processing, Pending Async | Still on the way | Wait, then look again |

"Completed" does not mean "good". This word has confused many teams. A nice dashboard with 98% completed can hide 1,200 rejected messages.

### Repeat, but think first
You can run transactions again, one by one or as a group. Two questions come first. **Is the reason gone?** Otherwise you only produce the same errors faster. **Is a repetition safe?** If the target creates a new record for each message, a second run makes duplicates. Messages with a fixed identifier, for example a `PUT` with an ID, are safe. This property is called idempotent.

### The book contains patients
OpenHIM can store the body of each message, and this is medical data. Decide for each channel whether the body is stored, and for how many days. Give access to the log only to people who need it. A log that is kept for ever is a second register of patients without an owner.

::diagram flow | The morning round
Open the console each morning > Failed since yesterday?
Failed since yesterday? > Write "no failures": no
Failed since yesterday? > Which channel, which time?: yes
Which channel, which time? > Target reachable?
Target reachable? > Call the owner of the target: no
Target reachable? > Read one message completely: yes
Read one message completely > Reason gone and repetition safe?
Reason gone and repetition safe? > Repeat 5, check, then the rest: yes
* Repeat 5, check, then the rest: Look into the target system, not only at the green colour.
::

::steps Repeat 312 failed messages
1. Look at the time of the first and the last failure. Often this shows the reason: a restart, a network break, an expired certificate.
2. Confirm that the target works: send one test message.
3. Open two of the failed transactions, and read question and error.
4. Ask the owner of the target: is a repetition safe? How are duplicates found?
5. Repeat five messages. Look into the target system: is each one there exactly once?
6. Repeat the rest in groups, not all at once, so that the target can breathe.
7. Compare the numbers: 312 failed, 312 repeated, 312 found in the target.
8. Write into the book: time, reason, number, and what prevents it next time.
::

::example 98% completed
The weekly report says: "14,200 transactions, 98% completed." The new administrator filters by the code of the answer: 1,214 have the code 400. All come from one hospital. The birth date has the form 05/11/1988, and the national registry only accepts 1988-11-05. For six weeks, these patients were missing. Now the report has four numbers: successful, rejected by the target, failed, and the oldest open problem in days. It is less beautiful, and it is read.
::

::exercise A quiet channel
The channel for laboratory results has no failures for three days. The administrator is proud. Normally, it has about 220 transactions per day. In the last three days it had 0. What happened, and which alert do you need?
::answer
No failures and no messages means that nobody knocks at the door. Perhaps the laboratory system stopped, its password expired, or somebody changed the address. The door cannot report a visitor who does not come. You need an alert for silence: "fewer than 50 messages between 08:00 and 14:00 on a working day". The alerts of OpenHIM 8 react to a status, or to the end of the automatic repetitions, but not to silence. A small script or your monitoring can ask for the number each hour and send a message. Call the laboratory now, and check whether results are waiting there. Then ask whether doctors decided without results during these days.
::

::check
? What does "Completed" mean in OpenHIM?
* The target answered, but not necessarily with success
- Everything is good
- The message was deleted
> Read the code of the answer.

? What do you check before you repeat failed messages?
* The reason is gone, and a repetition does not create duplicates
- The colour of the button
- The day of the week
> Then repeat five, look into the target, and continue.

? A channel has no errors and no messages for three days. What is this?
* A warning sign
- A perfect week
- A holiday of the server
> Silence needs an alert too.
::

::summary
- Clients knock, channels lead, transactions are the book.
- "Completed" is not "successful". Read the code of the answer.
- Repeat only when the reason is gone and the repetition is safe.
- Watch for silence, and limit how long bodies are stored.
::

::read openhim, ohie-arch

@quiz
? Who should validate a laboratory result?
* A second qualified person, not the one who entered it
- The patient
- The person who entered it, one second later
- Nobody
> Two people see more than one.

? Put the step and the menu of OpenELIS Global together.
A record system sends an order == Incoming Orders
A technician plans the day == Workplan
A biologist accepts results == Validation
A tube has no name == Non-conforming event
> Each step has its place.

? Which statement about a mapping is correct?
* It has a direction and a type
- It works in both directions automatically
- It is only a similar word
- It needs no review
> From your concept to the other one.

? In OCL, HEAD is the best choice for a system in operation, because it is always new.
= false
> A released version stays stable. HEAD can change every minute.

? 1,214 transactions have the status "Completed" and the code 400. What does it mean?
* The target refused them, usually because of the content
- They were successful
- The network was broken
- They are still on the way
> 400 is a refusal by the target.

? Why is a `PUT` with a fixed identifier safe to repeat?
* The second run writes the same record again, and no duplicate appears
- It is faster
- It is never stored
- It has no body
> This is called idempotent.

@module Building blocks with FHIR
For developers, and for people who write rules: how WHO guidance becomes an app that works without a network.

@lesson Open Health Stack and the Android FHIR SDK | 60 | Open Health Stack, Android FHIR SDK
obj:
- Name the parts of Open Health Stack
- Explain how an offline app stores and synchronises FHIR data
- Build a FHIR questionnaire with a condition

### Building blocks, not a product
OpenSRP and CommCare are finished tools. Sometimes a team must build its own app. In the past, each team wrote the same difficult parts again: storage without a network, synchronisation, forms, search. **Open Health Stack** is a collection of open-source blocks for these parts:

| Block | What it does |
|---|---|
| Android FHIR SDK | Libraries for an Android app in Kotlin |
| FHIR Info Gateway | A guard in front of a FHIR server: who may read what |
| FHIR Data Pipes | Turns FHIR data into tables for analysis |
| Design guidelines | Tested ideas for screens of health workers |

### The four libraries of the SDK
| Library | Task |
|---|---|
| FHIR Engine | Stores, searches and synchronises FHIR resources on the telephone |
| Structured Data Capture | Shows a FHIR Questionnaire as a form, checks it, and creates a QuestionnaireResponse |
| Workflow | Works with decision support, for example a care plan or an indicator |
| Knowledge Manager | Manages the rules and definitions on the telephone |

The project says clearly that it is **not a medical device**. Your team is responsible for the safety of the app, for tests, and for the approval in your country.

### How it works without a network
The app stores everything first in a database on the telephone, which can be encrypted. A background job sends and receives when there is a connection, once or at regular times. For this, the server must allow a `PUT` to an address that does not exist yet, because the telephone creates the identifiers. What a person may see is **not** decided on the telephone. The server or the gateway decides it.

### A form is data
A form is not written in Kotlin. It is a `Questionnaire` in JSON. So a health expert can improve a question without a new version of the app.

```json
{
  "resourceType": "Questionnaire",
  "status": "draft",
  "title": "Cough check (training)",
  "item": [
    { "linkId": "cough", "text": "Does the child have a cough?", "type": "boolean", "required": true },
    { "linkId": "days", "text": "For how many days?", "type": "integer",
      "enableWhen": [ { "question": "cough", "operator": "=", "answerBoolean": true } ] }
  ]
}
```

`enableWhen` is the brother of `relevant` in XLSForm: the question about the days is only active when the answer is yes.

::diagram flow | One form without a network
Questionnaire on the server > Stored on the telephone
Stored on the telephone > Form on the screen
Form on the screen > QuestionnaireResponse
QuestionnaireResponse > Patient, Observation, Condition
Patient, Observation, Condition > Database on the telephone
Database on the telephone > Network available?
Network available? > Server through the gateway: yes
Network available? > Wait and try again: no
* QuestionnaireResponse: The answers, exactly as they were given.
* Patient, Observation, Condition: Extracted, so that other systems can use them.
::

::steps Decide between a finished tool and your own app
1. Write down the task, and test a finished tool for two weeks first.
2. List what is missing. Is it really necessary, or only unusual?
3. If you build: name the team for five years, not for five months. At least two Android developers, one tester, one health expert.
4. Begin with the demo app of the SDK, and only with invented data.
5. Write the forms as questionnaires, and check them with a validator.
6. Build the smallest useful app: search a patient, one form, synchronise.
7. Test on the cheapest telephone, with 5,000 patients and without a network for three days.
8. Ask for the review by the authority that is responsible for medical software in your country.
::

::example 14 months
A team builds its own app for pregnancy care, because "the finished tool cannot show our logo". After 14 months, the app can register patients, synchronise most of the time, and show the logo. The finished tool would have been ready in ten weeks, with another logo. In a second country, a team builds with the same blocks, but for a good reason: nurses need a growth chart that also works with twins and early births, and no tool has it. After nine months, 60 nurses use it, and the chart was given back to the community. The difference was not the technique. It was the reason.
::

::exercise Read the questionnaire
In the form above, a mother says that her child has no cough. The nurse typed 5 days before, and now changes the first answer to "no". What should happen with the 5 days? And why is `required` not enough as a safety rule?
::answer
The question about the days is no longer active, so its answer must not be part of the result. A QuestionnaireResponse should not contain answers of disabled questions. Test exactly this case, because a hidden number that stays in the data leads to wrong reports. `required` only says that an answer is necessary. It does not say whether the answer is possible. For that, the form needs a minimum and a maximum value, and the program needs a test. The server must check again, because a telephone can have an old form.
::

::lab adv-questionnaire

::check
? What is the Android FHIR SDK?
* Libraries for developers who build Android health apps
- A finished app for nurses
- A medical device
> You build with it, and you are responsible for the result.

? Which library shows a Questionnaire as a form?
* Structured Data Capture
- FHIR Engine
- FHIR Data Pipes
> The engine stores and synchronises.

? Where is it decided which patients a health worker may see?
* On the server or in the gateway
- On the telephone only
- Nowhere
> A telephone can be changed or stolen.
::

::summary
- Open Health Stack offers blocks for apps, access and analysis.
- The SDK stores first on the telephone, and synchronises later.
- Forms are FHIR questionnaires, so experts can change them.
- Build only with a good reason and a team for five years.
::

::read ohs, android-fhir, fhir-gateway, data-pipes, fhir-r4

@lesson WHO SMART Guidelines | 60 | SMART Guidelines
obj:
- Explain the five layers from a book to a running system
- Name the nine parts of a digital adaptation kit
- Adapt a decision table, and test it

### The long way of a sentence
A guideline of the World Health Organization contains a sentence such as "Give the second dose at the age that your national schedule defines." A nurse understands it. A computer does not. In each country, a programmer reads the book, interprets it, and writes something. Ten countries have ten interpretations, and nobody notices the errors.

**SMART Guidelines** shorten this way. SMART means standards-based, machine-readable, adaptive, requirements-based and testable. There are five layers:

| Layer | Name | Content | For whom |
|---|---|---|---|
| L1 | Narrative | The guideline as text | Health experts |
| L2 | Operational | Digital adaptation kit: personas, processes, data, decision tables, indicators | Health and digital teams together |
| L3 | Machine-readable | FHIR profiles, value sets, logic in a formal language | Developers |
| L4 | Executable | Reference software and services | Implementers |
| L5 | Dynamic | Learning from data, precise advice | Research and later practice |

### The digital adaptation kit
A kit (DAK) is a document with tables. You do not need to be a programmer to read it. It has nine parts: recommendations, personas, user scenarios, processes, core data elements, decision-support logic, indicators, functional and non-functional requirements, and test scenarios. There are kits for example for antenatal care, family planning, HIV, tuberculosis and immunisation.

### Adapt, but write it down
A kit is generic. Your country has its own schedule, its own medicines and its own names for professions. Adapting is allowed and necessary. Three rules protect the content:

1. **A national group decides**, with the programme, clinicians and the digital team. Not one consultant.
2. **Each change has a reason and a date**, in a list that everybody can read.
3. **Each rule has a test case** with an expected result. If the rule changes, the test changes.

The immunisation guide of the third layer had the status draft when this course was written. Look at the status and the version before you use a guide in a real project.

### A decision table
This table is an invented example for training. Use the schedule of your country.

| Rule | Age | Doses given | Reason for waiting | Result |
|---|---|---|---|---|
| 1 | under 9 months | 0 | - | Too early, give the next date |
| 2 | 9 months or more | 0 | no | Dose 1 is due today |
| 3 | 15 months or more | 1 | no | Dose 2 is due today |
| 4 | 9 months or more | any | yes | Ask the clinician |

Is a case missing? A child of 12 months with one dose and no reason for waiting. No rule fits. A person would say "come back at 15 months". A computer says nothing, or worse, an old value stays on the screen. Good tables cover **each** combination, and the test cases find the holes.

::diagram layers | From the book to the telephone
L1 Narrative: guideline of the World Health Organization
L2 Operational: digital adaptation kit with nine parts
L3 Machine-readable: FHIR profiles | value sets | logic
L4 Executable: reference app | services
L5 Dynamic: learning from data
* L2 Operational: Here, health experts and digital teams meet.
* L3 Machine-readable: The same logic can be tested in each country.
::

::steps Adapt one decision table in one week
1. Day 1: read the recommendation and the generic table aloud, together.
2. Day 1: write down which words are different in your country: ages, medicines, professions.
3. Day 2: change the table. Write each change with a reason and a source into the list.
4. Day 2: look for missing combinations. Make a grid with all values.
5. Day 3: write a test case for each rule, and two for each border, for example one day before and exactly on the day.
6. Day 4: let three nurses solve the cases on paper without the table. Compare.
7. Day 5: give the table and the tests to the developer. The system must pass all tests.
8. Repeat the tests after each new version of the system, and after each change of the national guideline.
::

::example One day too early
A system gives the advice "dose is due" at the age of "9 months". The programmer wrote 270 days. A child was born on 31 March, and comes on 26 December. This is day 270, but nine months are complete only on 31 December. The nurse sees "due today", gives the dose, and the register refuses the date as too early. In the national group, the question is not who is right. The question is: "How do we count a month?" They choose calendar months, and write this sentence into the kit. Two test cases protect it from now on.
::

::exercise Find the hole
A table for a follow-up has these rules: visit missed for 1 to 7 days: send a message. Visit missed for 8 to 28 days: call. Visit missed for more than 30 days: visit at home. Which cases are not covered? Write three test cases.
::answer
Days 29 and 30 have no rule. A person who missed the visit 29 days ago gets nothing. Day 0, the day of the visit itself, is also not described: is it missed at noon or at midnight? The corrected rules are for example 1 to 7, 8 to 28 and 29 or more. Test cases: missed for 28 days leads to a call, missed for 29 days leads to a visit at home, missed for 0 days leads to nothing. The most important cases are always at the borders.
::

::lab adv-dak-logic

::check
? In which layer do health experts and digital teams work together on tables?
* L2, the digital adaptation kit
- L1, the narrative guideline
- L4, the software
> The kit is the common language.

? What belongs to each change of a kit?
* A reason, a date and a test case
- A new logo
- A new server
> Otherwise nobody can explain it in two years.

? Where do you put the most test cases?
* At the borders, for example one day before and exactly on the day
- In the middle
- Nowhere
> Errors live at the borders.
::

::summary
- Five layers lead from the text to a learning system.
- A kit has nine parts, and it is readable for health experts.
- Adaptation is necessary: with a group, reasons and tests.
- A table must cover each combination, above all at the borders.
::

::read smart-guidelines, smart-starter, smart-imm, fhir-r4

@quiz
? What is Open Health Stack?
* A collection of open-source building blocks for health apps
- A finished hospital system
- A stack of paper forms
- A company for telephones
> You build something with it.

? Why must the server accept a `PUT` to an address that does not exist yet?
* The telephone creates records and their identifiers without a network
- It is faster
- The server has no storage
- The gateway needs it for colours
> Offline apps cannot ask the server for a number.

? What does `enableWhen` do in a FHIR questionnaire?
* It activates a question only when a condition is true
- It sends an alarm at a time
- It switches the telephone on
- It translates the form
> The same idea as `relevant` in XLSForm.

? Put the layer and the content together.
L1 == Guideline as text
L2 == Digital adaptation kit with tables
L3 == FHIR profiles and formal logic
L4 == Reference software
> From people to machines.

? A decision table has the rules "under 9 months" and "over 9 months". What is missing?
* Exactly 9 months
- The name of the nurse
- The colour
- Nothing
> Borders must belong to exactly one rule.

? A country may adapt a digital adaptation kit to its national guideline.
= true
> With a national group, written reasons and tests.

@exam
? A district needs a form for 140 visits tomorrow. What is the best first step?
* Ask whether an existing tool can do it, and write the task in one sentence
- Buy a new national system
- Wait for the next budget
- Build an app
> The smallest solution that works.

? Which three questions belong to a two-week test of a tool?
* What happens without a network?
* Can I export all data without help?
* Can we restore the server from a backup?
- Is the logo beautiful?
- Does the seller have a nice car?
> Test what will hurt later.

? In an XLSForm, `not(selected(., 'none') and count-selected(.) > 1)` is a constraint. Which answer is refused?
* none and waste
- none
- waste
- waste and animals
> "None" cannot be combined.

? A constraint is written for a question, but the answer is empty. What happens?
* The constraint is not checked. Only `required` prevents an empty answer
- The form is deleted
- The answer becomes 0
- The next question is hidden
> Use both columns together.

? Which combination is right for a survey with 3,000 visits in the free plan with 1 GB of storage?
* One photo of 0.3 MB for each visit
- Three photos of 2 MB for each visit
- One video for each visit
- Photos without any limit
> 3,000 times 0.3 MB is 900 MB.

? A reminder service receives the message "I have fever and strong pain". What should happen?
* An urgent instruction from the national rules is sent, and a person is informed
- "Thank you for your answer"
- Nothing
- The next message of the campaign
> A machine must not stay friendly and useless.

? A text message with simple letters has 330 characters. How many parts are probably charged if one part has 160 characters?
# 3 | three | 3 parts
> 330 divided by 160 is more than 2, so three parts. In practice, joined parts have a little less space.

? A biologist rejects a result in OpenELIS Global. What happens next?
* It returns to the unit for a new test or another check
- It is printed for the patient
- The patient is deleted
- The order is paid
> Only accepted results are on the report.

? The concept "Malaria, treated without a test" is mapped with SAME-AS to "Confirmed malaria". What is the consequence?
* The number of confirmed cases becomes too high
- Nothing
- The number becomes too low
- The system stops
> A wrong mapping is silent.

? Which status in OpenHIM needs a look at the code of the answer, although it sounds good?
* Completed
- Failed
- Processing
- Successful
> The target answered, but perhaps with 400.

? A team wants to build its own Android app, because the finished tool shows another logo. What do you recommend?
* Use the finished tool, because the reason is too weak for five years of maintenance
- Build at once
- Build two apps
- Buy new telephones
> Own software needs a good reason and a team.

? Put the digital adaptation kit into the right order.
First == Read the recommendation together
Second == Change the table with reasons
Third == Write test cases at the borders
Fourth == Give table and tests to the developer
> The tests are part of the content.

@assignment A toolbox for one real task | 100 | 10
Choose one real task from your work that no system solves well today, for example a survey, reminders, a small laboratory, or the exchange of one list. Use no names and no patient data.

Deliver a folder with: (1) the task in one sentence with a number, and at most seven musts, (2) a comparison of at least two open-source tools and of "use what we have", with the licence, the latest version and its date, the activity of the community, and two real users, (3) the result of your own test: what you did, for how long, what failed, with at least three pictures of screens with invented data, (4) one working product: an XLSForm with at least ten questions and five rules, **or** a message flow with all texts, consent and STOP, **or** a code list with 20 concepts and checked mappings, **or** a decision table with at least eight test cases, (5) the plan for data protection: where the data are, who sees them, when they are deleted, (6) the cost for three years, and (7) the plan for the end: export, archive, and what stays.

Write at most eight pages plus the product. Another person must be able to repeat your test with your text.

@rubric
- Task and musts | 15 | The task has a number, and the musts are real stops
- Comparison of tools | 20 | Existing systems are included, and facts have a date and a source
- Own test | 20 | Real users or real conditions, and honest failures
- Product | 25 | It works, and the logic was tested at its borders
- Data protection, cost and end | 20 | Three years are calculated, and the export was tried

@checklist Before a new tool goes into operation
- The task is written in one sentence with a number
- An existing system was tested first
- The licence is known and accepted
- The place of the data is allowed by law
- Rights are given to people by task, not to everybody
- The export was tried, and the file was opened with another program
- The backup was restored on another machine
- The people who answer questions are named, with a deputy
- The cost for three years is in the budget
- The date of the first review is in the calendar
- It is written how the tool will be ended

@trainer
Plan four days with at most 20 participants, and mix professions: a survey officer, a laboratory person, a developer and a manager in each group. Day 1: method. Let each group test one tool for two hours with a stopwatch and the seven steps "Look at a project from the outside". Day 2: forms and messages. Use the practice form `water-point-visit.xlsx`. In the afternoon, let the groups send real test messages only to the telephones of the participants, with their consent, or play the flow on paper with one person as "the telephone". Day 3: laboratory, codes and exchange. The best exercise is the mapping of 20 local tests by two people who may not speak to each other first; then compare. Day 4: FHIR building blocks and the adaptation of one decision table, and presentation of the products.

Prepare an account on a server for the group, with invented data only. Check the free plans in the week before the course, because limits change. For a place without internet, prepare the lab with the simulations of this platform and a printed XLSForm.

Typical difficulty: the group falls in love with one tool. Ask at each presentation: "What would make you stop?" In the assessment, a well-tested small product is worth more than a list of ten tools. Never use real patients, telephone numbers or messages.

@glossary
- App User: An access for a telephone in ODK Central, with a QR code and without a password
- Campaign: Messages that are sent relative to a date of a person
- Collection: A selection of concepts from one or more sources in OpenConceptLab
- DAK: Digital adaptation kit, the second layer of SMART Guidelines
- Deploy: To make a form active for submissions
- Entity: An entry in a list that one form creates and another form uses
- Fork: An own copy of a program with own changes
- Global good: A tool that is used in several countries, with a community and care
- Idempotent: A repetition changes nothing more than the first run
- Mapping: A directed relation between two concepts
- Mediator: A small program that translates between systems in OpenHIM
- Non-conforming event: A step that did not follow the rule
- XLSForm: A standard for forms in a spreadsheet
