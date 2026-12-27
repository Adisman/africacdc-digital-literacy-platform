@course dhis2-501
academy: dhis2
code: DHIS2 501
level: 5
levelname: Level 5 · National and enterprise implementation
title: National DHIS2 Implementation and Governance
difficulty: Advanced
version: Method applies to all supported DHIS2 versions; examples refer to 2.41 to 2.43
reviewed: December 2026
tags: national architecture, governance, metadata governance, data protection, interoperability, data warehouse, readiness, rollout, capacity building, monitoring and evaluation, sustainability
professions: data_officer, public_health, other
summary: Plan, govern, roll out and sustain a DHIS2 system at national or regional scale.
description: Technology is the smaller half of a national system. This course covers the larger half: the architecture that connects programmes and systems, the readiness of institutions, rules for metadata and data, a rollout that reaches every facility, a team that stays, and money for the years after the project. You leave with a written implementation plan.
audience: HMIS managers, digital health directors, implementation leads, programme managers and technical partners.
prereq: DHIS2 201 or good experience with routine data; Experience in planning or managing a health programme; DHIS2 301 or 401 is helpful but not required

@intro
Many countries have used DHIS2 for more than ten years. Others have started three times. The software was the same. The difference was a team with a clear mandate, rules that people accepted, facilities that received feedback, and a budget that did not end with a project.

This course collects these lessons. It uses a fictional country, so that you can discuss problems openly. In each lesson you apply one idea to your own setting, and the parts together form an implementation plan. If you already have a national system, read the course as a review: what works, what is fragile, and what needs a decision this year?

@outcomes
- Describe the role of DHIS2 in a national health information architecture
- Assess the readiness of institutions, people, infrastructure and data
- Explain when DHIS2 is a data warehouse and how it exchanges data with other systems
- Set up metadata governance and data governance with clear roles
- Plan a phased rollout with facility reporting and support
- Build and keep a core team and a training system
- Measure whether the implementation succeeds
- Calculate running costs and plan for sustainability

@competencies
- Leads the planning of a national or regional DHIS2 implementation
- Establishes governance that produces decisions and not only meetings
- Balances programme needs, workload of facilities and technical limits
- Prepares a realistic budget and a plan for the time after external funding

@module Architecture and readiness
Before you plan a rollout, understand the whole system and find out what is ready.

@lesson DHIS2 in the national health information system | 45 | Routine Health Information Systems; National DHIS2 Architecture
obj:
- Name the components of a health information system
- Place DHIS2 among the other systems of a country
- Compare a single national instance with several instances

### More than software
A health information system has six parts that depend on each other: **resources** (laws, people, money, computers), **indicators**, **data sources**, **data management**, **information products**, and **use**. A new DHIS2 improves data management. If nobody uses the results, or if no law allows the collection, the investment has little effect.

DHIS2 usually has the role of the **routine data platform**. Other systems have other roles.

| System | Question it answers |
|---|---|
| Facility registry (master facility list) | Which facilities exist, and what is their code? |
| Electronic medical record | What happened to this patient today? |
| Laboratory system | What is the result of this sample? |
| Logistics system | What is in stock, and what must be ordered? |
| Human resources system | Who works where? |
| DHIS2 | What happens in the health system over time and place? |

### One instance or several?
A **single instance** with all programmes gives one hierarchy, one login and one place for training. **Several instances**, for example one for aggregate data and one for tracker, separate load and access rights. Many countries choose a middle way: one national aggregate instance, one or a few tracker instances, and a transfer of totals between them.

Every additional instance costs money: server, updates, users, metadata that must stay equal. Create a new one only for a clear reason, such as very sensitive data or a very different load.

### Online, offline, hybrid
Most countries use one **online** server with the Android app or offline data entry for weak connections. Local offline servers in districts were common years ago. They are difficult to update, secure and synchronise, and are recommended only in exceptional cases.

::diagram layers | A national architecture with clear roles
Users: Facilities | Districts | Programmes | Public portal
Shared services: Facility registry | Terminology | Identity and login
Systems: DHIS2 aggregate | DHIS2 tracker | EMR | Laboratory | Logistics
Exchange: Interoperability layer with log and error handling
Foundation: Hosting | Network | Law and policy | People and budget
* Shared services: Each kind of reference data has one owner.
* Exchange: Systems do not connect to each other directly.
* Foundation: Without this layer the others do not last.
::

::steps Draw the present architecture of your country
1. List every system that holds health data, also spreadsheets and parallel project databases.
2. For each one write: owner, users, data, technology, funding until which year.
3. Mark systems that collect the same numbers twice.
4. Draw arrows for each existing exchange. Write "by hand" where people type.
5. Mark the master for facilities, for indicators and for user accounts. If there is none, write "none".
6. Show the drawing to three programmes and correct it.
7. Draw a second picture for three years from now. Change only what can be financed.
::

::example Eleven systems for one nurse
In a health centre of the training country, a nurse filled in reports for eleven systems of different programmes. Three asked for the number of pregnant women, with different definitions. A joint working group agreed on one definition, one form and one instance. Five systems were closed in the first year. The nurse now spends two hours on reporting and not nine.
::

::exercise One or several?
A country has a national aggregate DHIS2. The HIV programme wants a tracker for 90,000 clients. Name two arguments for a separate instance, two against it, and your recommendation.
::answer
For: sensitive data can be isolated; the load of the tracker does not disturb the monthly reporting. Against: two systems to update and secure; two hierarchies that must stay equal. A possible recommendation: a separate instance managed by the same national team, with the same facility codes and a nightly transfer of totals to the aggregate system.
::

::check
? Which question does a facility registry answer?
* Which facilities exist and what is their official code
- How many patients came yesterday
- How much money the ministry has
> It is the reference for all other systems.

? What is the main disadvantage of many separate DHIS2 instances?
* More work for servers, updates, users and equal metadata
- DHIS2 allows only one instance in the world
- Instances cannot have the same colour
> Each instance needs the same care.
::

::summary
- DHIS2 is one part of a health information system.
- Each type of reference data has one master.
- Add instances only for clear reasons.
- One online system with offline tools is the normal choice.
::

::read dhis2-implement, ohie-arch, who-rhis

@lesson Is the country ready? | 45 | Implementation Readiness
obj:
- Assess readiness in six areas
- Turn gaps into actions with owners
- Decide whether to start, prepare or stop

### Why assess?
Projects often fail because of things that were known at the beginning: no electricity in a third of the facilities, no person for the server, an order of the ministry that was never signed. A **readiness assessment** makes them visible while they can still be solved.

### Six areas
| Area | Questions |
|---|---|
| Leadership and governance | Is there a mandate? Who decides? Do programmes agree? |
| Law and policy | May we collect these data? What does the data protection law require? Where may the data be stored? |
| People | Who will be in the core team? Do facilities have staff who can report? |
| Infrastructure | Electricity, network, devices, hosting, repair |
| Data and content | Facility list, indicators, forms, population data |
| Money | Start-up costs and yearly costs for five years |

Give each area one of three marks: **ready**, **partly ready**, **not ready**. Use evidence, such as a signed document or the result of a visit, and not an opinion.

### Visit facilities
Twenty visits teach more than two hundred e-mails. Choose different types: a city hospital, a health centre, a remote post. Count the hours of electricity, test the network at 10:00 and at 15:00, look at the registers, and ask who fills in the report on a busy day.

Existing tools can help. The **DHIS2 Maturity Profile** looks at the state of an existing implementation in several domains, such as leadership, core team, security, metadata and training. WHO offers guidance for the planning of digital investments.

### Start, prepare or stop
The result is a decision. "Not ready" in infrastructure for some districts means that these districts come later. "Not ready" in leadership means that the project should not start at all, because every later problem will need a decision that nobody takes.

::diagram flow | From assessment to decision
Desk review > Facility visits > Workshop > Mark six areas > Actions with owners > Decision
Decision > Start
Decision > Prepare first
Decision > Stop
* Workshop: Present facts and let the participants agree on the marks.
* Prepare first: Limited in time, with a new decision date.
::

::steps Carry out a rapid readiness assessment
1. Get a written mandate and a contact person in the ministry.
2. Collect laws, strategies, lists of facilities, forms and earlier evaluations.
3. Prepare a checklist with not more than 40 questions for the six areas.
4. Test the checklist in two facilities and shorten it.
5. Visit facilities of each type in at least three regions.
6. Summarise each area on one page: facts, mark, risks, actions.
7. Hold a workshop with programmes, districts and partners.
8. Present three options to the leadership: start, prepare, stop, with costs and risks.
::

::example The assessment that saved a year
A donor offered 600 tablets for a national rollout in six months. The assessment showed that 40% of the facilities had less than four hours of electricity a day, and that two facility lists with 310 differences existed. The ministry negotiated. In the first year the money paid for solar chargers, a single facility list and a start in four districts. The other tablets arrived one year later, when they could be used.
::

::exercise Give the marks
Mark the area and suggest one action: (a) The law allows storage of patient data only in the country, and the planned hosting is abroad. (b) The core team consists of two consultants until June. (c) The facility list was updated last month and all programmes use it.
::answer
(a) Law and policy: not ready for patient data. Action: find hosting in the country or get a legal decision before the contract. (b) People: partly ready at best. Action: name two ministry staff now, who learn from the consultants, with positions in the budget. (c) Data and content: ready for the facility list; keep the update procedure.
::

::check
? What is good evidence for "leadership is ready"?
* A signed decision that names the responsible unit and the budget
- A friendly conversation
- A logo of the project
> Marks need documents or observations.

? Leadership is marked "not ready". What should happen?
* Do not start until the mandate and the decisions are clear
- Buy the devices first
- Ignore it, because technology solves it
> Every later problem will need a decision.
::

::summary
- Assess leadership, law, people, infrastructure, content and money.
- Use evidence and visit facilities.
- Turn each gap into an action with an owner.
- A decision to prepare or stop is also a success.
::

::read dhis2-implement, who-diig, ehealth-toolkit

@lesson DHIS2 as a data warehouse and its connections | 45 | Data Warehousing; Interoperability
obj:
- Explain what a data warehouse does
- Decide which data flows into DHIS2 and which does not
- Describe an exchange with standards and a clear owner

### Two different jobs
An **operational system** supports work at this moment: register a patient, print a label, order medicines. A **data warehouse** collects results from many sources, puts them into one structure and keeps them for years, so that people can compare and analyse.

DHIS2 can do both, and this leads to confusion. For national planning it is a warehouse for aggregate data: monthly totals from facilities, from electronic records, from laboratories, from logistics, from surveys. With tracker it also works as an operational system for programmes.

### What belongs into the warehouse?
Bring in the data that is needed to **compare** and **decide** at district and national level. Do not copy everything. A list of single prescriptions belongs in the hospital system. The number of patients who received treatment within 24 hours may belong in DHIS2.

Three rules help:

1. Collect at the most detailed level that is useful for the analysis, usually facility and month.
2. Keep the source visible, so that people know where a number comes from.
3. Define what happens when a source changes a number later.

### Connecting systems
For an exchange both sides must agree on four levels:

| Level | Question | Example |
|---|---|---|
| Technical | How do we connect? | HTTPS, Web API, authentication |
| Syntax | Which format? | ADX, DHIS2 JSON, FHIR |
| Meaning | Do the words mean the same? | "Confirmed malaria" = positive test |
| Organisation | Who may send what, and who solves errors? | Written agreement |

The **meaning** and the **organisation** cause most of the problems, not the technology. For aggregate data the international profile **ADX** describes a common format, and **mADX** builds on FHIR measures. For single patients **HL7 FHIR** is the usual choice.

### Codes first
Without common facility codes and indicator definitions, no exchange works. Start with the facility registry and an indicator catalogue. Then connect one system, learn, and connect the next.

::diagram flow | From sources to decisions
EMR totals > Interoperability layer > DHIS2 warehouse
Laboratory totals > Interoperability layer
Logistics > Interoperability layer
Facility forms > DHIS2 warehouse > Dashboards > Decisions
* Interoperability layer: Checks codes, changes the format, logs errors.
* DHIS2 warehouse: One structure for places, periods and indicators.
::

::video y-exchange

::steps Specify one data exchange
1. Write the question that the exchange will answer.
2. Choose the indicators and copy the definitions from both systems into one table.
3. Compare the definitions word by word. Solve differences with the programmes.
4. Map facilities and disaggregations with codes.
5. Decide the format, the frequency and the day of the month.
6. Name the technical contact and the data owner on both sides.
7. Run both ways in parallel for three months, by hand and automatically, and compare the numbers.
8. Stop the manual way only when the differences are explained.
::

::example 14% more cases
After the first automatic transfer, the EMR of the hospitals showed 14% more malaria cases than the paper reports. The first reaction was: "The computer is wrong." The comparison showed that the EMR also counted repeat visits. The paper counted new cases. The definition was corrected in the EMR report. The remaining difference of 2% came from late entries.
::

::exercise In or out?
Should the data go to the national DHIS2? (a) Blood pressure of each patient at each visit; (b) monthly number of patients with controlled blood pressure per facility; (c) daily stock of vaccines in each health post; (d) results of the household survey by region.
::answer
(a) No, it belongs in the patient record. (b) Yes. (c) Usually no; the logistics system uses the daily values, and DHIS2 can receive the days of stock-out per month. (d) Yes, as a comparison for routine indicators, with the source and the year.
::

::check
? Which level causes most problems in data exchange?
* Common meaning and clear responsibilities
- The colour of the interface
- The length of the network cable
> Technology is usually solved in days. Agreements take months.

? What must exist before systems exchange facility data?
* Common facility codes
- The same logo
- The same operating system
> Codes connect the records.
::

::summary
- Operational systems support work now; a warehouse supports comparison and planning.
- Bring in what decisions need, not everything.
- Agree on technique, format, meaning and responsibility.
- Begin with codes and one connection.
::

::read dhis2-implement, ohie, ihe, openhim

@quiz
? Match the system with its main question.
Laboratory system == What is the result of this sample?
Logistics system == What is in stock?
Facility registry == Which facilities exist?
DHIS2 == What happens over time and place?
> Each system answers its own question. DHIS2 receives the totals and compares them over time and place.

? Which statement about offline servers in each district is correct?
* They are hard to update and secure, and recommended only in exceptional cases
- They are the recommended standard
- They need no backup
- They solve all network problems
> One online system with offline tools is the normal choice.

? A readiness assessment should be based on opinions of the project team.
= false
> Use documents, measurements and visits.

? An EMR sends 14% more cases than the paper report. What is the first step?
* Compare the definitions and the counting rules
- Switch off the EMR
- Multiply the paper numbers by 1.14
- Report the higher number
> Different meanings are the most common reason.

? Which two items belong to the foundation of a national architecture?
* Law and policy
* People and budget
- The favourite browser
- The name of the project car
> Without them, systems do not last.

? A programme wants its own DHIS2 "to be faster". What do you ask first?
* Which need cannot be met in the existing instance, and who will operate a second one for years?
- Which colour they want
- Whether they have a domain name
- Nothing, more systems are better
> Each instance is a commitment for many years.

? Which marks help to describe readiness?
* Ready, partly ready, not ready
- Good people, bad people
- Fast, slow
- Red, blue, violet
> Three marks and evidence are enough for a decision.

@module Governance of metadata and data
Governance means: who decides, by which rules, and what happens when rules are broken.

@lesson Metadata governance | 45 | National Metadata Governance
obj:
- Set up a metadata working group with a clear mandate
- Write standards and a change procedure
- Clean an existing system step by step

### What happens without governance
Each project adds a few data elements. After five years a system has 6,000, and only 1,200 are used. Three forms ask for the same number. Nobody dares to delete anything. Reports become slow, new staff are confused, and facilities lose time.

### The group
A **metadata working group** needs few people who can decide: the HMIS unit (chair), one person for each large programme, one representative of the districts, the metadata administrator, and partners as guests. It meets once a month with a fixed agenda: new requests, results of tests, clean-up.

The group follows the priorities of a higher body, such as the national steering committee. The technical team carries out decisions. It should not have to say no to a powerful programme alone.

### The rules
Write a short document that everybody can read in half an hour:

- Naming standard for names, short names and codes
- Rules for disaggregation: standard age groups, maximum number of cells
- The **indicator catalogue**: name, definition, numerator, denominator, source, owner
- The change procedure with deadlines: for example, changes to forms only once a year, on 1 January
- Who may create metadata on production
- How long old forms are kept

Changes once a year sound strict. Remember what a change means: new paper forms, new tally sheets, training for hundreds of facilities, and a break in the trends.

### Cleaning up
Do not begin with deletion. Begin with facts: which data elements had no data in the last 24 months? Which ones are not in any data set? Then work programme by programme.

1. Mark candidates and send the list to the owner.
2. Remove the data set from the assignment. Wait for three months.
3. Move the objects into an "Archive" group and hide them through sharing.
4. Merge real duplicates on the test system first.
5. Delete only objects without data.

::diagram cycle | The yearly rhythm of metadata changes
Collect requests (Jan to May) > Decide (June) > Build and test (July to Sep) > Print forms and train (Oct to Dec) > Go live (1 January) > Evaluate (March)
* Decide (June): The group checks every request against the catalogue and the workload.
* Go live (1 January): Trends stay comparable within a year.
::

::steps Start a metadata working group
1. Write a one-page mandate: purpose, members, decisions, reporting line.
2. Let the responsible director sign it.
3. Count the metadata of the system and the share that is used. Present the numbers.
4. Agree on the naming standard and the change calendar in the first two meetings.
5. Create a request form with a reason, the user of the data, the workload and the owner.
6. Publish all decisions in a place that programmes and districts can read.
7. After six months, report: requests received, accepted, rejected, objects cleaned.
::

::example The question that changed the discussion
A programme asks for 24 new data elements. The chair asks: "Which decision will change, and who will take it?" The programme can answer for seven. The group accepts seven, offers a survey for five, and rejects twelve. With 900 facilities and one minute for each number, the decision saves about 3,000 hours of work every year.
::

::exercise Decide on requests
What does the group decide? (a) A donor needs a different age group (0 to 4 and 5 to 14) from March, for one project in two districts. (b) A data element has had no data for three years, and its owner has left. (c) A programme wants to change the definition of "ANC 1" in the middle of the year.
::answer
(a) Look for the standard age groups that can be combined; otherwise collect the data in the project's two districts and not in the national form, from the next regular change date. (b) Ask the programme once, then archive it. (c) Not in the middle of the year: change it on 1 January, with a new data element or a clear note in the catalogue, new instructions and training.
::

::check
? Why should national forms change only once a year?
* Changes need new paper, training and break trends
- DHIS2 can only be changed once a year
- To annoy programmes
> The technical change is the smallest part.

? What is the first step in cleaning an old system?
* Find out what is used, with facts
- Delete everything older than one year
- Install a new server
> Facts help to convince the owners.
::

::summary
- Governance needs a small group with a mandate.
- Write short rules, an indicator catalogue and a change calendar.
- Ask which decision a new number will change.
- Clean with facts, owners and time; delete last.
::

::read dhis2-implement, dhis2-manage

@lesson Data governance and protection | 45 | Data Governance
obj:
- Define who owns, manages and uses data
- Apply the main principles of data protection
- Prepare agreements and answers to data requests

### Four roles
| Role | Task | Example |
|---|---|---|
| Data owner | Is responsible, decides on access | Ministry, director of planning |
| Data steward | Cares for quality and definitions | HMIS unit, programme data manager |
| Data processor | Operates the system on behalf of the owner | Hosting provider, technical partner |
| Data user | Uses data for an agreed purpose | Programme, researcher, partner |

Write the names into a document. "The ministry" cannot answer the phone.

### Principles of data protection
Most laws follow similar principles. Check the law of your country and the convention of the African Union on cyber security and personal data protection (Malabo Convention), if your country has joined it.

- **Lawfulness**: there is a legal basis.
- **Purpose**: data is used only for the purpose for which it was collected.
- **Minimum**: collect only what is needed.
- **Accuracy**: errors are corrected.
- **Time limit**: personal data is deleted or made anonymous when it is not needed any more.
- **Security**: technical and organisational measures protect it.
- **Rights**: people can ask what is stored about them.

### Aggregate does not always mean anonymous
A table that shows one HIV-positive girl aged 10 to 14 in a village of 200 people identifies a person. Do not publish small numbers. A common rule is to replace values below 5 with "<5", and to publish by district and not by facility for sensitive topics.

### Requests for data
Create one way for all requests. A short form asks: who, which data, which purpose, how long, who else will see it. The owner decides within a fixed time, for example ten working days. For personal data, an ethics committee may also have to agree. A **data sharing agreement** fixes purpose, protection, publication and deletion.

Being open is part of good governance. Publish non-sensitive data regularly. Then most requests are no longer necessary, and citizens can see how the system performs.

::warning Access for partners ends when the project ends. Put the end date into the account on the first day.

::diagram flow | How a request for data is handled
Request form > Is it personal data? > Ethics and legal review > Decision by the owner > Agreement > Access with end date > Deletion confirmed
Is it personal data? > Decision by the owner
* Is it personal data?: Also check small numbers in aggregate tables.
* Access with end date: Through a role and a group, never through a shared account.
::

::steps Write a one-page data access policy
1. Name the data owner and the deputy.
2. List the types of data: public, internal, sensitive aggregate, personal.
3. For each type write who may see it without a request and who needs approval.
4. Set the rule for small numbers in publications.
5. Describe the request process and the time limit.
6. Describe what happens after a violation.
7. Let legal and programme staff comment, then have it signed.
8. Publish it and include it in user training.
::

::example The research file
A student receives a file with 40,000 tuberculosis patients "without names". It contains village, age, sex, date of treatment and facility. A colleague recognises her own uncle. The rule changes: research receives age groups instead of ages, districts instead of villages, months instead of dates, and an agreement with an end date.
::

::exercise Which role, which answer?
(a) A partner asks for the login of the national administrator to "download data faster". (b) A newspaper asks for the number of maternal deaths by facility. (c) The hosting provider wants to use the database to test a new product.
::answer
(a) No. Offer a personal account with limited rights and an end date, or a data request. (b) The owner decides; district totals over a year are often suitable, single facilities with one or two deaths are not, because families can be identified. (c) No. The provider is a processor and may use data only as instructed by the owner; offer invented test data.
::

::check
? Who decides about access to national health data?
* The data owner
- The hosting provider
- The fastest programmer
> The processor works on behalf of the owner.

? A public table shows the value 2 for a sensitive disease in a small village. What do you do?
* Hide small numbers or publish at district level
- Publish it, because no name is shown
- Change it to 20
> Small numbers can identify people.
::

::summary
- Name the owner, steward, processor and users.
- Apply purpose, minimum, time limit and security.
- Protect small numbers.
- One request process, written agreements and accounts with end dates.
::

::read who-strategy, nist-csf, dhis2-implement

@quiz
? What does a metadata working group decide?
* Which forms, data elements and indicators are added or changed
- The salaries of nurses
- The brand of the server
- The menu of the canteen
> It protects the system and the time of facilities.

? Match the role with the task.
Data owner == Decides on access
Data steward == Cares for definitions and quality
Data processor == Operates the system as instructed
Data user == Uses data for an agreed purpose
> The owner decides, the steward cares, the processor operates and the user analyses. One person should not hold all four roles.

? A new form has 40 more cells. 700 facilities need one minute per cell and month. How many hours of work does it cost per year?
* About 5,600 hours
- About 470 hours
- About 28,000 hours
- About 40 hours
> 40 × 700 × 12 minutes = 336,000 minutes = 5,600 hours.

? Aggregate data can always be published, because it contains no names.
= false
> Small numbers in small places can identify people.

? Which two documents make governance practical?
* An indicator catalogue
* A change calendar
- A list of birthdays
- A map of the office
> People need definitions and dates.

? A partner account from a project that ended last year is still active. What does this show?
* Accounts did not receive an end date
- The partner is very interested
- DHIS2 has an error
- Nothing
> Set the end date when you create the account.

? In which month should a changed national form start?
* In the first month of a new year
- In any month, as soon as it is ready
- In June, because it is the middle
- Never
> Trends within the year stay comparable.

@module Rollout, people and sustainability
Now you reach the facilities, build the team, measure success and pay the bills.

@lesson Rolling out to districts and facilities | 45 | Subnational Implementation; Facility Reporting
obj:
- Plan a rollout in phases with clear criteria
- Move from district data entry to facility reporting
- Organise support that reaches remote places

### Phases, not a big bang
Start with a **pilot** in places that are typical, not in the best ones. Three to six months are enough. Write down before the pilot what you want to learn and which result is needed to continue. After the pilot, **correct** the forms and the training. Then extend in waves, for example region by region. Each wave gives you time to repair and to support.

A pilot that never ends is a common trap. Decide the date of the decision on the first day.

### Who types the data?
In many countries districts type the paper reports of all facilities. This is cheap and quick to start. But errors are found late, and facilities do not see their own data. **Facility reporting** moves the entry to the source: the person who knows the register types the numbers and sees the validation messages.

| Condition for facility reporting | Minimum |
|---|---|
| Device | One working device for each facility, with a spare in the district |
| Power | Charging possible on most days |
| Network | A connection at least once a week; the app works offline |
| Person | Two trained persons, because one will leave |
| Benefit | The facility sees its own dashboard and uses it |

If a facility does not fulfil the conditions, the district continues to type. A mixed model for some years is normal.

### Stop the parallel system
Double work kills motivation. Decide for each wave when the old report ends. Keep both only for two or three months to compare the numbers. Then announce the last day of the old form in writing.

### Support in levels
1. **Colleague** in the facility or a peer group with a messaging channel
2. **District HMIS officer**: forms, passwords, first problems
3. **National help desk**: configuration, access, errors
4. **Technical team and partners**: server, bugs

Write the phone number of level 2 on each device. Count the questions: ten calls about the same cell mean that the form is unclear.

::diagram flow | A rollout in waves
Pilot in 2 districts > Decision > Correct forms and training > Wave 1 > Review > Wave 2 > Review > All regions > Routine operation
* Decision: Criteria were written before the pilot.
* Review: Completeness, support calls, use of dashboards.
::

::steps Plan the first wave
1. Choose the districts with criteria: leadership, network, distance, size.
2. Visit each facility or call it, and fill in the readiness list.
3. Train two persons per facility, not more than four weeks before the start.
4. Hand over devices with a signature and the rules for use.
5. Start with one form, not with all programmes at once.
6. Call each facility in the first week of data entry.
7. Send the first feedback after the first month: thanks, one result, one question.
8. Review after three months against the criteria and decide on the next wave.
::

::example The best district is a bad pilot
The first pilot took place in the capital: fibre network, young staff, a university next door. It was a success. In the next region completeness fell to 38%. The second pilot was carried out in one rural and one mountain district. It was slower, and it showed the real problems: charging, travel times, and staff who had never used a tablet. The training was changed from two to four days with a follow-up visit.
::

::exercise Set criteria
Write three criteria that must be fulfilled before you start wave 2. Include one about completeness, one about people and one about use.
::answer
Example: (1) At least 85% of the reports arrive complete and on time in the third month. (2) Each facility has two trained persons who can enter a report without help, tested during the follow-up visit. (3) Every pilot district has held two data meetings with minutes that contain at least one action.
::

::check
? Where should a pilot take place?
* In typical places, including difficult ones
- Only in the capital
- Only where the project car can go easily
> You want to learn about real conditions.

? When should the old paper report end?
* After a short comparison period with a fixed date
- Never
- Before anybody is trained
> Permanent double work destroys motivation.
::

::summary
- Pilot, decide, correct, extend in waves.
- Facility reporting needs devices, power, two people and a benefit.
- Set an end date for the old system.
- Support in levels, and learn from the questions.
::

::read dhis2-implement, dhis2-android

@lesson The core team and capacity building | 45 | Capacity Building
obj:
- Describe the roles of a DHIS2 core team
- Plan training as a system and not as an event
- Keep skilled people

### The core team
The official implementation guidance recommends building a team in this order.

| Order | Role | Main tasks |
|---|---|---|
| 1 | **Operational lead** | Coordinates, plans, talks with programmes and partners |
| 2 | **Implementer** | Configures metadata, manages imports, documents |
| 3 | **Trainer** | Designs and leads training, supports trainers in the districts |
| 4 | **Server administrator** | Runs servers, backup, security, upgrades |

If you can afford only one person at the beginning, choose the operational lead, based in the country. Technical skills can be bought for a while. Coordination cannot.

The team belongs to the ministry or to an institution with a long-term mandate. External experts work **together** with the team on each task. If a consultant configures the system alone, the knowledge leaves with the consultant.

### Training is a system
One workshop per year does not work, because people change jobs and forget what they do not use. Combine:

- **Self-paced courses** before the workshop, so that everybody knows the basics
- **Workshop** with practice on own forms, 15 to 20 people per two trainers
- **Follow-up visit** or call after two to four weeks
- **Short refreshers** in the monthly meeting, for example 20 minutes on one topic
- **Induction** for new staff before they receive an account
- **Academies** and exchange with other countries for the core team

**Training of trainers** reaches many people quickly, but quality falls with each level. Limit it to two levels, give trainers complete materials, and observe each new trainer once.

### Keeping people
Skilled staff receive offers. Money is one reason, not the only one. People stay when they have a clear role, a career path, interesting tasks, recognition, and the chance to learn. Also plan for the day when somebody leaves: two people for each key task, written procedures, no knowledge in only one head.

::diagram cycle | Training that keeps skills alive
Self-paced course > Workshop with own data > Follow-up after 4 weeks > Monthly refresher > Skills check > Next level
* Follow-up after 4 weeks: The most effective and the most forgotten step.
* Skills check: Observe the task and do not only ask questions.
::

::steps Make a training plan for one year
1. List the roles: data clerk, facility manager, district officer, programme manager, core team.
2. Write three to five tasks that each role must be able to do.
3. Count the people, and add 20% for changes of staff.
4. Choose the mix for each role: online, workshop, visit, refresher.
5. Prepare materials with your own forms and dashboards.
6. Train and observe the trainers.
7. Put dates and costs into a table for the year.
8. Decide how you will test skills, and record the results in this platform.
::

::example Two hundred certificates
A project trained 200 people and reported 200 certificates. Six months later, a visit to 20 facilities found that seven people could enter a report without help. The new plan trained 80 people, with a follow-up visit for each of them. After six months, 71 of the 80 could do it. The second plan cost less.
::

::exercise Choose the measures
What do you do? (a) A third of the clerks change each year. (b) District officers can open dashboards but do not know what to do with them. (c) The only server administrator has resigned.
::answer
(a) Induction with a self-paced course and a skills check before the account is opened, and a peer in the facility who helps. (b) Not another software training: practise the monthly review with their own data and accompany two meetings. (c) At once: secure access data and documents, name a deputy, get external help for some months; in future two people for this role.
::

::check
? Which role do you fill first if there is money for only one?
* Operational lead
- Graphic designer
- Server administrator from abroad
> Somebody must coordinate and decide.

? What is the best proof that a training worked?
* People can do the task at work after some weeks
- The number of certificates
- A good lunch
> Observe the task.
::

::summary
- Build the team in the order lead, implementer, trainer, server administrator.
- External experts work with the team, never instead of it.
- Training is a chain with follow-up and skills checks.
- Two people know each key task.
::

::read dhis2-implement, dhis2-academy

@lesson Monitoring and evaluating the implementation | 40 | Monitoring and Evaluation
obj:
- Choose indicators for the system itself
- Combine numbers with visits and conversations
- Use the results to steer the project

### The system needs its own indicators
You measure health services with DHIS2. Measure DHIS2 as well.

| Level | Example indicator | Source |
|---|---|---|
| Input | Facilities with a working device and two trained people | Asset list, training records |
| Process | Reports complete and on time | DHIS2 reporting rates |
| Quality | Difference between register and DHIS2 for three indicators | Data quality visits |
| Use | Dashboards opened, meetings with minutes and actions | Usage analytics, minutes |
| Service | Hours without service, time to solve a support request | Monitoring, help desk |
| Effect | Decisions that were changed by data | Interviews, case stories |

DHIS2 has a **Usage Analytics** app that counts views of charts, maps and dashboards. A high number is not automatically good. Ten views of one dashboard before the monthly meeting can be worth more than 1,000 views by the project team.

### Few indicators, clear targets
Choose five to eight indicators. For each one write the present value, the target, the date and the responsible person. Look at them each quarter. An indicator without a consequence can be removed.

### Look behind the numbers
Visit facilities. Ask three open questions: What takes most time? What helps you? What would you change? Listen without defending the system.

An **evaluation** goes deeper: every two or three years, preferably by people who did not build the system. It asks whether the goals were reached, at what cost, and what should happen next.

### Learn in public
Share results, also bad ones. When districts see their position in a table, some of them improve within a month. Use rankings to help and not to punish. A facility that is punished for late reports will send invented numbers on time.

::diagram flow | From measuring to steering
Measure each quarter > Compare with the target > Ask why > Decide one change > Do it > Measure again
* Ask why: Visit three facilities with good and three with weak results.
* Decide one change: With a name and a date.
::

::steps Build a monitoring sheet for the implementation
1. Write the goal of the implementation in one sentence.
2. Choose one or two indicators for each level: process, quality, use, service.
3. Define each indicator like a health indicator, with numerator and denominator.
4. Enter the present value, even if it is embarrassing.
5. Set realistic targets for 6, 12 and 24 months.
6. Put the indicators that DHIS2 can calculate on a dashboard for the steering committee.
7. Plan four meetings per year. In each meeting decide one or two changes.
8. Keep a list of decisions that were taken because of data.
::

::example On time and invented
A region paid a bonus for reports on time. Timeliness rose from 60% to 97% in two months. A data quality visit compared registers and reports: a third of the facilities had sent estimated numbers and corrected nothing later. The bonus was changed. It now depends on a match between register and report in a random check.
::

::exercise Choose indicators
A ministry asks: "Is our DHIS2 a success?" Suggest four indicators with target values for the first two years. At least one must measure use.
::answer
Example: (1) Reports complete by day 15: from 62% to 90%. (2) Difference between register and DHIS2 below 5% for three indicators in 80% of checked facilities. (3) Every district holds at least ten data meetings a year with minutes and actions. (4) Less than 20 hours without service per year. Your values depend on your starting point.
::

::check
? Which indicator measures the use of data?
* Data meetings with written actions
- Number of devices bought
- Size of the database
> Devices are an input. Use shows up in decisions.

? What is a risk of a bonus for reports on time?
* Facilities may send invented numbers
- Reports become too beautiful
- The server becomes slow
> People optimise what is rewarded. Check quality as well.
::

::summary
- Measure inputs, processes, quality, use, service and effect.
- Five to eight indicators with targets are enough.
- Visits explain the numbers.
- Reward quality and use, not only speed.
::

::read dhis2-implement, who-dqa

@lesson Costs, risks and sustainability | 45 | Sustainability
obj:
- Calculate the yearly running costs of a national system
- Prepare the transition from external to national funding
- Manage the main risks of a long-term system

### The question of year four
Projects pay for the first three years. The system must work in year four. **Sustainability** has four sides: money, people, technology and ownership. If one is missing, the others do not help for long.

### Costs that come back every year
| Cost | How to estimate |
|---|---|
| Core team | Positions × salary; the largest part in most countries |
| Hosting and network | Contract or own data centre, plus backup site |
| Devices | Number × price × 20 to 25% replacement per year |
| Data bundles or network | Facilities × monthly price |
| Training | New staff, refreshers, academies |
| Support and supervision | Visits, phone, transport |
| Upgrades and security | External help for some weeks per year |
| Paper | Registers and forms that remain |

The licence costs nothing. A national system still costs money every year. The ministry must see this number **before** the start. Compare it with the budget for health: it is usually well below one percent, and it makes the use of the rest visible.

### The transition
Start on the first day. Make a table with each cost, who pays now, and who will pay in each of the next five years. Take over in steps: for example network in year one, hosting in year two, half of the team in year three. A cost without a name in year four is a risk.

### Risks
| Risk | Measure |
|---|---|
| Key person leaves | Two people for each task, written procedures |
| Funding ends | Costs in the national budget, steps agreed in writing |
| New minister, new priorities | Show results early, support from several departments |
| Attack or data loss | Security measures, tested backup |
| A programme starts a parallel system | Governance and quick answers to requests |
| Old version without fixes | Yearly upgrade in the plan and the budget |

Review the list twice a year. A risk that nobody looks at is not managed.

### Ownership
A system belongs to those who can change it. If only external experts can add a data element, the country does not own it. Make the test simple: can the national team add a form, restore a backup and train a district without help? Where the answer is no, there is your capacity plan.

::lab dhis2-national-plan

::steps Prepare the five-year budget
1. List all yearly costs from the table and add your own.
2. Enter the present price and the source of the price.
3. Add 20% replacement for devices and a yearly increase for salaries.
4. Write for each line who pays in each year.
5. Mark lines without a payer from year three in red.
6. Discuss the red lines with planning and finance before the next budget round.
7. Present one page: total per year, share of the health budget, benefit, red lines.
8. Update the table each year before the budget discussion.
::

::example The empty line
In year four of a project, the invoice for the server arrived at a department that had never heard of it. The system was offline for nine days. Afterwards the ministry made a list of all contracts with end dates, and found three more that would end within six months: the domain name, the SMS service and the backup site.
::

::exercise Calculate
A country has 800 facilities with one device each (price 180), data bundles of 4 per month and facility, hosting for 24,000 per year, and a core team that costs 96,000 per year. Devices are replaced at 25% per year. Calculate the yearly costs of these items. Which item is the largest?
::answer
Devices: 800 × 180 × 0.25 = 36,000. Data bundles: 800 × 4 × 12 = 38,400. Hosting: 24,000. Core team: 96,000. Total: 194,400. The core team is the largest item with about half of the costs. Training, support and upgrades still have to be added.
::

::check
? DHIS2 has no licence fee. Does a national system cost money?
* Yes, every year: people, hosting, devices, network, training
- No, it is free
- Only in the first year
> Open source saves licences, not operation.

? What is the best test of national ownership?
* The national team can change, repair and teach the system without external help
- The logo of the ministry is on the start page
- The donor is satisfied
> Skills and decisions show ownership.
::

::summary
- Plan for year four on the first day.
- People are usually the largest cost.
- Each cost needs a payer in each year.
- Ownership means that the national team can change, repair and teach.
::

::read dhis2-implement, who-diig, digital-principles

@quiz
? What do you decide before a pilot begins?
* The criteria and the date for the decision to continue
- The final colours of the national report
- The names of the winners
- Nothing, because a pilot is open
> Otherwise pilots never end.

? Put the core team roles into the recommended order.
Operational lead == First
Implementer == Second
Trainer == Third
Server administrator == Fourth
> Start with a person who leads and a person who builds. Trainer and server administrator follow before the rollout.

? A district types the reports of 30 facilities. What is the main advantage of moving to facility reporting?
* Errors are seen by the people who know the register
- It is always cheaper
- Paper registers are not needed any more
- The district has no work any more
> Validation messages reach the source.

? The number of certificates proves that a training was successful.
= false
> Check whether people can do the task at work.

? 1,000 devices cost 150 each. 20% are replaced each year. What does the replacement cost per year?
* 30,000
- 150,000
- 3,000
- 15,000
> 1,000 × 150 × 0.20 = 30,000.

? Which two measures reduce the risk that a key person leaves?
* Written and tested procedures
* A second person for each key task
- A ban on leaving
- Fewer documents
> Knowledge must not be in one head only.

? Facilities receive a bonus for reports on time. Which control do you add?
* Random comparison of registers and reports
- A second bonus
- A louder alarm
- No control
> Speed without quality is worthless.

? A server contract ends in four months and no payer is named. What do you do?
* Raise it now with planning and finance and name a payer and a deadline
- Wait for the invoice
- Switch the server off early
- Ask the facilities to pay
> A line without a payer is a risk.

@exam
? A ministry wants a national DHIS2 within three months "because the donor money ends". The assessment shows no core team and two different facility lists. What do you recommend?
* Prepare first: name the team, agree on one facility list, start with a small first phase
- Start everywhere at once
- Buy more tablets
- Use both facility lists
> A fast start without people and codes leads to a system that nobody can operate.

? Which exchange should be built first in a country without common codes?
* None before a common facility list exists
- All exchanges at the same time
- The exchange with the largest system
- An exchange based on facility names
> Names are written differently in each system.

? A programme with strong support from a donor adds data elements directly on production. What is the correct reaction?
* The governance body reminds everybody of the procedure and limits the right to create metadata
- Nothing, the donor pays
- The technical team deletes them at night
- Every programme receives the same right
> Rules need support from above, and rights must follow the rules.

? An evaluation finds: reports complete 95%, dashboards opened every day, but no district can name a decision based on data. What is missing?
* A routine that connects data with decisions, such as review meetings with actions
- A faster server
- More data elements
- A new logo
> Access to data is not use.

? Which cost is most often forgotten in project proposals?
* Running costs after the project
- The price of the first devices
- The opening ceremony
- The travel of consultants
> Year four has to be in the plan.

? What is a correct description of a data processor?
* An organisation that operates the system on behalf of the owner
- The person who owns the data
- A computer chip
- Every person who reads a dashboard
> It acts only on instruction.

? A country runs one aggregate and one tracker instance. Which two things must stay equal in both?
* Facility codes and hierarchy
* Definitions of shared indicators
- The colour of the header
- The number of users
> Otherwise the transfer of totals fails.

? A public report shows "1" for deaths from a stigmatised disease in a small town. What do you publish?
* "<5" or a value for a larger area
- The exact value, because it is true
- The value 10
- The name of the clinic
> Small numbers can identify a person.

? External experts configure a new programme. How should they work?
* Together with the national team, which can repeat the work afterwards
- Alone, because it is faster
- At night, without documentation
- Only by e-mail
> The knowledge must stay in the country.

? In wave 1, completeness is 45% after three months. The agreed limit for wave 2 is 85%. What do you do?
* Pause the extension, find the causes, correct and measure again
- Start wave 2 because it is in the calendar
- Lower the limit to 40%
- Stop reporting completeness
> The criteria were set to protect the next districts.

? Usage analytics shows that one dashboard is opened 900 times a month, 850 times by the project office. What does this tell you?
* Districts hardly use it, so ask them what they need
- The dashboard is very successful
- The project office has too many computers
- The number must be wrong
> Look at who uses the data.

? The four sides of sustainability are money, people, technology and ownership.
= true
> If one side is missing, the system does not last.

@assignment A national or regional implementation plan | 100 | 12
You write an implementation or improvement plan for DHIS2 in your country, region or programme. Use the text that you prepared in the lab "Plan a national DHIS2 implementation". Do not include confidential information or personal data. If you cannot use real information, use the training country of the course and state your assumptions.

### Content
1. **Summary** on one page: problem, goal, approach, cost, decision that you need.
2. **Present situation**: architecture drawing, readiness in six areas with evidence.
3. **Target architecture** for three years with the role of each system and the masters for reference data.
4. **Governance**: bodies, mandate, change calendar, data owner, access policy.
5. **Rollout**: phases, criteria, support levels, end of the old system.
6. **People and training**: core team, training plan for one year.
7. **Monitoring**: five to eight indicators with present value, target and date.
8. **Budget for five years** with a payer for each line and marked gaps.
9. **Risks**: at least six, with measures and owners.

The plan has 10 to 15 pages. Discuss it with one person from management and one person from a facility or district, and add a paragraph about what you changed after the discussion.

@rubric
- Analysis of the present situation | 20 | Real evidence, honest marks for the six areas, clear drawing of the architecture
- Architecture and data exchange | 15 | Clear roles, one master for each type of reference data, realistic order of connections
- Governance and data protection | 20 | Bodies with mandate, change calendar, owner, rules for access and small numbers
- Rollout, people and training | 20 | Phases with criteria, support, core team, training with follow-up and skills checks
- Budget, risks and sustainability | 15 | Five years, payer for each line, gaps shown, risks with owners
- Clarity and consultation | 10 | A manager can decide with the summary; the feedback of two people was used

@checklist National implementation review
- The mandate is signed and the responsible unit is named
- One official facility list with codes is used by all systems
- The legal basis for data collection and storage is clear
- A metadata working group meets regularly and publishes decisions
- Forms change only at fixed dates
- The data owner and the access policy are known to all partners
- A core team with at least four roles exists, with deputies
- Rollout criteria are written and used
- The old reporting system has an end date
- Each facility knows whom to call for help
- Backup, security and upgrades are planned and financed
- Implementation indicators are discussed every quarter
- Each yearly cost has a payer for the next five years

@trainer
**Suggested plan for four days.** Day 1: architecture and readiness; participants draw their country and compare. Day 2: governance; play a metadata working group with real requests and time pressure. Day 3: rollout, core team and training; visit a facility or invite a nurse and a district officer. Day 4: monitoring, budget and presentation of the plans to a panel that asks critical questions.

**What participants find difficult.** Honest marks in the readiness assessment: ask for the document or the observation behind each mark. Governance without power: discuss who can say no to a minister or a donor, and how. The budget after the project: let participants present their red lines to a person who plays the ministry of finance.

**Preparation.** Collect the national digital health strategy, the data protection law, the facility list and the last evaluation of the system. Invite somebody from finance for the last day. Prepare large sheets of paper and cards for the architecture. The training works best with mixed teams: programme, HMIS, IT and district from the same country.

**Discussion questions.** Which system in your country would you close tomorrow? Who lost influence when DHIS2 was introduced? What will still work in five years if all partners leave today?

**Assessment.** Reward honest and specific plans. A plan that says "partly ready" with evidence is better than one with only good marks. Check whether numbers in the budget fit the number of facilities, whether criteria can be measured, and whether the facility view was included. In Part 9 look for owners, not only for a list of risks.

@glossary
- ADX: An international profile for the exchange of aggregate health data
- Core team: The small national team that operates and develops the system
- Data owner: The person or body responsible for data and access
- Data processor: An organisation that handles data on behalf of the owner
- Data steward: The person who cares for quality and definitions
- Data warehouse: A system that collects data from many sources for analysis
- Facility reporting: Data entry by the facility itself
- Indicator catalogue: The official list of indicators with definitions
- Interoperability: The ability of systems to exchange data and use it correctly
- Master facility list: The official list of facilities with codes
- Pilot: A limited test under real conditions with a decision date
- Readiness assessment: A check of what is in place before a start
- Steering committee: The body that sets priorities and solves conflicts
- Sustainability: The ability to continue after external support ends
- Training of trainers: Preparing people who then train others
