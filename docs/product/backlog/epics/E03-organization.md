# E03 Organization and schedules

| | |
|---|---|
| **Code** | ORG |
| **Release** | R1 |
| **Goal** | The Owner runs the branches; each branch knows its doctors and when they work; when a doctor can't come, every affected patient is found and called. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) UC-02 A4, UC-03, UC-04, UC-22, FR-SCH · [Business Rules](../../analysis/03-business-rules-catalog.md) BR-ORG, BR-SCH, BR-OVR-03, BR-BKG-04, 05 · [Wireframes](../../ux/02-wireframes.md) W-02, W-07, W-09, W-23 · [Usability Check](../../ux/03-usability-check.md) F-01 · [Technical Design](../../../architecture/01-technical-design.md) §4.4, §5.1, §5.5 · [ADR 02](../../../adr/02-preventing-double-booking.md), [05](../../../adr/05-slot-generation.md) |

[← E02 Accounts and access](E02-accounts.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E04 Patients and booking →](E04-booking.md)

**Roles in this file:** **RA** Receptionist Admin · **R** Receptionist · **O** Owner. The Owner can do everything an RA can, in every branch (BR-ACC-13).

<!-- stories:start -->
## Stories

Epic issue: [#141](https://github.com/AmrUIWizard/clinic-system/issues/141)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [ORG-01](#org-01-branch-list-and-create-a-branch-with-its-first-receptionist-admin) | Branch list and create a branch with its first Receptionist Admin | ACC-06, ACC-08 | [#83](https://github.com/AmrUIWizard/clinic-system/issues/83) |
| [ORG-02](#org-02-edit-a-branch) | Edit a branch | ORG-01 | [#84](https://github.com/AmrUIWizard/clinic-system/issues/84) |
| [ORG-03](#org-03-deactivate-or-reactivate-a-branch) | Deactivate or reactivate a branch | ORG-01, ORG-10, FND-10 | [#85](https://github.com/AmrUIWizard/clinic-system/issues/85) |
| [ORG-04](#org-04-fields-and-visit-types) | Fields and visit types | FND-03, FND-08 | [#86](https://github.com/AmrUIWizard/clinic-system/issues/86) |
| [ORG-05](#org-05-set-a-doctors-weekly-schedule) | Set a doctor's weekly schedule | ORG-04, ACC-06 | [#87](https://github.com/AmrUIWizard/clinic-system/issues/87) |
| [ORG-06](#org-06-schedule-change-that-affects-booked-appointments) | Schedule change that affects booked appointments | ORG-05 | [#88](https://github.com/AmrUIWizard/clinic-system/issues/88) |
| [ORG-07](#org-07-reduced-hours-for-one-week) | Reduced hours for one week | ORG-05, ORG-06 | [#89](https://github.com/AmrUIWizard/clinic-system/issues/89) |
| [ORG-08](#org-08-record-that-a-doctor-is-late-or-absent-or-leaves-early) | Record that a doctor is late or absent or leaves early | ORG-05, FND-10 | [#90](https://github.com/AmrUIWizard/clinic-system/issues/90) |
| [ORG-09](#org-09-record-planned-leave) | Record planned leave | ORG-08 | [#91](https://github.com/AmrUIWizard/clinic-system/issues/91) |
| [ORG-10](#org-10-work-through-the-call-list) | Work through the call list | ORG-06, ORG-08, BKG-09, BKG-10, FND-10 | [#92](https://github.com/AmrUIWizard/clinic-system/issues/92) |
| [ORG-11](#org-11-suggest-a-free-doctor-or-the-earliest-free-times) | Suggest a free doctor or the earliest free times | ORG-10, BKG-04 | [#93](https://github.com/AmrUIWizard/clinic-system/issues/93) |
| [ORG-12](#org-12-doctor-leaves-with-future-appointments) | Doctor leaves with future appointments | ACC-10, ACC-12, ORG-10 | [#94](https://github.com/AmrUIWizard/clinic-system/issues/94) |
<!-- stories:end -->

---

### ORG-01 Branch list and create a branch with its first Receptionist Admin

**As the** Owner **I want** to create a branch together with its first Receptionist Admin **so that** the new branch can be set up by someone right away.

**Traces to:** UC-22 main, E1 · FR-SCH-08 · FR-USR-09 · BR-ORG-03, 08 · W-23 · **Depends on:** ACC-06, ACC-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm the Owner | I open *Branches* | Every branch with name, address, phone, number of staff and active / deactivated |
| 2 | — | I create a branch: name in Arabic and English, address, phone, and a first Receptionist Admin (an existing staff member **or** a new person) | Branch and membership are saved together; a new person gets a set-password link (ACC-06); *Accounts* (W-10) opens for the new branch |
| 3 | — | I save without a first Receptionist Admin | Refused (BR-ORG-08) |
| 4 | The Arabic or English name is already used (any case) | I save | Refused (E1) |
| 5 | I'm a Receptionist Admin or anyone else | I open *Branches* or call the API | Not in my menu; 403 |
| 6 | The branch is created | — | The audit entry has no branch (`branch_id` empty), as it is an Owner action outside a branch |

[↑ Stories](#stories)

---

### ORG-02 Edit a branch

**As the** Owner **I want** to correct a branch's name, address or phone **so that** printouts and screens show the right details.

**Traces to:** UC-22 A1, E1 · FR-SCH-08 · W-23 · **Depends on:** ORG-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | A branch | I change its name, address or phone and save | Saved and audited (old → new) |
| 2 | The new name is used by another branch | I save | Refused |
| 3 | Someone saved the branch after I opened it | I save | 409, asked to reload |

[↑ Stories](#stories)

---

### ORG-03 Deactivate or reactivate a branch

**As the** Owner **I want** to deactivate a branch that closes, without losing its history **so that** nobody books there but nothing is deleted.

**Traces to:** UC-22 A2, A3 · FR-SCH-08 · BR-ORG-03 · W-23 · ADR 03, 07 · **Depends on:** ORG-01, ORG-10, FND-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | A branch with future booked appointments | I choose *Deactivate* | The future appointments are listed first; I must confirm |
| 2 | I confirm | — | The branch takes no new bookings, disappears from every branch list (mine too) and its staff lose access at once (`access.revoked`, back to the branch list) |
| 3 | A deactivated branch | I look at the dashboard, audit trail or staff list | Its data is not shown, also to me, until it is reactivated |
| 4 | A deactivated branch | I choose *Reactivate* | It is listed again with its history, staff and schedules as they were |
| 5 | Any branch | I look for *Delete* | There is none; the API has no delete |

**Notes:** the future appointments are not cancelled by the system; they go to the branch's call list before deactivation, so reception calls the patients (ORG-10).

[↑ Stories](#stories)

---

### ORG-04 Fields and visit types

**As a** Receptionist Admin **I want** the fields and the visit types with their default lengths **so that** bookings use the right length for each visit.

**Traces to:** FR-SCH-01, FR-SCH-07 · BR-ORG-02, 07 · BR-VIS-01, 02 · **Depends on:** FND-03, FND-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | The seed ran | Anyone lists fields | Internal Medicine, Orthopedics, Dentistry, in the user's language |
| 2 | The seed ran | Anyone lists visit types | New 30 min, Follow-up 15 min, Procedure 30 min |
| 3 | I'm RA | I change a visit type's default length | Saved and audited; it applies to **new** bookings in **every branch**; existing appointments keep their length |
| 4 | I'm a Receptionist | I try to change a length | 403 |

**Notes:** fields and visit types are shared by all branches (BR-ORG-07), so a change by one branch's RA affects all branches; the screen says so before saving. Adding a new field is done by the seed or a change request, not on screen (not in the SRS).

[↑ Stories](#stories)

---

### ORG-05 Set a doctor's weekly schedule

**As a** Receptionist Admin **I want** to enter each doctor's weekly shifts and breaks **so that** bookings only offer times when the doctor really works.

**Traces to:** UC-03 main, E1, E2 · FR-SCH-01, 02, 03, 09 · BR-SCH-01, 02, 06, 07, BR-ORG-07 · W-09 · Technical Design §4.4 · ADR 02 · **Depends on:** ORG-04, ACC-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm RA | I open *Doctors & schedules* | The branch's active doctors by field, each with this week's shifts |
| 2 | A doctor | I enter shifts per weekday (start, end) and a 30-minute break inside each shift, from a start date | Saved; the schedule repeats every week from that date; the old one ends the day before |
| 3 | The week totals less than **8 hours** | I save the standing schedule | Refused (E1, BR-SCH-07) |
| 4 | A break outside its shift, two shifts overlapping on a day, or start after end | I save | Refused, showing which shift (E2) |
| 5 | The doctor has a shift in branch B on Monday 10:00 – 14:00 | I give them Monday 13:00 – 17:00 in A | Refused by the database constraint, naming branch B (FR-SCH-09, ADR 02) |
| 6 | Two admins save overlapping shifts for the same doctor at the same moment | — | One succeeds; the other gets 409 |
| 7 | Times are entered in Cairo time | Daylight saving time starts or ends | The shift stays at the same local hours on both sides of the switch |

**Notes:** the 8-hour minimum is counted for the doctor's whole week across all branches (D5).

[↑ Stories](#stories)

---

### ORG-06 Schedule change that affects booked appointments

**As a** Receptionist Admin **I want** to see which booked appointments a new schedule would leave outside working time **so that** no patient is left with a slot the doctor no longer works.

**Traces to:** UC-03 A2 · FR-SCH-05 · BR-BKG-04 · Technical Design §5.5 · **Depends on:** ORG-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | The new schedule leaves 3 booked appointments outside the shifts or inside the new break | I save | Before saving, the 3 are listed with patient name, phone and time; I must confirm |
| 2 | I confirm | — | The schedule is saved and the 3 appointments are on the branch's call list (ORG-10), in the same transaction |
| 3 | No appointments are affected | I save | Saved without the list |
| 4 | Appointments in another branch | — | Never listed or changed by this branch's schedule |

[↑ Stories](#stories)

---

### ORG-07 Reduced hours for one week

**As a** Receptionist Admin **I want** to give a doctor fewer than 8 hours for one week, with a reason **so that** an agreed exception does not become their standing schedule.

**Traces to:** UC-03 A1 · FR-SCH-03 · BR-OVR-03 · W-09 · **Depends on:** ORG-05, ORG-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | A doctor's standing schedule | I record a reduced week: the week, the hours removed and a reason | Saved for that week only; the next week uses the standing schedule |
| 2 | No reason | I save | Refused |
| 3 | The reduced week removes booked appointments | I save | They are listed first and go to the call list (as ORG-06) |
| 4 | I'm a Receptionist | I try | 403 |

[↑ Stories](#stories)

---

### ORG-08 Record that a doctor is late or absent or leaves early

**As a** receptionist **I want** to record at once that a doctor is late, absent or leaving early **so that** nobody books that time and every affected patient is called.

**Traces to:** UC-04 main 1 – 2 · FR-SCH-04, 05 · BR-SCH-05, BR-BKG-04, BR-ORG-07 · W-07 · Technical Design §5.3, §5.5 · **Depends on:** ORG-05, FND-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | A doctor working today | I choose **late** and the time they arrive | That time is blocked for booking; the appointments in it go to the call list |
| 2 | — | I choose **absent** | The whole day is blocked; all their appointments today go to the call list |
| 3 | — | I choose **leaving early** and the time they leave | The rest of the day is blocked; those appointments go to the call list |
| 4 | — | I pick a choice | The screen shows the matching field under it (time or whole day) |
| 5 | The doctor also works in branch B today | I record **absent** in A | Only A is blocked; B is recorded separately by B (BR-ORG-07) |
| 6 | It is saved | — | Reception screens show the doctor as late / absent within 5 s (`doctor.status`), and the warning bar shows open call-list items |
| 7 | A recording was a mistake | The same role removes it | The time is free again; open call-list items it created close automatically (D6) |

[↑ Stories](#stories)

---

### ORG-09 Record planned leave

**As a** Receptionist Admin **I want** to record a doctor's leave for a range of dates **so that** no one books them while they are away.

**Traces to:** UC-04 main 1 – 2 · FR-SCH-04, 05 · W-07 · **Depends on:** ORG-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | A doctor | I record **leave** from one date to another | Those days are blocked in this branch; booked appointments in them go to the call list |
| 2 | An end date before the start date | I save | Refused |
| 3 | I'm a Receptionist | I try to record leave | Not offered; 403 |

[↑ Stories](#stories)

---

### ORG-10 Work through the call list

**As a** receptionist **I want** one list of the patients I must call, already-arrived ones first **so that** every affected appointment is resolved and none is forgotten.

**Traces to:** UC-04 main 3 – 4, A1, A2 · FR-SCH-05 · BR-BKG-04, 05 · W-02, W-07 · F-01 · Technical Design §5.5 · **Depends on:** ORG-06, ORG-08, BKG-09, BKG-10, FND-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | Open call-list items in my branch | I open *Doctor late / absent* | Each item: patient name, phone, time, doctor, cause; patients **already here** first |
| 2 | Open items | I'm on any reception screen | A warning bar shows the count and opens the list; the menu shows the count |
| 3 | The list | I look above it | The "How to work through the call list" box with its 5 steps; I can hide it and show it again (F-01) |
| 4 | The patient agrees | I move them to a free doctor in the same field, or reschedule in the dialog without leaving the list | The appointment moves; the item is resolved automatically |
| 5 | The patient doesn't answer | I mark *Not reached* | The item stays open, marked, and shows again at the end-of-day review (A2) |
| 6 | The appointment is cancelled or rescheduled from anywhere else | — | Its item is resolved automatically |
| 7 | An item | Anyone tries to resolve it without moving, rescheduling or cancelling the appointment | Not possible: "done" only comes from those actions |
| 8 | Another receptionist resolves an item | — | It leaves my list within 5 s (`callList.changed`) |

**Notes:** the apology discount on moved appointments (UC-04 A3) and refunds for patients who already paid (A1) come with R2 (E09).

[↑ Stories](#stories)

---

### ORG-11 Suggest a free doctor or the earliest free times

**As a** receptionist **I want** the system to suggest a free doctor in the same field or the earliest free times **so that** I can offer the patient something while I have them on the phone.

**Traces to:** UC-04 main 3, E1 · FR-SCH-06 · BR-BKG-05 · Technical Design §5.1 · ADR 05 · **Depends on:** ORG-10, BKG-04

| # | Given | When | Then |
|---|---|---|---|
| 1 | An item for a 10:00 orthopedics appointment | I open it | Doctors of orthopedics in this branch free at 10:00 for the visit's length are suggested |
| 2 | — | I look at *Earliest times* | The earliest free times of the same doctor, from today, day by day; *Later dates* shows more |
| 3 | No other doctor of the field is free | — | Only rescheduling is offered (E1) |
| 4 | A suggested time is taken by someone else before I save | I save | Refused with "time just taken"; suggestions refresh |
| 5 | — | Suggestions load | Within 1 s (NFR-PRF-01) |

[↑ Stories](#stories)

---

### ORG-12 Doctor leaves with future appointments

**As a** Receptionist Admin **I want** a leaving doctor's future appointments put on the call list **so that** their patients are moved before the day comes.

**Traces to:** UC-02 A4 · FR-SCH-05 · **Depends on:** ACC-10, ACC-12, ORG-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | A doctor with future booked appointments in my branch | I deactivate them in my branch | Before saving, the appointments are listed; after saving they are on my branch's call list |
| 2 | The Owner deactivates the doctor's whole account | — | Each branch's future appointments go to that branch's call list |
| 3 | The doctor is deactivated | — | They are no longer offered for booking in that branch |

[↑ Stories](#stories)

---

## Decisions

Made in the #11 review (2026-12-08), approved by the clinic owner; carried into the SRS and the Business Rules by change request #51.

| # | Decision | Why | Stories |
|---|---|---|---|
| D5 | The **8-hour weekly minimum** (BR-SCH-07) is counted for the doctor's whole week **across all branches**. | The rule is about the doctor's working week; a doctor with 4 hours in each of two branches works 8 hours. | ORG-05, ORG-07 |
| D6 | When a late / absent / leaving-early / leave recording is **removed** as a mistake, its call-list items that are still open, and whose appointment is back inside working time, are closed automatically; appointments already moved stay moved. | The patients still on the list no longer need a call; moved patients agreed to their new time, so it is not changed back. | ORG-08, ORG-09 |
