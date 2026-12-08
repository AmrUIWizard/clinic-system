# E04 Patients and booking

| | |
|---|---|
| **Code** | BKG |
| **Release** | R1 |
| **Goal** | Reception finds or adds the patient, sees only times that are really free, and books, moves or cancels without ever double booking. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) UC-05, UC-06, UC-07, FR-BKG, FR-DPR-01 · [Business Rules](../../analysis/03-business-rules-catalog.md) BR-BKG, BR-VIS, BR-SCH-03, 04, 08, BR-OVR-01 · [Wireframes](../../ux/02-wireframes.md) W-03, W-04, W-05, W-21 · [Usability Check](../../ux/03-usability-check.md) Q2 · [Technical Design](../../../architecture/01-technical-design.md) §4.5, §5.1, §5.2, §5.4 · [ADR 02](../../../adr/02-preventing-double-booking.md), [05](../../../adr/05-slot-generation.md) |

[← E03 Organization and schedules](E03-organization.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E05 Attendance and visits →](E05-attendance.md)

**Roles in this file:** **RA** Receptionist Admin · **R** Receptionist · **D** Doctor · **O** Owner. "Reception" means R, RA and O, who can all book (SRS §2.2).

<!-- stories:start -->
## Stories

Epic issue: [#142](https://github.com/AmrUIWizard/clinic-system/issues/142)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [BKG-01](#bkg-01-find-a-patient-by-phone-or-name) | Find a patient by phone or name | ACC-03 | [#97](https://github.com/AmrUIWizard/clinic-system/issues/97) |
| [BKG-02](#bkg-02-add-a-new-patient-with-verbal-consent) | Add a new patient with verbal consent | BKG-01 | [#98](https://github.com/AmrUIWizard/clinic-system/issues/98) |
| [BKG-03](#bkg-03-patient-profile) | Patient profile | BKG-01, BKG-08 | [#99](https://github.com/AmrUIWizard/clinic-system/issues/99) |
| [BKG-04](#bkg-04-free-times-for-a-doctor-or-a-field) | Free times for a doctor or a field | ORG-04, ORG-05, ORG-08 | [#100](https://github.com/AmrUIWizard/clinic-system/issues/100) |
| [BKG-05](#bkg-05-book-an-appointment) | Book an appointment | BKG-02, BKG-04, FND-09 | [#101](https://github.com/AmrUIWizard/clinic-system/issues/101) |
| [BKG-06](#bkg-06-walk-in-sees-today-first) | Walk-in sees today first | BKG-05 | [#102](https://github.com/AmrUIWizard/clinic-system/issues/102) |
| [BKG-07](#bkg-07-longer-procedure) | Longer procedure | BKG-05 | [#103](https://github.com/AmrUIWizard/clinic-system/issues/103) |
| [BKG-08](#bkg-08-appointment-details-and-the-status-rules) | Appointment details and the status rules | BKG-05 | [#104](https://github.com/AmrUIWizard/clinic-system/issues/104) |
| [BKG-09](#bkg-09-reschedule-an-appointment) | Reschedule an appointment | BKG-08 | [#105](https://github.com/AmrUIWizard/clinic-system/issues/105) |
| [BKG-10](#bkg-10-move-to-another-doctor-of-the-same-field) | Move to another doctor of the same field | BKG-09 | [#106](https://github.com/AmrUIWizard/clinic-system/issues/106) |
| [BKG-11](#bkg-11-cancel-an-appointment) | Cancel an appointment | BKG-08 | [#107](https://github.com/AmrUIWizard/clinic-system/issues/107) |
| [BKG-12](#bkg-12-changes-appear-on-every-screen-within-5-seconds) | Changes appear on every screen within 5 seconds | BKG-05, FND-10 | [#108](https://github.com/AmrUIWizard/clinic-system/issues/108) |
<!-- stories:end -->

---

### BKG-01 Find a patient by phone or name

**As a** receptionist **I want** to find a patient by part of their phone number or name **so that** I book the right person in seconds.

**Traces to:** UC-05 main 1 · FR-BKG-02 · BR-BKG-08 · NFR-PRF-01 · W-03 · **Depends on:** ACC-03

| # | Given | When | Then |
|---|---|---|---|
| 1 | Patients exist | I type part of a phone number or a name in the top-bar search or on *Patients* | Matching patients are listed with name and phone |
| 2 | Three family members share one phone | I search that phone | All three are listed; I pick by name (BR-BKG-08) |
| 3 | 2 years of generated data | I search | Results within 1 s for 95% of searches (NFR-PRF-01, load test) |
| 4 | *Patients* | I open it | Two lists: today's patients and all patients (W-03); a row opens the patient profile (BKG-03) |
| 5 | A patient booked in branch B | I search in branch A | They are found: patients are shared by all branches (BR-ORG-07) |
| 6 | An anonymized patient | I search their old name or phone | Not found |
| 7 | I'm a Doctor or Accountant | I call the patient search | 403 |

[↑ Stories](#stories)

---

### BKG-02 Add a new patient with verbal consent

**As a** receptionist **I want** to add a new patient and record their verbal consent **so that** I can book them and their data is stored lawfully.

**Traces to:** UC-05 main 2, A3 · FR-BKG-01 · FR-DPR-01 · BR-BKG-01, 08 · W-04 step 1 · **Depends on:** BKG-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | No match in the search | I choose *New patient* | A form: name, phone, insured yes / no, and a *consent given* tick with the channel (WhatsApp, social media, phone, in person) |
| 2 | — | I save with the tick | The patient is saved; consent records the date, channel and my user |
| 3 | The consent tick is empty | I save | Refused: consent is needed before booking |
| 4 | The phone is already used by another patient | I save a different name | Saved: several patients per phone are allowed |
| 5 | The same name **and** phone already exist | I save | I'm warned and offered the existing patient |
| 6 | A phone that is not a valid Egyptian mobile number (11 digits) | I save | Refused |

[↑ Stories](#stories)

---

### BKG-03 Patient profile

**As a** receptionist **I want** a patient's details, upcoming appointments and visit history in one place **so that** I can answer the patient and act on their appointments.

**Traces to:** FR-BKG-01, 08 · FR-DPR-01, 02 · W-21 · **Depends on:** BKG-01, BKG-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | A patient | I open their profile | Details, consent state (verbal, form signed), upcoming appointments in **every branch** with actions for my branch's ones, and past visits |
| 2 | — | I look at past visits | Date, branch, doctor, visit type, status; **no medical notes** anywhere (FR-DPR-02) |
| 3 | An upcoming appointment in my branch | I choose book, check in (today), reschedule or cancel | The matching story's screen opens |
| 4 | — | I edit name, phone or insured and save | Saved; the audit entry lists the changed field names, not the values |
| 5 | Someone else saved the patient after I opened it | I save | 409, asked to reload |
| 6 | An appointment in another branch | — | I see it, without actions |

[↑ Stories](#stories)

---

### BKG-04 Free times for a doctor or a field

**As a** receptionist **I want** to see only the times that are really free for the visit's length **so that** I never offer a time that can't be booked.

**Traces to:** UC-05 main 3 – 4, E2 · FR-BKG-03 · BR-SCH-02, 03, 04, 08, BR-VIS-02, BR-BKG-02 · NFR-PRF-01 · Technical Design §5.1 · ADR 05 · **Depends on:** ORG-04, ORG-05, ORG-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | A doctor, a visit type and a day | I ask for free times | Start times inside the doctor's shifts in this branch, outside the break, unavailability and appointments in **any** branch, where the whole visit fits |
| 2 | A follow-up (15 min) | Times are shown | On a 15-minute grid; visits over 15 min use a 30-minute grid (ADR 05) |
| 3 | A field instead of a doctor | I ask | Free times of every active doctor of that field in this branch, merged by time, each with its doctor |
| 4 | Today | I ask | Times already passed are not shown |
| 5 | No free time in the days shown | I choose *Later dates* | More days are searched; there is no limit on how far ahead (E2, BR-SCH-08) |
| 6 | The doctor is deactivated in this branch, or the branch is deactivated | I ask | No times |
| 7 | The day daylight saving time starts or ends in Egypt | I ask | Times follow the doctor's local shift hours (unit tests on both switch days) |
| 8 | 2 years of generated data | I ask | Within 1 s for 95% of requests (NFR-PRF-01) |

[↑ Stories](#stories)

---

### BKG-05 Book an appointment

**As a** receptionist **I want** to book a patient into a free time in one screen **so that** the booking is quick and can never clash with another.

**Traces to:** UC-05 main 5 – 6, E1 · FR-BKG-04 · BR-BKG-01, BR-OVR-01 · NFR-CON-01, NFR-PRF-02, NFR-USE-02 · W-04 · Usability Q2 · Technical Design §5.2 · ADR 02 · **Depends on:** BKG-02, BKG-04, FND-09

| # | Given | When | Then |
|---|---|---|---|
| 1 | *Book* (W-04) | I go through 1 patient, 2 visit (field or doctor, visit type), 3 date and time, and save | The appointment is **Booked**; a confirmation shows the details |
| 2 | The confirmation | I choose *Copy for WhatsApp* | A short text with the patient name, doctor, date, time and branch is copied, in the language of the screen (Q2) |
| 3 | The time was taken by someone else after I chose it | I save | Refused: "This time was just taken"; the free times refresh. No role can override (E1, BR-OVR-01) |
| 4 | 1,000 attempts to book the same time at the same moment | — | Exactly one succeeds; the rest get 409 (NFR-CON-01, CI concurrency test) |
| 5 | I double-click *Save* | — | One appointment is created (`Idempotency-Key`) |
| 6 | A returning patient | A trained receptionist books them | In ≤ 60 s and ≤ 5 steps (NFR-USE-02, checked at the usability test) |
| 7 | The patient has no consent recorded | I save | Refused (FR-DPR-01) |
| 8 | The day is closed, or the branch is deactivated | I save | Refused |
| 9 | — | Saving | Within 2 s for 95% of saves (NFR-PRF-02) |
| 10 | I'm a Doctor or Accountant | I call the booking API | 403 |

[↑ Stories](#stories)

---

### BKG-06 Walk-in sees today first

**As a** receptionist **I want** today's free times shown first for a patient standing at the desk **so that** I can fit them in now if possible.

**Traces to:** UC-05 A1 · FR-BKG-07 (Should) · BR-BKG-03 · W-04 · **Depends on:** BKG-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | I choose *Walk-in* | Step 3 opens | Today's free times of the field or doctor come first |
| 2 | Nothing is free today | — | The screen says so and shows the next days |
| 3 | A provisional No-show freed a time earlier today (ATT-09) | I book a walk-in | That time is offered if the walk-in fits it |

[↑ Stories](#stories)

---

### BKG-07 Longer procedure

**As a** receptionist **I want** to book a procedure for longer than its default when the doctor asks **so that** the doctor's next patient doesn't wait.

**Traces to:** UC-05 A2 · FR-BKG-06 · BR-VIS-03 · W-04 · **Depends on:** BKG-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | Visit type *Procedure* | I set a longer duration | Free times are recalculated for that length |
| 2 | A New or Follow-up visit | I look for the duration | Not changeable: the default is used |
| 3 | A duration shorter than the default | I save | Refused |

[↑ Stories](#stories)

---

### BKG-08 Appointment details and the status rules

**As a** receptionist **I want** an appointment's details with only the actions allowed now **so that** I can't make a wrong change by mistake.

**Traces to:** FR-ATT-01 · SRS §6.2 · W-05 · Technical Design §5.4 · **Depends on:** BKG-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | An appointment | I open it | Patient, phone, doctor, field, visit type, time, status and its history |
| 2 | Any status and role | The actions are shown | Only those the status table allows for my role (§5.4); the server checks the same table |
| 3 | Code outside `transition()` | Tries to set a status | Not possible: one function owns every status change (unit tests over the whole table) |
| 4 | Two people change the same appointment | The second saves an old version | 409, the screen refreshes |
| 5 | Any status change | — | An audit entry with old and new status (FR-AUD-01) |

[↑ Stories](#stories)

---

### BKG-09 Reschedule an appointment

**As a** receptionist **I want** to move a booked appointment to another free time **so that** the patient keeps a visit and the old time is free for others.

**Traces to:** UC-06 main, E1 · FR-BKG-08 · BR-BKG-06 · W-05, W-07, W-21 reschedule dialog · **Depends on:** BKG-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | A **Booked** appointment | I choose *Reschedule…* and a new free time with the same doctor or another doctor of the field | It moves; the old time is free at once |
| 2 | The dialog | I open it from the details, the patient profile or the call list | The same dialog; I stay on the screen I came from |
| 3 | The new time was taken meanwhile | I save | Refused as in BKG-05 row 3 (E1) |
| 4 | The appointment is on the call list | I reschedule it | Its item is resolved (ORG-10) |
| 5 | An appointment that is not Booked (e.g. Completed) | I look for *Reschedule* | Not offered; the API refuses |
| 6 | Any number of reschedules | — | No fee, no limit (BR-BKG-06) |

**Notes:** the apology discount and the refund in the dialog come with R2 (E09).

[↑ Stories](#stories)

---

### BKG-10 Move to another doctor of the same field

**As a** receptionist **I want** to move a patient to another free doctor of the same field with their approval **so that** they are still seen when their doctor can't come.

**Traces to:** FR-BKG-09 · BR-BKG-05 · UC-04 main 3 · W-07 · **Depends on:** BKG-09

| # | Given | When | Then |
|---|---|---|---|
| 1 | A Booked appointment | I pick another doctor of the same field who is free at a time, and tick *Patient agreed* | It moves; the approval is recorded |
| 2 | *Patient agreed* is not ticked | I save | Refused |
| 3 | A doctor of another field | I try to pick them | Not offered; the API refuses |

[↑ Stories](#stories)

---

### BKG-11 Cancel an appointment

**As a** receptionist **I want** to cancel an appointment with a reason **so that** the time is free and we know why.

**Traces to:** UC-07 main · FR-BKG-08 · BR-BKG-06 · W-05, W-21 · **Depends on:** BKG-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | A Booked appointment | I choose *Cancel* and give a reason | **Cancelled**; the time is free at once; no fee |
| 2 | No reason | I save | Refused (W-05) |
| 3 | The appointment is on the call list | I cancel it | Its item is resolved (ORG-10) |
| 4 | A cancelled appointment | I look at it | It is kept, with who cancelled, when and why; nothing is deleted |

**Notes:** refusing to cancel when a balance is due (UC-07 E1, FR-BKG-10) comes with R2 (E09).

[↑ Stories](#stories)

---

### BKG-12 Changes appear on every screen within 5 seconds

**As a** receptionist **I want** appointments booked, moved or cancelled by others to appear on my screen by themselves **so that** two of us never work from different pictures.

**Traces to:** FR-BKG-05 · NFR-CON-02 · Technical Design §5.3 · ADR 07 · **Depends on:** BKG-05, FND-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | Two receptionists in the same branch, both on *Today* or on the free times | One books, moves or cancels | The other's screen shows it within 5 s, without reloading (Playwright, two browsers) |
| 2 | I'm on step 3 of *Book* and the time I look at is taken | — | It disappears from my list |
| 3 | Test production (no WebSocket, R-01) | — | Screens refresh when opened or reloaded; the 5 s test runs locally and in CI |

[↑ Stories](#stories)
