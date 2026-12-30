# Administrator guide

For Africa CDC administrators, academy administrators, course managers, national administrators and institution coordinators. Technical installation is in [DEPLOYMENT.md](DEPLOYMENT.md), writing courses in [ACADEMY_AUTHORING.md](ACADEMY_AUTHORING.md).

## 1. Roles

| Role | Can do | Sees |
|---|---|---|
| Learner | Take courses, labs, assessments and assignments; get certificates | Own data |
| Trainer / facilitator | Teach cohorts, assign courses, open trainer materials and answer keys, grade assignments, unlock assessments, sign off practical skills | Learners of the own cohorts |
| Institutional training coordinator | Register learners and trainers, create cohorts, assign courses with a due date, plan the calendar, download reports | The own institution |
| Facility administrator | Manage staff and cohorts of one facility, grade, approve credits | The own facility |
| National administrator (Member State) | All of this for one country; approve institutions, create coordinators | The own country |
| Instructional designer | Write courses in the studio and send them to review | Content, no people |
| Course manager | Review, approve, publish and withdraw courses; maintain the resource register; grade | Content, grading, workforce numbers |
| Academy administrator | Everything in the academy: content, institutions, people, cohorts, reports | All countries |
| Africa CDC administrator | Everything, including Member States, audit and backups | All countries |

The first page of the demonstration offers nine sign-ins. They are examples, not the list of rights: *Data / HMIS officer* is a learner with this profession and the DHIS2 courses on data use. The institutional training coordinator is not in that list, but the role exists on every server (section 3).

Nobody can grade their own work, approve the course version they edited last, or create a role above their own. Administrators, coordinators and course managers need two-step verification.

## 2. First steps on a new server

1. Sign in with the first administrator account from the configuration. Scan the QR code with an authenticator app, store the recovery codes, choose a new password.
2. **Member States**: open the space of a country, set the status and create its first administrator. Share the temporary password by a safe way. It works once.
3. **Users**: create the academy administrator, at least one course manager and one designer. Two different people are needed to publish a course.
4. **Institutions**: approve the first request, or register an institution yourself.
5. **Audit & system**: create a backup and check that the audit chain is intact.

## 3. Train an institution

1. An institution asks for registration on the public page, or an administrator uses *Register an institution*.
2. **Institutions → Approve**. Then create a coordinator: *Users → Add user*, role *Institutional training coordinator*, and choose the institution.
3. The coordinator opens the institution, tab **Learners → Add learners in bulk**, and pastes rows from a spreadsheet:

   ```
   name,email,profession,sex,ageBand
   Amina Example,amina@example.org,nurse,F,25-34
   ```

   Professions: nurse, midwife, clinical_officer, physician, chw, pharmacist, lab_tech, data_officer, public_health, other. Every new person gets a temporary password. Download the list at once: it is shown only once.
4. Tab **Cohorts**: create a cohort, name a trainer, choose the members.
5. Tab **Assigned courses**: choose courses, the whole institution or one cohort, a due date and a note. Learners are enrolled at once and see the due date on their home page.
6. Tab **Calendar**: plan sessions, webinars, practical days and deadlines. Everybody can add the calendar to an own calendar program (.ics).
7. Follow the tabs **Overview**, **Competencies** and **Assessments**. *Knowledge verified* means that the course is completed. *Practice verified* means that a trainer passed the practical assignment.
8. Tab **Reports**: download the six reports as CSV: learners, course progress, assessment results, competencies, certificates, practical assignments. Every download is written to the audit log.

## 4. How a learner completes a course

| Step | Rule |
|---|---|
| Lessons | All lessons marked as complete |
| Module quizzes | At least 70 % in each one, as many attempts as needed |
| Practice labs | All labs of the course, except the voluntary ones on the own computer |
| Final assessment | At least 75 %, 60 minutes, three attempts. After three failures a trainer or administrator must unlock it |
| Certificate | The course certificate is issued automatically, with credit points |
| Practical assignment | Graded with the rubric, at least 70 %. Needed for certification pathways, not for the course certificate |
| Certification pathway | All courses of the pathway and the practical assignments. The learner claims the certificate. It is valid for two years |

All certificates are **issued by the academy**. They are not certifications by the owners of the software, and every certificate says so.

**Grading → Grade** shows the submitted work beside the rubric. Give points for each criterion and a comment, then save, or return the work for changes. A learner can submit again after a return or a failed grade.

**Unlock**: *Teaching → cohort → learner → Unlock*. Talk with the learner about the modules to revise first.

**Verify a certificate**: the public page *Verify a certificate*, with the code or the QR code. It shows a shortened name only.

**Revoke a certificate**: open it (*Institutions → Certificates → View*) and choose *Revoke certificate*. Give a reason. The public check then shows "revoked", and it cannot be undone. Africa CDC administrators can do this for every certificate, academy administrators for academy certificates, national administrators for their own country.

## 5. Courses

**Content studio** lists all courses with their status:

```
Draft → In development → Under review → Ready for publication → Published
```

- Learners see published courses only. A published course stays online while a new version is written.
- *Submit for review* and *Publish* work only if all publication checks pass (texts, lessons, questions, assignment, trainer notes, glossary and more).
- The reviewer must be another person than the last editor.
- *Publish* archives the old version. *Withdraw* hides a course from learners; records and certificates are kept.
- **Documents** can be uploaded to a course and restricted to trainers.
- The generated manuals and slides belong to the packaged course. After a larger change in the studio, export the course as text, put it into `content/academy`, and let a developer rebuild the documents.

**Content completeness** counts all content from the course files and shows what is missing in each course. An independent count is in [COMPLETENESS_REPORT.md](COMPLETENESS_REPORT.md).

**External resources** is the register of outside material with owner, version and licence. Add a resource here before a lesson links to it.

## 6. Workforce capacity

**Workforce capacity** shows participants, assigned, completed, pending and overdue courses, assessment results, certificates, completion by institution and by profession, competencies, and the progress per month. Filter by academy and institution. National administrators see their country, coordinators their institution.

Numbers for decisions: *overdue* tells you where to call, *completed but practice not verified* tells you where a trainer is missing.

## 7. Routine

| When | What |
|---|---|
| Daily | Backup by the server (see the deployment guide). Grading list below one week |
| Weekly | Requests of institutions, overdue courses, locked assessments |
| Monthly | Accounts of people who left: *Users → edit → Disabled*. Check the audit chain. Read the server log for repeated errors |
| Every three months | Restore a backup on a test machine. Review who has administrator rights |
| Every six months | Check the courses against new software versions. Each course shows its version and the date of the last check |

## 8. Personal data

- Collect only what the training needs. Name and email are enough; profession, sex and age group help the reports.
- Never put patient data into assignments, notes or uploads. The screens say so; trainers must return work with real patient data and delete the file.
- Learners can download their own data under *My account*.
- Name, email, telephone, notes, assignment texts and files are encrypted in the database.
- Reports are personal data. Store them safely and delete them when they are no longer needed.

## 9. Common questions

| Question | Answer |
|---|---|
| A learner cannot sign in | After five wrong passwords the account is locked for 15 minutes. *Users → Reset password* gives a new temporary password |
| Lost telephone of an administrator | Use a recovery code. Otherwise another administrator uses *Reset two-step verification* |
| The final assessment does not open | A lesson, a quiz or a lab is missing. The course page lists what is still needed |
| A completed lab does not count | The learner must be enrolled in the course that uses the lab |
| A course cannot be published | Open the course, tab *Overview*: the publication checks name what is missing |
| A demo address shows only demo data | The public site is a demonstration. Real training needs the server version |
