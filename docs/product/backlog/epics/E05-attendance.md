# E05 Attendance and visits

| | |
|---|---|
| **Code** | ATT |
| **Release** | R1 |
| **Goal** | Reception sees who is here and which doctor is free; doctors mark visits done from their own list; at the end of the day every appointment has a final status and the day is closed. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) UC-08, UC-09, UC-10, FR-ATT, FR-DPR-01 · [Business Rules](../../analysis/03-business-rules-catalog.md) BR-ATT, BR-ACC-08 · [TO-BE](../../analysis/02-to-be-processes.md) P-05 · [Wireframes](../../ux/02-wireframes.md) W-02, W-05, W-06, W-08, W-11, W-20 · [Usability Check](../../ux/03-usability-check.md) F-02, Q1 · [Technical Design](../../../architecture/01-technical-design.md) §5.3, §5.4, §5.6 |

[← E04 Patients and booking](E04-booking.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E06 Audit and data protection →](E06-audit.md)

**Roles in this file:** **RA** Receptionist Admin · **R** Receptionist · **D** Doctor (or nurse on the doctor's account, BR-ACC-08) · **O** Owner. "Reception" means R, RA and O.

<!-- stories:start -->
## Stories

Epic issue: [#143](https://github.com/AmrUIWizard/clinic-system/issues/143)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [ATT-01](#att-01-today-board-for-reception) | Today board for reception | BKG-08, BKG-12 | [#109](https://github.com/AmrUIWizard/clinic-system/issues/109) |
| [ATT-02](#att-02-check-a-patient-in) | Check a patient in | BKG-08 | [#110](https://github.com/AmrUIWizard/clinic-system/issues/110) |
| [ATT-03](#att-03-consent-form-at-the-first-visit) | Consent form at the first visit | ATT-02 | [#111](https://github.com/AmrUIWizard/clinic-system/issues/111) |
| [ATT-04](#att-04-doctors-day) | Doctor's day | ATT-02 | [#112](https://github.com/AmrUIWizard/clinic-system/issues/112) |
| [ATT-05](#att-05-mark-a-visit-completed) | Mark a visit completed | ATT-04 | [#113](https://github.com/AmrUIWizard/clinic-system/issues/113) |
| [ATT-06](#att-06-ready-switch) | Ready switch | ATT-05 | [#114](https://github.com/AmrUIWizard/clinic-system/issues/114) |
| [ATT-07](#att-07-sound-when-a-doctor-becomes-free) | Sound when a doctor becomes free | ATT-05, ATT-06, FND-10 | [#115](https://github.com/AmrUIWizard/clinic-system/issues/115) |
| [ATT-08](#att-08-undo-completed) | Undo Completed | ATT-05 | [#116](https://github.com/AmrUIWizard/clinic-system/issues/116) |
| [ATT-09](#att-09-mark-no-show-provisional-during-the-day) | Mark No-show provisional during the day | ATT-01 | [#117](https://github.com/AmrUIWizard/clinic-system/issues/117) |
| [ATT-10](#att-10-patient-arrives-very-late-or-after-no-show) | Patient arrives very late or after No-show | ATT-09, BKG-09 | [#118](https://github.com/AmrUIWizard/clinic-system/issues/118) |
| [ATT-11](#att-11-move-a-waiting-patient-earlier) | Move a waiting patient earlier | ATT-07, ATT-09 | [#119](https://github.com/AmrUIWizard/clinic-system/issues/119) |
| [ATT-12](#att-12-end-of-day-review) | End-of-day review | ATT-05, ATT-09, ORG-10 | [#120](https://github.com/AmrUIWizard/clinic-system/issues/120) |
| [ATT-13](#att-13-close-the-day) | Close the day | ATT-12 | [#121](https://github.com/AmrUIWizard/clinic-system/issues/121) |
| [ATT-14](#att-14-change-a-closed-day) | Change a closed day | ATT-13 | [#122](https://github.com/AmrUIWizard/clinic-system/issues/122) |
<!-- stories:end -->

---

### ATT-01 Today board for reception

**As a** receptionist **I want** one screen with every doctor's status and today's appointments **so that** I know at a glance who is free and who is waiting.

**Traces to:** FR-ATT-04 · FR-BKG-03 · W-02 · Technical Design §5.3 · **Depends on:** BKG-08, BKG-12

| # | Given | When | Then |
|---|---|---|---|
| 1 | Reception signs in | The home screen opens | *Today*: each doctor working today with status **free / with patient / not ready / late / absent**, and today's appointments with status |
| 2 | A doctor is free now | I click their free row | *Book* opens with doctor and time filled in |
| 3 | Open call-list items | — | The warning bar shows their count (ORG-10) |
| 4 | A booked patient whose start time has passed | — | The row shows *Not arrived* with *No-show (provisional)* (ATT-09) |
| 5 | A doctor's status changes | — | The board updates within 5 s |
| 6 | Doctors working in another branch today | — | Not on this branch's board |

[↑ Stories](#stories)

---

### ATT-02 Check a patient in

**As a** receptionist **I want** to check a patient in when they arrive **so that** the doctor sees them in their list.

**Traces to:** UC-08 main, A2, E1 · FR-ATT-02 · BR-ATT-01, 04 · W-02, W-05 · **Depends on:** BKG-08

| # | Given | When | Then |
|---|---|---|---|
| 1 | A Booked appointment for today | I confirm name and phone and choose *Check in* | **Arrived**, with the time; it appears in the doctor's list |
| 2 | The patient is late but the day is not closed | I check them in | Allowed at any time of the day (A2) |
| 3 | An appointment for tomorrow | I look for *Check in* | Not offered; the API refuses |
| 4 | The day is closed | I try | Refused (only RA / O with a reason, ATT-14) |
| 5 | No appointment found for the patient | — | I book them as a walk-in (E1, BKG-06) |

[↑ Stories](#stories)

---

### ATT-03 Consent form at the first visit

**As a** receptionist **I want** to print the consent form and record it signed at the patient's first visit **so that** we hold signed consent for everyone we see.

**Traces to:** UC-08 main 3 · FR-DPR-01 · W-06, W-20 · Technical Design §5.8 · **Depends on:** ATT-02

| # | Given | When | Then |
|---|---|---|---|
| 1 | A patient without a signed form | I check them in | I'm reminded, and *Check in* stays blocked until *Form signed* is ticked (W-06) |
| 2 | — | I choose *Print form* | An A4 consent form in Arabic or English with the patient's name and date and signature lines, from the browser print dialog |
| 3 | The patient signs | I tick *Form signed* | Saved with date and my user; check-in goes ahead |
| 4 | A patient who signed before | I check them in | No reminder |

**Notes:** the form's exact text is an open point for the owner and the legal adviser (Wireframes §5 point 2), needed before go-live.

[↑ Stories](#stories)

---

### ATT-04 Doctor's day

**As a** doctor **I want** my own list for today as a timeline, on my computer or phone **so that** I know who is next.

**Traces to:** FR-ATT-03 · NFR-USE-04 · W-11 · **Depends on:** ATT-02

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm a doctor | I sign in and open the branch | *My day*: my appointments with status, my break, free gaps and a *now* line |
| 2 | A patient is checked in | — | Their row shows **Arrived** within 5 s |
| 3 | A 360 px phone | I open *My day* | Readable without sideways scrolling |
| 4 | — | I try another doctor's list or the patient search | Not possible; 403 |

[↑ Stories](#stories)

---

### ATT-05 Mark a visit completed

**As a** doctor **I want** to mark a visit completed **so that** reception knows I'm free for the next patient.

**Traces to:** UC-09 main · FR-ATT-04 · BR-ACC-08 · W-11 · **Depends on:** ATT-04

| # | Given | When | Then |
|---|---|---|---|
| 1 | My patient is Arrived | I choose *Visit completed* and confirm | **Completed**; reception shows me **free** within 5 s (`doctor.free`) |
| 2 | The visit is completed | I look for *Undo* | There is none (ATT-08) |
| 3 | The patient is still Booked (not checked in) | I look for *Visit completed* | Not offered |
| 4 | Another doctor's patient | I call the API | 403 |

[↑ Stories](#stories)

---

### ATT-06 Ready switch

**As a** doctor **I want** to tell reception I'm ready, or not ready, for the next patient **so that** they don't send someone in while I'm busy.

**Traces to:** FR-ATT-04 · W-11 · Wireframes §5 point 6 · **Depends on:** ATT-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm not with a patient | I switch *Ready* on | Reception shows me **free** within 5 s |
| 2 | — | I switch *Ready* off | Reception shows **not ready** |
| 3 | I complete a visit | — | *Ready* is on |

**Notes:** kept with the owner's approval; to be confirmed with the doctors in the first weeks of use.

[↑ Stories](#stories)

---

### ATT-07 Sound when a doctor becomes free

**As a** receptionist **I want** a sound when a doctor becomes free **so that** I notice it while I'm on the phone.

**Traces to:** FR-ATT-04 · Usability Q1 · W-02 · Technical Design §5.3 · **Depends on:** ATT-05, ATT-06, FND-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | *Today* is open | A doctor becomes free (completed, *Ready* on, or next patient marked No-show (provisional)) | A short sound plays and the doctor's row turns **free** |
| 2 | That doctor has a checked-in patient waiting for a later time | — | The row offers *Move earlier* (ATT-11) |
| 3 | — | I turn the sound off on this computer | No sound until I turn it on again |
| 4 | The browser blocks sound until the page is clicked | — | A one-time "Turn on sound" prompt appears |

[↑ Stories](#stories)

---

### ATT-08 Undo Completed

**As a** Receptionist Admin **I want** to set a visit marked completed by mistake back to Arrived, with a reason **so that** the day's record is correct.

**Traces to:** UC-09 E1 · FR-ATT-04 · W-05 · **Depends on:** ATT-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | A Completed visit | I choose *Undo completed* and give a reason | **Arrived**; audited with the reason |
| 2 | No reason | I save | Refused |
| 3 | I'm a Receptionist or Doctor | I look for the action | Not offered; 403 |

[↑ Stories](#stories)

---

### ATT-09 Mark No-show provisional during the day

**As a** receptionist **I want** to mark a patient who hasn't come as No-show (provisional) **so that** their time is free for a walk-in or a waiting patient.

**Traces to:** UC-08 A3 · FR-ATT-08 · BR-ATT-02 · W-02, W-05 · Technical Design §5.4 · **Depends on:** ATT-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | A Booked appointment today whose start time has passed | I choose *No-show (provisional)* | It is marked provisional; its time is free at once for booking |
| 2 | The start time has not passed | I look for the action | Not offered; the API refuses |
| 3 | It was the doctor's next patient and the doctor is free | — | `doctor.free` is sent (sound, ATT-07) |
| 4 | A provisional No-show | — | It still needs confirming at the end of the day (ATT-12) |

[↑ Stories](#stories)

---

### ATT-10 Patient arrives very late or after No-show

**As a** receptionist **I want** to give a very late patient, or one marked No-show (provisional), the earliest free time **so that** they are still seen without pushing others back.

**Traces to:** UC-08 A1, A3 · FR-ATT-08 · BR-ATT-03 · W-05 · **Depends on:** ATT-09, BKG-09

| # | Given | When | Then |
|---|---|---|---|
| 1 | A provisional No-show who turns up | I open the appointment | *Reschedule…* opens with the earliest free times of the same doctor first |
| 2 | I pick a time | I save | The appointment is **Booked** at the new time; the No-show is gone |
| 3 | A Booked patient about an hour late (my judgement) | I choose *Reschedule…* | Same as row 1 |
| 4 | A confirmed No-show | — | It can't be reversed (BR-ATT-04); I book a new appointment instead |

[↑ Stories](#stories)

---

### ATT-11 Move a waiting patient earlier

**As a** receptionist **I want** to move a checked-in patient to now when their doctor is free **so that** they go in first and the doctor's time isn't wasted.

**Traces to:** UC-08 A4 · FR-ATT-08 · BR-ATT-07 · W-02, W-05 · **Depends on:** ATT-07, ATT-09

| # | Given | When | Then |
|---|---|---|---|
| 1 | Patients at 14:00, 14:30; 14:00 is a provisional No-show; 14:30 arrived at 14:15 and the doctor is free | I choose *Move earlier* on 14:30 | The appointment moves to 14:15, same doctor; their old time is free |
| 2 | The doctor is not free, or the patient is not checked in | — | *Move earlier* is not offered; the API refuses |
| 3 | Another doctor | I try to move the patient to them | Not possible: same doctor only (use BKG-10 instead) |
| 4 | The time between now and the next appointment is shorter than the visit | — | Not offered |

[↑ Stories](#stories)

---

### ATT-12 End-of-day review

**As a** receptionist **I want** the day's open items in three tabs with the steps to close **so that** every appointment ends with the right status.

**Traces to:** UC-10 main 1 – 5, A1 · FR-ATT-05, 07 · BR-ATT-02, 04, 05, 06 · W-08 · Usability F-02 · Technical Design §5.6 · **Depends on:** ATT-05, ATT-09, ORG-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | *End of day* | I open it | Tabs: **Not completed** (Arrived, by doctor), **Not checked in** (Booked and provisional No-shows, marked as such), **Not reached** (call list) |
| 2 | — | I look above the tabs | The "How to close the day" box with its 5 steps; I can hide it and show it again (F-02) |
| 3 | A visit still Arrived | The doctor confirms it took place and I choose *Completed* | **Completed**, recorded as "on the doctor's confirmation" (BR-ATT-06) |
| 4 | A Booked appointment or a provisional No-show | I choose *Confirm No-show* | **No-show**, final; no fee, no booking limit (FR-ATT-07, BR-ATT-05) |
| 5 | A patient arrived but left without being seen | I cancel with a reason | **Cancelled** (A1) |
| 6 | A confirmed No-show | Anyone tries to change it | Refused (BR-ATT-04) |

[↑ Stories](#stories)

---

### ATT-13 Close the day

**As a** Receptionist Admin **I want** to check the day a second time and close it **so that** the day's record is final.

**Traces to:** UC-10 main 6, E1 · FR-ATT-06 · BR-ATT-06 · W-08 · Technical Design §5.6 · **Depends on:** ATT-12

| # | Given | When | Then |
|---|---|---|---|
| 1 | All three tabs are empty | I choose *Close the day* | The day is closed, with my user and time; screens show it closed within 5 s |
| 2 | Any appointment still Booked, Arrived or a provisional No-show | I try to close | Refused, showing the lists (E1) |
| 3 | I'm a Receptionist | I look for *Close the day* | Not offered; 403 |
| 4 | A receptionist saves an appointment of that day while I close | — | Either the save happens first and closing is refused, or closing happens first and the save is refused — never both (lock) |

[↑ Stories](#stories)

---

### ATT-14 Change a closed day

**As a** Receptionist Admin **I want** to correct an appointment of a closed day with a reason **so that** mistakes can be fixed without hiding them.

**Traces to:** UC-10 E2 · FR-ATT-06 · Technical Design §5.4 · **Depends on:** ATT-13

| # | Given | When | Then |
|---|---|---|---|
| 1 | A closed day | I change an appointment's status and give a reason | Saved and audited with the reason |
| 2 | No reason | I save | Refused |
| 3 | I'm a Receptionist | I try to change any appointment of a closed day | Refused |

[↑ Stories](#stories)
