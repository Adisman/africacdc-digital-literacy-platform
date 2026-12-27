@course ocga-601
academy: openclinic
code: OCG 601
level: 6
levelname: Level 6 · Implementation specialist
title: OpenClinic GA Implementation Specialist
difficulty: Expert
version: Methods are independent of the release. Product details refer to OpenClinic GA 5
reviewed: December 2026
tags: implementation, readiness, workflow, requirements, migration, training, change management, UAT, go-live, sustainability
professions: manager, itsupport, admin, hmis
summary: Lead the introduction of OpenClinic GA in a hospital, from the readiness assessment to a stable and paid operation three years later.
description: This course gives you the method and the tools for the introduction of a hospital information system. You assess readiness and infrastructure, map the workflows, write requirements with priorities, plan the deployment by waves, decide about the migration of old data, train people, lead the change, run the acceptance test and the first days, and organise support, evaluation and money for the years after the project. A scenario and a planning workbook let you lead the project of an invented district hospital.
audience: Project managers, implementation partners, hospital managers, digital health officers of ministries, and senior administrators.
prereq: OCG 101, OCG 201 and OCG 301; Experience in a hospital or in a project; OCG 401 helps with the technical decisions
icon: 🧭

@intro
Sefa District Hospital buys computers for 90,000. After a year, 12 of 60 computers are in use, the laboratory writes everything twice, and the clinicians say: "The system does not work." The system works very well. The project did not work. Nobody had asked the night nurse, nobody had planned money for the second year, and the old paper book was never closed.

This course is about the work that makes the difference. It is mostly not technical. You learn to look at a hospital with open eyes, to write down what is needed and what is not, to go live in small waves, and to stay until the hospital can continue alone. Every lesson gives you a tool that you can use tomorrow: a scoring sheet, a process map, a list of requirements, a plan for the first morning. At the end, all these tools together form the implementation plan of a district hospital.

@outcomes
- Assess the readiness and the infrastructure of a hospital
- Map workflows, and design better ones with the staff
- Write testable requirements with priorities
- Plan the deployment in waves with people, time and money
- Decide which old data is migrated, and how it is checked
- Train users, and lead people through the change
- Run an acceptance test and a safe go-live
- Organise support, evaluation and sustainability

@competencies
- Listens before proposing a solution
- Says honestly what a hospital is not ready for
- Builds the ownership of the hospital, and not the dependence on a partner
- Measures the benefit with numbers that matter for care

@module Understand before you build
The hospital as it is, and the hospital as it could be.

@lesson Hospital readiness and infrastructure | 45 | Hospital Readiness Assessment; Infrastructure Assessment
obj:
- Assess readiness in six areas
- Check infrastructure with your own eyes
- Turn the result into a decision

### Six areas
| Area | Question | Sign of trouble |
|---|---|---|
| Leadership | Who decides, and who defends the project? | "The donor wants it" |
| People | Are there champions in each department? | Everybody leaves the meeting early |
| Processes | Is there one agreed way of working? | Each ward has its own form |
| Infrastructure | Power, network, rooms, computers? | One socket for the whole ward |
| Money | Who pays in year two and three? | "We will see" |
| Data | Are records and registers used today? | Registers are filled on Friday for the whole week |

Give each area 0 to 3 points: 0 = nothing, 1 = begun, 2 = works with gaps, 3 = stable. 18 points are the maximum. The sum is less important than the **lowest** value. A hospital with 3 points everywhere and 0 for money is not ready.

### Walk, do not ask
In the meeting room, everything works. Walk through the hospital at three different times: Monday 08:00, Wednesday 14:00 and Saturday 22:00. Look at:

- **Power**: where are the sockets, how long are the outages, does the generator start alone? Measure for two weeks.
- **Network**: cable or wireless, thick walls, the distance between the buildings.
- **Rooms**: heat, dust, water, light on the screen, a place for the keyboard at the bedside, theft.
- **People and paper**: who writes what, when, and where does the paper go?

### Count
For each department: patients per day, the busiest hour, people per shift, forms per patient. With these numbers you calculate workstations. A rule of thumb for planning: one workstation for one person who writes at the same time, plus 10% spare. A registration with 180 patients between 07:30 and 10:30 and four minutes per patient needs 720 minutes of work in 180 minutes, so four places.

### The decision
Three answers are possible: **go**, **go after conditions** (with date and owner), or **not now**. "Not now" is a professional answer. It saves the hospital from a failure that would block the next attempt for five years.

::diagram layers | Readiness of a hospital
Will: Leadership | Champions | Reason that everybody understands
Way: Agreed processes | Forms | Responsibilities
Means: Power | Network | Rooms | Computers
Money: Year 1 | Year 2 | Year 3
Data: Registers | Codes | Identity of patients
* Will: Without it, the other layers do not matter.
* Money: Ask for year 2 first.
::

::steps Assess a hospital in one week
1. Monday: talk with the director for one hour. Ask for the three biggest problems of the hospital, not for the wishes for the computer.
2. Monday to Wednesday: walk through all departments at different times.
3. Interview ten people from different professions, also the night shift and the cleaner of the server room.
4. Measure power and network, and count patients per hour.
5. Look at ten patient files: what is written, what is missing, how long does it take to find them?
6. Thursday: give points for the six areas, together with two people from the hospital.
7. Friday: present the result with photos. First what is good, then the lowest value.
8. Write the decision with conditions, dates and names.
::

::example Saturday, 22:00
The team had seen a perfect emergency room on Monday morning: two sockets, light, a table. On Saturday at 22:00 the table is full of injured people, the light is a telephone, and the only free socket is needed for the suction pump. The plan changes: no workstation on the table, but a computer on a small trolley with a battery for eight hours, and a paper form for the first ten minutes of an emergency. Without this walk, the hospital would have paid for a computer that stands in the way.
::

::exercise Decide
A hospital has these points: leadership 3, people 2, processes 1, infrastructure 1, money 2, data 1. The minister wants the start in eight weeks. What do you recommend?
::answer
Sum 10 of 18, no zero, three areas with 1. Recommendation: go after conditions, and not with the whole hospital in eight weeks. Offer something that can work: registration and the outpatient department in one building in 14 weeks. Conditions before the start: one agreed patient form and one registration procedure (processes, owner: head nurse, 5 weeks), power with battery and network for this building (infrastructure, owner: technical service, 8 weeks), a clean-up of the numbering of the patients (data, owner: records, 6 weeks). Write a one-page letter for the minister with the date, the reason, and what he can visit after 14 weeks.
::

::check
? Which value of the readiness assessment is the most important?
* The lowest one
- The sum
- The average
> The weakest area stops the project.

? Why do you visit a hospital on Saturday night?
* The real work looks different from the meeting on Monday
- To control the staff
- Because it is quieter
> Plans must work in the worst hour.
::

::summary
- Leadership, people, processes, infrastructure, money and data are the six areas.
- Walk at three different times, measure, and count the busiest hour.
- The lowest value decides, not the sum.
- "Not now" is a professional answer.
::

::read who-diig, digital-principles, ehealth-toolkit

@lesson Workflow assessment and process mapping | 45 | Workflow Assessment; Business Process Mapping
obj:
- Observe and draw a workflow as it is
- Find waste, risks and double work
- Design the new workflow with the staff

### See the real workflow
There are three workflows in each hospital: the one in the manual, the one that people tell you, and the real one. Observe. Stay for two hours next to the registration with a notebook, a watch and the permission of the people. Do not judge, and do not help. Write: who does what, with which paper, how long, and what happens if something is missing?

### Draw it
Use a simple form with four symbols: a box for a step, a diamond for a decision, a sheet for a paper, and an arrow. Put each person into an own lane. Write times on the arrows. A wall and sticky notes are better than software, because everybody can move a note.

### Look for four things
1. **Double work**: the name of the patient is written eleven times on one day.
2. **Waiting**: the result is ready at 11:00, and is collected at 15:00.
3. **Risk**: the allergy stands on a paper that stays in the ward.
4. **Loops**: the patient walks three times to the cash desk.

### The new workflow
Do not put a bad process on a computer. A computer makes a bad process faster and more expensive. Ask for each step: can we **remove** it, **combine** it, **change the order**, or **simplify** it? Only then ask: how does OpenClinic GA support it?

Then decide for each paper: it **ends**, it is **printed** from the system, or it **stays** for the emergency. Write a date for the end of each paper. If old and new continue in parallel without an end, people do everything twice, and they are right to be angry.

### Who designs?
The people who do the work. You ask questions, and draw. A new workflow that a consultant designed alone is ignored after two weeks.

::diagram flow | The laboratory request, before and after
Old way, paper request > Patient carries it to the cash desk
Patient carries it to the cash desk > Patient waits at the laboratory
Patient waits at the laboratory > Result on paper: 4 hours
New way, request in OpenClinic GA > Cash desk sees it
Cash desk sees it > Laboratory takes the sample
Laboratory takes the sample > Result on the screen: 70 minutes
* Patient waits at the laboratory: Three walks and two queues.
* Result on the screen: Nobody carries paper.
::

::video v-oc-opd

::steps Map one workflow in a workshop
1. Choose a workflow with a clear beginning and end, for example "from the arrival to the medicine".
2. Invite six to ten people who do the work, and no more than one boss.
3. Let them put each step on the wall, with paper and time.
4. Mark double work in red, waiting in yellow and risks in blue.
5. Let everybody choose the three biggest problems with dots.
6. Draw the new workflow for these three problems only.
7. Play it with real people and empty paper in the corridor.
8. Take photos, write the document on the same day, and send it to all who were there.
::

::example Eleven names
In a workshop at Sefa the group counts how often the name of a patient is written: registration book, card, consultation form, laboratory request, laboratory book, cash book, receipt, pharmacy form, pharmacy book, ward book, statistics sheet. Eleven times, about 14 minutes per patient, 180 patients per day: 42 hours of writing names, every day. The head nurse looks at the wall and says: "So we have five nurses who only write names." From this day on, she leads the project.
::

::exercise Improve the discharge
The discharge of today: the clinician decides at 09:00. The nurse writes the summary by hand until 11:00. The family goes to the pharmacy, to the cash desk, back to the ward, and again to the cash desk, because two services are missing on the bill. At 16:00 the patient leaves, and the bed is free. Find the problems, and propose a new workflow.
::answer
Problems: work begins only after the decision, the summary is written from other papers (double work), the bill is checked at the end, and the family walks four times (loops). The bed is blocked for seven hours. New workflow: on the day before, the clinician marks "probable discharge tomorrow". In the evening the ward checks open services and results. The summary uses the diagnoses and medicines that are already in OpenClinic GA, and the clinician completes it during the round. The pharmacy brings the medicines to the ward. The cash desk has a complete bill at 09:30. One walk for the family. Target: the bed is free at 11:00. Measure the time of the final date for one month before and after.
::

::check
? Which workflow do you document first?
* The real one that you observed
- The one in the manual
- The one of another hospital
> You can only improve what really happens.

? What do you do with a bad process?
* Improve it before you support it with a computer
- Put it on the computer as it is
- Hide it
> Otherwise the errors become faster.
::

::summary
- Observe, draw and measure the real workflow.
- Look for double work, waiting, risks and loops.
- Remove, combine, reorder and simplify before you digitise.
- Every old paper has a decision and an end date.
::

::read ehealth-toolkit, digital-principles, who-diig

@lesson Requirements gathering | 40 | Requirements Gathering
obj:
- Write requirements that can be tested
- Set priorities together with the hospital
- Compare requirements with the product

### What is a requirement?
"The system must be fast and easy" is a wish. A requirement can be tested: "The nurse finds a patient by the record number in less than 10 seconds, on the network of the ward, at 09:00."

A good form is the **user story** with conditions:

> As a **ward nurse** I want to **see the medicines that are due in the next two hours**, so that **no dose is forgotten**.
> It is fulfilled when: the list shows only my ward; it shows patient, bed, medicine, dose and time; overdue doses are marked; it opens in less than 5 seconds.

### Two kinds
- **Functional**: what does the system do? Registration, prescriptions, invoices.
- **Quality**: how well does it do it? Speed, availability, security, language, training time, work without internet.

The second kind is forgotten often, and it is the reason for most complaints.

### Priorities
**MoSCoW** has four levels:

| Level | Meaning | Example |
|---|---|---|
| Must | Without it we do not start | Register and identify patients |
| Should | Important, but there is another way for some months | Appointments |
| Could | Nice, if there is time | Photo of the patient |
| Won't now | Decided: not in this phase | Teleconsultation |

If everything is *Must*, nothing is. Allow at most 60% of the work for *Must*. The list *Won't now* is the most useful one, because it protects the project.

### Compare with the product
For each requirement, look in a test system: **fits**, **fits with configuration**, **fits with a changed workflow**, **needs an integration**, **needs development**. Ask for the reason behind the last two. Often the wish describes an old paper form and not a need.

### Change requests
After the signature, new wishes will come. This is normal. Each one gets a number, a reason, an estimate and a decision by the steering group. "Can you just quickly …" is the most expensive sentence of a project.

::diagram flow | The way of a wish
Wish > Which problem does it solve?
Which problem does it solve? > No problem: closed with thanks
Which problem does it solve? > Requirement with a test: clear
Requirement with a test > Priority by the hospital
Priority by the hospital > Compared with the product
Compared with the product > Configuration
Compared with the product > Changed workflow
Compared with the product > Decision of the steering group: development
* Requirement with a test: How do we see that it is fulfilled?
* Decision of the steering group: Cost now, and cost at each upgrade.
::

::steps Collect requirements in three weeks
1. Use the maps of the workflows as a beginning.
2. Interview each department for one hour, with the test system on the table.
3. Write user stories with conditions, in the words of the staff.
4. Add the quality requirements: speed, availability, privacy, power failure.
5. Combine doubles, and remove solutions that hide in wishes.
6. Set priorities in one workshop with all departments. Limit *Must* to 60%.
7. Compare each one with the product, and mark the result.
8. Let the steering group sign the list, with the *Won't now* part.
::

::example The button for the director
The director asks for a "red button that shows everything". Development would cost 12 days. The analyst asks: "What do you do when you have seen everything?" The answer: "I want to know every morning whether there is a problem that I must solve." Together they find four numbers: free beds, patients waiting longer than two hours, medicines below the minimum, deaths of the last day. The numbers exist in the system. They are sent to him every morning. The button was never built.
::

::exercise Repair the requirements
Rewrite: (a) "The system must be user-friendly." (b) "Clinicians need tablets." (c) "The system must never fail."
::answer
(a) "After four hours of training, 8 of 10 nurses can register a patient, open an encounter and enter vital signs without help in less than four minutes." (b) This is a solution. The need could be: "During the round, the clinician can read results and write prescriptions at the bedside." The solution can be a tablet, a laptop on a trolley or a printed list. (c) "The system is available 99% of the time between 06:00 and 22:00. A failure lasts at most four hours. For this time, each ward has a paper procedure, and the entry is completed within 24 hours."
::

::check
? Which sentence is a testable requirement?
* The laboratory list opens in less than 5 seconds at 10:00
- The system is modern
- The colours are nice
> You can measure it.

? What is the purpose of the list "Won't now"?
* It protects the project from endless wishes
- It insults people
- It hides mistakes
> A clear no is kinder than a long maybe.
::

::summary
- A requirement has a user, a goal, a reason and a test.
- Quality requirements are as important as functions.
- At most 60% is Must, and Won't now is written down.
- Compare with the product, and ask for the need behind the wish.
::

::read who-dh, ehealth-toolkit, digital-principles

@quiz
? The points are: leadership 3, people 3, processes 2, infrastructure 3, money 0, data 2. What do you recommend?
* No start before the money for the following years is clear
- Start tomorrow, the sum is good
- Buy more computers
- Ignore the zero
> The lowest value decides.

? 150 patients arrive in 150 minutes, and the registration needs 4 minutes for each. How many places do you need at least?
# 4 | four
> 600 minutes of work in 150 minutes.

? Match the problem with the example.
Double work == The name is written eleven times
Waiting == The result lies in the laboratory for four hours
Risk == The allergy stands only on a loose paper
Loop == The family goes to the cash desk three times
> Each one needs another solution.

? Which sentences are quality requirements?
* The page opens in less than 5 seconds
* The paper procedure works for four hours
- The system registers patients
- The system prints invoices
> They describe how well something works.

? Old paper and new system run in parallel without an end date. What happens?
* People do double work and lose trust
- Quality increases for ever
- The project becomes cheaper
- Nothing
> Every paper needs an end date.

? The new workflow should be designed by the consultant alone, because staff have no time.
= false
> People support what they have created.

@module Plan and prepare
Waves, data and people.

@lesson Deployment planning | 45 | Deployment Planning
obj:
- Divide the introduction into waves
- Build a realistic plan with roles and money
- Manage risks before they happen

### Big bang or waves?
A **big bang** starts everything on one day. It is short and dangerous. **Waves** start one part after the other. For most hospitals this is better:

1. **Wave 1**: registration and outpatient department
2. **Wave 2**: laboratory and pharmacy
3. **Wave 3**: cash desk and insurance
4. **Wave 4**: wards, one after the other
5. **Wave 5**: reports, export, appointments

The disadvantage: between the waves, paper and computer must work together. Describe each border: "Until wave 2, the request is printed and carried to the laboratory."

Between two waves lie at least four weeks. The next wave begins when the last one is **stable**, and not when the calendar says so. Stable means for example: 95% of the patients are registered in the system for ten days in a row, and fewer than five new problems per week.

### Roles
| Role | Task | Time |
|---|---|---|
| Steering group (director, head nurse, medical director, finance) | Decides, removes obstacles | 1 hour every two weeks |
| Project leader **from the hospital** | Leads every day | at least 50% |
| Champions, one per department and shift | Help colleagues | 4 hours per week, officially |
| Application administrator | Configuration, users | 100% |
| System administrator and deputy | Server, network | 50% |
| Partner | Method, training of trainers | decreasing |

If the time of the champions is not free, there are no champions.

### Money
Calculate **five years**, not only the purchase. Usually less than half of the cost is spent in the first year: replacement of 20% of the computers per year, power, internet, support, training of new staff, paper and toner, salaries of the administrators, backup media, and a reserve of 10 to 15%. The software has no licence fee. The work has a price.

### Risks
Write the ten biggest risks. For each: probability, damage, prevention, plan B, owner. Look at the list every two weeks. "The head nurse leaves" and "the rainy season cuts the power" belong on it, not only "the server breaks".

::diagram flow | Waves with a gate
Preparation > Gate 1: ready?
Gate 1 > Wave 1: registration and outpatients
Gate 1 > Preparation: conditions are missing
Wave 1 > Gate 2: stable for ten days?
Gate 2 > Wave 2: laboratory and pharmacy
Gate 2 > Repair and training: not stable
Repair and training > Gate 2
Wave 2 > Next waves: the same rule
* Gate 1: Power, network, accounts, training, paper procedure.
* Gate 2: Numbers decide, not the calendar.
::

::steps Make the plan
1. Write the goal with one number, for example "waiting time below 90 minutes in one year".
2. Cut the introduction into waves, and describe the border of each one.
3. Write the tasks backwards from the date of the first wave.
4. Add owner, days and dependency to each task. Double your first estimate for power and network.
5. Avoid the malaria season, elections, holidays and the end of the financial year.
6. Calculate the cost for five years, and name who pays each line.
7. Write ten risks with prevention and plan B.
8. Let the steering group sign plan, gates and money.
::

::example The gate that held
At gate 2 in Sefa, 81% of the outpatients are registered in the system, not 95%. The calendar says: laboratory on Monday. The partner wants to keep the date. The project leader shows the number and asks for three weeks. In this time she finds the reason: between 07:00 and 08:00 the clerk is alone, and writes on paper. A second person begins at 07:00. After two weeks the number is 97%. The laboratory starts later, and without one bad day. Nobody remembers the delay. Everybody remembers a hospital in the neighbourhood that started everything in one week.
::

::exercise Plan with obstacles
You plan wave 1 for 3 August. The cables will be finished in "about five weeks", six of ten champions are on leave in July, and the rainy season with power cuts begins in August. What do you change?
::answer
Double the estimate for the cables: ten weeks. A start in August has three risks at once. Move wave 1 to the middle of October, when the champions are back, the network has been tested for four weeks, and the worst rain is over. Use the time: configure the catalogues, clean the patient list, train the champions in September, and install batteries that work for two hours. Tell the steering group the new date with the three reasons and the cost of a failed start. Write "power cut longer than two hours" with plan B (paper forms, entry within 24 hours) into the list of risks.
::

::check
? When does the next wave begin?
* When the last one is stable, measured with numbers
- When the calendar says so
- When the partner has time
> The gate protects staff and patients.

? Who should lead the project every day?
* A person from the hospital
- The software company
- The donor
> The partner leaves, and the hospital stays.
::

::summary
- Waves are safer than a big bang, and each border is described.
- Gates use numbers, not dates.
- Champions need official time.
- Plan the money for five years, and the risks with a plan B.
::

::read who-diig, ehealth-toolkit, digital-principles, who-strategy

@lesson Data migration | 40 | Data Migration
obj:
- Decide which data moves to the new system
- Plan cleaning, test and control
- Avoid an unsafe mixture of old and new

### Which data?
| Data | Usual decision | Reason |
|---|---|---|
| Catalogues: services, prices, medicines, tests | Yes, cleaned | Needed on the first day |
| Staff | Yes | Accounts |
| Patients from an old system | Yes, after a search for duplicates | Keeps the record number |
| Patients on paper | At the next visit | Nobody types 40,000 cards well |
| Allergies, chronic diseases, current medicines | At the next visit, with the patient | A clinician looks at it again |
| Old laboratory results | Usually no. Keep the old system readable | High effort, little use |
| Open stock | Count on the day before the start | The old number is wrong anyway |
| Open invoices | Yes, or finish them in the old system | Money and trust |

The first question is not "Can we?" but "Who will need it, and when?"

### Paper files
At the first visit after the start: search in the system, register, write the new number on the paper file, enter allergies and chronic diseases, and put a sticker "in the system since …" on it. The paper file stays in the archive for as long as the law demands. After one year, the most frequent patients are complete, without a typing marathon.

### The steps
1. **Inventory** of the sources: old system, Excel files, card boxes.
2. **Rules**: what comes with us, from which date on, who decides?
3. **Cleaning** at the source: duplicates, impossible dates, different spellings of villages.
4. **Mapping**, as in the course about data.
5. **Trial 1** with 500 records: technical errors.
6. **Trial 2** with everything: time and counts.
7. **Check** by users: 50 random patients and 20 difficult ones.
8. **Final run** in the night before the start, with a decision point.
9. The old system becomes **read-only** and stays available for a fixed time.

### Never two truths
From the first minute of the start, new data is written only in the new system. If a clinician can choose, half of the data lands in the wrong place, and nobody can bring it together again.

::diagram flow | From the old list to the new system
Old sources > Cleaned: duplicates, dates
Cleaned > Trial 1: 500 records
Trial 1 > Cleaned: errors
Trial 1 > Trial 2: everything
Trial 2 > Check by users: 70 records
Check by users > Cleaned: errors
Check by users > Final run in the night
Final run in the night > Old system only for reading
Final run in the night > Way back: decision at 04:00
* Check by users: The records office knows the difficult cases.
* Old system only for reading: Never two truths.
::

::steps Prepare the final run
1. Freeze the catalogues one week before. Later changes are written on a list.
2. Practise the complete run twice with a stopwatch.
3. Write the plan of the night: step, minute, person, check.
4. Set the last closing time of the old system, and inform everybody.
5. Make a backup of both systems.
6. Run the migration, and compare the counts and the sums.
7. Let two users check 20 records at 03:30.
8. Decide at 04:00: start, or go back.
9. Set the old system to read-only, and keep the protocol.
::

::example 31,000 patients, 27,400 people
The old list of Sefa contains 31,000 patients. A search for duplicates with name, year of birth and village finds 3,600 probable doubles. The records team works through them for six weeks, about 90 per day, before the migration. 27,400 people arrive in the new system. In the neighbouring hospital, the list was loaded "as it is". Two years later, a nurse still opens three records for one patient, to find the one with the results.
::

::exercise Decide
The laboratory wants all results of the last eight years in the new system, 410,000 values with own codes. The programmer estimates 45 days. What do you propose?
::answer
Ask for the use: which old results did you look at in the last month, and how old were they? Usually they are younger than one year, and only for patients with chronic diseases. Proposal: the old laboratory system stays readable for two years on two computers in the laboratory and one in the medical ward. For patients with chronic diseases, the clinician enters the last important value at the next visit. If there is a strong need, migrate only the last 12 months of the ten most frequent tests, with a mapping of codes and units that the laboratory signs. Use the saved days for the connection of the analyser, because this helps every day.
::

::check
? What happens to the old system after the start?
* It becomes read-only for a fixed time
- Everybody may choose the system
- It is deleted in the same night
> Two truths are worse than one gap.

? When do allergies from paper files come into the system?
* At the next visit, asked again together with the patient
- They are typed by a student from old files
- Never
> Old information is checked at the same moment.
::

::summary
- Ask who needs the data before you ask how to move it.
- Clean duplicates before the migration.
- Two trials, a check by users, a final run with a decision point.
- From the start on, only one system is used for new data.
::

::read digital-principles, who-dqa, ocga-project

@lesson Training and change management | 45 | User Training; Change Management
obj:
- Plan training by role and shift
- Lead people through the change with respect
- Work with resistance as information

### Training that works
- **By role**: the pharmacist does not need the bed list.
- **With tasks**: "Register this patient", not "This is the menu".
- **Short and close to the start**: two times three hours in the two weeks before. What is learned in May is forgotten in August.
- **On a training system** with invented patients.
- **All shifts**, also the night. Pay the time, or give it as working time.
- **With a test**: each person shows five tasks. Who passes gets the account.
- **After the start**: a champion next to the user is worth more than another course.

Calculate it: 86 people, groups of 10, 2 × 3 hours, are 9 groups and 54 hours of teaching. Add 20% for people who were absent.

### People and change
People do not resist computers. They resist losing something: speed, status, control, or the feeling of being good at their work. A nurse with 25 years of experience suddenly types like a beginner in front of a student. This hurts.

Five things that help:

1. **Why**: a reason that matters to them, for example "fewer forgotten doses", not "digital transformation".
2. **What is in it for me**: what will be easier for *this* group?
3. **Early voice**: they chose the form and tested the list.
4. **Protection**: fewer patients per clinic for two weeks, and nobody is punished for being slow.
5. **Honesty**: "The first two weeks will be harder. In week four, we look at the numbers together."

### Resistance is information
When somebody says "This does not work here", ask: "Show me." In half of the cases you find a real error. In the other half you find a fear. Both deserve an answer.

The loudest critic is often a good champion. She sees problems early, and people listen to her.

### Talk
One message, many ways: a poster with the date and a photo of the champions, five minutes in every morning meeting, a messenger group for questions with an answer within one hour, and a word for the patients: "We are learning. Thank you for your patience."

::diagram cycle | How people learn a new way of working
Know the reason
See it from a colleague
Try it without danger
Do it with help
Do it alone
Help others
* Try it without danger: The training system with invented patients.
* Do it with help: A champion next to the user in the first days.
::

::steps Prepare a department
1. Talk with the head of the department alone: what do you hope, what do you fear?
2. Choose the champion together. Not the youngest, but the one whom others ask.
3. Show the new workflow in the department with a real case.
4. Collect worries on the wall, and answer each one within a week, also with "we do not know yet".
5. Train in small groups with tasks, all shifts included.
6. Test each person with five tasks.
7. Reduce the number of patients for the first two weeks, if possible.
8. After two and after four weeks, sit down together with numbers, and change what disturbs.
::

::example Sister Martha
Martha has been a nurse for 31 years. In the first meeting she says: "I will be retired before this works." The project leader asks her for help: "You know every mistake that can happen here. Please look for mistakes in our form." She finds 17. Eleven are changed. In the training she is slow, and she sees that the form has her words. On the first day a young clinician complains about the system. Martha says: "Doctor, sit down. I will show you." She retired a year later than planned.
::

::exercise Answer
What do you say or do? (a) A surgeon: "I am not a typist." (b) The cashiers are suddenly against the project, and nobody says why. (c) After the training, three nurses from the night shift cannot pass the test.
::answer
(a) Agree with the point: his time is expensive. Show how long it takes with templates and quick lists, let him compare with a stopwatch, and discuss which part another person may enter and which part he must sign. Look at his real needs: he gets the old operation report in ten seconds. (b) Listen in private. A frequent reason is the fear of control or the loss of a small income. Speak openly with the finance office about the new process, protect honest people, and do not accuse anybody. (c) No blame. Find out why: tired after the night, no practice with a mouse, small letters? Offer practice in pairs at 21:00, when the night is quiet, a champion in their shift, and a second test after a week.
::

::check
? When is the best time for the training?
* In the two weeks before the start, with practice
- One year before
- After the start only
> Knowledge without use disappears quickly.

? What do you do with the loudest critic?
* Listen, and invite the person to look for errors
- Exclude the person
- Ignore the person
> Critics often see the real problems first.
::

::summary
- Train by role, with tasks, close to the start and for all shifts.
- People fear losses. Give a reason, a voice and protection.
- Resistance is information. Say "Show me".
- After the start, help at the workplace is more important than courses.
::

::read digital-principles, ehealth-toolkit, who-diig

@quiz
? Which waves are a sensible beginning in most hospitals?
* Registration and outpatient department first
- All departments on one day
- Statistics first
- Archive first
> Every other module needs identified patients.

? 60 people, groups of 10, two sessions of 3 hours each. How many hours of teaching?
# 36 | thirty-six
> 6 groups × 6 hours.

? Which costs are forgotten often?
* Replacement of computers in year three
* Training of new staff
* Power and internet every month
- The purchase of the server
- The first box of new computers
> Plan five years, not one.

? Match the data with the usual decision.
Catalogue of medicines == Cleaned and loaded before the start
Allergies on paper == Asked again at the next visit
Old laboratory results == The old system stays readable
Stock == Counted on the day before the start
> The use decides, not the technical possibility.

? A champion gets no free time for the task. What will happen?
* After two weeks there is no champion
- Everything works better
- The training is not needed
- The server stops
> Time must be official.

? If a department resists, the best answer is pressure from the director.
= false
> First look for the real error or the fear behind it.

@module Start and stay
The first days, and the years after them.

@lesson Acceptance test and go-live | 45 | User Acceptance Testing; Go-Live
obj:
- Organise a test by the users
- Decide with a checklist about the start
- Lead the first days

### The acceptance test (UAT)
Technicians test whether the program runs. **Users** test whether it fits their work. The test uses scenarios from beginning to end, not single screens:

> Scenario 7: A child with fever comes on Saturday at 23:00. Registration without a birth certificate, triage, consultation, malaria test, positive result, prescription by weight, delivery, payment with insurance plan A, discharge with a control date.

For each step: expected result, real result, passed or not, comment. Test also what must **not** work: a cashier opens a laboratory result, or a prescription ignores an allergy.

Every error gets a class:

| Class | Meaning | Rule |
|---|---|---|
| A | Danger for a patient, or no work is possible | No start |
| B | Important, but another way exists | Repair within two weeks, the other way is written down |
| C | Small | On the list |

The start is allowed with 0 errors of class A, and with an agreed number of class B. **The hospital** signs, and not the partner.

### Ready for the first day?
One week before, the steering group goes through the list: accounts and tests of all users, computers and printers at every place, power and network under load, paper procedure in the red folder, catalogues signed, stock counted, support team with a duty roster, patients informed, backup and restore tested, decision about the way back. A single *no* at a critical point means: we wait.

### The first day
Start on a **Tuesday or Wednesday**, never on a Monday, a Friday or before a holiday. Plan:

- a **command room** with a table, a telephone, the problem list and coffee
- a champion or trainer for every five users, with a coloured shirt
- short meetings at 07:00, 12:00 and 17:00: what works, what does not, who does what?
- one person who only talks to the wards
- fewer planned patients for the first days

Every problem gets a number, a class, an owner and an answer. People accept a problem. They do not accept silence.

### The way back
Decide **before** the start: under which conditions do we go back to paper, who decides, until when is it possible? For example: registration stands still for more than two hours, or a danger for patients that cannot be avoided in another way. With such a plan you will almost never need it.

::diagram flow | From the test to the first week
Scenarios written with users > Acceptance test
Acceptance test > Errors repaired: class A or B
Errors repaired > Acceptance test
Acceptance test > Signature of the hospital: no class A
Signature of the hospital > Checklist one week before
Checklist one week before > New date: a critical no
Checklist one week before > Start on Tuesday
Start on Tuesday > Three short meetings per day
Three short meetings per day > Normal support: after two to four weeks
* Signature of the hospital: The user accepts, not the partner.
* Three short meetings per day: 15 minutes, standing, with the problem list.
::

::steps Lead the first day
1. 05:30: check server, network, printers and accounts. Print the lists for the paper procedure.
2. 06:30: short meeting of the support team. Everybody knows the place and the telephone number.
3. 07:00: thank the first user, and stay near the registration.
4. Watch the queue. If it grows above the agreed limit, add a person, and do not add pressure.
5. Collect problems on one list: number, place, class, owner.
6. 12:00: meeting. Solve class A at once. Tell all wards three sentences.
7. 17:00: count the registered patients, compare with the ticket numbers, and decide what changes tomorrow.
8. 21:00: visit the night shift with something to eat.
9. Next morning at 07:00: say what was solved overnight.
::

::lab ocga-golive

::example The printer
On the first morning at Sefa, everything works except one thing: the label printer of the laboratory prints half labels. After 20 minutes, 14 tubes without a label lie on the table. The technician writes the labels by hand, as in the paper procedure. The support finds the reason at 09:40: a wrong size of paper. In the acceptance test, the laboratory had used another printer. The team writes a rule: **test with the devices that will stand there**, in the room, with the real paper. Total damage: one hour. Without the paper procedure, it would have been 14 new blood samples.
::

::exercise Go or no go?
Friday before the start on Tuesday. The list says: 92% of the users have passed the test; the night shift of the maternity has not been trained; the restore test was successful; two errors of class B are open; the network in the children's ward fails for ten minutes every day; the paper procedure is printed. What do you decide?
::answer
Think in waves. If wave 1 is only registration and outpatients, neither the maternity nor the children's ward is included, so these points do not stop the start. For the 8% without a test: who is it? If they work in the outpatient department in the first week, they practise on Monday or get another task. The two class B errors need a written other way. Decision: go on Tuesday for wave 1, with conditions until Monday 16:00. If the start is planned for all departments, the answer is no: an untrained night shift in the maternity and a failing network are both critical. Write the decision with names and time.
::

::check
? Who signs the acceptance?
* The hospital
- The partner
- The programmer
> The people who will work with it decide.

? Which day is a good start?
* Tuesday
- Friday before a holiday
- Monday after New Year
> You need normal days and all colleagues after the start.
::

::summary
- Users test complete scenarios, also what must not work.
- No start with a class A error, and the hospital signs.
- Start on a Tuesday with champions, a command room and three short meetings.
- The way back is decided before the start.
::

::read ehealth-toolkit, who-diig, digital-principles

@lesson Support, evaluation and sustainability | 45 | Post-Implementation Support; Monitoring and Evaluation; Sustainability
obj:
- Organise support in three levels
- Measure use, quality and benefit
- Secure people, money and knowledge for the next years

### Support in levels
1. **Level 1**: the champion in the ward. Password, printer, "how do I …?". Solves about 70%.
2. **Level 2**: the application or system administrator of the hospital. Rights, catalogues, server.
3. **Level 3**: the partner, the project or the national team. Errors in the program, upgrades.

Each request has a number, a time and an answer. Agree on times: danger for patients 30 minutes, a department stands still 2 hours, others 2 days. Read the list every month: if the same question comes 20 times, change the page, the form or the training.

### Monitoring and evaluation
Three groups of numbers:

| Group | Question | Example |
|---|---|---|
| Use | Do people work with it? | 97% of visits are in the system on the same day |
| Quality | Is the data good? | 94% of visits have a coded diagnosis |
| Benefit | Is something better for patients? | Time to the result from 4 hours to 70 minutes |

Measure **before** the start. Without the old value, you can prove nothing. Choose three numbers of the third group, and measure them after 3, 6 and 12 months. Also ask the staff and the patients, with five questions on one page.

Write honestly what did **not** improve. The next hospital learns more from this than from the success.

### Sustainability
Five questions for the time after the project:

1. **People**: two administrators with a contract, a deputy for everybody, and a plan for the training of new staff every quarter.
2. **Money**: a line in the yearly budget of the hospital. A part of the additional income from complete invoices can pay for it.
3. **Technology**: a plan for the replacement of computers and batteries, updates, and a tested backup.
4. **Governance**: the steering group becomes a permanent committee that meets once per month and decides about changes.
5. **Knowledge**: documentation in the hospital, contact with the community of OpenClinic GA and with neighbouring hospitals.

### The partner leaves
Plan it from the beginning. In month 1 the partner leads, in month 6 both, in month 12 the hospital leads and the partner answers questions. A good sign is the week in which nobody has called the partner.

::diagram layers | What must exist after the project
People: Two administrators | Champions | Training every quarter
Money: Line in the budget | Reserve for computers
Technology: Updates | Backup | Replacement plan
Governance: Monthly committee | Change requests | Yearly report
Knowledge: Server book | Guides | Community
* Money: Without a line in the budget it is still a project.
* Governance: Somebody decides about changes when the partner is gone.
::

::steps Review the system after six months
1. Collect the numbers: use, quality and benefit, with the values from before the start.
2. Read the support list, and find the five most frequent topics.
3. Walk through the hospital again on Monday, Wednesday and Saturday night.
4. Ask 20 staff and 20 patients with the short questionnaire.
5. Search for paper that should have ended. Ask why it still lives.
6. Discuss the result with the committee: three things to improve, one thing to stop.
7. Check the money and the people for the next 12 months.
8. Share a two-page report with the staff, also with the bad news.
::

::lab ocga-implementation-plan

::example Year three
Three years after the start, the donor has gone. Sefa still works with OpenClinic GA. What is different from the hospital in the next district, where the system died after 18 months? Not the software, it was the same. Sefa has a line in the budget: 2.1% of the income. It has two administrators, one of them was a records clerk before. The committee meets on the first Thursday of each month. And there is the book with 260 change requests, 190 done, 70 refused with a reason. The director says to a visitor: "It is not a project any more. It is like water and light."
::

::exercise Evaluate honestly
After 12 months: 98% of the visits are in the system, 71% have a coded diagnosis, the waiting time has fallen from 220 to 95 minutes, the stock-outs of medicines are the same as before, and the nurses in the wards write the vital signs on paper **and** in the system. Write the conclusion in five sentences, and one action for each problem.
::answer
"The system is used for almost every visit, and the waiting time is less than half of the old one, mainly because of the second queue for repeat prescriptions. The diagnosis is coded in 71% of the visits, which is not enough for reports. Stock-outs have not changed: the levels in the system come from the first day and were never adapted. In the wards, vital signs are written twice, which costs about 40 minutes per shift. The hospital can continue, if two things are improved in the next quarter." Actions: a quick list with 40 diagnoses and a weekly number for each clinic; new minimum and order levels from the use of six months, by the pharmacist until the end of the month; a computer on a trolley for each ward, and an end date for the paper sheet in the same week.
::

::check
? Which number shows a benefit for patients?
* Time from the request to the result
- Number of accounts
- Number of computers
> Use and quality are needed, but benefit is the goal.

? Why do you measure before the start?
* Without the old value, an improvement cannot be shown
- To have more work
- It is not necessary
> Memory is not a measurement.
::

::summary
- Support has three levels, times and a list that teaches you.
- Measure use, quality and benefit, with a value from before.
- People, money, technology, governance and knowledge keep the system alive.
- Plan the exit of the partner on the first day.
::

::read who-diig, who-strategy, digital-principles, global-goods

@quiz
? Which error class stops the start?
* A: danger for a patient, or no work is possible
- B: another way exists
- C: a small error
- None
> Safety first.

? What belongs into the command room of the first day?
* The list of problems with owner and class
* Duty roster and telephone numbers
* Fixed times for short meetings
- A list of people to punish
- The price list of the pharmacy
> People accept problems, but not silence.

? Match the support level with the task.
Level 1 == Champion helps with a printer
Level 2 == Administrator changes a permission
Level 3 == The project repairs an error in the program
Committee == Decides about a change request
> Most questions are solved in the ward.

? 98% use, but stock-outs are the same as before. What do you conclude?
* The use is good, but this benefit has not been reached, so look for the reason
- The project was a complete success
- The project was a complete failure
- The number must be changed
> Honest evaluation leads to the next action.

? What is the best sign of sustainability?
* A line in the yearly budget and two trained administrators
- A new poster
- A long final report
- The partner calls every day
> It has become a normal part of the hospital.

? The way back to paper should be discussed only when a disaster happens.
= false
> Decide the conditions before the start.

@exam
? You have one week in a hospital. Which step gives you the most honest picture?
* Walking through the departments at different times and watching the work
- Reading the manual
- A meeting with the director only
- A questionnaire by e-mail
> Observe the real workflow.

? 240 patients arrive between 07:00 and 11:00. Each registration takes 3 minutes. How many places do you need at least?
# 3 | three
> 720 minutes of work in 240 minutes.

? Which statements about requirements are correct?
* They can be tested
* They have a priority set by the hospital
* They describe a need, not a solution
- They are all "Must"
- They are written after the start
> At most 60% should be Must.

? The laboratory writes requests into three books. What do you do before the configuration?
* Ask which book is really needed, and give the others an end date
- Create three books on the computer
- Forbid books today
- Ignore it
> Improve the process first.

? Match the tool with its purpose.
Readiness sheet == Decide whether and when to begin
Process map == See double work, waiting and risks
Gate == Decide with numbers about the next wave
Acceptance test == Users prove that the system fits
> Each decision has its own tool.

? In which order do you migrate patient lists?
* Clean duplicates, trial with 500, trial with all, check by users, final run
- Final run, then clean
- Check, delete, final run
- No order is needed
> Two trials show errors and time.

? The nurses say: "The new form does not work." What is the best first answer?
* "Please show me"
- "You need more training"
- "The form is correct"
- "Talk to the director"
> You find a real error or a fear.

? Gate 2 demands 95% for ten days. Today it is 88%, and the next wave is planned for Monday. What do you do?
* Find the reason, repair it, and move the wave
- Start, because the date is fixed
- Change the limit to 85%
- Stop the project
> A gate that opens for everybody is not a gate.

? The project leader should come from the software company, because they know the program.
= false
> The hospital must be able to continue without the partner.

? Which costs belong to the five-year plan?
* Salaries of the administrators
* Replacement of computers
* Training of new staff
- The salary of the software company's director
- Nothing after the first year
> The purchase is usually less than half.

? On the first day, the queue at the registration has 60 people. What is your first action?
* Add a second person or place, and use the paper procedure for urgent patients
- Shout at the clerk
- Close the hospital
- Wait until the evening
> Protect patients and staff first. Then look for the reason.

? The number of users is high, but the waiting time is the same as before. What does the evaluation report say?
* Exactly this, with the reason and an action
- Only the number of users
- Nothing
- A better number for the waiting time
> An honest report makes the next step possible.

@assignment Implementation plan for a district hospital | 100 | 12
Write the implementation plan for the introduction of OpenClinic GA in an invented district hospital with 100 to 200 beds. You can use observations from a real hospital, but no names and no patient data. The worksheet *Implementation plan* of this course helps you to collect the parts.

The plan has at most 20 pages and contains: (1) the readiness assessment with points, proof and a decision, (2) two process maps, as it is and as it will be, with times, (3) 25 requirements with test and priority, and the comparison with the product, (4) the waves with borders and gates, a time plan, roles and the money for five years, (5) the migration plan with the decision for each kind of data, (6) the training plan with a calculation of hours, and the plan for the change with one page for each critical group, (7) five scenarios for the acceptance test with classes of errors, and the checklist for the start, (8) the plan of the first day with the conditions for the way back, (9) the support levels and nine numbers for the evaluation with the values from before, and (10) the plan for the time after the partner has left. Finish with one page for the director in simple words.

@rubric
- Assessment and decision | 20 | Points have proof, and the decision is honest
- Workflows and requirements | 25 | The new workflow removes problems, and requirements can be tested
- Waves, money and risks | 20 | Gates use numbers, and five years are calculated
- People, test and start | 20 | Training covers all shifts, scenarios are complete, and the first day is planned
- Evaluation and sustainability | 15 | Benefit is measured, and the hospital can continue alone

@checklist Implementation checklist
- The readiness assessment is done, and the lowest value has a plan
- The steering group is named, and the project leader comes from the hospital
- Workflows are drawn as they are and as they will be
- Requirements are signed, with the list "Won't now"
- Power, network and rooms are tested under load
- Catalogues, prices and profiles are signed by their owners
- The first administrator password was changed, and the backup was restored
- Champions exist for each department and shift, with official time
- All users of the wave have passed the test with five tasks
- The acceptance test has no class A error, and the hospital has signed
- The paper procedure is printed and was practised
- The way back has conditions, a person and a time limit
- The values from before the start are measured
- The budget for years two and three is approved
- The date on which each old paper ends is published

@trainer
Plan five days, with one half day in a real hospital if possible. The course lives from work in groups of four to six people. Each group receives the same invented hospital, and presents a part of its plan at the end of each day. The others play the steering group and ask difficult questions.

Day 1: readiness, with the walk through the hospital or a set of photos. Day 2: process maps on the wall, requirements in the afternoon. Day 3: waves, money and migration. Day 4: training, change, acceptance test. Day 5: role play of the first day, evaluation, presentation of the plans.

The role play is the heart of the course. One person is the project leader, others are the registration, the laboratory, a critical surgeon, the director and a journalist. The trainer gives a card every five minutes: "The label printer prints half labels", "The surgeon refuses", "The queue has 70 people". After 40 minutes, ask only: "What did you decide, who knew it, and what did you forget?" Use experiences of the participants, also failures, and thank them for it. In the assessment, a plan that says "not now" with good reasons gets full points.

@glossary
- Champion: A respected colleague with official time to help others
- Change request: A numbered wish with reason, cost and decision
- Command room: The place where problems of the first days are collected and solved
- Gate: A decision point with measured conditions
- Go-live: The first day on which the system is used for real patients
- MoSCoW: Priorities Must, Should, Could, Won't now
- Process map: A drawing of steps, people, papers and times
- Readiness: The ability of a hospital to begin and to continue
- Steering group: The people who decide about goal, money and changes
- UAT: User acceptance test
- User story: A requirement in the form: as a …, I want …, so that …
- Wave: One part of the introduction with an own start
