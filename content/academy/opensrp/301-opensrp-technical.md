@course opensrp-301
academy: opensrp
code: SRP 301
level: 3
levelname: Level 3 · Configuration, development and operations
title: Configuring, Developing and Operating OpenSRP 2
difficulty: Expert
version: OpenSRP 2 (FHIR Core), FHIR R4, HAPI FHIR, Keycloak 22, FHIR Gateway, Android FHIR SDK. Always compare with the compatibility matrix of the documentation
reviewed: December 2026
tags: FHIR, Questionnaire, StructureMap, PlanDefinition, HAPI FHIR, Keycloak, FHIR Gateway, Kotlin, Android FHIR SDK, encryption, DHIS2, OpenMRS
professions: ict, other
summary: Configure an OpenSRP 2 application with FHIR resources, build and test the Android app, deploy and secure the backend, and integrate DHIS2 and OpenMRS.
description: This course is for the technical team behind an OpenSRP 2 programme. You learn how an application is described by configuration files, how forms, extraction and care plans work in FHIR, and how HAPI FHIR, Keycloak and the FHIR Gateway protect and deliver the data. You build the Android app from the source code, use the Android FHIR SDK in Kotlin, test every layer, deploy the backend, and connect the community data with DHIS2 and OpenMRS.
audience: FHIR implementers, Android developers, backend engineers, system administrators and technical leads.
prereq: SRP 101, and SRP 201 or good knowledge of community workflows; JSON and HTTP basics; Programming experience for the Android lessons; Docker or Linux experience for the backend lessons
icon: 🧬

@intro
OpenSRP 2 is a different kind of software. The Android app knows almost nothing about pregnancy or vaccines. It knows how to read FHIR resources, how to show a list, a profile and a form, and how to synchronise. Everything else comes from files that somebody has written. This is powerful. A new programme does not need a new app. It is also demanding, because a small error in one file can stop 2,000 health workers.

This course takes you through the whole stack, from the configuration file to the server room. You work for the invented Ministry of Health of a country with four districts, which wants an application for mothers and children. In the labs you write a Questionnaire, a register, a care plan and requests to a gateway. The Android lessons and the server lessons describe work on your own computer. They need patience, because the tools are large and the versions matter. Read the compatibility matrix of the official documentation before you begin.

@outcomes
- Explain how a Composition or ImplementationGuide and Binary resources describe an app
- Configure registers, profiles, navigation, synchronisation and rules
- Choose and connect the FHIR resources for a community workflow
- Write Questionnaires with conditions and validation, and describe extraction with StructureMap
- Describe care plans with PlanDefinition, ActivityDefinition and Task
- Use the FHIR API of HAPI FHIR through the gateway
- Configure Keycloak and data access for health workers
- Build, modify and test the Android app with Kotlin and the Android FHIR SDK
- Deploy, secure, monitor and back up the backend
- Integrate OpenSRP with DHIS2 and OpenMRS
- Plan a production implementation from pilot to scale

@competencies
- Translates a guideline into computable content that can be tested
- Keeps content, app and server versions compatible
- Protects personal data on the device, in transit and on the server
- Tests with realistic data volumes, old phones and weak networks
- Documents decisions, versions and interfaces for the next team

@module Content and configuration
You describe an application with files: which lists exist, which forms open, and which tasks are created.

@lesson How an OpenSRP application is configured | 45 | OpenSRP Configuration
obj:
- Explain the role of Composition, ImplementationGuide and Binary
- Name the configuration types and their number
- Plan the version control of the content

### One app, many programmes
When a health worker signs in, the app reads an attribute of the user, the **application id**, for example `mch`. With this id it asks the server for the description of the application. The description is a FHIR resource:

- A **Composition** with the identifier `mch` lists all parts of the application. Each part is a reference to another resource.
- Newer versions can use an **ImplementationGuide** instead. It can also say which versions of the app the content needs.

Most parts are **Binary** resources. A Binary can hold any content, here a JSON file with the configuration, encoded in base64.

### The configuration types

| Type | Controls | How many |
|---|---|---|
| `application` | Title, languages, synchronisation interval, sign-in options | 1 |
| `navigation` | The side menu | 1 |
| `register` | A list of households, children, pregnancies | 1 or more |
| `profile` | The page of a person or a household | 1 or more |
| `sync` | Which resources are exchanged | 1 |
| `measureReport` or indicator reports | Indicators in the app | as needed |
| `geoWidget` | Map | as needed |

A shortened application configuration looks like this:

```json
{
  "appId": "mch",
  "configType": "application",
  "appTitle": "Mother and Child",
  "languages": ["en", "fr"],
  "syncInterval": 15,
  "syncStrategies": ["Location"],
  "loginConfig": { "showLogo": true, "enablePin": true }
}
```

### Conventions
Attributes are written in camelCase. Fixed values of a list are in capital letters, for example `OVERDUE`. A value in the form `@{name}` is a placeholder. The app replaces it with the result of a rule. A text in double braces, such as `{{ add.child }}`, is a key for the translation.

### Treat content like software
The content has more influence on patients than the code of the app. Keep it in Git with this structure: one folder for each application, with configurations, questionnaires, structure maps, plan definitions and translations. A script uploads it to the server. Three rules:

1. The server never contains something that is not in Git.
2. Each release has a number, a change log and a test record.
3. The content says which versions of the app it needs. An old app with new content can crash in the village.

::diagram tree | The files of one application
Composition or ImplementationGuide: mch
  application
  navigation
  sync
  registers
    householdRegister
    childRegister
  profiles
    householdProfile
    childProfile
  Questionnaires
  StructureMaps
  PlanDefinitions
* application: Languages, synchronisation and sign-in.
* PlanDefinitions: The rules of the guideline that create tasks.
::

::steps Read the configuration of an existing application
1. Find the application id in the user attribute or in the build settings.
2. Ask the server for the description: `GET /fhir/Composition?identifier=mch`.
3. Open the list `section` and note the references.
4. Get one Binary, for example the application configuration, and decode the content from base64.
5. Compare the decoded file with the file in the repository.
6. Draw a map of registers, profiles and questionnaires.
7. Write down differences between server and repository, and correct them.
::

::example The file that nobody uploaded
A new register works on the phone of the developer and nowhere else. The other phones show the message "missing resource". The developer had tested with a local copy inside the app. The Composition on the server refers to a Binary that was never uploaded. The team adds a check to the upload script: every reference in the Composition must exist on the server, otherwise the script stops.
::

::exercise Plan the structure
A programme for hypertension needs a list of enrolled adults, a page for each adult, a form for enrolment, a form for monthly visits, a monthly task and one report. List the files that you need.
::answer
One Composition or ImplementationGuide with a new application id, or an extension of the existing application. One application, one navigation and one sync configuration. One register (adults with hypertension) and one profile. Two Questionnaires (enrolment, monthly visit), each with a StructureMap that creates the Patient, Condition, Encounter and Observation resources. One PlanDefinition that creates a CarePlan and a monthly Task. One indicator report. Translation files. In addition a test record and synthetic test data. Check whether the sync configuration already contains all resource types, otherwise the data stays on the phone.
::

::check
? What does the app use to find its configuration on the server?
* The application id of the user, which identifies the Composition or ImplementationGuide
- The name of the phone
- The GPS position
> One server can hold several applications.

? What is a Binary resource in OpenSRP?
* A resource that carries a configuration file
- A photo of the patient
- An encrypted password
> The content is encoded in base64.
::

::summary
- The app is generic, and the content describes the programme.
- A Composition or ImplementationGuide lists all parts.
- Configuration types have fixed roles and numbers.
- Content belongs into Git, with releases and tests.
::

::read opensrp-config, opensrp-docs, opensrp-code

@lesson Registers, profiles, navigation and rules | 50 | OpenSRP Configuration
obj:
- Write a register configuration with a query and a card
- Use rules to calculate values for the screen
- Connect registers, profiles and forms with actions

### A register
```json
{
  "appId": "mch",
  "configType": "register",
  "id": "childRegister",
  "registerTitle": "Children under 5",
  "configRules": [
    { "name": "under5", "condition": "true",
      "actions": ["data.put('under5', dateService.addOrSubtractTimeUnitFromCurrentDate(5,'-','YEAR'))"] }
  ],
  "fhirResource": {
    "baseResource": {
      "resource": "Patient",
      "dataQueries": [
        { "paramName": "birthdate",
          "filterCriteria": [ { "dataType": "DATE", "computedRule": "under5",
                                "prefix": "GREATERTHAN_OR_EQUALS" } ] }
      ]
    }
  },
  "registerCard": { "rules": [], "views": [] }
}
```
Read it in this order. **Which resource** is a line in the list? A `Patient`. **Which ones?** Those with a birth date after "today minus five years". **What is shown?** The `registerCard` with its views. A list of households uses `Group` as the base resource, and it can load `relatedResources`, such as the members and their tasks.

### Rules
Rules calculate values from FHIR data. Each rule has a `name`, a `condition` and `actions`. The action writes a value under a name, and the screen reads it with `@{name}`:

```json
{ "name": "childName", "condition": "true",
  "actions": ["data.put('childName', fhirPath.extractValue(Patient, \"Patient.name.first().given.first()\"))"] }
```
The expression inside `extractValue` is **FHIRPath**, a small language for finding values in FHIR resources. Rules run for every card of the list. A slow rule in a list with 500 people makes the app slow. Calculate only what the user sees.

### Actions
A button or a card has `actions` with a trigger and a **workflow**: `LAUNCH_PROFILE` opens a page, `LAUNCH_QUESTIONNAIRE` opens a form, `LAUNCH_REGISTER` opens a list. The action passes values, for example the identifier of the patient, so that the form belongs to the right person.

### Navigation
The navigation file lists the registers of the side menu, their order, icons and the main action button. Five entries are easy to use. Twelve are a sign that two applications were mixed.

### Good practice
Start from a working example of the project and change it step by step. After each change: upload, synchronise, look. If the screen stays white, the last change is the reason. Keep the numbers of views on one card small: name, age, the most urgent task.

::diagram flow | From the menu to the form
Side menu > Register: query finds people
Register > Card: rules calculate the text
Card > Profile: opens the page
Profile > Questionnaire: opens the form
Questionnaire > Saved resources: extraction
Saved resources > Profile: new state
* Card: Shows only what helps to choose a person.
* Questionnaire: Receives the identifier of the patient from the action.
::

::steps Add a register for children with overdue tasks
1. Copy the register of all children and give it a new `id` and title.
2. Add the query for the age with a rule for the date.
3. Add the tasks of the child as related resources, and filter the status.
4. Write rules for the name, the age and the oldest overdue task.
5. Design the card with three lines of text and one mark.
6. Add the register to the navigation and to the Composition.
7. Upload everything to the test server, and synchronise a test phone.
8. Test with a child of 4 years and 11 months and one of 5 years and 1 day.
::

::lab opensrp-register-config

::example Eleven rules for one line
The card of a household shows the number of members, the number of children, the number of pregnant women, the last visit and six other values. The list with 300 households needs 14 seconds to open on the phones of the programme. The team measures each rule. Seven values are calculated by reading all members again. They reduce the card to the name, the village and one number, "open tasks". The list opens in under two seconds, and nobody misses the other values, because they are on the profile.
::

::exercise Read the query
A register shows no one. The query for the birth date uses the prefix `LESSTHAN` with the date of five years ago, and the title is "Children under 5". What is wrong? Which test data would have found it?
::answer
`LESSTHAN` selects people who were born before the date of five years ago, so they are older than five years. The list should show adults and older children, or it is empty if there are none in the test data. The prefix must be `GREATERTHAN_OR_EQUALS`. Test data with clear cases finds this at once: one child of 2 years (must appear), one of 4 years and 11 months (must appear), one of 5 years and 1 day (must not appear) and one adult (must not appear).
::

::check
? What does `@{childName}` mean in a view?
* The app replaces it with the value that a rule has written
- It is the password of the child
- It is a comment
> The rule must run before the view is drawn.

? Why should the rules of a register card be few and fast?
* They run for each card in the list
- They are stored in the paper register
- The server forbids more than two
> Old phones become slow with many calculations.
::

::summary
- A register defines the resource, the query and the card.
- Rules calculate values, usually with FHIRPath.
- Actions open profiles, forms and other registers.
- Change one thing at a time and test the limits.
::

::read opensrp-config, fhir-r4, opensrp-code

@lesson FHIR resources for community health | 45 | FHIR Resources
obj:
- Choose the correct resources for people, contacts and results
- Connect resources with references
- Use codes and identifiers correctly

### Resources that you will meet every day

| Real world | FHIR resource | Important elements |
|---|---|---|
| Household | `Group` | type, name, member, managingEntity |
| Person | `Patient` | name, gender, birthDate, identifier, address |
| Family relationship | `RelatedPerson` | patient, relationship |
| Visit | `Encounter` | status, class, subject, period, participant |
| Measurement or answer | `Observation` | status, code, subject, encounter, value |
| Pregnancy, illness | `Condition` | code, clinicalStatus, onset, subject |
| Vaccine given | `Immunization` | vaccineCode, occurrence, lotNumber, status |
| Plan and to-do | `CarePlan`, `Task` | status, for, executionPeriod, owner |
| Referral | `ServiceRequest` | code, priority, subject, requester |
| Health worker | `Practitioner`, `PractitionerRole` | identifier, organization |
| Team and place | `CareTeam`, `Organization`, `Location` | participant, partOf |

### References connect them
An Observation without a `subject` belongs to nobody. A reference is written as `"reference": "Patient/9b1f…"`. The identifier of the resource, the *logical id*, is created on the phone as a UUID. So two phones without a network never create the same one.

```json
{
  "resourceType": "Observation",
  "status": "final",
  "code": { "coding": [ { "system": "http://loinc.org", "code": "56072-2",
                          "display": "Circumference Mid upper arm - left" } ] },
  "subject": { "reference": "Patient/9b1f0f0e-…" },
  "encounter": { "reference": "Encounter/51c0…" },
  "effectiveDateTime": "2026-12-14T09:10:00+03:00",
  "valueQuantity": { "value": 118, "unit": "mm",
                     "system": "http://unitsofmeasure.org", "code": "mm" }
}
```

### Codes give the meaning
"MUAC" as a text helps a person. The code from **LOINC** helps every computer. For diagnoses you use SNOMED CT or ICD, for vaccines the national list with a mapping. Look the code up in the official browser, and write the source into your documentation. If you need a local code, use a `system` with an address that belongs to your ministry.

### Tags for the synchronisation
The app adds **meta tags** to every resource that it creates: practitioner, care team, organization and location. The gateway uses them to decide who receives the resource. If you create data with another program, for example a data import, you must add the same tags. Otherwise nobody sees the data on the phone.

### Status and history
FHIR resources have a status with a fixed list of values, for example `final` or `entered-in-error` for an Observation. A wrong entry is not deleted. It gets the status `entered-in-error`. Each change on the server creates a new version, and the server can show the history.

::diagram tree | The resources of one home visit
Group: household
  Patient: child
    Encounter: home visit
      Observation: MUAC
      Observation: temperature
      Condition: suspected malaria
    CarePlan: child health
      Task: follow-up in 2 days
    ServiceRequest: referral
* Encounter: Connects everything that happened during one visit.
* Task: Belongs to the plan and to the child.
::

::steps Design the resources for a new form
1. Write each question of the form with its type of answer.
2. Decide for each answer which resource it becomes.
3. Find the code and the unit, and note the source.
4. Draw the references between Encounter, Patient and the other resources.
5. Write one complete example as a Bundle.
6. Check the example with a FHIR validator.
7. Let a clinician confirm the meaning of each code.
::

::example The weight that belonged to nobody
A program imports 12,000 weights from a spreadsheet. The number of Observations on the server is correct, but no weight appears on the phones. The import has written the name of the child into a note and has forgotten the `subject`. The data has no owner. The team deletes the import, adds the reference and the tags, and tests with ten children before the next try.
::

::exercise Which resource?
Choose the resource for: (a) "The mother refuses the measles vaccine." (b) "Mariama is responsible for this child." (c) "The child must see a doctor today." (d) "Fever for three days." (e) "The health post has 40 doses left."
::answer
(a) `Immunization` with the status `not-done` and a reason. (b) A `CareTeam` or the `owner` of a Task, depending on the meaning. For the caregiver in the family use `RelatedPerson`. (c) `ServiceRequest` for the referral with the priority `urgent`, and a follow-up `Task`. (d) `Condition` or `Observation` with the code for fever and the onset. Agree on one way in the project. (e) A stock count, which many projects model as an `Observation` that belongs to the location, or with the supply resources of FHIR. OpenSRP has its own pattern for stock, so follow the example of the project.
::

::check
? A wrong Observation was saved. What is the correct way in FHIR?
* Set the status to entered-in-error
- Delete the patient
- Write a second one with the same wrong value
> The entry stays visible for the audit, but is not used.

? Why does the app create the id of a resource as a UUID?
* Devices without a network must create ids that are unique
- UUIDs are shorter
- The server cannot count
> Two phones will not create the same id.
::

::summary
- Each real thing has a matching resource.
- References connect people, visits and results.
- Codes and units give a meaning that other systems understand.
- Meta tags decide which phones receive a resource.
::

::read fhir-r4, fhir, loinc, opensrp-config

@lesson Forms as FHIR Questionnaires | 55 | FHIR Questionnaires
obj:
- Write a Questionnaire with types, conditions and limits
- Explain extraction with definitions and StructureMap
- Test forms outside and inside the app

### The structure
A **Questionnaire** is a tree of `item` entries. Each one has a `linkId`, a `text` and a `type`.

```json
{
  "resourceType": "Questionnaire",
  "id": "sick-child",
  "status": "active",
  "subjectType": ["Patient"],
  "item": [
    { "linkId": "cough", "text": "Does the child have a cough?", "type": "boolean", "required": true },
    { "linkId": "breaths", "text": "Breaths per minute", "type": "integer", "required": true,
      "enableWhen": [ { "question": "cough", "operator": "=", "answerBoolean": true } ],
      "enableBehavior": "all",
      "extension": [
        { "url": "http://hl7.org/fhir/StructureDefinition/minValue", "valueInteger": 10 },
        { "url": "http://hl7.org/fhir/StructureDefinition/maxValue", "valueInteger": 120 }
      ] }
  ]
}
```
Types are, among others, `group`, `display`, `boolean`, `integer`, `decimal`, `date`, `dateTime`, `string`, `text`, `choice`, `open-choice`, `quantity` and `attachment`. A `choice` has `answerOption` entries with codes.

### Conditions and calculation
`enableWhen` shows an item when another answer has a certain value. With several conditions, `enableBehavior` says whether **all** or **any** must be true. Always write it. For more complex rules, the Structured Data Capture guide (SDC) defines extensions with FHIRPath expressions: calculated values, initial values and conditions such as "age under 12 months".

### From answers to data
When the form is saved, the app creates a **QuestionnaireResponse**. It contains the answers, but no other system wants to read forms. **Extraction** turns the answers into Patient, Encounter, Observation and other resources. There are two ways:

1. **Definition-based.** Each item points to an element, for example `Patient.birthDate`. This is simple and good for flat forms.
2. **StructureMap.** A map in the FHIR Mapping Language describes the transformation. It can create many resources with references. OpenSRP projects use it for most forms.

```map
src.item as item where (linkId = 'breaths') then {
  item.answer first as ans then {
    ans.value as val -> tgt.entry as entry,
      entry.resource = create('Observation') as obs then { … };
  };
};
```
You write the map as text and compile it to a StructureMap resource in JSON. The form refers to the map, and the app runs it on the phone, also offline.

### Editing
Changing data later is more difficult than creating it. A changed date of birth has effects on tasks that already exist. The OpenSRP documentation advises to limit editing to fields without such effects, for example the phone number.

### Test in layers
1. Validate the JSON with a FHIR validator.
2. Look at the form in a previewer or in the catalog app of the Android FHIR SDK.
3. Run the extraction with example answers, and compare the resources with the expected ones.
4. Test on a phone of the programme, with the longest text in each language.

::diagram flow | From the question to the data
Questionnaire > Form on the phone
Form on the phone > QuestionnaireResponse: saved answers
QuestionnaireResponse > Extraction: StructureMap
Extraction > Encounter and Observations
Extraction > Patient or Condition
Encounter and Observations > Care plan rules
Care plan rules > Tasks
* Extraction: Runs on the phone and works offline.
* Care plan rules: Use the extracted resources and not the text of the answers.
::

::steps Build a form from paper to phone
1. Write the data dictionary: question, type, code, condition, limit, resource.
2. Create the Questionnaire, with a builder or by hand, and validate it.
3. Test all conditions with values on both sides of each limit.
4. Write one complete example of the expected resources.
5. Write the StructureMap and run it with the example answers.
6. Compare the result with the expectation, including references and codes.
7. Upload both, add them to the Composition, and synchronise a test phone.
8. Complete the form five times: normal case, danger sign, missing values, longest text, changed answers.
::

::lab opensrp-questionnaire

::example The question with two masters
A form asks for the birth weight "if the child was born in a facility or if a card is available". The author writes two `enableWhen` conditions and forgets `enableBehavior`. On some phones the form crashes, on others the question never appears. With `"enableBehavior": "any"` it works. The team adds a small script that looks for every item with two or more conditions and no `enableBehavior`. It finds eleven more.
::

::exercise Write an item
Write the item for the MUAC: whole number in millimetres, only for children from 6 months, limits 60 to 300, required. The age in months is already in the form as the item `ageMonths`.
::answer
```json
{ "linkId": "muac", "text": "MUAC in mm", "type": "integer", "required": true,
  "enableWhen": [ { "question": "ageMonths", "operator": ">=", "answerInteger": 6 } ],
  "enableBehavior": "all",
  "extension": [
    { "url": "http://hl7.org/fhir/StructureDefinition/minValue", "valueInteger": 60 },
    { "url": "http://hl7.org/fhir/StructureDefinition/maxValue", "valueInteger": 300 } ] }
```
If the unit should be part of the data, use the type `quantity` with the unit mm, or set the unit in the extraction. Write the unit into the text, because some health workers measure in centimetres. The lower limit of 60 stops the entry 12.5, which is the value in centimetres.
::

::check
? What is the result of a saved form before the extraction?
* A QuestionnaireResponse
- A Patient
- A Task
> It contains the answers with their linkId.

? Two conditions exist, and one of them is enough. What do you write?
* "enableBehavior": "any"
- "enableBehavior": "all"
- Nothing
> Without it, the behaviour is not defined and some versions crash.
::

::summary
- A Questionnaire is a tree of items with linkId, text and type.
- Conditions need `enableWhen` and `enableBehavior`.
- Extraction turns answers into useful resources.
- Test structure, conditions, extraction and the phone separately.
::

::read fhir-r4, android-fhir, opensrp-config, smart-guidelines

@lesson From guideline to tasks with PlanDefinition | 50 | FHIR Resources; OpenSRP Configuration
obj:
- Explain PlanDefinition, ActivityDefinition, CarePlan and Task
- Describe conditions, times and closing of a task
- Test a care plan at its limits

### Definition and instance
Two pairs are important:

| Definition, written once | Instance, created for each person |
|---|---|
| `PlanDefinition`: the antenatal schedule of the country | `CarePlan`: the plan of Aminata |
| `ActivityDefinition`: contact 3 in week 26 | `Task`: Aminata's contact on 14 May |

The app **applies** the PlanDefinition to a patient. It evaluates the conditions and creates the CarePlan with the tasks.

### Inside a PlanDefinition
```json
{
  "resourceType": "PlanDefinition",
  "id": "child-routine",
  "status": "active",
  "title": "Child routine visits",
  "contained": [
    { "resourceType": "ActivityDefinition", "id": "follow-up",
      "status": "active", "kind": "Task", "description": "Follow-up visit" }
  ],
  "action": [
    { "prefix": "1", "priority": "routine",
      "condition": [ { "kind": "applicability",
        "expression": { "language": "text/fhirpath",
          "expression": "$this.birthDate > today() - 60 'months'" } } ],
      "definitionCanonical": "#follow-up" }
  ]
}
```
- The **condition** is an expression in FHIRPath that is true or false. `$this` is the patient.
- The **definition** describes the resource that is created. In OpenSRP a **StructureMap** often fills in the details of the task, such as start and end.
- The **timing** decides when the task becomes due.

### The states of a task
A task has a FHIR `status`, for example `requested`, `ready`, `in-progress`, `completed`, `cancelled` or `failed`, and an `executionPeriod` with start and end. OpenSRP changes the status in the background: before the start the task waits, then it is due, and after the end it is overdue or expired. The background worker of the app does this. It runs at intervals, so a task may change its colour some hours after midnight.

### Close and cancel
A form closes its task. Some events must close whole plans: birth, death, transfer. In OpenSRP this is described in **event workflows** of the application configuration, for example "when all tasks of a plan are completed or cancelled, close the plan and the condition". If you forget this, health workers live with ghosts.

### Start from the guideline
The WHO **SMART Guidelines** contain the decision tables and schedules in a structured form. Do not invent logic at the keyboard. Write a table with the clinicians: event, condition, service, start, end, form, what happens if it is missed. Let them sign it. Only then write FHIR.

::diagram flow | From the rule to the person
Guideline > Decision table: signed by clinicians
Decision table > PlanDefinition: computable
PlanDefinition > Apply to a patient: enrolment form saved
Apply to a patient > CarePlan
CarePlan > Tasks: start and end
Tasks > Completed: form saved
Tasks > Cancelled: birth, death or move
* Decision table: The contract between clinicians and developers.
* Apply to a patient: The conditions are checked for this person.
::

::steps Test a care plan
1. Take three rows from the decision table.
2. Write one test person for each side of every limit, for example age 59 months and 61 months.
3. Enrol the person on a test device and look at the tasks.
4. Compare start and end with a calculation by hand.
5. Move the date of the device forward and see whether the state changes.
6. Complete the form and check that the task closes.
7. Record a birth, a death and a move, and check that all plans end.
8. Repeat the test after each change and for each language.
::

::lab opensrp-careplan

::example The leap of the schedule
A schedule says "contact every month". The developer writes 30 days. After a year the twelfth contact is five days earlier than the calendar month. For a clinic day on the first Monday this is confusing. The clinicians say what they mean: "every four weeks, on the same weekday". The rule becomes 28 days. The decision table now has a column "exact interval", and nobody writes "monthly" any more.
::

::exercise Write the decision table
Write the rows for this sentence of a guideline: "Children with moderate acute malnutrition are seen every two weeks until the MUAC is 125 mm or more at two visits in a row. If the MUAC falls below 115 mm, or if there is oedema, refer."
::answer
Event: MUAC 115 to 124 mm without oedema recorded. Condition: age 6 to 59 months, no open plan. Service: follow-up visit. Start: 14 days after the last visit, end: 21 days (to be agreed). Form: nutrition follow-up. Repeat: after each visit. Close with success: two visits in a row with 125 mm or more. Close with referral: MUAC below 115 mm or oedema, create an urgent ServiceRequest and a follow-up task for the next day. Missed: after 21 days overdue, after 42 days expired, inform the supervisor. Open questions for the clinicians: what happens after three months without success, and what if the child becomes 60 months old during the plan?
::

::check
? What is the difference between PlanDefinition and CarePlan?
* The first is the general rule, and the second is the plan of one person
- They are the same
- The first belongs to one person
> The app applies the definition and creates the instance.

? Who should sign the decision table?
* The responsible clinicians
- The phone company
- Only the developer
> The table contains clinical decisions.
::

::summary
- Definitions describe the rule, and instances belong to a person.
- Conditions, times and closing events need exact numbers.
- Background workers change the states of tasks at intervals.
- Write and sign the decision table before you write FHIR.
::

::read smart-guidelines, fhir-r4, opensrp-config, android-fhir

@quiz
? The app shows "missing resource" after a new release of the content. What do you check?
* Whether every reference in the Composition exists on the server
- Whether the phone has a camera
- Whether the health worker has a card
- Whether the map is in colour
> The Composition refers to a Binary that was not uploaded.

? Which FHIR resource represents a household in OpenSRP?
* Group
- Location
- Encounter
- Practitioner
> The members are listed in the Group.

? Put the definition and its instance together.
PlanDefinition == CarePlan
ActivityDefinition == Task
Questionnaire == QuestionnaireResponse
> The left side is written once, and the right side is created for each person.

? A register should show women from 15 to 49 years. Which test persons do you need?
* 14 years and 11 months
* 15 years
* 49 years
* 50 years
- 30 years only
- A man of 80 years only
> Test on both sides of each limit.

? The rule `$this.birthDate > today() - 60 'months'` is true for a child of 3 years.
= true
> The date of birth lies after the date of 60 months ago.

? What should you do with content that was changed directly on the server?
* Bring the change into Git or undo it, so that server and repository are equal
- Leave it, because it works
- Delete the server
- Send a photo of it to the team
> The repository is the source.

@module The backend
Behind the phones stand a FHIR server, an identity service and a gateway. You learn to use, deploy and protect them.

@lesson HAPI FHIR and the FHIR API | 45 | HAPI FHIR; FHIR APIs
obj:
- Use read, search, create, update and transaction
- Explain how HAPI FHIR stores and searches data
- Work with paging, versions and conditional requests

### A server for resources
**HAPI FHIR** is an open-source FHIR server in Java. The JPA version stores resources in a database, usually PostgreSQL. OpenSRP uses it as the main store. Other FHIR servers, such as the Google Cloud Healthcare API, can be used too.

Each resource type has an address, and HTTP methods have a fixed meaning:

| Action | Request |
|---|---|
| Read | `GET /fhir/Patient/123` |
| Search | `GET /fhir/Observation?patient=123&code=56072-2&_sort=-date` |
| Create | `POST /fhir/Patient` |
| Create or replace with a known id | `PUT /fhir/Patient/123` |
| Several changes together | `POST /fhir` with a Bundle of the type `transaction` |
| History | `GET /fhir/Patient/123/_history` |

The phone uses `PUT`, because it has created the id itself. The server must allow that a client creates a resource with its own id (*update as create*).

### Search
Searches use **parameters**, and not every element is searchable. Important ones: `_lastUpdated=gt2026-12-01` for changes since a date, `_include` and `_revinclude` for related resources, `_count` for the page size, `_summary=count` for the number only, and `_tag` for the meta tags. The answer is a Bundle. Follow the link `next`.

A new custom search parameter must be created as a `SearchParameter` resource, and old data must be indexed again.

### Transactions
A Bundle of the type `transaction` succeeds or fails as a whole. Use it when resources belong together, for example an Encounter with its Observations. With `ifNoneExist` you create a resource only if a search finds nothing. This prevents duplicates when a message is sent twice.

### Settings that matter
- **Reference check**: should the server refuse an Observation whose Patient does not exist? With offline clients, resources can arrive in an unexpected order.
- **Paging and size limits**: protect the server against a search that asks for everything.
- **Subscriptions**: the server can inform another service when a resource changes.
- **Version**: use the version that the compatibility matrix names for your release, and test upgrades with a copy of the data.

Never put HAPI FHIR directly on the internet. The default server has no access control. It stands behind the gateway in a closed network.

::diagram sequence | A phone sends one home visit
actors: Android app | Gateway | HAPI FHIR | PostgreSQL
Android app > Gateway: transaction Bundle with token
Gateway > Gateway: checks token, role and assignment
Gateway > HAPI FHIR: forwards the Bundle
HAPI FHIR > PostgreSQL: stores all or nothing
HAPI FHIR > Gateway: response Bundle
Gateway > Android app: status for each entry
::

::steps Explore a FHIR server safely
1. Use a test server with synthetic data only.
2. Read `/fhir/metadata`, and look for resources, versions and search parameters.
3. Search one patient by identifier.
4. Search the last five observations, sorted by date.
5. Send a Bundle with an Encounter and two Observations.
6. Change one Observation with PUT, and read its history.
7. Send the same Bundle again and look for duplicates.
8. Repeat the creation with a conditional request and compare.
::

::example The search that wanted everything
A new report asks for all Observations of the last year without `_count` and without a date. The server tries to prepare 4 million resources. All phones wait, and 600 health workers see "synchronisation failed". The report moves to the data warehouse. In addition, the gateway now refuses searches without a patient, a tag or a date.
::

::exercise Write the requests
(a) All Tasks of patient `p1` that are ready, the oldest first. (b) The number of Immunization resources that changed since 1 December 2026. (c) A household `g7` with all its members in one answer.
::answer
(a) `GET /fhir/Task?patient=p1&status=ready&_sort=period`, or with the name of the search parameter that your server lists for the subject and the period. Check `/metadata`. (b) `GET /fhir/Immunization?_lastUpdated=ge2026-12-01&_summary=count`. The answer contains `total` and no entries. (c) `GET /fhir/Group?_id=g7&_include=Group:member`. The Bundle contains the Group and the Patient resources.
::

::check
? Why does the phone use PUT to create resources?
* It has already created the id on the device
- PUT is faster than POST in every case
- The server does not know POST
> The server must allow clients to create resources with their own id.

? What happens to a transaction Bundle if one entry is not valid?
* Nothing is stored, and the server answers with an error
- The other entries are stored
- The server guesses the missing value
> All or nothing protects data that belongs together.
::

::summary
- HAPI FHIR stores resources and offers the standard FHIR interface.
- Searches need parameters, limits and paging.
- Transactions store related resources together.
- The server never stands directly on the internet.
::

::read hapi-fhir, fhir-r4, opensrp-docs, postgres

@lesson Keycloak and the FHIR Gateway | 50 | Keycloak; FHIR APIs; Security
obj:
- Explain realm, client, role, group and token
- Describe the checks of the gateway
- Find the reason for a 401 and a 403

### Keycloak
**Keycloak** is an open-source service for identity and access. It speaks OAuth 2.0 and OpenID Connect. The words:

- **Realm**: a closed area with own users and settings, for example one for each environment.
- **Client**: an application that uses Keycloak, for example the Android app or the Admin Dashboard.
- **User** and **group**: the people. Rights are given to groups.
- **Role**: one permission. OpenSRP uses names such as `GET_PATIENT`, `POST_OBSERVATION` or `PUT_TASK`, in capital letters: the method and the resource.
- **Token**: a signed ticket. The *access token* is short, for example five minutes. The *refresh token* is longer and gets a new access token.

The app is a **public client**. It cannot keep a secret, because everybody can unpack an app. So never put a client secret into the APK.

The user has the attribute `fhir_core_app_id`. A mapper writes it into the token. If it is missing, the app cannot find its configuration.

### The FHIR Gateway
The gateway stands between the clients and the FHIR server. For each request it checks:

1. Is the token valid, not expired, and issued by our Keycloak?
2. Does the user have the role for this method and this resource?
3. **Which data** belongs to this user? The plugin of OpenSRP uses the **sync strategy**: practitioner, care team, organization, location, or related entity location. It adds a filter with the matching tags to the search.

The gateway also has own endpoints, for example `PractitionerDetail` and `LocationHierarchy`, which return the assignment of the user in one answer.

### 401 or 403?

| Status | Meaning | Look at |
|---|---|---|
| 401 | No valid token | Expired? Wrong realm address? Clock of the server? |
| 403 | Valid token, but not allowed | Role missing? Wrong group? Assignment? |
| 200 with an empty Bundle | Allowed, but nothing matches | Tags of the data, team, location |

The third case is the most difficult, because nothing looks wrong.

### Choose the sync strategy early
By location is easy to understand and good when health workers change often. By care team is good when teams overlap. A change later means that the tags of all data must fit. Decide with the programme before the pilot, and test with two people who should **not** see each other's data.

::diagram sequence | Sign-in and first request
actors: Android app | Keycloak | Gateway | FHIR server
Android app > Keycloak: user name and password
Keycloak > Android app: access token and refresh token
Android app > Gateway: GET Patient with token
Gateway > Gateway: token, role, sync strategy
Gateway > FHIR server: GET Patient with tag filter
FHIR server > Gateway: Bundle
Gateway > Android app: only the data of the team
::

::steps Prepare Keycloak for a programme
1. Create a realm for the environment, not in the realm `master`.
2. Create the client for the app as a public client, with the correct redirect address.
3. Create the client for the Admin Dashboard, with a secret on the server.
4. Create the roles for methods and resources, or import them with a script.
5. Create the groups, for example Provider and Supervisor, and give them the roles.
6. Add the attribute `fhir_core_app_id` and the mapper for the token.
7. Set the lifetimes of access and refresh token for work without a network.
8. Create two test users in different teams, and check that each sees only the own data.
::

::lab opensrp-gateway

::example The refresh token on the mountain
Health workers in a mountain district are away for ten days. The refresh token is valid for seven. When they return, the app asks them to sign in, and 30 of 80 do not remember the password. The programme changes the lifetime to 30 days, as the district needs it, and makes the PIN and the device lock mandatory in return. Security is a decision with two sides: too short stops the work, too long helps a thief.
::

::exercise Find the cause
A supervisor can read patients but gets an error when she saves a new Task. Another user in the same group has the same problem. A user of the group Provider can save tasks. What do you check, and what do you change?
::answer
The error is probably 403, because reading works and the token is valid. Compare the roles of the groups. Supervisor has `GET_TASK`, but perhaps not `POST_TASK` or `PUT_TASK`. The app writes with PUT, so `PUT_TASK` is important. Add the missing role to the group, not to the single user. The user needs a new token, so she must sign in again or wait for the refresh. Then write the change into the script or the export of the realm, otherwise it is missing after the next installation. Ask also whether a supervisor should create tasks at all.
::

::check
? Why must the Android app be a public client?
* An app cannot keep a secret, because its file can be unpacked
- Public clients need no password of the user
- Keycloak allows only public clients
> The user still signs in with an own password.

? The answer is 200 with an empty Bundle, but data exists. What is the most likely reason?
* The tags of the data do not match the team or location of the user
- The token is expired
- The server is switched off
> The gateway filters by assignment.
::

::summary
- Keycloak knows users, groups, roles and clients, and issues tokens.
- The gateway checks token, role and assignment for each request.
- 401 is about the token, 403 about the permission, and an empty answer about the assignment.
- Choose the sync strategy before the pilot.
::

::read keycloak, fhir-gateway, opensrp-docs, smart-app

@lesson Deploy the backend | 50 | Backend Deployment
obj:
- Name the services and their dependencies
- Compare a small and a large deployment
- Plan environments, backup and monitoring

### The services
A complete OpenSRP 2 backend has these parts:

1. **PostgreSQL** with databases for the FHIR server and for Keycloak
2. **HAPI FHIR**
3. **Keycloak**
4. **FHIR Gateway** with the OpenSRP plugins
5. **Admin Dashboard** (FHIR Web), usually with Redis for sessions
6. **Data warehouse** with a pipeline and a dashboard tool, recommended
7. **Monitoring**, logs, and Sentry for errors of the apps

Read the **compatibility matrix** in the quick start guide. It names the versions that were tested together. The newest version of each part is not automatically a good combination.

### Small and large

| | Pilot | National programme |
|---|---|---|
| Users | up to some hundreds | thousands |
| Technology | One or two virtual machines, Docker Compose | Kubernetes cluster, Helm charts, managed or separate database |
| Availability | One copy of each service | Several copies, load balancer |
| Team | One administrator and a deputy | A team with on-call duty |

The documentation describes a production cluster with eleven virtual machines: load balancer, primary and worker nodes, database, storage for backups and analytics. This is a recommendation for a large programme. Begin with your real numbers: users, households, records per day, and people who can operate it.

### Three environments
- **Staging** for changes and tests
- **Preview** for training and demonstrations, with synthetic data
- **Production** with real data

Each environment has its own Keycloak realm, its own database and its own app build with the correct server address. A phone that is connected to the training server while the health worker writes real patients is one of the worst accidents.

### Backup
The database of the FHIR server and the database of Keycloak belong together. Save both at the same time, plus the configuration of the services and the export of the realm. Follow the 3-2-1 rule and test the restore. PostgreSQL can also save the write-ahead log continuously. With it you can restore to a point in time.

### Monitoring
Watch the response time of the gateway, the number of failed sign-ins, the size of the database, the age of the last backup, the certificate, and the number of devices that synchronised in the last 24 hours. The last number is the best sign of the health of the whole system.

::diagram layers | A backend for a pilot
Entry: HTTPS proxy
Access: Keycloak | FHIR Gateway
Applications: HAPI FHIR | Admin Dashboard
Data: PostgreSQL | Backups at another place
Analysis: Pipeline | Data warehouse | Dashboard
Operation: Monitoring | Logs | Sentry
* FHIR Gateway: The only way to the FHIR server.
* Backups at another place: Both databases from the same time.
::

::steps Deploy a test backend
1. Read the compatibility matrix and write down the versions.
2. Prepare a server with Docker and enough memory, at least 16 GB for all parts.
3. Start PostgreSQL and create the databases and their users.
4. Start Keycloak, create the realm, the clients, the roles and two users.
5. Start HAPI FHIR in the internal network only.
6. Start the gateway with the addresses of Keycloak and HAPI FHIR.
7. Upload the content of the application, and check all references.
8. Build an app for this server, sign in, and register a synthetic household.
::

::lab opensrp-local-backend

::example Two servers with almost the same name
The training server is `chis-train.example`, and production is `chis.example`. During a refresher, 23 health workers get phones that were installed for the training and take them home. For three weeks they register 1,400 real people on the training server, which is cleaned every month. The team can save the data just in time. Now the training app has another name, another colour and a large banner: "TRAINING, NO REAL PATIENTS".
::

::exercise Estimate the size
4,000 community health workers, 200 households each, 5 people per household, 30 home visits per week, 8 resources per visit. How many people and how many new resources per day must the system handle? Which conclusions do you draw?
::answer
People: 4,000 × 200 × 5 = 4 million. Visits: 4,000 × 30 = 120,000 per week, about 24,000 per working day. Resources: 24,000 × 8 = 192,000 per day, plus tasks and changes, so plan 300,000 or more. In one year this is more than 70 million resources. Conclusions: the database needs its own strong server and fast disks, old data needs a plan, reports must run in the warehouse, and most phones will synchronise in the evening between 17:00 and 20:00. The load test must simulate this peak and not the average.
::

::check
? Which document tells you which versions fit together?
* The compatibility matrix of the OpenSRP documentation
- The price list of the phones
- The privacy policy
> Untested combinations cost weeks.

? Which measurement shows best that the whole system works?
* The number of devices that synchronised in the last 24 hours
- The temperature of the server room
- The number of files on the disk
> It includes phone, network, access, server and content.
::

::summary
- The backend has a database, FHIR server, Keycloak, gateway, dashboard and warehouse.
- Use versions that were tested together.
- Separate staging, preview and production, also visibly on the phone.
- Save both databases together and watch the synchronisation of the devices.
::

::read opensrp-docs, hapi-fhir, keycloak, kubernetes, postgres

@lesson Security and encryption from phone to server | 45 | Security; Encryption
obj:
- Protect data on the device, in transit and on the server
- Prepare for lost devices and leaving staff
- Test the protection

### On the device
The Android FHIR SDK stores resources in a local database. With the setting `enableEncryptionIfSupported = true`, the database is encrypted on Android 6 and later, and the key lies in the protected key store of Android. The system also encrypts the storage of the phone. OpenSRP uses these functions in release builds.

Encryption protects against somebody who takes the memory out of the phone. It does not protect against somebody who holds an **unlocked** phone. So three more things are needed: a screen lock, the PIN of the app, and a short time until the lock.

For larger programmes, a **mobile device management** system (MDM) installs the app, forces the screen lock, blocks other apps and can erase a lost phone from a distance.

### In transit
All connections use HTTPS with a valid certificate. Do not allow exceptions for "test" in a release build. The app must not accept a wrong certificate. Do not send tokens or names of patients in an address, because addresses are written into logs.

### On the server
- Only the gateway and Keycloak are reachable from outside.
- Administrators use a second factor and a VPN.
- The disks and the backups are encrypted, and the keys are stored elsewhere.
- Logs contain identifiers but no names, answers or tokens.
- Every access to patient data by an administrator is recorded.

### Lost device
Write the steps before it happens: (1) the health worker calls within one hour, (2) the administrator ends all sessions of the user in Keycloak and changes the password, (3) the MDM erases the phone, (4) the programme records the incident and informs the persons who must be informed by law, (5) a new phone gets the data from the server. Data that was not synchronised is lost. This is one more reason for daily synchronisation.

### Test it
Try to read the database file of a release build from a phone. Try to call the FHIR server without the gateway. Sign in as a health worker and ask for a patient of another district. Use an expired token. All four attempts must fail. Repeat these tests for every release.

::diagram layers | Protection in layers
Person: Training | Own account | Quick report of a loss
Device: Screen lock | App PIN | Encrypted database | MDM
Transport: HTTPS | Certificate check
Access: Keycloak | Gateway with roles and assignment
Server: Closed network | Encrypted disks and backups
Control: Audit log | Regular tests
* Encrypted database: Helps when the phone is locked or switched off.
* Gateway with roles and assignment: Limits the damage of one stolen account.
::

::steps Check a release build before it is distributed
1. Install the signed release build on a phone of the programme.
2. Check that the app cannot be debugged and that the logs contain no patient data.
3. Sign in, register a synthetic person, and lock the phone.
4. Try to copy the database file with the developer tools.
5. Connect through a proxy with a false certificate. The app must refuse.
6. Block the account in Keycloak and see how long the app still works.
7. Ask the gateway for data of another team. The answer must be empty or 403.
8. Record the results with version and date.
::

::example The log that told everything
To find an error, a developer writes the complete request into the log of the app. Sentry collects the logs. After two months the error server contains 9,000 messages with names, villages and HIV results, readable by eleven people. Nobody had bad intentions. The team deletes the data, informs the data protection officer, and adds an automatic test that searches the logs of a release build for names of the test patients.
::

::exercise Judge the risks
Order these risks for your programme and give one measure for each: (a) a phone is stolen while it is unlocked, (b) somebody breaks the encryption of the database, (c) an administrator shares his password, (d) the training server contains real data, (e) a health worker sends a screenshot to a group.
::answer
There is no single correct order, but (c), (a), (d) and (e) are much more likely than (b). (c) has the largest effect, because one account opens all data: second factor, own accounts, short sessions. (a) short time until the lock, PIN, quick blocking. (d) separate environments with visible difference, and regular cleaning. (e) block screenshots in the app, and explain why it matters with a real example. (b) keep the software up to date. Good security work begins with the likely events and not with the most technical ones.
::

::check
? What does the encrypted database not protect against?
* Somebody who uses the unlocked phone
- Somebody who removes the memory of the phone
- A thief who finds the phone switched off
> Lock and PIN are needed in addition.

? A phone is lost. What is the first technical step?
* End the sessions of the user and change the password
- Delete the patients on the server
- Buy a new phone
> The stolen phone can then no longer get new data.
::

::summary
- Protect the person, device, transport, access and server.
- Encryption needs a lock and a PIN to be useful.
- Write the steps for a lost device before the first loss.
- Test the protection for each release, and keep patient data out of logs.
::

::read android-fhir, owasp, nist-csf, fhir-gateway

@quiz
? The gateway answers 403 for `PUT /fhir/Task/t1`. Which role is probably missing?
* PUT_TASK
- GET_TASK
- PUT_PATIENT
- DELETE_TASK
> The role is built from the method and the resource.

? Which parts must be reachable from the internet?
* The gateway
* Keycloak, for the sign-in
- HAPI FHIR
- PostgreSQL
> The FHIR server and the database stay in the closed network.

? A user has a valid token but receives an empty list. What is the most likely cause?
* Team, location or tags do not match
- The phone has no camera
- The token is expired
- The server has no electricity
> The filter of the gateway removes what does not belong to the user.

? HAPI FHIR and Keycloak have separate databases. You restore only the FHIR database of yesterday. What can happen?
* Users and assignments no longer fit the data
- Nothing at all
- The phones become faster
- The certificate expires
> Save and restore both from the same time.

? A client secret inside the APK is safe, because users cannot see it.
= false
> An APK can be unpacked. Use a public client.

? Match the request with its purpose.
GET /fhir/metadata == What the server supports
PUT /fhir/Patient/123 == Create or replace with a known id
POST /fhir with a transaction == Several changes, all or nothing
GET /fhir/Patient/123/_history == Earlier versions
> These four requests cover most of the work.

@module The Android app
You look into the code, build the app and use the Android FHIR SDK.

@lesson Android development and Kotlin for OpenSRP | 60 | Android Development; Kotlin
obj:
- Read simple Kotlin code with null safety and coroutines
- Build the app from the source code
- Explain modules, flavors and build settings

### Do you need to change the code?
Most programmes do not. They need content and an app build with their server address, their name and their logo. Change the code only for a function that no configuration can provide, and then offer it to the project. A private copy of the code is expensive after one year.

### Kotlin in ten lines
Kotlin is the main language for Android today.

```kotlin
data class Child(val name: String, val birthDate: LocalDate, val muac: Int?)

fun status(child: Child): String = when {
  child.muac == null -> "not measured"
  child.muac < 115 -> "refer today"
  child.muac < 125 -> "enrol"
  else -> "ok"
}

val urgent = children.filter { status(it) == "refer today" }.sortedBy { it.name }
```
- `val` cannot be changed, and `var` can.
- `Int?` may be empty (`null`), and `Int` may not. The compiler forces you to think about the missing value.
- `when` checks conditions from top to bottom.
- `filter { … }` works on lists.

**Coroutines** do slow work without blocking the screen. A function with the word `suspend` can wait for the database:

```kotlin
viewModelScope.launch {
  val patient = fhirEngine.get<Patient>(patientId)
  _name.value = patient.nameFirstRep.nameAsSingleString
}
```

### Build the app
You need Android Studio, the Java version that the project names, Git, and a computer with at least 16 GB of memory.

```sh
git clone https://github.com/opensrp/fhircore.git
cd fhircore/android
```
Write the addresses of your **test** environment into `local.properties`:

```properties
OAUTH_BASE_URL=https://keycloak.test.example/realms/mch/
OAUTH_CLIENT_ID=mch-android
OAUTH_SCOPE=openid
FHIR_BASE_URL=https://gateway.test.example/fhir/
OPENSRP_APP_ID=mch
```
This file is not part of Git. Then open the project in Android Studio, wait for Gradle, and run the app on a device.

### Modules and flavors
The project has several **modules**: `engine` with the logic, `quest` with the screens, `geowidget` for maps. **Product flavors** describe variants of the app: name, icon, application id. For a programme you add a flavor instead of a copy. A release build must be **signed** with a key store. Protect this file and its password. Without it you can never publish an update of the same app.

::diagram tree | What belongs to an app build
App of the programme
  Code from the project: fixed release
    engine
    quest
    geowidget
  Product flavor
    Name and icon
    Application id
  local.properties
    Keycloak address
    Gateway address
    OPENSRP_APP_ID
  Key store for the signature
* Key store for the signature: If it is lost, users must uninstall the app to get a new version.
* local.properties: Different for test and production, and never in Git.
::

::steps Build and install a test app
1. Install Android Studio and the Java version of the project documentation.
2. Clone the repository, and check out a release tag, not the newest development state.
3. Create `local.properties` with the addresses of the test environment.
4. Open the folder `android` in Android Studio, and wait for the synchronisation of Gradle.
5. Connect a phone with developer mode, choose the flavor and the debug variant, and run it.
6. Sign in with a test user and watch the first synchronisation.
7. Change the name of the app in the flavor, and build again.
8. Create a signed release build, install it, and compare the size and the speed.
::

::lab opensrp-android-build

::example The lost key store
The developer who built the first app leaves the company. The key store was only on his laptop. When the team wants to publish an update, Android refuses it, because the signature is different. 1,800 health workers must synchronise, uninstall the app and install a new one, and 40 of them lose data. The new key store lies in the vault of the ministry, with two persons who have access, and in an encrypted backup.
::

::exercise Read the code
What does this function return for (a) `null`, (b) 38.6, (c) 41.5? What would you improve?
```kotlin
fun fever(t: Double?): String {
  if (t == null) return "ask again"
  return if (t > 38.0) "fever" else "no fever"
}
```
::answer
(a) "ask again". (b) "fever". (c) "fever", although 41.5 °C is an emergency or a wrong entry. Improvements: use the limit of the guideline, for example 37.5 °C for the arm pit, and decide whether the limit itself is included (`>=`). Return a type such as an `enum` instead of a text, because texts are translated. Add a branch for very high values, and write tests for `null`, just below, exactly at and above each limit.
::

::check
? What does `Int?` mean in Kotlin?
* The value can be a whole number or null
- The value is a question
- The value is always zero
> The compiler asks you to handle the missing value.

? You need an app with another name, logo and server. What do you do?
* Add a product flavor and the build settings
- Copy the complete code and change it
- Write a new app
> A flavor keeps the connection with the project.
::

::summary
- Most programmes need content and a build, not new code.
- Kotlin has null safety and coroutines.
- Build settings contain the addresses of the environment.
- Protect the key store like the seal of the ministry.
::

::read opensrp-code, opensrp-docs, android-fhir

@lesson The Android FHIR SDK | 55 | Android FHIR SDK; Kotlin
obj:
- Name the libraries of the SDK
- Store, search and synchronise resources
- Show a Questionnaire and extract the data

### Three libraries
The **Android FHIR SDK** is an open-source project of Google and partners. OpenSRP 2 is built on it. You can also use it for your own app.

| Library | Does |
|---|---|
| **FHIR Engine** | Stores resources on the device, searches them, synchronises |
| **Structured Data Capture** | Shows Questionnaires, checks answers, extracts resources |
| **Workflow** | Applies PlanDefinitions, evaluates CQL and measures |

Do not confuse it with *Health Connect*, another product of Google for fitness and health data on Android phones.

### Store and search
```kotlin
val patient = Patient().apply {
  id = UUID.randomUUID().toString()
  addName().setFamily("Kamara").addGiven("Kadi")
  gender = Enumerations.AdministrativeGender.FEMALE
  birthDate = parseDate("2026-03-01")
}
fhirEngine.create(patient)

val children = fhirEngine.search<Patient> {
  filter(Patient.BIRTHDATE, { value = of(DateType(fiveYearsAgo)); prefix = ParamPrefixEnum.GREATERTHAN })
  sort(Patient.GIVEN, Order.ASCENDING)
  count = 20
}
```
All functions of the engine are `suspend` functions. The search runs on the local database, so it works offline.

### Synchronise
A worker describes what is downloaded and how conflicts are solved:

```kotlin
class AppSyncWorker(context: Context, params: WorkerParameters) : FhirSyncWorker(context, params) {
  override fun getDownloadWorkManager() = AppDownloadManager()
  override fun getConflictResolver() = AcceptLocalConflictResolver
  override fun getFhirEngine() = FhirApplication.fhirEngine(applicationContext)
  override fun getUploadStrategy() = UploadStrategy.AllChangesSquashedBundlePut
}
```
The conflict resolver decides who wins when the same resource was changed on the device and on the server. `AcceptLocalConflictResolver` keeps the local version. This is a clinical decision, so discuss it. The names in the SDK still change between versions. Use the documentation of the version that you have in your build file.

### Forms
```kotlin
val fragment = QuestionnaireFragment.builder()
  .setQuestionnaire(questionnaireJson)
  .build()
// after the submit event
val response = fragment.getQuestionnaireResponse()
val bundle = ResourceMapper.extract(questionnaire, response)
```
The library draws all items, checks required answers and limits, and evaluates the conditions. The `ResourceMapper` does the extraction. With a StructureMap it needs a context that delivers the map.

### Learn with the demos
The repository contains a **catalog** app that shows every kind of question, and a **demo** app with registration and synchronisation. The demo uses a public server. Everybody can read the data there, so enter only invented people.

::diagram layers | Where the SDK works
Screen: QuestionnaireFragment | Own screens
Logic: Workflow library | ResourceMapper
Storage: FHIR Engine | Encrypted database
Exchange: FhirSyncWorker | Conflict resolver
Server: Gateway | FHIR server
* FHIR Engine: Search and storage without a network.
* Conflict resolver: Decides which version wins.
::

::steps Try the SDK in one afternoon
1. Clone `https://github.com/google/android-fhir` and open it in Android Studio.
2. Run the module `catalog` on a device, and look at the components.
3. Put your own Questionnaire into the assets of the catalog, and open it.
4. Test a required question, a limit and a condition.
5. Run the module `demo`, and create an invented patient.
6. Switch on the flight mode, change the patient, and switch it off again.
7. Look at the synchronisation in the log.
8. Write down which part of your programme would need own code.
::

::example Forty lines instead of four months
A project plans its own form engine for a nutrition study: conditions, limits, translations, offline storage. The estimate is four months. A developer shows the catalog app of the SDK with the Questionnaire of the study. After one afternoon all 32 questions work on the phone. The team uses the four months for the content, the tests and the training of the nurses.
::

::exercise Who wins?
A health worker changes the phone number of a patient offline at 10:00. The clerk in the clinic changes the same phone number on the server at 11:00, because the patient told him the new number. At 18:00 the phone synchronises with "local wins". What happens? Is it right? Which rule would you suggest?
::answer
The number from 10:00 replaces the newer number from 11:00, because the local version wins. This is wrong here. The rule "remote wins" would be right in this case, but it would destroy a danger sign that the health worker recorded offline in the same resource. A better design avoids conflicts: clinical facts are new resources (Observations) and are never changed by two people. For demographic data, define an owner, for example the clinic, or show the conflict to a person. Whatever you choose, write it down, test it, and explain it to the users.
::

::check
? Which library shows a form from a Questionnaire resource?
* The Structured Data Capture library
- The FHIR Engine
- Health Connect
> The Engine stores and synchronises resources.

? The search in the FHIR Engine runs where?
* On the local database of the device
- Only on the server
- In the cloud of the phone company
> So it works offline.
::

::summary
- The SDK has libraries for storage, forms and workflows.
- The Engine works offline and synchronises with a worker.
- The conflict rule is a clinical decision.
- Try the catalog and demo apps before you plan own code.
::

::read android-fhir, fhir-r4, opensrp-code

@lesson Testing and releases | 45 | Testing
obj:
- Plan tests for content, app and backend
- Test on real devices with realistic data
- Release in steps and with a way back

### What can break?
In OpenSRP three things change independently: the **content**, the **app** and the **backend**. A test plan must cover all three and their combination.

| Level | Example | Who |
|---|---|---|
| Structure | JSON is valid FHIR, all references exist | Automatic, at each change |
| Logic | Conditions, extraction and schedules at their limits | Automatic with example data |
| Unit and integration tests of the app | Functions, screens | Automatic in the project |
| Journey | Register, visit, refer, synchronise | Tester on a phone |
| Performance | 300 households, 1,500 people, old phone | Before each release |
| Load | 2,000 phones synchronise between 17:00 and 19:00 | Before scale-up |
| Acceptance | Five health workers do their real work | Before each release |

### Content tests are cheap
A script can load each Questionnaire, run the extraction with ten example answers, and compare the result with a saved expectation. It runs in two minutes at each change. Clinicians write the examples: "14 months, 47 breaths, MUAC 122, no danger sign, expected: treat for pneumonia, enrol for nutrition, follow-up in two days".

### Real phones
Test on the cheapest phone of the programme, not on the phone of the developer. Load as many households as the largest area has. Measure four times: start of the app, opening of the register, opening of a form, first synchronisation. Write down the limits, for example "register in less than three seconds".

Test the night too. The background worker changes the states of tasks at intervals. Change the date of a test phone and look at the tasks on the next day.

### Release in waves
1. **Internal**: the team, one week.
2. **Pilot group**: 20 health workers, two weeks.
3. **One district**: two weeks.
4. **All.**

Between the waves, look at the errors in Sentry, at the number of synchronised devices and at the questions to the support. Content can be changed on the server, but remember that phones get it only at the next synchronisation. For some days two versions are in use.

A way back exists only if the old version can read the data of the new one. Think about this before the release, not after it.

::diagram flow | A release in waves
Change in Git > Automatic tests: structure and logic
Automatic tests > Staging: journey on a phone
Staging > Pilot group: 20 health workers
Pilot group > One district: no serious problem
One district > All districts
Pilot group > Change in Git: problem found
All districts > Watch for two weeks
* Pilot group: Real work, close contact, quick answers.
* Watch for two weeks: Errors, synchronisation and questions.
::

::steps Prepare the acceptance test
1. Write ten tasks in the language of the health workers, without technical words.
2. Prepare synthetic households in the size of a real area.
3. Invite five health workers with different experience.
4. Let them work with their own type of phone, first with a network, then without.
5. Watch and write down where they stop or ask. Do not help too early.
6. Measure the time for each task.
7. Decide with the programme which problems must be solved before the release.
8. Repeat the critical tasks after the correction.
::

::example The French text that broke the button
All tests are successful in English. In the pilot, health workers with French phones cannot save the antenatal form. The French text of the button is longer, breaks into two lines and pushes the button out of the small screen. The team adds the rule "each form in every language on the smallest phone" and finds four more places. It takes one tester half a day.
::

::exercise Plan the performance test
The largest area has 420 households with 2,300 people and 5,100 open or closed tasks. The programme uses phones with 2 GB of memory. Write the test: preparation, measurements, limits and what you do if a limit is not reached.
::answer
Preparation: generate 420 synthetic households with members, tasks and two years of visits on the staging server, and assign them to one test user. Take two phones of the real type, one new and one that has been used for a year. Measurements: first synchronisation (minutes, megabytes), start of the app, opening of the household register, search for a name, opening of a profile, saving of a form, used storage, battery after two hours. Limits, for example: first synchronisation below 15 minutes with a good network, register below 3 seconds, saving below 5 seconds. If a limit is not reached: reduce the rules on the cards, load fewer related resources, close old tasks, divide the area, or change the phone model. Repeat the measurement after each change.
::

::check
? Which phone is best for the tests?
* The cheapest model that the programme really uses
- The newest phone of the developer
- An emulator only
> Problems with speed and size appear on weak devices.

? Why are two versions of the content in use for some days?
* Phones get the new content only at the next synchronisation
- The server sends different content on purpose
- Git needs several days
> Plan for a time in which old and new work side by side.
::

::summary
- Test structure, logic, journeys, performance, load and acceptance.
- Clinicians write the examples for the logic tests.
- Use real phones, real data volumes and every language.
- Release in waves and watch the synchronisation.
::

::read opensrp-docs, opensrp-code, github-actions

@quiz
? A programme needs an extra question in the antenatal form. What must be changed?
* The Questionnaire, its StructureMap and the tests
- The Kotlin code of the app
- The operating system
- The PostgreSQL version
> Content does not need a new app.

? What is the result of `listOf(118, 131, 109).filter { it < 125 }.size` in Kotlin?
# 2 | two
> 118 and 109 are smaller than 125.

? Which statements about the Android FHIR SDK are correct?
* It stores FHIR resources on the device
* It can show Questionnaires
- It is the same as Health Connect
- It works only with OpenSRP
> Other apps can use it too.

? Match the test with the question that it answers.
Structure test == Is the file valid and complete?
Logic test == Does the rule decide correctly at the limits?
Load test == Can 2,000 phones synchronise at the same time?
Acceptance test == Can health workers do their work with it?
> No level replaces another one.

? The key store of the release build can be created again if it is lost.
= false
> A new key gives another signature, and updates of the installed app are refused.

? The local version always wins in your conflict rule. Which risk do you accept?
* Newer changes from the server can be overwritten
- The phone needs more electricity
- The app cannot be translated
- The server deletes all users
> Design the data so that two people rarely change the same resource.

@module Integration and implementation
OpenSRP is one part of a national system. The last module connects it and brings it into daily life.

@lesson Integrate OpenSRP with DHIS2 and OpenMRS | 50 | API Integration; Integration with DHIS2 and OpenMRS
obj:
- Design an aggregate integration with DHIS2
- Design a patient-level exchange with OpenMRS
- Handle identifiers, codes and errors

### Two different questions
**DHIS2** asks: how many children in this village received penta 3 in November? It needs numbers. **OpenMRS** asks: what happened to Kadi at home, and what did the clinic do? It needs records of a person. The two integrations have almost nothing in common.

### DHIS2: numbers by place and month
The recommended way does not ask the phones or the FHIR server for each report:

1. A pipeline copies the FHIR data into the **data warehouse**.
2. SQL views calculate the indicators for each month and place.
3. A **mapping table** connects the location of OpenSRP with the organisation unit of DHIS2, and the indicator with the data element and the category option combination.
4. A job creates the JSON and sends it to `POST /api/dataValueSets`.
5. The answer is read. Conflicts go to a person.

```json
{
  "dataSet": "chDataSet01",
  "period": "202611",
  "orgUnit": "ouSefaHP001",
  "dataValues": [
    { "dataElement": "dePenta3Com", "categoryOptionCombo": "cocU1Female", "value": "7" },
    { "dataElement": "dePenta3Com", "categoryOptionCombo": "cocU1Male__", "value": "9" }
  ]
}
```
Send the complete month again when late data arrives. DHIS2 updates the values, and nothing is counted twice. Agree on the definitions before the first line of code: is a child counted in the village where it lives or where it was vaccinated? Compare three months with the hand count.

### OpenMRS: one person in two systems
Both systems can speak FHIR. The exchange has four steps:

1. **Identify**: find the same person by a shared identifier, for example the number of the vaccination card or a national health identifier. Names alone are not enough.
2. **Refer**: OpenSRP sends a `ServiceRequest` and a `Task` for the referral, with the important observations.
3. **Answer**: the clinic records the visit in OpenMRS, and the result goes back as an `Encounter` with diagnoses and the updated Task.
4. **Follow**: the health worker sees the result on the phone and gets a follow-up task.

Put an **interoperability layer** such as OpenHIM between them. It transforms codes, keeps messages when one side is not available, and records each exchange. Do not connect every system with every other one.

### Decide who owns what
Write a table: name and address are owned by the client registry or the clinic, home visits by OpenSRP, laboratory results by OpenMRS. Two owners for one fact always end in a conflict.

::diagram flow | Two integrations with different purposes
Phones > FHIR server: records
FHIR server > Data warehouse: every night
Data warehouse > Indicator views: month and place
Indicator views > DHIS2: numbers only
FHIR server > OpenHIM: referral of one person
OpenHIM > OpenMRS: FHIR resources
OpenMRS > OpenHIM: result
OpenHIM > FHIR server: updated Task
* Indicator views: Contain no names.
* OpenHIM: Transforms, stores and logs the messages.
::

::video y-exchange

::steps Build the DHIS2 integration
1. Choose three indicators and write their definitions with the HMIS team.
2. Fill in the mapping table for locations and data elements.
3. Write the SQL views and compare them with a hand count for one health post.
4. Send one month with `dryRun=true` and read the import summary.
5. Send it to a test instance and compare the values in the app of DHIS2.
6. Add a log with date, number of values and conflicts.
7. Repeat the same month and check that nothing is doubled.
8. Run it in parallel with the paper report for three months before you switch.
::

::example The village that moved
In the mapping table, 212 of 214 villages are connected. Two are missing, because they were divided last year. The integration sends no values for them and writes a line into a log that nobody reads. In March, the district wonders why the coverage falls. Now the job stops when a location has no mapping, and it sends a message to the HMIS team. An error that is loud is better than one that is quiet.
::

::exercise Find the shared identifier
Health workers register children at home before they are ever seen in the clinic. The clinic uses its own numbers from OpenMRS. How can both systems recognise the same child? Compare two solutions.
::answer
Solution 1: the card number. The health worker gives the family a card with a printed unique number and scans it. The clinic scans the same card. Advantage: cheap and works offline. Risk: lost or exchanged cards. Solution 2: a client registry with a national health identifier. Both systems ask the registry, which compares name, date of birth, mother and place. Advantage: works also without a card, and for all systems. Risk: needs a network, good data and an organisation that solves doubtful cases. Many countries begin with the card and add the registry later. In both cases define what happens if no safe match is found: create a new record and mark it for a person who checks, never guess.
::

::check
? Which data does DHIS2 receive in the aggregate integration?
* Numbers by month, place and category
- Names and phone numbers
- Photos of the cards
> The names stay in the health record system.

? What happens when the same month is sent twice to DHIS2?
* The values are updated and not added
- The values are doubled
- The server deletes the data element
> One value exists for each combination of element, period, place and category.
::

::summary
- DHIS2 needs numbers, and OpenMRS needs records of persons.
- The warehouse calculates indicators, and a mapping table connects the codes.
- Patient exchange needs a shared identifier and an interoperability layer.
- Define one owner for each fact, and make errors loud.
::

::read opensrp-docs, dhis2-api, openmrs-fhir2, openhim, ohie

@lesson Production implementation from pilot to scale | 50 | Production Implementation
obj:
- Plan an implementation with phases and criteria
- Calculate the total cost over five years
- Organise support, governance and ownership

### Phases with gates
1. **Prepare** (3 to 6 months): needs, guideline, decision tables, legal questions, team, budget.
2. **Build and test** (3 to 6 months): content, app, server, integration, acceptance test.
3. **Pilot** (3 to 6 months): one or two districts with real difficulties, not the easiest ones.
4. **Scale** in waves: each wave uses the lessons of the last one.
5. **Operate**: for ever. This phase needs most of the money, and it is missing in many plans.

Between the phases stands a **gate** with criteria, for example: 85% of the health workers synchronise every week, 80% of the registered pregnancies have a contact in the planned time, fewer than 5 support cases per 100 users per month, paper and digital numbers differ by less than 5%. If a criterion is not reached, the next phase waits.

### The cost of five years

| Item | Often forgotten |
|---|---|
| Phones | 25 to 30% must be replaced each year |
| Data and electricity | Every month, for each user |
| Servers and licences of services | Second place for the backup |
| People | Administrator, FHIR author, Android developer, support, trainers |
| Training | Refreshers every year, and new staff |
| Changes | New guideline, new Android version, security updates |

The software has no licence fee. The five-year cost of a programme lies mainly in people, devices and connectivity.

### Support in three levels
Level 1 is a super-user in the health post. Level 2 is a district help desk with a phone number and a list of known problems. Level 3 is the national technical team, with contact to the OpenSRP community and partners. Each case gets a number and an answer. Collect the questions. Ten times the same question means that the app or the training must change.

### Governance and ownership
The ministry owns the data, the content, the addresses and the key store. Write this into every contract. A steering group with clinicians, HMIS, ICT and districts decides about priorities. A small content team with a clinician owns the decision tables. Partners help, but the names of the people who can run the system without them must be known from the first day.

### Respect for the workforce
A new tool can become one more burden. Remove the paper registers on a fixed date. If health workers must write everything twice, the digital version will lose. Pay for the electricity and the data. Ask the health workers every three months what helps and what disturbs.

::diagram flow | Phases with gates
Prepare > Build and test: decision tables signed
Build and test > Pilot: acceptance test passed
Pilot > Scale in waves: criteria reached
Pilot > Build and test: criteria not reached
Scale in waves > Operate: handover complete
Operate > Improve content: new guideline
Improve content > Operate: tested release
* Pilot: Choose districts with real difficulties.
* Operate: The longest and most expensive phase.
::

::steps Write the implementation plan
1. Describe the health problem and the decision that will become better.
2. Name the owner in the ministry and the steering group.
3. Write the scope of the first version on one page, with what you leave out.
4. Define the gates with numbers and dates.
5. Calculate five years, with replacement of devices and all salaries.
6. Plan training, supervision and the end of the paper.
7. Write the risks with an owner and a measure for each.
8. Let the plan be read by a health worker, and change it after the conversation.
::

::lab opensrp-project-plan

::example The end of double work
In the pilot, health workers write into the phone and into three paper registers, "to be safe". After four months, 40% have stopped using the phone. The programme compares the numbers of both for two months, finds a difference of 3%, and the director signs a letter: from 1 April the paper registers for children and pregnancy are closed. The use of the app rises to 93% in six weeks. The most important feature was a signature.
::

::exercise Calculate
1,200 health workers, phone 120 dollars, 28% replacement per year, data and electricity 4 dollars per month and person, technical team 9 people with 1,500 dollars per month, servers 1,800 dollars per month, one refresher per year with 35 dollars per person. What is the cost of year 1 (with the first purchase) and of year 3?
::answer
Phones in year 1: 1,200 × 120 = 144,000. Data and electricity: 1,200 × 4 × 12 = 57,600. Team: 9 × 1,500 × 12 = 162,000. Servers: 1,800 × 12 = 21,600. Training: 1,200 × 35 = 42,000. Year 1: 427,200 dollars. Year 3: replacement 28% of 144,000 = 40,320, data 57,600, team 162,000, servers 21,600, refresher 42,000, together 323,520 dollars, plus changes of the content and price increases. So each later year costs about three quarters of the first year. A budget that contains only the first year is a plan for a failure in year two.
::

::check
? What is the purpose of a gate between two phases?
* The next phase starts only when agreed criteria are reached
- To close the office
- To choose a new logo
> It prevents that problems of the pilot are multiplied.

? Who should own data, content, domain names and key store?
* The ministry or the responsible public institution
- The supplier who built the first version
- The first administrator as a private person
> Ownership must be written into the contracts.
::

::summary
- Plan phases with measurable gates.
- Calculate five years, including people, replacement and connectivity.
- Build support in three levels and learn from the questions.
- The ministry owns the system, and the paper ends on a fixed date.
::

::read who-diig, digital-principles, opensrp-docs, dpg

@quiz
? The HMIS team wants the number of home visits per month in DHIS2. Which way is best?
* Calculate it in the warehouse and send totals through the DHIS2 Web API
- Send all visits with names to DHIS2
- Let each health worker type the number into DHIS2
- Read it from screenshots
> Totals without names are enough.

? A location of OpenSRP has no partner in DHIS2. What should the job do?
* Stop or report the error to a person
- Ignore it
- Send the value to the neighbouring village
- Create a random organisation unit
> A quiet error leads to wrong coverage.

? Which costs continue after the first year?
* Replacement of phones
* Data and electricity
* Salaries of the technical team
- The first purchase of all phones
- The opening ceremony
> The operation is the longest phase.

? In the pilot only 55% of the health workers synchronise each week. The gate says 85%. What do you do?
* Find the reasons and solve them before the next district starts
- Change the gate to 50%
- Start all districts at once
- Stop measuring
> A problem of the pilot becomes larger with the scale.

? Match the system with its question.
DHIS2 == How many, where and in which month?
OpenMRS == What happened to this patient in the clinic?
OpenSRP == Who in my village needs a visit today?
Client registry == Are these two records the same person?
> Each system has its own purpose, and the exchange connects them.

? Home visits can be entered on paper and on the phone for as long as the staff wish.
= false
> Double work destroys the use of the digital tool. Compare for a limited time, then stop the paper.

@exam
? What is a Composition in OpenSRP 2?
* The resource that lists all parts of an application
- A song for the training
- The backup of the server
- The list of all patients
> Newer versions can use an ImplementationGuide for the same purpose.

? A Questionnaire item has two conditions, and both must be true. Which behaviour do you write?
* all
- any
- none
- both
> `enableBehavior` accepts all and any.

? Which resource contains the answers of a saved form?
* QuestionnaireResponse
- Questionnaire
- StructureMap
- Binary
> The extraction then creates the clinical resources.

? Data was imported by a script and is not visible on the phones. Which reasons are likely?
* The meta tags for the synchronisation are missing
* The reference to the patient is missing
- The data is too new
- The phones are too fast
> The gateway filters by tags, and a resource without a subject belongs to nobody.

? A user gets 401 after two days without a network. What is the usual reason?
* The refresh token has expired
- The role GET_PATIENT is missing
- The patient does not exist
- The register is empty
> The user must sign in again. Check the lifetimes for the real working conditions.

? What do you do when a rule of the national guideline changes?
* Change the decision table, the PlanDefinition and the tests, and release it in waves
- Change the code of the Android SDK
- Tell the health workers to ignore the app
- Delete all care plans
> Content is maintained like software.

? The phone is encrypted, so a screen lock is not needed.
= false
> Encryption does not help when an unlocked phone is stolen.

? Calculate: 1,500 health workers make 5 visits per day with 6 resources each. How many resources arrive per day?
# 45000 | 45,000
> 1,500 × 5 × 6 = 45,000.

? Which statement about the first release of a new content version is right?
* A small pilot group uses it before all districts
- All users get it on Friday evening
- Only the developer tests it
- It is not necessary to write a change log
> Waves limit the damage of an error.

? Match the task with the tool.
Users, groups and roles == Keycloak
Check of token and assignment == FHIR Gateway
Storage of resources == HAPI FHIR
Storage and search on the phone == FHIR Engine
> Each part has one clear responsibility.

? Which information must never be written into logs?
* Names and test results of patients
* Access tokens
- The version of the app
- The time of the synchronisation
> Logs are read by many people and stored for a long time.

? What is the safest way to add a function that the app does not have?
* Discuss it with the OpenSRP community and contribute it to the project
- Copy the code and never update again
- Change the app on each phone by hand
- Promise it to the users and wait
> Shared code is maintained together.

@assignment An application for one programme | 100 | 16
Design and partly build an OpenSRP 2 application for one community programme of your country, for example hypertension, nutrition, tuberculosis or family planning. Work in a team of three to five people with different roles.

Hand in: (1) one page with the problem, the users and the scope of version 1, (2) the workflow with a decision table of at least six rows, signed by a clinician, (3) a data model with resources, codes, units and references for one visit, with one complete example Bundle, (4) one Questionnaire with at least ten items, two conditions, limits and one calculated value, (5) one register and one profile configuration, (6) the description or the code of one PlanDefinition with its tasks, and a test table with values on both sides of each limit, (7) the roles and the sync strategy with reasons, (8) the architecture of the backend with versions, environments, backup and security, (9) the integration with DHIS2 for two indicators, with the mapping table and one JSON example, and (10) the plan from pilot to scale with gates and a five-year budget. Validate all FHIR resources. If you have a test server, show the application on a phone in a video of three minutes with invented data.

@rubric
- Clinical logic | 20 | The decision table is complete, exact and signed, and the limits were tested
- FHIR content | 25 | Resources are valid, codes and units are correct, and references connect everything
- Configuration and user experience | 15 | Register, profile and form are simple, fast and fit the work of the health worker
- Backend and security | 20 | Versions fit together, access is limited, and the lost phone is planned
- Integration and implementation | 20 | The mapping is complete, gates have numbers, and the budget covers five years

@checklist Before an OpenSRP application goes live
- The decision tables are signed by the responsible clinicians
- All content is in Git, with a release number and a change log
- Every reference of the application exists on the server
- Conditions, extraction and schedules passed the tests at their limits
- The app was tested on the cheapest phone, in every language and with the largest area
- Only the gateway and Keycloak are reachable from outside
- Two users of different teams cannot see each other's data
- The key store and all passwords are in the vault of the institution
- Both databases are saved together, and a restore was tested
- The steps for a lost phone are written and practised
- The training environment looks different from production
- The date for the end of the paper registers is signed

@trainer
This course needs a team of trainers: one person for FHIR content, one Android developer and one system administrator. Eight to ten days are realistic. Split the group for the Android and the backend lessons if the participants have different roles, but keep the first module for everybody. All of them must understand the content.

Prepare the technical environment two weeks before: a test backend with the versions of the compatibility matrix, one realm for each group, phones of the cheapest class, and computers with 16 GB of memory for Android Studio. Download the Gradle files and the images before the course. If the network is weak, use the labs, which run in the browser.

The most valuable session is the decision table with a real clinician. Give the groups a paragraph of the national guideline and let them find the open questions. Usually they find ten in one page. For the assessment, exchange the packages between the groups: another team uploads the content, checks the references and does the ten acceptance tasks. Everything that needs an oral explanation is a gap in the documentation.

@glossary
- Composition: A FHIR resource that lists the parts of an OpenSRP application
- ImplementationGuide: A FHIR resource that describes a package of content, with versions
- Binary: A FHIR resource that carries a file, here a configuration
- FHIRPath: A language for finding and testing values in FHIR resources
- Questionnaire: The FHIR definition of a form
- Extraction: The transformation of answers into clinical resources
- StructureMap: A map that describes how one structure becomes another
- PlanDefinition: The computable rules of a care plan
- Meta tag: A label on a resource, used here for the synchronisation
- Sync strategy: The rule that decides which data a user receives
- Realm: A closed area in Keycloak with own users and settings
- Refresh token: A ticket that gets a new access token without a new sign-in
- Product flavor: A variant of an Android app with own name and settings
- Key store: The file with the key that signs an app
- Gate: A point in a plan at which criteria must be reached before the work continues
