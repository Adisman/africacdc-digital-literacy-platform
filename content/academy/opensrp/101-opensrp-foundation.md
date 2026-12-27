@course opensrp-101
academy: opensrp
code: SRP 101
level: 1
levelname: Level 1 · Foundation
title: OpenSRP Foundations for Community Health Teams
difficulty: Beginner
version: OpenSRP 2 (FHIR Core). Differences to OpenSRP 1 are explained
reviewed: December 2026
tags: OpenSRP, community health, Android app, register, household, patient, admin dashboard, analytics dashboard, supervision
professions: chw, nurse, midwife, public_health, data_officer, other
summary: Understand the OpenSRP system, use the Android app to register households and people, and manage health workers with the web dashboards.
description: This course introduces OpenSRP 2, an open-source system for community health and primary care. You learn what the Android app, the Admin Dashboard and the Analytics Dashboard do, and how they work together. You practise the daily work of a community health worker, from the sign-in to the registration of a household and its members. Supervisors learn to create user accounts, teams and locations, and to use the data for supportive supervision.
audience: Community health workers, nurses, supervisors, programme managers and administrators who use OpenSRP or plan to introduce it.
prereq: Basic use of an Android phone (touch, type, settings); The digital literacy track is recommended for people who are new to smartphones
icon: 📱

@intro
A community health worker knows her village better than any computer. She knows who is pregnant, who moved away and which child has not been weighed for months. But after 300 households, a notebook is no longer enough. Pages get wet, names are written twice, and at the end of the month somebody counts lines for two days.

OpenSRP is a "smart register". It looks like a list, as the paper book does, but it knows what is due. It shows the pregnant woman who needs her next contact this week, and it puts the child whose vaccine is late at the top. This course shows how the system is built, how a health worker uses it without an internet connection, and how a supervisor sees the work of the team. All people and places in the course are invented. The screens of your programme can look different, because every OpenSRP app is configured for its own programme.

@outcomes
- Explain what OpenSRP is and how version 2 differs from older versions
- Describe the tasks of the Android app, the Admin Dashboard and the Analytics Dashboard
- Sign in, set a PIN, and find your way in registers and profiles
- Register a household and its members without duplicates
- Register a patient and record a first service
- Create users, locations and teams in the correct order
- Use dashboards for supportive supervision and not for control

@competencies
- Uses the app in the household in a respectful way
- Collects complete identity data and avoids duplicates
- Protects the device and the information of the families
- Assigns health workers correctly, so that each one receives the right data
- Reads team data critically and turns it into support

@module The OpenSRP system
You begin with the idea, the history and the parts of the system.

@lesson What OpenSRP is | 30 | OpenSRP Introduction; Ecosystem
obj:
- Explain the idea of a smart register
- Distinguish OpenSRP 2 from older versions
- Name the partners and standards around OpenSRP

### From the paper register to a smart register
A paper register is easy to understand: one line for each person, one column for each service. Its weakness is that it cannot remind anybody. **OpenSRP** (Open Smart Register Platform) keeps the simple form of a list and adds three things:

1. **Tasks.** The app calculates from the date of birth or the date of pregnancy which service is due and when.
2. **Overdue marks.** People who have missed a service move to the top of the list.
3. **Guidance.** Forms ask the right questions, check the values and show what to do.

The health worker records a service once. The report, the reminder and the follow-up come from this one entry.

### Who makes it?
OpenSRP is open-source software, and it is recognised as a digital public good for health. The organisation Ona started it in 2013 and leads the development, together with partners from many countries. Programmes use it for child health, immunisation, maternal care, family planning, malaria and stock management. A ministry can use and adapt the code without paying for a licence. It still needs money for devices, servers, training and support.

### Two generations: know which one you have
This point causes many misunderstandings, because both generations have the same name.

| | OpenSRP 1 | OpenSRP 2 (FHIR Core) |
|---|---|---|
| Start | 2013 | 2023 |
| Data format | Own events and clients | FHIR resources, an international standard |
| Server | OpenSRP server, often together with OpenMRS | FHIR server, for example HAPI FHIR |
| Android app | Separate apps for each programme, much Java code | One core in Kotlin, and configuration files for each programme |
| Documentation | Older wiki pages | docs.opensrp.io |

An instruction for version 1 does not work for version 2. When you read a page or ask for help, always say which version you use. This academy teaches **OpenSRP 2**. If your programme still uses version 1, the daily work with registers, tasks and visits is similar, but configuration and server are completely different.

### Standards behind it
OpenSRP 2 uses **HL7 FHIR**, the standard for the exchange of health data. It can also use the **SMART Guidelines** of the World Health Organization, which describe care in a form that computers can read. For a health worker this is invisible. For a country it means that the data can be used by other systems.

::diagram flow | What makes a register smart
Record a birth > App calculates the schedule
App calculates the schedule > Task is due: this week
Task is due > Health worker visits: service recorded
Task is due > Task is overdue: nobody came
Task is overdue > Top of the list: visit today
Health worker visits > Next task: calculated again
* App calculates the schedule: The rules come from the national guideline.
* Top of the list: The app shows who is waiting for the longest time.
::

::video x-opensrp

::steps Find out which OpenSRP you use
1. Open the app and look at the version number on the sign-in page or in the menu.
2. Ask the programme office whether the server is a FHIR server.
3. Open docs.opensrp.io and compare the screenshots with your app.
4. Write the version, the name of the programme and the support contact on a card.
5. Keep the card in the cover of the device.
::

::example Two trainers, one name
A district invites two trainers for "OpenSRP". The first trainer has worked for years with version 1 and explains how to change a form in the code of the app. The second uses version 2 and shows a configuration file on the server. The participants are confused and think that one of them is wrong. After the first hour, somebody asks: "Which version is on our tablets?". It is version 2. From this moment the training works.
::

::exercise Paper or smart?
Take one page of your paper register. Write down three questions that you cannot answer quickly with it, and how a smart register could answer them.
::answer
Typical questions: (1) Which children need a vaccine this week? The app calculates the schedule from the date of birth and shows the due children at the top. (2) Which pregnant women have not been seen for more than four weeks? The app marks the overdue contact. (3) How many children did I see this month, by age and sex? The app counts the recorded services. A smart register cannot answer questions about things that nobody recorded, for example why a mother did not come. This still needs a conversation.
::

::check
? What is the main difference between OpenSRP 1 and OpenSRP 2?
* OpenSRP 2 stores data as FHIR resources and is configured with files on a server
- OpenSRP 2 works only with internet
- OpenSRP 2 is only for hospitals
> The two versions have the same name but a different technical basis.

? What does a "task" mean in OpenSRP?
* A service that is planned for a person, with a time in which it is due
- A question for the supervisor
- An error message
> Tasks come from the care plan of the person.
::

::summary
- OpenSRP is a smart register: it reminds, it guides and it counts.
- OpenSRP 2 is based on the standard FHIR and differs from version 1.
- The software is open source, but devices, servers and support cost money.
- Always name the version when you ask for help.
::

::read opensrp-docs, opensrp-code, smart-guidelines, dpg

@lesson How the parts work together | 30 | Architecture
obj:
- Name the three parts that people use and the parts in the background
- Follow a record from the phone to the dashboard
- Explain what happens without a connection

### Three parts for three groups of people
1. The **Android app** is for health workers. It contains the registers, the forms and the tasks. It works without internet.
2. The **Admin Dashboard** (also called FHIR Web) is a website for administrators. They create users, locations and teams there, and they can look at patients.
3. The **Analytics Dashboard** is for managers and data officers. It shows numbers for a region, a facility or one health worker.

### In the background
Four services on the server do the work that nobody sees:

- The **FHIR server** stores all records. HAPI FHIR is often used.
- **Keycloak** knows the users, their passwords and their roles.
- The **FHIR Gateway** stands in front of the FHIR server. It checks every request: who is asking, and which data belongs to this person?
- The **data warehouse** receives a copy of the data for reports.

### The way of a record
Mariama registers a baby in a house without a signal. The app stores the record on the phone, in a protected database. In the evening she comes to the health post, where the phone finds a network. The app sends the new record through the gateway to the server. At the same time it receives changes from others, for example a vaccination that the nurse has recorded in the clinic. At night the data warehouse is updated. The next morning, the district sees one more child in the dashboard.

Notice two things. The phone has a complete copy of the records of **her** area and not of the whole country. And the dashboard is always a little older than the phone.

### Why roles and locations matter
A health worker receives the data of the people in her area, because she belongs to a team, and the team belongs to a location. If this assignment is wrong, she sees an empty list or the wrong village. Many "technical problems" are really a wrong assignment.

::diagram layers | The parts of OpenSRP 2
People: Health worker | Administrator | Manager
Applications: Android app | Admin Dashboard | Analytics Dashboard
Control: Keycloak | FHIR Gateway
Data: FHIR server | Data warehouse
* FHIR Gateway: Checks who asks and gives only the data of the own team or area.
* Data warehouse: A copy for reports, usually updated at fixed times.
::

::diagram sequence | A record travels from the village to the district
actors: Health worker | Android app | Server | Dashboard
Health worker > Android app: registers a baby without internet
Android app > Android app: stores the record on the phone
Android app > Server: sends it when there is a network
Server > Android app: returns new data from others
Server > Dashboard: copy for reports, at night
::

::steps Explain the system in two minutes
1. Take a phone in your hand and say: "Everything about my area is in here, also without internet."
2. Point to the sky and say: "When there is a network, the phone exchanges data with the server."
3. Show a computer and say: "Here the office creates my account and my team."
4. Show a chart and say: "Here the district sees numbers, usually one day later."
5. Ask a colleague to repeat it in own words.
::

::example The empty list
A new health worker signs in and sees no households. The supervisor thinks that the phone is broken and sends it to the capital. It comes back after three weeks with the same result. The administrator then looks at the account: the user exists, but she is not a member of a care team. It takes two minutes to add her. After the next synchronisation, 214 households appear.
::

::exercise Where is the data now?
Say where the newest information is in each case: (a) You registered a child ten minutes ago in a village without network. (b) The nurse in the clinic recorded a vaccination this morning with a network, and your phone was offline all day. (c) The manager looks at the dashboard at noon for the work of today.
::answer
(a) Only on your phone. If the phone is lost now, the record is lost. (b) On the server and on the phone of the nurse. Your phone gets it at the next synchronisation. (c) Probably not in the dashboard yet, because the warehouse is updated at fixed times. The manager sees the state of the last update. Each chart should show this time.
::

::check
? Which part decides whether a user may see a record?
* The gateway, together with the roles in Keycloak
- The camera of the phone
- The Analytics Dashboard
> The gateway checks each request before the FHIR server answers.

? The network was away for three days. Can the health worker continue to work?
* Yes, the app works offline and sends the data later
- No, the app stops
- Only with a new phone
> The records are stored on the device until the next synchronisation.
::

::summary
- Health workers use the Android app, administrators the Admin Dashboard, managers the Analytics Dashboard.
- The phone holds the records of the own area and works offline.
- The gateway and Keycloak decide who receives which data.
- Dashboards are usually some hours behind.
::

::read opensrp-docs, fhir-gateway, keycloak, hapi-fhir

@quiz
? Which part of OpenSRP do health workers use in the household?
* The Android app
- The Admin Dashboard
- Keycloak
- The data warehouse
> The app is made for work without a connection.

? A colleague shows you an instruction to change a form in the Java code of an app. Which version is it probably about?
* OpenSRP 1
- OpenSRP 2
- DHIS2
- CommCare
> In OpenSRP 2, forms are FHIR Questionnaires that are configured on the server.

? OpenSRP can be used without any cost, because it is open source.
= false
> There is no licence fee, but devices, servers, training and support cost money.

? Match the part with its task.
Keycloak == Knows users, passwords and roles
FHIR server == Stores the health records
FHIR Gateway == Checks each request
Analytics Dashboard == Shows numbers for managers
> The first three are invisible for the health worker.

? What are advantages of a smart register over a paper register?
* It shows who is due and who is overdue
* It counts the services for the report
- It replaces the conversation with the family
- It never needs electricity
> The conversation remains the most important part of the work.

? The dashboard shows fewer registrations than the phones. What is the most likely explanation?
* The dashboard was updated before the last synchronisation
- The phones are wrong
- The families were deleted
- The network is forbidden
> Look at the time of the last update before you compare.

@module Work with the Android app
You sign in, learn the logic of registers and profiles, and register a household with its members.

@lesson The Android app: sign in, registers and profiles | 35 | Android Applications
obj:
- Sign in for the first time and protect the app with a PIN
- Use the side menu, the register and the profile
- Read the marks for due and overdue tasks

### The first sign-in
For the first sign-in you need a network, because the app must check your account and download the data of your area. This can take several minutes. Do it at the office, not in the village.

1. Open the app and enter the user name and password that you received.
2. Wait until the first synchronisation is complete. Keep the app open.
3. If your programme uses a **PIN**, choose four digits that nobody can guess. Do not use 1234 or your year of birth.
4. From now on, the PIN opens the app, also without a network.

Never give your password or your PIN to anybody, also not to the supervisor. If you forget it, the administrator can set a new one.

### Three screens that repeat everywhere
**The side menu** shows the registers of your programme, for example Households, Children, Pregnancy and Reports. It also contains the synchronisation, the language and the sign-out.

**The register** is a list of people or households. At the top is a search field for name or identifier. The list usually begins with those who are overdue. There may be filters, such as "due today" or a village.

**The profile** opens when you touch a person or a household. It shows the most important data, the tasks and the history. From here you start the forms.

### Marks for tasks

| Mark | Meaning | What you do |
|---|---|---|
| Upcoming | The service will be due later | Nothing yet. Tell the family the date |
| Due | The right time is now | Plan the visit for this week |
| Overdue | The time has passed | Visit first |
| Completed | The service was recorded | Look at the next date |
| Expired | The service is no longer useful | Ask your supervisor what to do |

The colours depend on the programme. Usually due is orange or green, and overdue is red. Colours can be difficult to see in the sun or for a person with a colour vision deficiency, so read the text too.

### Care for the device
Charge the phone at night. Take a power bank for long days. Lock the screen when you put it away. Keep it in a waterproof bag in the rainy season. Do not install games, because they use the storage and the battery.

::diagram tree | The structure of the app
Side menu
  Registers
    Households
      Household profile
        Members
        Forms
    Children
      Child profile
        Tasks
        History
  Synchronisation
  Language
  Sign out
* Household profile: Shows all members and the open tasks of the family.
* Synchronisation: Shows whether data still waits on the phone.
::

::steps Prepare for a working day
1. Charge the phone and open the app at a place with a network.
2. Start the synchronisation and wait for the confirmation.
3. Open the register and look at the overdue people first.
4. Choose eight to ten households that lie close together.
5. Check that you have what you need: thermometer, MUAC tape, forms for referral, soap.
6. Lock the phone and put it into the bag.
7. In the evening, synchronise again and check that nothing waits.
::

::example Overdue on the way
Binta plans her day by the distance of the houses, as she has always done. The app shows that two children on her way have an overdue measles vaccine, and that a woman in the opposite direction, 38 weeks pregnant, has not been seen for five weeks. She changes the order: the pregnant woman first, then the two children. The app did not decide. It showed what a notebook would have hidden on page 47.
::

::exercise Which house first?
It is 8 o'clock. You can visit five houses until noon. The register shows: (a) child, vaccine due in 10 days, (b) woman 36 weeks pregnant, contact overdue by 12 days, (c) newborn, 2 days old, first home visit due today, (d) child, growth check overdue by 3 days, (e) household registration not complete, (f) child, malnutrition follow-up overdue by 7 days. What do you do?
::answer
First (c) and (b). The first days after birth and the last weeks of pregnancy have the highest risk. Then (f), because a malnourished child can get worse quickly. Then (d) and, if there is time and the house is on the way, (e). (a) is not due yet, but you can tell the family the date when you pass. The app gives the information, and you decide with your knowledge of the families and the distance.
::

::check
? Why must the first sign-in happen at a place with a network?
* The app checks the account and downloads the data of the area
- The phone needs electricity from the network
- The PIN is printed there
> After this, the app also opens offline.

? A task is marked as overdue. What does it mean?
* The planned time for the service has passed
- The service was already given
- The person has moved away
> Visit overdue people first, if the clinical risk is similar.
::

::summary
- Do the first sign-in and the first synchronisation at the office.
- The menu leads to registers, a register to a profile, and a profile to forms.
- Read the marks and visit by risk and time, not only by distance.
- Protect the phone with a PIN and keep it charged.
::

::read opensrp-docs, digital-principles

@lesson Register a household | 35 | Household Registration
obj:
- Introduce yourself and ask for consent
- Register a household with its location and head
- Keep the list of households correct over time

### Before you touch the phone
Greet the family, sit down, and say who you are and why you come. Explain the phone in simple words: "I write in this phone and not in a book. The information helps me to remember when your child needs a vaccine. Only the health team can read it." Ask for permission. If a family does not agree, do not register them. Tell your supervisor.

Hold the phone so that the family can see what you do. Look at the people, not at the screen.

### What is a household?
Use the definition of your programme. A common one is: people who usually live together and eat from the same pot. A building with three kitchens can be three households. Agree on the definition in the training, otherwise one village has 180 and the neighbouring one 420 households with the same number of people.

### The registration
In the household register you touch the button for a new household. The usual questions are:

- Name of the household or of the head of the family
- Village, and the number or a description of the house
- Position by GPS, if your programme uses it. Wait outside until the accuracy is good
- Phone number of the family
- Water, toilet and other questions about the living conditions

First search whether the household already exists. Families move, and another health worker may have registered them.

### After saving
The new household has no members yet, or only the head. Add the members at once. A household without members is not useful for any task.

### The list is alive
A household register is not a census that is done once. Record it when a child is born, when somebody dies, moves in or moves away. Closing a record is better than deleting it. The history stays, and the person no longer appears as overdue.

::diagram flow | The first visit to a household
Greet and explain > Ask for permission
Ask for permission > Respect and report: no
Ask for permission > Search the household: yes
Search the household > Update the existing record: found
Search the household > New household: not found
New household > Location and head
Location and head > Add all members
Add all members > Thank and explain the next visit
* Search the household: By name, village and phone number.
* Add all members: Also babies and old people. They are easily forgotten.
::

::steps Register a household
1. Greet the family, explain the purpose and ask for permission.
2. Search the register for the name and the village.
3. If nothing fits, touch the button for a new household.
4. Enter the name of the head, the village and the description of the house.
5. Capture the GPS position outside, if it is asked.
6. Enter the phone number and read it back.
7. Save, and add the members one by one, starting with the head.
8. Ask at the end: "Is there anybody else who sleeps and eats here? A baby? An old person?"
::

::lab opensrp-household-sim

::example The grandmother in the back room
Health worker Yaw registers a household with four people and saves. On the way out, he hears a cough from a room at the back. The grandmother has been ill for four weeks. Nobody mentioned her, because "she does not go out". She becomes the fifth member, and Yaw refers her for a tuberculosis test. Since then, he always asks the last question: "Is there anybody else in the house?".
::

::exercise One household or two?
A man lives with his wife and three children in one house. His brother lives in the same yard with his wife. They cook separately. The grandmother eats sometimes here and sometimes there. How do you register them?
::answer
With the definition "live together and eat from the same pot", there are two households: the man with his wife and children, and the brother with his wife. The grandmother belongs to one of them only. Ask where she usually sleeps and eats, and register her there. If she is registered twice, all numbers are wrong and she gets two visits. Write the decision into the description, so that a colleague understands it.
::

::check
? A family does not want to be registered. What do you do?
* Respect the decision and inform your supervisor
- Register them without telling them
- Guess the names and dates
> Consent is the basis of trust.

? What is the first step before you create a new household?
* Search whether it already exists
- Capture the GPS position
- Ask for the phone number
> Duplicates are easier to prevent than to repair.
::

::summary
- Explain, ask for permission, and let the family see the screen.
- Use one definition of a household in the whole programme.
- Search first, then register, then add all members.
- Update births, deaths and moves as part of the daily work.
::

::read opensrp-docs, who-dh, digital-principles

@lesson Register a patient and record the first service | 35 | Patient Registration
obj:
- Register a person with a correct date of birth and identifier
- Connect the person with the household and a care plan
- Record a service and check the next task

### From member to patient
Every member of the household has a record. A person becomes a **patient** of a programme when you record a condition or a status, for example a pregnancy, a birth or a chronic disease. The app then creates a **care plan** with **tasks**. A healthy man of 30 has a record but no tasks.

### The fields that decide everything
- **Name.** Write it as on the vaccination card or the identity card.
- **Sex and date of birth.** All schedules depend on them. Look at a document. If nobody knows the exact date, use the estimate that your app offers, and mark it.
- **Identifier.** It can be a national number, the number of the vaccination card or a number that the app creates. Read it twice. If the app says that the number exists already, do not change a digit to continue. Search for the person with this number.
- **Relationship** to the head of the household, and the mother or caregiver of a child.

### The first service
Open the profile, choose the form and answer the questions in the given order. A question can appear or disappear because of your answers. If the app shows a warning, read it aloud. "Temperature 73" is probably 37. When the form is complete, save it.

### What should happen now?
Look at the profile again. The service is in the history, and the next task has a date. Tell this date to the family. If no task appears after a minute, check the date of birth or the date of the last menstrual period. A wrong date is the most frequent reason. Then inform your supervisor.

### Correct mistakes honestly
Everybody makes mistakes. Correct the data with the edit function of the app if your programme allows it. If you recorded a service for the wrong person, call your supervisor. Never "repair" a mistake by recording a second service.

::diagram flow | From a person to a care plan
Household member > Pregnancy or birth recorded
Pregnancy or birth recorded > Care plan created: by the app
Care plan created > Tasks with dates
Tasks with dates > Service recorded: form
Service recorded > Task completed
Task completed > Next task becomes due
* Care plan created: The rules come from the guideline of the country.
* Task completed: The form closes the task. You do not tick it by hand.
::

::video v-o-visit

::steps Register a newborn
1. Ask the mother for permission and congratulate the family.
2. Open the household and check that the mother is a member.
3. Add the baby with the name or the temporary name rule of your programme.
4. Enter sex and the exact date of birth from the birth card.
5. Choose the mother as the caregiver.
6. Record the birth weight and the vaccines that were given at birth.
7. Save, open the profile and read the next tasks.
8. Tell the mother the dates, and write them on the card.
::

::example One digit
The app says that the card number 40127 belongs to another child. The health worker is in a hurry, types 40128 and continues. Two weeks later the real child with the number 40128 arrives. The nurse sees vaccines that this child never received, and does not vaccinate. One changed digit has damaged two records. The correct way was to search for 40127. It was the same child, registered by a colleague in the clinic.
::

::exercise Find the reason
You registered a girl, and no vaccination task appears. In the profile you read: born 12 March 2006. She lies in the arms of her mother and is four weeks old. What happened, and what do you do?
::answer
The year is wrong. She was probably born on 12 March of this year, and the year 2006 was typed or selected by mistake. For a person of 20 years the app creates no tasks for child vaccination. Correct the date of birth with the edit function and compare it with the birth card. Then look again at the tasks. If the app does not calculate them again, inform your supervisor, because the care plan may have to be created again.
::

::check
? The app says that an identifier already exists. What do you do?
* Search for the person who has this identifier
- Change one digit and continue
- Leave the field empty and tell nobody
> The person may already be registered.

? Who marks a task as completed?
* The app, when the form for the service is saved
- The family
- The health worker by hand at the end of the month
> The form is the proof of the service.
::

::summary
- A person becomes a patient when a condition or status starts a care plan.
- Date of birth and identifier need two looks.
- The form closes the task, and the next task gets a date.
- Correct mistakes openly, and never with a second service.
::

::read opensrp-docs, who-dh, smart-guidelines

@quiz
? You need to visit a village without network for two days. What do you do before you leave?
* Synchronise and charge the phone
* Look at the due and overdue people
- Delete old records to save space
- Give your PIN to a colleague
> Offline work begins with a good preparation.

? The household register of a village has 40% more households than the last census. What is a likely reason?
* Different definitions of a household, or duplicates
- The village has become smaller
- The phones are too old
- The network was good
> Agree on the definition and search before you register.

? Which data decide the vaccination schedule of a child?
* The date of birth and the vaccines already given
- The name of the head of the family
- The colour of the house
- The phone number
> A wrong date of birth gives wrong tasks.

? A person moves to another district. Closing the record is better than deleting it.
= true
> The history stays, and the person is no longer shown as overdue.

? What do you say when you explain the phone to a family?
* What you write and why
* Who can read the information
- That registration is an order of the police
- Nothing, because it takes time
> Clear words create trust.

? Put the screen and its purpose together.
Side menu == Choose a register
Register == Find a person or household
Profile == See data, tasks and history
Form == Record a service
> This structure is the same in every programme.

@module Tools for administrators and managers
The app works well only when accounts, teams and locations are correct and when the data is used.

@lesson The Admin Dashboard: users, locations and teams | 40 | Admin Dashboard; Health Worker Management
obj:
- Create users, locations, teams and care teams in the right order
- Manage the life of an account
- Find the reason when a health worker sees no data

### Five things that must fit together

| Term | Meaning | Example |
|---|---|---|
| User | An account with a name, a password and a group | m.kamara |
| Location | A place in the hierarchy | Region > District > Health post > Village |
| Organization or team | A group of staff that works at a location | Health post Mandi |
| Care team | The staff who share the care for the same people | CHWs of Mandi North |
| User group | A set of permissions | Provider, Super Admin |

A health worker gets data through a chain: the user belongs to a care team, the care team belongs to an organization, and the organization is assigned to a location. If one link is missing, the phone stays empty.

### The right order
1. Create the locations from the top to the bottom.
2. Create the organizations.
3. Create the users, with their user group and credentials.
4. Create the care teams, with the members and the managing organization.
5. Assign each organization to its location.
6. Check with a test: sign in as one health worker and look at the register.

The exact order can differ in your version. Some programmes prepare the lists in a spreadsheet and load them with a script. This is faster and safer for more than 50 users, but every name and every parent location must be correct.

### The life of an account
Create accounts only with a signed list from the district. Use one rule for user names. Give the first password in person or in a sealed envelope, and ask the user to change it. When a health worker leaves, **disable** the account on the same day. Do not give it to the successor. The records carry the name of the person who wrote them. When somebody moves to another village, change the care team, and tell the person to synchronise first with the old team, so that no data is lost.

### Look at patients
Administrators can open patient records in the dashboard. Use this only for support, for example to check whether a record arrived on the server. It is not a tool for curiosity.

::diagram tree | The chain from the account to the data
Location: Mandi
  Organization: Health post Mandi
    Care team: CHWs Mandi North
      User: m.kamara
      User: b.sesay
    Care team: CHWs Mandi South
      User: y.mensah
* Location: The lowest place that the staff should work with.
* Care team: The people who share the same patients.
::

::steps Add a new health worker
1. Take the signed request and check the name, phone number and village.
2. Open the user management and add the user with the naming rule.
3. Choose the user group for health workers.
4. Set a temporary password that must be changed.
5. Open the care team of the village and add the user as a member.
6. Check that the care team has a managing organization and that this organization has a location.
7. Let the health worker sign in beside you and wait for the first synchronisation.
8. Compare the number of households with the number that you expect.
::

::example Fifty new health workers on Friday
A programme creates 50 accounts on Friday afternoon. On Monday, 14 people see empty registers. The administrator checks each link of the chain with a table: user, care team, organization, location. For 11 people the care team has no managing organization. For three, the user name was typed with a capital letter in the list and without it in the system. After one hour all 50 can work. The table becomes a permanent tool.
::

::exercise Which link is missing?
(a) A health worker cannot sign in at all. (b) She signs in, but the register is empty. (c) She sees the households of the neighbouring village. (d) She sees her households, but not the ones of her colleague with whom she shares the village.
::answer
(a) The user: name, password, disabled account or missing user group. (b) The care team, the managing organization or the location is missing. (c) She is in the wrong care team, or the organization is assigned to the wrong location. (d) The two colleagues are in different care teams. If they share the same people, they need the same team, or the programme must use another rule for the synchronisation, for example by location.
::

::check
? A health worker leaves the programme. What do you do with the account?
* Disable it on the same day
- Give it to the next health worker
- Leave it for the statistics
> The successor gets an own account.

? Which statement about the chain is correct?
* The user belongs to a care team, the care team to an organization, and the organization to a location
- The location belongs to the user
- The patient creates the care team
> A missing link gives an empty register.
::

::summary
- Users, care teams, organizations and locations form a chain.
- Create the places first, and test with one real sign-in.
- Every person has an own account that is disabled when the person leaves.
- Check the chain before you think of a broken phone.
::

::read opensrp-docs, keycloak, fhir-gateway

@lesson The Analytics Dashboard and supportive supervision | 35 | Analytics Dashboard; Health Worker Management
obj:
- Read indicators from the national level to one health worker
- Judge whether a number is reliable
- Use data for a supportive conversation

### What you can see
The Analytics Dashboard uses the copy of the data in the warehouse. Usual views are: registered households and people, services by month, due and overdue tasks, coverage of vaccines or antenatal contacts, and the activity of health workers. You can go from the country to the district, to the team and to one person. OpenSRP does not prescribe one tool. The programme decides which one is connected, so the pages look different from country to country.

### Three questions before you judge
1. **When was the data updated?** A chart from Sunday does not show Monday.
2. **Did all phones synchronise?** A health worker with zero visits may have worked hard in a village without a network.
3. **What is the denominator?** 40 visits are a lot for a team with 45 due tasks, and few for one with 200.

### Numbers are a reason to talk
**Supportive supervision** means that the supervisor helps the health worker to do the work better. A list with red numbers sent by phone is not supervision. Go there, or call, and ask first: "What went well? What was difficult?". Then look at the data together.

| The data shows | Possible reason | Support |
|---|---|---|
| No synchronisation for 10 days | No network, broken phone, no data credit | Find a place with a network, repair, credit |
| Many overdue tasks | Too many households, long distances, illness | Share the area, plan the route together |
| Many visits, all on the last day of the month | Data was entered later from paper | Practise the use during the visit |
| Visits of two minutes | Form filled without a real visit, or a very experienced worker | Observe one visit together |

### What you must not do
Do not publish a ranking of health workers with names. Do not connect payment to a number that people can produce by typing. Both make the data worse. If you set targets, set them together with the team, and look at quality as well as quantity.

::diagram cycle | A month of supportive supervision
Look at the data > Choose two topics > Visit or call > Listen first > Agree on one change > Give help > Look at the data again
* Listen first: The health worker often knows the reason already.
* Agree on one change: One change that is really made is better than ten on paper.
::

::steps Prepare a supervision visit with data
1. Open the dashboard and note the date of the last update.
2. Look at the last synchronisation of each health worker in the team.
3. Choose one success and one difficulty for each person.
4. Think of two possible reasons for the difficulty.
5. Take what may be needed: data credit, power bank, printed schedule.
6. During the visit, observe one household visit with permission of the family.
7. Agree on one change, write it down, and set a date to look again.
::

::example The best health worker with the worst number
Fanta has 38 overdue tasks, the highest number in the district. The supervisor expects a problem of motivation. During the visit he learns that a bridge was destroyed by the flood. The 38 people live on the other side, and the way is now 14 km longer. Together with the chief they find a boat for two days per month. Three weeks later, six tasks are overdue. A telephone call with a reproach would have lost a very good health worker.
::

::exercise Plan the conversation
A health worker has these numbers for November: 61 visits, 58 of them on 29 and 30 November, average length of a form 1 minute 40 seconds, three phones in the team were replaced in October. Write three questions that you would ask, and the support that you could offer.
::answer
Questions: "How did the change of the phone go for you?", "Can you show me how you record a visit in the house?", "What happened at the beginning of November?". Possible reasons: the new phone was not ready, she worked with paper and typed everything at the end of the month, or she is afraid of making mistakes in front of the family. Support: go with her to three households and let her use the app while you are there, check that the phone is set up correctly, and agree that she records at least five visits in the house next week. Do not begin with an accusation about false data. If the visits did not take place, you will find out during the common visits.
::

::check
? A health worker shows zero visits this week. What do you check first?
* The date of the last synchronisation
- The salary list
- The size of the village
> The work may still be on the phone.

? Why is a public ranking of health workers harmful?
* People begin to produce numbers instead of care
- The colours are difficult to print
- The dashboard cannot sort names
> Data of good quality needs trust.
::

::summary
- Check the date, the synchronisation and the denominator before you judge a number.
- Data is a reason for a conversation.
- Listen first, then agree on one change and give help.
- Rankings and payment for clicks destroy the quality of the data.
::

::read opensrp-docs, who-rhis, digital-principles

@quiz
? In which order do you create the parts for a new health post?
* Location, organization, user, care team, assignment, test
- Test, user, patient, location
- Patient, care team, password
- User, visit, location
> The place must exist before a team can be assigned to it.

? A health worker sees the people of the wrong village. What is probably wrong?
* The care team or the location of the organization
- The language of the phone
- The PIN
- The battery
> The chain leads to the wrong place.

? Which information should every dashboard show?
* The date and time of the last update
- The name of the server room
- The number of colours
- The password of the administrator
> Without the date, nobody knows how old the numbers are.

? Which reasons can explain zero visits in the dashboard although the health worker worked?
* No synchronisation because of a missing network
* A broken or lost phone
- The visits were too good
- The families were friendly
> Ask and look at the last synchronisation.

? Two colleagues may share one account if they work in the same village.
= false
> Each entry must show who wrote it, and the shared password is a risk.

? Match the observation with a supportive reaction.
Many overdue tasks == Plan the route or share the area
No synchronisation == Find a place with a network
Very short forms == Observe one visit together
Good result == Say it and learn from it
> Support begins with understanding the reason.

@exam
? A pregnant woman is recorded in the app. What creates the plan for her next contacts?
* The rules of the care plan, based on the dates that you enter
- The memory of the health worker
- The Admin Dashboard by hand
- The phone company
> The app calculates tasks from the guideline of the programme.

? Which statements about OpenSRP 2 are correct?
* It stores data as FHIR resources
* The Android app works offline
- It needs a paper register on the server
- It is the same as OpenSRP 1 with another colour
> The technical basis changed completely.

? You record a vaccination for the wrong child. What do you do?
* Tell the supervisor and correct both records
- Record the same vaccine for the right child and forget the other
- Delete the app
- Change the name of the child
> The wrong child would miss a real vaccine.

? The phone was stolen with three days of data that were not synchronised. Which measure would have limited the loss?
* Synchronising every evening
- A longer password
- A larger screen
- Fewer households
> Data that is only on the phone can be lost.

? Where are new user accounts for health workers created?
* In the Admin Dashboard
- In the household register
- In the Analytics Dashboard
- In the camera app
> The accounts are stored in Keycloak.

? A health worker wants to know which families she should visit today. Where does she look?
* In the register, at the due and overdue marks
- In the settings of the phone
- In the Admin Dashboard
- In the data warehouse
> The register is sorted so that overdue people are easy to find.

? The first synchronisation of a new phone should be done in the village without a network.
= false
> It needs a good network, because all data of the area is downloaded.

? What is the first thing to do in a new household?
* Greet, explain the purpose and ask for permission
- Capture the GPS position
- Take a photo of the family
- Ask for the identity card
> Trust comes before data.

? A team has 40 completed visits. Which number do you need to judge this?
* The number of visits that were due
- The number of phones
- The number of villages in the country
- The age of the supervisor
> The denominator gives the meaning.

? Match the person with the tool.
Community health worker == Android app
Administrator == Admin Dashboard
District manager == Analytics Dashboard
Family == Card with the next date
> Everybody needs the information in a suitable form.

? Which reasons can lead to a duplicate person?
* Nobody searched before the registration
* An identifier was changed to avoid a warning
- The person was visited twice
- The phone was charged
> Two visits belong to one record.

? Who is allowed to read the records of a family?
* Members of the health team who need them for their work
- Everybody in the village
- The phone shop
- All users of the country
> The gateway and the roles support this rule, and the staff must respect it.

@assignment From an empty phone to a working team | 100 | 4
Imagine that Mandi District starts with OpenSRP in one health post with two villages, one nurse, one supervisor and four community health workers. Prepare the start.

Hand in a document with: (1) a drawing of the location hierarchy, the organization, the care teams and the users, (2) the order of the steps in the Admin Dashboard and a test table for each user, (3) your definition of a household with two difficult examples, (4) the words with which a health worker explains the phone to a family, at most 80 words, (5) the registration data of one invented household with five members, one of them pregnant and one a newborn, and the tasks that you expect, (6) a plan for the first day of a health worker with ten households, with reasons for the order, and (7) a supervision plan for the first month with three indicators and the support that you will give. If you have a training system, add screenshots with invented data only.

@rubric
- Structure of teams and locations | 25 | The chain is complete for every user, and the test table would find a missing link
- Household and registration | 20 | The definition is clear, all members are included, and identity data is complete
- Communication and consent | 15 | The words are simple, honest and respectful
- Expected tasks and daily plan | 20 | The tasks fit the ages and dates, and the order follows risk and time
- Supervision | 20 | Indicators have denominators and dates, and the reaction is support

@checklist Ready to start with OpenSRP
- I know which version and which app my programme uses
- I can sign in, set a PIN and synchronise
- I explain the phone and ask for permission in every household
- I search before I register a household or a person
- I check the date of birth and the identifier twice
- I look at the next task after every service
- I synchronise at least once a day when there is a network
- My phone has a screen lock and no private apps that use the storage
- I know whom to call when the register is empty or the phone is lost
- As a supervisor, I check date, synchronisation and denominator before I judge

@trainer
Plan two days for health workers and one more day for administrators and supervisors. Do not begin with the phone. Begin with a page of the paper register and ask the participants what is difficult with it. Then show the same page in the app.

On the first day every participant signs in, sets a PIN and registers two invented households. Prepare role cards for families, for example a family that refuses, a family with twins, and a family with a grandmother who is not mentioned at first. On the second day the participants go to real households near the training site, in pairs, with the permission of the families and with a separate training environment. Never use the production server for exercises.

For the administrators, prepare a table with five deliberate errors in the chain of user, care team, organization and location. The groups must find them. Watch for two frequent problems: participants who are afraid to touch the phone, and participants who look only at the phone and no longer at the family. For the assessment, observe one complete household registration with the checklist. The behaviour towards the family counts as much as the data.

@glossary
- OpenSRP: Open Smart Register Platform, an open-source system for frontline health workers
- FHIR: An international standard for the exchange of health data
- Register: A list of households or people in the app
- Profile: The page of one person or household with data, tasks and history
- Task: A planned service with a time in which it is due
- Care plan: The set of tasks for a person, created from the guideline
- Synchronisation: The exchange of data between the phone and the server
- Admin Dashboard: The website for users, locations and teams
- Analytics Dashboard: The pages with numbers for managers
- Care team: The staff who share the care for the same people
- Organization: The team that is assigned to a location
- Keycloak: The service that manages users, passwords and roles
- Supportive supervision: Supervision that helps staff to improve
