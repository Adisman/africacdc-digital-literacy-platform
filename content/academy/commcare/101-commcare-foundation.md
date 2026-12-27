@course commcare-101
academy: commcare
code: CC 101
level: 1
levelname: Level 1 · Foundation
title: CommCare Foundations: From the First Login to the First Form
difficulty: Beginner
version: CommCare HQ and CommCare for Android, checked against the public documentation and the open-source code in December 2026. Menus and plans can change
reviewed: December 2026
tags: CommCare, CommCare HQ, project space, mobile worker, form builder, offline, synchronisation
professions: chw, chew, hmis, nurse, midwife, ict, manager, other
summary: Understand CommCare, create a project and a first application, install it on a phone and collect data safely, also without a network.
description: This course introduces CommCare for people who will use it, support it or build with it. You learn what CommCare is, how the website CommCare HQ and the phone work together, how an application is made of menus and forms, how users are created, how the app reaches the phone, and how data is collected and sent. Two simulators let you practise the phone and the form builder before you work with a real project.
audience: Community health workers, supervisors, programme officers, data staff and new application builders.
prereq: Basic use of a smartphone and a web browser; No programming knowledge is needed
icon: 📱

@intro
Awa Kamara is a community health worker in the invented village of Kora. She looks after 180 households. Until last year she carried four paper books. Now she carries one phone. The phone shows her which pregnant woman needs a visit today, it asks the right questions, and it sends the answers to the district when there is a network. The application was built by a nurse and a data officer, without writing code. The platform behind it is CommCare.

In this course you see both sides. You are Awa with the phone, and you are the data officer in front of the website. You need both views, even if you will use only one of them later. A health worker who knows where the data goes makes fewer mistakes, and a builder who knows the working day of a health worker makes better forms. The examples use the invented project *training-chw*. The names and the numbers are not real.

@outcomes
- Explain what CommCare is and which parts it has
- Find the main areas of CommCare HQ and describe a project space
- Describe an application with menus, forms and cases
- Build a simple form with different question types
- Create mobile workers and web users with suitable rights
- Install and update an application on an Android phone
- Collect, check and synchronise data, also without a network

@competencies
- Uses the phone application correctly and safely in daily work
- Creates a small and clear form that health workers understand
- Gives each person an own account with only the rights that are needed
- Finds and solves simple problems with installation and synchronisation

@module Understand CommCare
You learn the words and the parts, so that the later steps make sense.

@lesson What CommCare is and how it works | 30 | Introduction; Architecture
obj:
- Describe CommCare in simple words
- Name the parts on the phone and on the server
- Follow one form from the village to the report

### A toolbox for applications
**CommCare** is a platform for building mobile applications for people who work outside an office, for example community health workers. It was developed by the company Dimagi, and it has been used in many countries for health, nutrition, agriculture and social programmes. The source code is open. Most projects use the cloud service of Dimagi, and some governments run their own server.

CommCare is not one finished application. It is a toolbox. With it you build an application for your own programme: your questions, your language, your rules.

### The parts

| Part | Where | What it does |
|---|---|---|
| **CommCare HQ** | A website | Build applications, manage users, look at data and reports |
| **CommCare for Android** | On the phone | Runs the application, also without a network |
| **Web Apps** | In a browser | Runs the same application on a computer, with a network. It depends on the plan |
| **Server and databases** | In a data centre | Store forms and cases, prepare exports and reports |
| **Interfaces (APIs)** | On the server | Exchange data with other systems |

### Two kinds of data
A **form** is one conversation: a set of questions with answers, at one time. A **case** is the person or thing that you follow over time, for example a pregnant woman, a child or a household. The first form registers the case. Every later form can update it. At the end a form closes it. If you understand this pair, you understand CommCare.

### The way of one form
Awa visits Mariam and completes the form "Pregnancy visit". There is no network. The phone checks the answers and stores the form in an encrypted form on the device. The case of Mariam on the phone is updated at once: next visit in four weeks. In the evening Awa is near the health post. The phone sends the form to the server. The server stores it, updates the case for everybody who may see it, and the supervisor sees the visit in the report. Then the phone receives news from the server, for example a woman who was registered by a colleague.

### What CommCare is not
It is not an electronic medical record for a hospital, and it is not a national system for statistics. It can send data to such systems. The advanced course shows how.

::diagram flow | One visit from the village to the report
Visit > Form on the phone: works offline
Form on the phone > Case updated: at once
Form on the phone > Server: with a network
Server > Reports and exports
Server > Other phones: if allowed
Other phones > Visit: next contact
* Form on the phone: Encrypted until it is sent.
* Case updated: The next form already knows the new answers.
::

::video x-echis

::steps Explore CommCare before you build anything
1. Open the page of CommCare on the site of Dimagi and read what kinds of projects use it.
2. Ask in your organisation whether CommCare is already in use, and by which programme.
3. Ask for a user account in a **training project**, not in the real one.
4. Watch a health worker during one visit, on paper or with a phone. Write down what is slow.
5. Write three questions that a supervisor cannot answer today.
6. Keep these notes. They become the goals of your first application.
::

::example Four books and one phone
In the paper system of Kora, the village, the health post and the district had different numbers for the same month. The names were copied four times, and each copy added errors. With the phone, Awa writes an answer once. The health post and the district look at the same record. The first month was not faster, because everybody was learning. In the third month the visits were eight minutes shorter, and the monthly report did not exist any more as a separate task.
::

::more Words that you will hear
Dimagi: the company behind CommCare. HQ: short for CommCare HQ, the website. App: the application that you build. Build or version: a saved state of the application. Case type: the kind of thing that you follow, for example *pregnancy*. Sync: the exchange between phone and server. Domain: another word for project space, it appears in web addresses.
::

::exercise Form or case?
Decide for each item whether it is a form or a case: (a) a household, (b) today's visit to the household, (c) a child with malnutrition who is followed for three months, (d) the monthly stock count of a health post, (e) the health post whose stock is followed every month.
::answer
(a) A case, because it is followed over time. (b) A form. It updates the case of the household. (c) A case with its own type, connected with the child or the household. (d) A form. (e) A case. The stock count updates it. The question "Will I need to find this again next month?" helps: if yes, it is a case.
::

::check
? Which part of CommCare do you use to build an application?
* CommCare HQ, the website
- The camera of the phone
- The report of the supervisor
> The builder works in the browser. The phone only runs the application.

? What happens to a completed form when there is no network?
* It is stored on the phone and sent later
- It is lost
- The phone sends it by post
> The application is made for work without a network.
::

::summary
- CommCare is a toolbox for mobile applications of field workers.
- You build on the website, and the phone runs the application.
- A form is one conversation, and a case is followed over time.
- Data is stored on the phone and sent when a network is available.
::

::read commcare-site, commcare-help, commcare-academy

@lesson CommCare HQ and the project space | 35 | CommCare HQ; Projects
obj:
- Find your way through the main menu of CommCare HQ
- Explain what a project space is and what it separates
- Create a training project with sensible settings

### The project space
Everything in CommCare happens inside a **project space**: applications, users, data, reports. The name of the project space is part of the web address, for example `www.commcarehq.org/a/training-chw/`. Data is not shared between project spaces. This is the most important wall in the system. People who are not members of the project see nothing.

So you normally create two project spaces: one for **training and tests** with invented data, and one for **real work**. Do not mix them. A deleted test person in a real project confuses every report.

### The main areas
After you sign in, the menu at the top shows the areas. Which ones you see depends on your rights.

| Area | What you do there |
|---|---|
| **Dashboard** | Short ways to the most used pages |
| **Reports** | See who works, which forms arrived and what they contain |
| **Data** | Export and import data, edit and clean it, manage lookup tables |
| **Users** | Mobile workers, web users, roles, groups, locations |
| **Applications** | Build, test and publish applications |
| **Messaging** | SMS reminders and broadcasts, if they are set up |
| **Web Apps** | Use the application in the browser, depending on the plan |
| **Project Settings** | Name, time zone, privacy, subscription, connections |

### Plans
The cloud service has several subscription plans, from a free edition for practice to plans for large programmes. They differ in the number of users and in functions, for example case sharing between health workers, web applications or interfaces. Check the official comparison before you design an application. A design that needs case sharing does not work in a plan without it.

### First settings
In **Project Settings** you set the time zone and the name. The time zone decides on which day a form from 23:30 is counted. In the privacy and security part you decide, for example, whether web users need a second factor for the sign-in. For health data the answer should be yes.

### Who sees what
A person who works in the office is a **web user** with an email address. A person who collects data with a phone is a **mobile worker** with a user name. A web user can belong to several project spaces. You learn more about both in the lesson about users.

::diagram layers | Inside CommCare HQ
Your account: One sign-in with email and second factor
Project space training-chw: Training data | Test users | Applications in work
Project space kora-chw: Real data | Real users | Released applications
Platform: Shared servers and functions of CommCare HQ
* Project space training-chw: Everything here may be deleted.
* Project space kora-chw: Only released applications and trained users.
::

::steps Create a training project
1. Sign up on the CommCare site with your work email and a long, new password.
2. Choose a clear name for the project space, for example `training-` followed by the name of your programme.
3. Open **Project Settings** and set the time zone and the project name.
4. Switch on two-factor authentication for your account, and store the backup codes in a safe place.
5. Open each area of the menu once. Write one sentence about each.
6. Invite one colleague as a second administrator. One person alone is a risk.
7. Write into the project description: "Training only. No real patients."
::

::example The name that nobody understood
A partner creates the project spaces `test`, `test2` and `new-test-final`. After a year nobody knows which one is used by the health workers. A trainer deletes users in the wrong one, and 60 people cannot sign in on Monday. The team now uses a rule for names: country code, programme, purpose, for example `xx-chw-training` and `xx-chw-live`. The list with the purpose, the owner and the plan of each project space is on one page.
::

::exercise Where do you go?
In which area do you find or do the following: (a) count how many forms Awa sent this week, (b) change the text of a question, (c) download all visits of November as a spreadsheet, (d) give a new colleague access to the reports, (e) change the time zone?
::answer
(a) Reports, for example the report *User Activity* or *Daily Form Activity*. (b) Applications, in the form builder. After the change you must make a new version, otherwise the phones do not get it. (c) Data, with a form export. (d) Users, as a web user with a role that may only read reports. (e) Project Settings.
::

::check
? Why should training and real work have different project spaces?
* Data and users are completely separated, and training data cannot disturb real reports
- The phones need two batteries
- CommCare allows only ten users
> Everything in the training project may be deleted without a risk.

? You planned that three health workers share the same households. What do you check first?
* Whether the subscription plan contains case sharing
- Whether the phones have the same colour
- Whether the village has three roads
> Functions depend on the plan.
::

::summary
- The project space contains applications, users and data, and it is separated from all others.
- Keep training and real work apart.
- The menu shows only the areas that your role allows.
- Check the plan before you design.
::

::read commcare-help, commcare-academy, commcare-site

@lesson Applications: menus, forms and case lists | 35 | Applications
obj:
- Describe the structure of an application
- Plan the menus and forms for a small programme
- Explain the difference between a survey and case management

### The structure
An **application** contains **menus**. A menu contains **forms**. A form contains **questions**. On the phone the health worker sees the menus as large buttons, then the list of forms, then one question after the other.

If a menu uses **case management**, it has a **case type**, for example `pregnancy`. Then the phone shows a **case list** first: the health worker chooses a person, sees the **case detail** with the most important facts, and opens a form for this person.

### Three kinds of forms

| Form | What it does | Example |
|---|---|---|
| **Survey** | Collects answers, no case | Household water survey |
| **Registration form** | Opens a new case | Register a pregnancy |
| **Follow-up form** | Updates or closes an existing case | Pregnancy visit, record of the birth |

In a survey, each form stands alone. It is right for a question that you ask once. If you want to come back to the same person, you need a case.

### Plan on paper first
Before you touch the form builder, draw the application:

1. Who uses it, and what are the main tasks of the day? Each task becomes a menu or a form.
2. What do you follow? These are the case types.
3. Which facts must be visible in the list? For example the name, the village and the date of the next visit.
4. Which forms open, update and close the case?

A small programme needs one or two case types, two menus and four to six forms. If your drawing has 15 forms, divide the project into steps.

### Names matter
Give each menu and form a name that a health worker would say: "New pregnancy", not "ANC_REG_v2". Behind the visible name, every form and question also has a technical ID. The ID stays the same when you translate or improve the text.

### Languages
An application can have several languages. The texts are in one table, and the health worker chooses the language on the phone. The IDs and the data are the same for all languages.

::diagram tree | The application Healthy Mothers
Application: Healthy Mothers
  Menu: Pregnancies (case type pregnancy)
    New pregnancy (registers a case)
    Pregnancy visit (updates the case)
    Birth or end (closes the case)
  Menu: Tools
    Monthly stock (survey)
    Danger signs (information)
* New pregnancy (registers a case): Opens a new case of the type pregnancy.
* Birth or end (closes the case): The woman disappears from the list of open cases.
::

::steps Plan an application on one page
1. Write the goal in one sentence: "Every pregnant woman gets four contacts, and danger signs are referred on the same day."
2. List the tasks of the health worker during a normal day.
3. Mark the thing that you follow over time. This is the case type.
4. Write the form that opens it, the forms that update it and the form that closes it.
5. Choose three facts for the case list.
6. Draw the menus and show the drawing to two health workers.
7. Let them explain it back to you, and change the names that they do not use.
::

::example Two applications for one job
The first drawing in Kora has a menu for each donor project: "Project A visits", "Project B visits". A health worker looks at it and asks: "Mariam is in both projects. Do I visit her twice?" The team changes the structure. The menus follow the people and not the donors: "Pregnancies", "Children". The project is one hidden answer inside the form.
::

::exercise Draw it
A programme wants to follow children with moderate malnutrition. Health workers measure the arm of all children once, enrol the thin ones, visit them every two weeks, and stop when the child has recovered or was referred. Write the case type, the menus, the forms and three facts for the list.
::answer
Case type: `child_nutrition`, or `child` with an enrolment. Menus: "Screening and enrolment" and "My children". Forms: "Measure the arm" (registers a case only if the arm is below the limit), "Two-week visit" (updates the last measurement, the date and the next visit), "End of follow-up" (closes the case with the reason: recovered, referred, moved, died). Facts in the list: name of the child, village, date of the next visit. A coloured mark for overdue visits helps too. The screening of children who are not enrolled can be a survey, if only the number is needed.
::

::check
? Which kind of form opens a new case?
* The registration form
- The survey
- The report
> A follow-up form works with a case that already exists.

? What does the health worker see first in a menu for follow-up?
* The list of cases, to choose a person
- The database of the server
- The list of all users
> After the choice, the detail page and the form open for this person.
::

::summary
- Applications contain menus, menus contain forms, and forms contain questions.
- Case management needs a case type, a list and forms that open, update and close.
- Plan on one page and use the words of the health workers.
- One application can have several languages.
::

::read commcare-help, commcare-academy

@quiz
? What is the main difference between a form and a case?
* A form is one conversation, and a case is followed over time
- A form is digital, and a case is on paper
- A case can only be a person
- There is no difference
> A household, a child or a health post can be a case.

? Which statements about a project space are correct?
* It contains applications, users and data
* Its data is separated from other project spaces
- Every CommCare user in the world can open it
- It exists only on the phone
> Only members with rights see its content.

? A supervisor wants to follow each child with malnutrition for three months. What do you need?
* Case management with a case type for the child
- A survey without cases
- Only a printed list
- A second phone for each child
> The follow-up forms must find the same child again.

? Match the area with the task.
Applications == Change a question
Users == Create a mobile worker
Data == Download an export
Reports == See who sent forms this week
> The menu of CommCare HQ follows these tasks.

? The phone needs a network for every question of a form.
= false
> The application runs on the phone. The network is needed for the installation, for updates and for the exchange of data.

? Which name is best for a menu?
* New pregnancy
- ANC_REG_v2
- Module 1
- Project B
> Use words that the health workers say every day.

@module Build and distribute
You create a first form, give people access and bring the application to the phone.

@lesson Build your first form | 45 | Form Building
obj:
- Choose the correct question type
- Use required answers, hints and groups
- Test a form before other people use it

### The form builder
The **form builder** has three parts. On the left is the tree with all questions. In the middle or on the right are the properties of the selected question. At the top is the button to add a question. You save the form, and then you test it.

### Question types
The type decides what the phone shows and what can be entered.

| Type | Use it for |
|---|---|
| **Text** | Names and remarks |
| **Phone Number or Numeric ID** | Numbers that you do not calculate with. Leading zeros stay |
| **Integer**, **Decimal** | Counts and measurements |
| **Multiple Choice** | One answer from a list |
| **Checkbox** | Several answers from a list |
| **Date**, **Time**, **Date and Time** | Moments |
| **Label** | Text that is only read, for example an instruction |
| **Image Capture**, **Audio Capture**, **Barcode Scan**, **GPS**, **Signature Capture** | Functions of the phone |
| **Hidden Value** | Calculations that the user does not see |
| **Group**, **Question List**, **Repeat Group** | Order, several questions on one screen, repeated questions |

Use lists instead of free text whenever possible. "Kora", "kora" and "Korra" are three villages for a computer.

### The most important properties
- **Display Text**: what the health worker reads. Write a full question: "How many children under 5 live here?"
- **Question ID**: the technical name, for example `children_under5`. Use lower-case letters, digits and underscores. Do not change it after the start, because the exports use it.
- **Required**: the form does not continue without an answer. Use it for facts that you really need.
- **Hint**: a short help in smaller text, for example "Count children from 0 to 59 months".
- **Choices** have a text and a value. The value goes into the data, for example `yes`.

### A good form
Ask in the order of the conversation. Put one idea into one question. Begin with easy questions, and ask sensitive ones later, when there is trust. Remove everything that nobody uses. Each question costs a health worker time: 20 seconds, 180 households, twelve months, that is twelve hours for one useless question.

### Test early
CommCare HQ has a preview, **App Preview**, that shows the application next to the builder. Use it after every few questions. Then test on a real phone, because the size of the screen changes everything.

::diagram flow | From the idea to a tested form
Paper form > Data dictionary: ID, type, choices
Data dictionary > Form builder: questions
Form builder > App Preview: after every few questions
App Preview > Form builder: correct
App Preview > Phone test: with two health workers
Phone test > Form builder: change the words
Phone test > Release
* Data dictionary: A table with every question, its ID and its choices.
* Phone test: Watch, do not explain.
::

::steps Build the form "New pregnancy"
1. Open your application, add the menu "Pregnancies" and the form "New pregnancy".
2. Add a **Label** with the welcome text and the request for consent.
3. Add a **Text** question for the name with the ID `full_name`, and make it required.
4. Add a **Multiple Choice** question for the village with the ID `village` and a list of choices.
5. Add a **Date** question for the first day of the last period with the ID `lmp`.
6. Add a **Phone Number or Numeric ID** question for the telephone, not required.
7. Add a **Checkbox** question for danger signs, with a choice "None of these".
8. Save, open the preview, and complete the form twice: once normally, once with missing answers.
::

::lab commcare-builder-sim

::example Eighteen names for one village
The first form of a survey asks for the village with a text question. After two weeks there are 18 spellings of three villages. The data officer needs a full day to correct 400 forms, and she must guess in 30 cases. The question becomes a multiple choice list with the 41 villages of the district, and the last choice is "Another village" with a text field. Since then, the correction takes five minutes each month.
::

::exercise Choose the types
Choose the question type and write a good ID: (a) weight of a child, (b) sex, (c) which vaccines does the card show, (d) telephone number of the mother, (e) photo of the vaccination card, (f) the text "Wash your hands before you touch the child".
::answer
(a) Decimal, `weight_kg`. The unit in the ID and in the text prevents errors. (b) Multiple Choice, `sex`, with the values `female` and `male`. (c) Checkbox, `vaccines_on_card`, with one value for each vaccine and "No card". (d) Phone Number or Numeric ID, `mother_phone`. An integer would remove the first zero. (e) Image Capture, `card_photo`. Ask whether the photo is really needed, because it uses data and shows personal information. (f) Label.
::

::check
? Which type is best for a telephone number?
* Phone Number or Numeric ID
- Integer
- Decimal
> An integer loses the leading zero.

? When may you change the ID of a question?
* Before the application is used. Later it separates old and new data
- Every week
- Whenever the text is translated
> The ID is the name of the column in every export.
::

::summary
- The type decides what can be entered and how it is stored.
- Use lists, clear IDs, hints and few required questions.
- Every question costs time, so remove what nobody uses.
- Test in the preview and then on a real phone with health workers.
::

::read commcare-help, commcare-academy

@lesson Mobile workers, web users and roles | 35 | Mobile Workers; User Management
obj:
- Explain the two kinds of users
- Create accounts and roles with few rights
- Handle leaving staff and forgotten passwords

### Two kinds of people

| | Mobile worker | Web user |
|---|---|---|
| Who | Community health worker, nurse in the field | Supervisor, data officer, administrator |
| Sign-in | User name and password, for example `awa.kora` | Email address and password, second factor |
| Works with | The application on the phone | The website: reports, exports, builder |
| Created by | An administrator of the project | Invitation by email |

The full user name of a mobile worker contains the project space, for example `awa.kora@training-chw.commcarehq.org`. On the phone the short form is enough.

### One person, one account
Never let two people share an account. The report would show one person with double work, a problem could not be explained, and the cases of both would be mixed. An account costs less than one wrong decision.

### User names that last
Use a pattern, for example first name and place, or a staff number. Avoid the names of posts such as `nurse1`, because people change. Do not use the date of birth or the telephone number as a password.

### Roles
A web user has a **role**. The role says what the person may see and change. There are ready roles, for example for administrators, application editors, field implementers and people who only read. You can create your own roles. Two rules:

1. Give the least that the work needs. A supervisor needs reports, but not the user administration.
2. Look at the list of web users every three months, and remove people who have left.

### Groups and locations
With 20 people a **group** is enough, for example "Kora district". With hundreds of people use the **organization structure**: country, region, district, health post. A mobile worker is assigned to a location, and reports can be filtered by it. The structure needs a plan that contains it.

### Many users at once
You can download the list of mobile workers as a spreadsheet, add rows and upload it. This is faster than 200 clicks. The spreadsheet contains passwords, so delete it from your computer afterwards, and never send it by email.

### When somebody leaves
**Deactivate** the account on the same day. The old data stays, and the person cannot sign in any more. Then give the open cases to a colleague, otherwise the women of this village disappear from every list.

::diagram tree | People in the project training-chw
Project training-chw
  Web users
    Administrator (two people)
    Application editor
    Supervisor: reports only
  Mobile workers
    Group Kora
      awa.kora
      moussa.kora
    Group Mandi
      grace.mandi
* Administrator (two people): At least two, so that one can be ill.
* Supervisor: Sees the work of the own group.
::

::steps Create a mobile worker
1. Open **Users** and then **Mobile Workers**.
2. Create the account with a user name that follows your pattern.
3. Set a first password that is not used for anybody else.
4. Enter the first name, the last name and the group or location.
5. Give the password to the person directly, not in a group message.
6. Sign in on the phone together with the person.
7. Let the person repeat the sign-in alone.
8. Write the account, the phone number and the device into your list.
::

::example The nurse who was three people
In Lako, one account is used by three nurses, because "it is easier". In March the report shows 41 visits on one day for this account. The programme thinks that the data is invented, and it stops the payment for all three. It takes six weeks to find the truth. With three accounts the question would never have been asked.
::

::exercise Which rights?
Decide for each person: mobile worker or web user, and which rights: (a) a district supervisor who looks at the visits of 40 health workers and visits the villages herself, (b) a data officer who exports data every month, (c) a consultant who improves two forms during four weeks, (d) a student who needs numbers without names for a thesis.
::answer
(a) Web user with a role for reports of the own district. If she also completes forms in the villages, she needs an additional account as a mobile worker. (b) Web user with rights for exports, without rights for users and applications. (c) Web user with the role application editor, best in the training project, with an end date. (d) No access to the project. The data officer gives an export without names and other identifying data, after the approval that your rules demand.
::

::check
? A health worker leaves on Friday. What do you do?
* Deactivate the account and give the open cases to another person
- Delete all her data
- Give her password to the new colleague
> The data and its history must stay.

? Why should each project have at least two administrators?
* One person can be ill, on leave or gone
- CommCare is faster with two
- The second one pays
> Otherwise nobody can help in an emergency.
::

::summary
- Mobile workers use the phone, and web users use the website.
- One person has one account, and the user names follow a pattern.
- Roles give only the rights that are needed.
- Deactivate accounts on the last day, and pass on the open cases.
::

::read commcare-help, nist-csf

@lesson Install the application on the phone | 35 | Mobile Installation
obj:
- Install CommCare and the application on Android
- Explain versions and updates
- Prepare many phones and solve typical problems

### Two things are installed
1. The app **CommCare** from the Google Play Store. It is the same for all projects in the world.
2. Your **application**, for example Healthy Mothers. It is loaded into CommCare.

### From the builder to the phone
The builder changes the application all the time. The health workers must not get half-finished work. So there are three steps on the website:

1. **Make New Version** saves the present state with a number, for example version 14.
2. A tester installs this version and checks it. Its state is *In Test*.
3. If it is good, it is marked as **Released**. Phones that ask for an update get the newest *released* version.

With **Publish** next to a version you see the ways to install it: scan a barcode, enter a short code, or use a file for an installation without a network.

### On the phone
Open CommCare, choose the way of installation, and wait. The first installation needs a good network, especially if the application has pictures or sounds. Then sign in with the user name and the password of the mobile worker. After the sign-in, the phone loads the cases of this person.

### Updates
CommCare can look for updates automatically, for example once a day or once a week. This is a setting of the application. It is also possible to start the update by hand from the menu of the app. The new version is installed at the next start or sign-in. Forms that are not sent yet stay on the phone. Send them first anyway.

### Prepare many phones
Prepare 100 phones in the office, not in the training room. Charge them, update Android, install CommCare, load the application, set the screen lock, set the correct date and time zone, and put a label with a number on each one. Write a list: number of the phone, serial number, person, telephone number, date.

::diagram flow | From the builder to the phone
Change in the builder > Make New Version: number 14
Make New Version > In Test: two testers
In Test > Released: works on the real phone
Released > Update on the phones: at the next check
In Test > Change in the builder: error found
* In Test: Normal phones do not get this version.
* Released: Every phone that asks for an update gets it.
::

::steps Install the application on one phone
1. Check the date, the time zone, the battery and the free storage of the phone.
2. Install CommCare from the Google Play Store.
3. On the website open the application, choose the released version, and open **Publish**.
4. Open CommCare on the phone and choose the scan of the application barcode.
5. Hold the phone over the code and wait until the installation is finished.
6. Sign in with the account of the mobile worker.
7. Complete one form in the practice mode, not in the real one.
8. Look at the version number on the information page of the app and write it into your list.
::

::example The code that opened the wrong application
In a training, the trainer projects the barcode of the test version by mistake. 38 health workers install it and register real households for two days. The data arrives, but the version has an old list of villages. The team can repair it with an import, but it costs a week. Now each training has a page with the correct code, the name and the version number in large letters. The first exercise is: "Compare the version number on your phone with the number on the wall."
::

::exercise Find the reason
What do you check? (a) The user name is not accepted, but it works on another phone. (b) The new question is not visible on the phone. (c) The installation stops at 60%. (d) The phone shows visits from last year as "today".
::answer
(a) Which application or project is installed on this phone? The user exists only in one project space. Also check the network, because the first sign-in needs one. (b) Was a new version made and released after the change? Has the phone updated? Compare the version numbers. (c) Network and free storage. Try near a better network, or use the file for an offline installation. (d) The date of the phone is wrong. Set date and time automatically, and check which forms were saved with the wrong date.
::

::check
? A tester finds an error in version 14. Do the health workers already have it?
* No, as long as the version is not released
- Yes, always
- Only at night
> Phones get released versions only.

? What is needed for the first sign-in on a new phone?
* A network connection
- A printed form
- A second phone
> Later, the same person can sign in without a network.
::

::summary
- CommCare comes from the store, and your application is loaded into it.
- Make a version, test it, and release it only when it is good.
- Phones look for updates and get the newest released version.
- Prepare phones in the office, and keep a list with version numbers.
::

::read commcare-help, commcare-academy

@quiz
? You changed a question an hour ago. The phones still show the old text after an update. What did you forget?
* To make a new version and to release it
- To restart the server
- To delete all users
- To print the form
> Saving the form is not enough.

? Which question type stores several answers from a list?
* Checkbox
- Multiple Choice
- Label
- Integer
> Multiple Choice in CommCare allows one answer.

? Which rules are good for user accounts?
* One person has one account
* The account is deactivated on the last working day
- All nurses of a clinic share one password
- The password is sent to the group chat
> Shared accounts make the data unreliable.

? Put the steps into pairs: action and result.
Make New Version == The present state gets a number
Test on a phone == Errors are found before the release
Mark as Released == Phones get it with the next update
Publish == Codes and files for the installation
> These steps protect the health workers from half-finished work.

? A question that is not used by anybody should be removed.
= true
> It costs time in every visit.

? Which role should a supervisor have who only looks at reports?
* A role that may read the reports of the own area
- Administrator
- Application editor
- No own account, she uses the account of the director
> Give the least that the work needs.

@module Collect data every day
You work with the application like a health worker and like the person who supports her.

@lesson Data collection, saving and synchronisation | 45 | Data Collection; Mobile Workers
obj:
- Complete, save and correct a form
- Synchronise and read the messages of the app
- Protect the phone and the people in the data

### The home screen
After the sign-in, the app shows large buttons. The names can differ a little:

- **Start**: opens the menus of the application.
- **Sync with Server**: sends the finished forms and gets new data.
- **Incomplete** and **Saved**: forms that are not finished, and forms that were sent before, if the project allows it.
- **Log out**: ends the session.

At the bottom or in a message, the app says how many forms are not sent yet and when the last synchronisation took place. Look at it every day.

### Complete a form
1. Choose the menu and the person. Read the name, the age and the village aloud. Is this the right person?
2. Ask the questions as they are written. Look at the person and not only at the phone.
3. If a red message appears, read it. The app tells you what is missing or not possible.
4. At the end, finish the form. Now it is saved, and the case is updated.

If you are interrupted, save the form as incomplete, if your project allows it, and finish it on the same day.

### Without a network
Everything works. The forms wait on the phone. When there is a network, the app sends them automatically or when you press the synchronisation button. The project can set a limit for unsent forms and days. After it, the app shows a warning.

Synchronise at least **once a day**, or each time you reach a network. A form that is only on your phone is lost if the phone is lost.

### Two directions
The synchronisation sends your forms **and** gets changes from the server: new cases from colleagues, changes by the clinic, a new assignment. If a person is missing in your list, synchronise first. Then search with another spelling. Only then register.

### If you made a mistake
Do not enter the same visit a second time. Open the saved form, if your project allows corrections, or tell your supervisor which form is wrong. In the office, a person with the right can correct or archive a form on the website. The history stays.

### Protect the people
The phone contains names, illnesses and telephone numbers of your neighbours. Use the screen lock. Do not show the list to others. Log out if you lend the phone. Report a lost phone on the same day, so that the account can be closed.

::diagram flow | A day with the phone
Morning synchronisation > List of today's visits
List of today's visits > Visit: identify the person
Visit > Form saved: also offline
Form saved > Visit: next house
Form saved > Evening synchronisation
Evening synchronisation > Zero unsent forms: check
* Visit: Read the name, age and village aloud.
* Zero unsent forms: Only now the working day is finished.
::

::video v-cc-phone

::steps Your evening routine in five minutes
1. Look at the number of visits in your notebook.
2. Open the app and look for incomplete forms. Finish them or note why not.
3. Go to a place with a network, and press **Sync with Server**.
4. Wait for the message that the synchronisation was successful.
5. Check that the number of unsent forms is zero.
6. Look at the list for tomorrow.
7. Charge the phone, and lock the screen.
::

::lab commcare-phone-sim

::example The missing Mariam
Awa wants to visit Mariam, but Mariam is not in the list. Awa thinks: "I register her quickly." Then she remembers the rule and presses the synchronisation button first. After one minute Mariam appears. The midwife registered her in the clinic yesterday, with the allergy to penicillin and the date of the next appointment. A second record would have hidden this information.
::

::more For supporters: what the messages usually mean
"You have unsent forms": no network, or the last transfer was interrupted. "Could not connect": no network, wrong date on the phone, or a blocked network. "Your session has ended": sign in again. "Update available": install it when all forms are sent. If the synchronisation fails several times, write down the message, the time and the version, and do not uninstall the app.
::

::exercise Help three colleagues
(a) Moussa has 46 unsent forms and a warning. He wants to uninstall and install the app again. (b) Grace entered a birth for the wrong woman. (c) Fatou's phone was stolen an hour ago. Write what you tell each of them.
::answer
(a) "Do not uninstall. The 46 forms exist only on your phone. Charge it, go to a strong network, open the app and press the synchronisation button. Stay until it shows zero. If it fails, tell me the exact message." (b) "Thank you for telling me at once. Do not enter it again yet. Give me the name of the woman, the time and the form. I will ask the data officer to archive the wrong form, so that the first woman's case is open again. Then you enter the birth for the right woman." (c) "Are you all right? Tell me the number of the phone. I close your account now. When did you synchronise last? We will write down the visits after that time from your notebook, and you will get another phone."
::

::check
? A person is not in your list. What is the correct order?
* Synchronise, search with another spelling, then register
- Register at once
- Ask a neighbour to register
> Otherwise the same person gets two records.

? When is your working day finished?
* When the synchronisation was successful and no form is unsent
- When the battery is empty
- When the last house is visited
> Data on one phone only can be lost.
::

::summary
- Identify the person, ask as written, and finish the form.
- The app works offline, and you synchronise at least once a day.
- Do not register twice, and do not uninstall with unsent forms.
- Lock the phone, and report mistakes and losses at once.
::

::read commcare-help, digital-principles, cht

@quiz
? The app shows 12 unsent forms and you are in a village without a network. What do you do?
* Continue to work and synchronise when you reach a network
- Uninstall the app
- Write everything on paper and delete the forms
- Restore the phone to factory settings
> The forms are safe on the phone, but only there. So synchronise on the same day.

? What does the synchronisation do?
* It sends finished forms
* It gets new and changed cases
- It deletes the application
- It changes your password
> Both directions are important.

? You notice that you completed a visit for the wrong person. What is right?
* Report it with name, time and form, and let it be corrected
- Say nothing
- Enter a second visit to balance it
- Delete the app
> Wrong data for a patient can lead to a wrong treatment.

? Moussa lends his phone to his brother for a call. What should he do before?
* Lock or log out of CommCare
- Give him the password
- Delete all cases
- Switch off the synchronisation for ever
> The names and illnesses of the village are private.

? The date of the phone is wrong by one year. Is this a problem for CommCare?
= true
> The app uses the date of the phone for visits and schedules.

? How often should a health worker with a daily network synchronise?
* At least once a day
- Once a month
- Only when the supervisor visits
- Never, the server does it
> Then no more than one day of data can be lost.

@exam
? Which sentence describes CommCare best?
* A platform to build and run mobile applications for field workers
- A finished hospital information system
- A social network for nurses
- A programme that only counts vaccines
> You build your own application with it.

? Where is the data of a completed form before the synchronisation?
* On the phone
- In the report
- On the paper register
- In the email of the supervisor
> This is why daily synchronisation matters.

? Which parts belong to a project space?
* Its applications
* Its mobile workers
* Its data and reports
- The data of all other projects
- The private photos on the phones
> The project space is a separated area.

? A menu has the case type `pregnancy`. Which form closes the case?
* The form "Birth or end"
- The form "New pregnancy"
- The survey "Monthly stock"
- The report "User Activity"
> After it, the woman is no longer in the list of open pregnancies.

? You need the number of children under 5 in a household. Which type and which ID?
* Integer, children_under5
- Text, question12
- Label, children
- Date, number
> The type allows only whole numbers, and the ID explains the content.

? What is the purpose of the state "In Test" for a version?
* Testers can check it, and normal phones do not get it
- The version is deleted
- The version is only for administrators in the evening
- The server is under repair
> Release it when the tests are successful.

? Calculate: 1 useless question takes 15 seconds. 200 health workers make 25 visits per week each. How many hours are lost per week? Round to one decimal.
# 20.8 | 20,8
> 200 × 25 × 15 seconds = 75,000 seconds, divided by 3,600 = 20.8 hours.

? Match the person with the account.
Community health worker with a phone == Mobile worker
Data officer who exports data == Web user with export rights
Supervisor who reads reports == Web user with a reading role
Person who left last week == Deactivated account
> Each person has only the access that the work needs.

? Two health workers can use the same account if they work in the same village.
= false
> The reports and the responsibility would be mixed. Case sharing is the correct solution, if both need the same cases.

? A health worker cannot find the update with the new question. Which checks are useful?
* Is the new version released?
* Which version number does the phone show?
* Does the phone have a network?
- Is the paper register complete?
- Has the supervisor printed the form?
> Compare the number on the phone with the released number.

? Which question type keeps the leading zero of a phone number?
* Phone Number or Numeric ID
- Integer
- Decimal
- Checkbox
> A number type would store 0712 as 712.

? A phone is lost. What is the first action of the supporter?
* Close or change the account, so that the phone gets no more data
- Wait for one week
- Register all patients again
- Tell the police the names of the patients
> Then find out when the last synchronisation was, and complete the missing visits.

@assignment A small application for your work | 100 | 6
Plan and build a small application in a training project space. Use invented people only. Choose one simple task from your own work, for example the registration of pregnancies, a home visit, or a monthly stock count.

Hand in: (1) one page with the goal, the users, the menus, the forms and the case type, (2) a data dictionary with at least 12 questions: text, ID, type, choices and the reason why you need the answer, (3) screenshots of the form in the preview and on a phone, (4) a list of three users with their role and the reason for the rights, (5) the version number that you released and the result of a test with two other people: what did they not understand, and what did you change, and (6) half a page that explains to a health worker how to synchronise and what to do if the phone is lost. If you have no access to CommCare HQ, use the simulator and hand in the plan, the dictionary and the explanation on paper.

@rubric
- Plan | 20 | The goal is clear, and the structure follows the work of the user
- Data dictionary | 25 | Types and choices are suitable, IDs are clear, and each question has a reason
- Form | 20 | The order is natural, the words are simple, and required questions are used with care
- Users and rights | 15 | Each person has an own account and only the necessary rights
- Test and improvement | 20 | Two people tested, and the changes are explained

@checklist Before health workers use a new application
- The goal is written in one sentence, and the health workers have seen the plan
- Training and real work have separate project spaces
- Every question has a reason, a clear ID and a suitable type
- The form was tested on the cheapest phone of the programme
- Each person has an own account, and the passwords were given personally
- The version is released, and its number is written on the wall of the training room
- The phones have the correct date, a screen lock and a label
- Each health worker synchronised once under supervision
- Everybody knows what to do with unsent forms and with a lost phone
- At least two administrators exist, both with a second factor

@trainer
Plan two days for users and three days for people who will also build. Reserve at least 60% of the time for the phone in the hand. Two people share a phone only if there is no other way, because the second person learns half.

Start with a visit as a role play, without a phone. Then do the same visit with the paper form, and then with the application. The participants discover the advantages and also the new difficulties themselves. Let the group build a form with five questions together on the big screen, and make mistakes on purpose: a text question for the village, a missing "None of these", a required question that cannot be answered. Ask the group to find them.

Prepare the project space, the accounts and the phones one day earlier, and test the network of the room with several phones at the same time. Have the file for an offline installation ready. At the end of each day, every participant shows you a phone with zero unsent forms. For the assessment, let each participant complete a visit, correct a mistake and explain to a colleague what happens with the data.

@glossary
- Application: The program that you build with menus and forms
- Case: The person or thing that is followed over time
- Case list: The list on the phone from which you choose a case
- CommCare HQ: The website for building, users, data and reports
- Follow-up form: A form that updates or closes an existing case
- Form builder: The tool in CommCare HQ for creating questions
- Hidden Value: A question that calculates and is not shown
- Mobile worker: A user who works with the application on the phone
- Project space: The separated area with applications, users and data of one project
- Registration form: A form that opens a new case
- Released: The state of a version that phones may install
- Sync: The exchange of data between the phone and the server
- Web user: A user who works on the website with an email address
