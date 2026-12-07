# Software Requirements Specification (SRS)

| | |
|---|---|
| **Phase** | 1 · Analysis |
| **Version** | 1.6 (Baselined) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |
| **Status** | Approved — changes now require a Change request issue |
| **Related issue** | #7 |
| **Based on** | [BRD](04-business-requirements.md) v1.2 · [Business Rules Catalog](03-business-rules-catalog.md) v1.7 · [TO-BE Process Models](02-to-be-processes.md) v1.1 |

[← Back to Analysis](README.md)

---

## 1. Introduction

### 1.1 Purpose

This document specifies **what the Clinic Management System must do** (functional requirements) and **how well it must do it** (non-functional requirements). It turns the business requirements (`BRQ-xx`) of the [BRD](04-business-requirements.md) into testable software requirements.

**Readers:** designer (UX, #8), developers and tech lead (design, #9, #10), BA / PO (user stories, #11), testers, and the clinic owner (approval).

### 1.2 Scope

A web application used by clinic staff to manage doctor schedules, appointments, visits and payments, with reports for the owner, the accountant and doctors. Patients do not use the system. Delivered in two releases:

- **R1 — scheduling:** accounts and roles, doctor schedules, booking, check-in, visit completion, end-of-day review, audit, data protection.
- **R2 — payments and reporting:** price list, payments, discounts, insurance, outstanding balances, refunds, reports.

Out of scope: see [BRD §4.2](04-business-requirements.md#42-out-of-scope).

### 1.3 How to read this document

| Element | Format | Example |
|---|---|---|
| Use case | `UC-xx` — goal of one actor, with main, alternate (`A`) and exception (`E`) flows | UC-05 Book an appointment |
| Functional requirement | `FR-<area>-xx` — "The system shall …" | FR-BKG-03 |
| Non-functional requirement | `NFR-<area>-xx` — a quality with a measurable target | NFR-PRF-01 |
| Business requirement | `BRQ-xx` — from the BRD | BRQ-04 |
| Business rule | `BR-<area>-xx` — from the catalog | BR-SCH-04 |
| 🟡 Assumption | Filled in by the BA; must be confirmed (see §9). None left in this version | — |

**Priority** (MoSCoW): **Must** = the release fails without it · **Should** = important, release still works · **Could** = nice to have.

### 1.4 References

[Problem Statement](../discovery/01-problem-statement.md) v1.3 · [Stakeholder Register](../discovery/02-stakeholder-register.md) v1.2 · [AS-IS](01-as-is-processes.md) v1.0 · [TO-BE](02-to-be-processes.md) v1.1 · [Business Rules Catalog](03-business-rules-catalog.md) v1.7 · [BRD](04-business-requirements.md) v1.2 · Egypt Personal Data Protection Law No. 151 of 2020 (PDPL) and its Executive Regulations (2025).

## 2. Overall description

### 2.1 Product perspective

A new, stand-alone system that replaces the paper appointment sheet and payment list. Its only integration is an **email service** (Resend) for account emails to staff: set-password links, password resets and email-change notices. There are no other integrations in this project: no SMS / WhatsApp, no payment gateway (card payments are taken on the clinic's own card machine and only recorded), no insurer systems. Payment receipts are printed on a local printer (FR-PAY-12).

When the internet is down the system is not available; staff use paper until it is back (NFR-AVL-02). Offline working is not in this project.

The system is designed for **several branches** from the start (BRQ-23), but launches with one. The Owner adds branches (UC-22); staff can work in several branches and choose one after signing in (UC-01). Patients are shared by all branches (BR-ORG-07).

### 2.2 User roles and permissions

Each person has their own account. Nurses have no account; they use the doctor's account (BR-ACC-08).

Roles are **per branch** (BR-ORG-04): a person works with the permissions of their role in the branch they opened, and sees only that branch's data. The Owner can open every branch and **can do everything the Receptionist Admin can** there, in addition to the owner-only tasks (BR-ACC-13). Every branch always has at least one active Receptionist Admin; Receptionist Admins cannot change each other (BR-ORG-08, 09).

| Capability | Receptionist Admin | Receptionist | Doctor (and nurse) | Accountant | Owner | Release |
|---|---|---|---|---|---|---|
| Book, reschedule, cancel, check in | ✅ | ✅ | — | — | ✅ | R1 |
| Mark No-show (provisional) during the day, move a waiting patient earlier | ✅ | ✅ | — | — | ✅ | R1 |
| Record doctor lateness / absence | ✅ | ✅ | — | — | ✅ | R1 |
| End-of-day review (complete forgotten visits, no-shows) | ✅ | ✅ | — | — | ✅ | R1 |
| Second check and close the day | ✅ | — | — | — | ✅ | R1 |
| Undo "Completed" on a visit (with reason) | ✅ | — | — | — | ✅ | R1 |
| Manage doctors, schedules, breaks, leave | ✅ | — | — | — | ✅ | R1 |
| Create Receptionist Admin and Accountant accounts | — | — | — | — | ✅ | R1 |
| Manage receptionist and doctor accounts | ✅ | — | — | — | ✅ | R1 |
| Own daily list, mark visit completed | — | — | ✅ | — | — | R1 |
| View the audit trail of all users, with filters | ✅ own branch | — | — | — | ✅ all branches | R1 |
| Create, edit, deactivate branches | — | — | — | — | ✅ | R1 |
| Add an existing staff member to the branch; deactivate a person in the branch | ✅ own branch, not another Receptionist Admin | — | — | — | ✅ | R1 |
| Deactivate or change the role of a Receptionist Admin (choosing a replacement if it is the last one) | — | — | — | — | ✅ | R1 |
| List staff of all branches, with filters; open any staff profile and their activity log | — | — | — | — | ✅ | R1 |
| Open profiles of their branch's staff | ✅ | — | — | — | ✅ | R1 |
| View and edit own profile (name, phone, language, password) | ✅ | ✅ | ✅ | ✅ | ✅ | R1 |
| Owner dashboard (R1 scheduling figures; R2 adds money) | — | — | — | — | ✅ | R1 / R2 |
| Record payments, discounts, insurance | ✅ | ✅ | — | — | ✅ | R2 |
| Correct or cancel a saved payment | ✅ | — | — | — | ✅ | R2 |
| Manage price list | ✅ | — | — | — | ✅ | R2 |
| Daily reconciliation — confirm cash received | — | — | — | ✅ | — | R2 |
| Clinic-wide and per-doctor reports | — | — | — | ✅ | ✅ | R2 |
| Own visits and earnings (behind earnings PIN) | — | — | ✅ doctor only | — | — | R2 |
| Set each doctor's share % | — | — | — | — | ✅ | R2 |
| Manage insurance companies and coverage % | — | — | — | — | ✅ | R2 |

Sources: BR-ACC-01, 02, 06 … 10, 12, BR-OVR-04, BR-ATT-06, BR-CMP-05, BR-INS-06, BR-ORG-03 … 05, 08, 09, BR-ACC-13 … 15.

### 2.3 Operating environment

| Item | Requirement |
|---|---|
| Clients | Reception computers (Windows), current Chrome or Edge. Doctors: the computer in their room (main), or their own phone |
| Printer | A normal A4 printer at reception for everything: receipts (R2), consent forms and the paper fallback list |
| Internet outage | Paper until the internet is back; paper bookings and changes are then entered in the system (NFR-AVL-02) |
| Network | Internet connection at the clinic (BRD A-01) |
| Hosting | Cloud hosting; may be **outside Egypt** under the owner's PDPC approvals (BRD C-06, D-01) |
| Languages | Arabic (right-to-left) and English (BRQ-26) |
| Time zone · currency | Africa/Cairo · Egyptian pound (EGP) |

### 2.4 Constraints, assumptions and dependencies

As in [BRD §8–10](04-business-requirements.md#8-assumptions): budget about USD 20,000, maximum 6 months, non-technical users, multi-branch growth, PDPL compliance. Additional SRS assumptions are listed in §9.

## 3. Use cases

### 3.1 Overview

```mermaid
flowchart LR
  RA(["Receptionist Admin"])
  R(["Receptionist"])
  D(["Doctor / Nurse"])
  AC(["Accountant"])
  O(["Owner"])
  S(["System — scheduled"])

  subgraph R1["Release 1"]
    UC01["UC-01 Sign in"]
    UC02["UC-02 Manage accounts"]
    UC03["UC-03 Manage doctor schedule"]
    UC04["UC-04 Record lateness / absence"]
    UC05["UC-05 Book appointment"]
    UC06["UC-06 Reschedule"]
    UC07["UC-07 Cancel"]
    UC08["UC-08 Check in"]
    UC09["UC-09 Complete visit"]
    UC10["UC-10 End-of-day review"]
    UC11["UC-11 Patient data request"]
    UC12["UC-12 Apply retention"]
    UC22["UC-22 Manage branches"]
    UC23["UC-23 Owner dashboard"]
    UC24["UC-24 View and edit profile"]
    UC25["UC-25 View the audit trail"]
  end
  subgraph R2["Release 2"]
    UC13["UC-13 Manage price list"]
    UC14["UC-14 Take visit fee"]
    UC15["UC-15 Charge extras / split"]
    UC16["UC-16 Collect balance"]
    UC17["UC-17 Refund / correct payment"]
    UC18["UC-18 Reconcile day"]
    UC19["UC-19 View reports"]
    UC20["UC-20 View own earnings"]
    UC21["UC-21 Manage shares and insurers"]
  end

  R --- UC01 & UC04 & UC05 & UC06 & UC07 & UC08 & UC10 & UC14 & UC15 & UC16
  RA --- UC02 & UC03 & UC11 & UC13 & UC17
  D --- UC09 & UC20
  AC --- UC18 & UC19
  O --- UC19 & UC21 & UC02 & UC22 & UC23 & UC25
  RA --- UC25
  R --- UC24
  S --- UC12
```

The Receptionist Admin can also do everything a Receptionist does. The Owner can also do everything a Receptionist Admin does (BR-ACC-13). Every user has UC-24.

| ID | Use case | Primary actor | Release | BRQ |
|---|---|---|---|---|
| UC-01 | Sign in | Any user | R1 | BRQ-20, 26 |
| UC-02 | Manage user and doctor accounts | Receptionist Admin, Owner | R1 | BRQ-01, 20, 23 |
| UC-03 | Manage a doctor's weekly schedule | Receptionist Admin | R1 | BRQ-01 |
| UC-04 | Record doctor lateness, absence or leave | Receptionist | R1 | BRQ-02, 08 |
| UC-05 | Book an appointment | Receptionist | R1 | BRQ-03 … 07 |
| UC-06 | Reschedule an appointment | Receptionist | R1 | BRQ-07, 08 |
| UC-07 | Cancel an appointment | Receptionist | R1 | BRQ-07 |
| UC-08 | Check a patient in | Receptionist | R1 | BRQ-09 |
| UC-09 | Mark a visit completed | Doctor / Nurse | R1 | BRQ-09 |
| UC-10 | End-of-day review | Receptionist, Receptionist Admin | R1 | BRQ-10 |
| UC-11 | Handle a patient's data request | Receptionist Admin | R1 | BRQ-22 |
| UC-12 | Apply the retention period | System | R1 | BRQ-22 |
| UC-22 | Manage branches | Owner | R1 | BRQ-23 |
| UC-23 | View the owner dashboard | Owner | R1 / R2 | BRQ-18, 23 |
| UC-24 | View and edit a profile | Any user | R1 | BRQ-20, 21 |
| UC-25 | View the audit trail | Receptionist Admin, Owner | R1 | BRQ-21, 22 |
| UC-13 | Manage the price list | Receptionist Admin | R2 | BRQ-11 |
| UC-14 | Take the visit fee at check-in | Receptionist | R2 | BRQ-12, 14, 15 |
| UC-15 | Charge extras after the visit, with optional split | Receptionist | R2 | BRQ-12, 13 |
| UC-16 | Collect an outstanding balance | Receptionist | R2 | BRQ-13 |
| UC-17 | Refund or correct a payment | Receptionist Admin | R2 | BRQ-16 |
| UC-18 | Reconcile the day | Receptionist, Accountant | R2 | BRQ-17 |
| UC-19 | View reports | Owner, Accountant | R2 | BRQ-15, 18 |
| UC-20 | View own visits and earnings | Doctor | R2 | BRQ-19 |
| UC-21 | Manage doctors' share % and insurance companies | Owner | R2 | BRQ-15, 18 |

### 3.2 Release 1 — scheduling

#### UC-01 Sign in

| | |
|---|---|
| **Actor** | Any user |
| **Precondition** | The user has an active account |
| **Postcondition** | The user works in the branch they chose, with their role there, in their chosen language |

**Main flow**
1. The user enters email and password.
2. The system checks them and shows the list of branches the user is **active in** — only those, also when there is just one (BR-ORG-06).
3. The user chooses a branch; the system opens the home screen for the user's role in that branch.

**Alternate flows**
- **A1 Change language:** the user switches between Arabic and English at any time; the choice is saved for next time.
- **A2 Forgotten password:** the user asks for a reset; the system emails a single-use link valid for 30 minutes. After the new password is saved, all the user's open sessions end.
- **A3 Switch branch:** the user goes back to the branch list at any time and opens another branch they are active in.

**Exception flows**
- **E1 Wrong credentials:** the system shows a general error without saying which field was wrong. After 5 failures in a row the account is locked for 15 minutes (NFR-SEC-03).
- **E2 Deactivated account:** sign-in is refused.
- **E3 No active branch:** the user is not active in any branch; sign-in is refused with a message to contact the Receptionist Admin.
- **E4 Deactivated in the open branch:** the user loses access to that branch at once and returns to the branch list (BR-ORG-05).

#### UC-02 Manage user and doctor accounts

| | |
|---|---|
| **Actor** | Receptionist Admin of the branch (receptionists, doctors); Owner (all roles, any branch) — BR-ACC-06, 12, 13, BR-ORG-04, 09 |
| **Postcondition** | Account created, changed or deactivated; change audited |

**Main flow**
1. The admin (or the owner, for the Receptionist Admin and Accountant) adds a person to the branch, choosing one of:
   - **existing staff member:** search by name or email and pick the person;
   - **new person:** name, email; for a doctor also the field (BR-ORG-02).
2. The admin sets the person's **role in this branch** (BR-ORG-04).
3. For a new person, the system emails a link to set their password, valid 24 hours (BR-ACC-07); the admin can send a new link. An existing person sees the branch in their branch list at next sign-in or switch.

**Alternate flows**
- **A1 Deactivate in a branch:** the admin of that branch or the owner deactivates the person in this branch only; they keep their account and other branches and lose access to this branch at once (BR-ORG-05).
- **A2 Deactivate the account:** a person leaves the clinic; the account is deactivated in all branches, never deleted, so history stays linked (BR-ACC-04). The Owner can always do it; a Receptionist Admin only when the person works in no other branch (BR-ORG-05).
- **A3 Reactivate:** a person deactivated in a branch is made active there again, with the same or a new role.
- **A4 Doctor leaves with future appointments:** the system lists them for rescheduling (continues in UC-04).
- **A5 Owner's staff list:** the owner sees the members of **all branches** with a *Branches* column (each branch and the role there), filters by branch and role, and searches by name, email or phone. A row opens the person's profile (UC-24).
- **A6 Change a role:** the admin or the owner changes a person's role in this branch; changes to a Receptionist Admin follow E3 and E4.

**Exception flows**
- **E1 Email already used:** the system refuses to create a new person and offers to add the existing staff member instead.
- **E2 Already in the branch:** the person is already active in this branch; the system shows their current role.
- **E3 Last Receptionist Admin:** the owner deactivates, or changes the role of, the only active Receptionist Admin of the branch; the system requires choosing another member of the branch (or adding a person) as Receptionist Admin before saving (BR-ORG-08).
- **E4 Another Receptionist Admin:** a Receptionist Admin cannot deactivate, change the role of, or edit another Receptionist Admin; the action is not offered and is refused on the server (BR-ORG-09).
- **E5 Deactivate oneself:** a Receptionist Admin can deactivate themselves in the branch only while another active Receptionist Admin remains; otherwise only the Owner can, with a replacement (BR-ORG-08).

#### UC-03 Manage a doctor's weekly schedule

| | |
|---|---|
| **Actor** | Receptionist Admin |
| **Precondition** | Schedule agreed with the doctor (BR-SCH-07) |
| **Postcondition** | Schedule stored and repeated every week; used by every booking |

**Main flow**
1. The admin selects the doctor and enters the working shifts for each weekday (start and end time).
2. For each shift the admin sets the 30-minute break time (BR-SCH-02, BR-SCH-06).
3. The system checks the week totals **at least 8 hours**, counted over all the branches the doctor works in (BR-SCH-07).
4. The system saves the schedule from a chosen start date and repeats it weekly.

**Alternate flows**
- **A1 Fewer than 8 hours for one week (exception):** the admin records reduced hours for a specific week and must enter a reason; the system allows it for that week only (BR-OVR-03).
- **A2 Change affects existing bookings:** the system lists the affected appointments before saving; after saving they appear in the "to reschedule" list (continues in UC-06).

**Exception flows**
- **E1 Standing schedule under 8 hours:** the system refuses to save.
- **E2 Break outside the shift or shifts overlap:** the system refuses to save and shows the problem.

#### UC-04 Record doctor lateness, absence or leave

| | |
|---|---|
| **Actor** | Receptionist (lateness, absence today); Receptionist Admin (planned leave) |
| **Trigger** | Doctor or nurse reports it (BR-SCH-05) |
| **Postcondition** | The time is blocked; every affected appointment is resolved |

**Main flow**
1. The receptionist selects the doctor and the type: **late** (until a time), **absent** (whole day), **leaving early** (from a time) or **leave** (date range).
2. The system blocks that time for new bookings **in this branch only** and lists the affected appointments with patient name and phone (BR-BKG-04). A doctor absent from several branches is recorded in each branch (BR-ORG-07).
3. For each affected appointment the receptionist calls the patient and either:
   - moves it to a free doctor **in the same field** the system suggests, after the patient approves (BR-BKG-05), or
   - reschedules it to one of the earliest free slots the system suggests.
4. The system marks the item resolved; the list is empty when all are handled.

**Alternate flows**
- **A1 Patient already at the clinic:** same as step 3; in R2, if the visit fee was paid, it is refunded when the appointment is not kept (BR-PAY-12, UC-17).
- **A2 Patient cannot be reached:** the item stays in the list, marked "not reached"; the list is shown again at the end-of-day review.
- **A3 Apology discount:** the system flags the moved appointment as eligible for an apology discount at payment (BR-DSC-05; R2).
- **A4 Recorded by mistake:** the same role removes the recording; the time is free again. Call-list items it created that are still open, and whose appointment is back inside working time, close automatically; appointments already moved stay moved.

**Exception flows**
- **E1 No free doctor in the field:** only rescheduling is offered.

#### UC-05 Book an appointment

| | |
|---|---|
| **Actor** | Receptionist |
| **Trigger** | Patient asks by WhatsApp, social media, phone or in person |
| **Postcondition** | Appointment **Booked**, visible to all staff at once |

**Main flow**
1. The receptionist searches the patient by phone number; the system shows every patient with that number (BR-BKG-08).
2. The receptionist selects the patient, or creates a new one: name, phone, insured yes / no (BR-BKG-01).
3. The receptionist selects a **field** (any doctor) or a **doctor** (BR-BKG-02), and the **visit type** (BR-VIS-01).
4. The system shows the free slots, sized by the visit type's duration (BR-VIS-02), within schedules and outside breaks, leave and existing appointments (BR-SCH-03, 04).
5. The receptionist agrees a slot with the patient and saves.
6. The system checks the slot is still free and saves the appointment with status **Booked**.

**Alternate flows**
- **A1 Walk-in:** the system shows today's free slots first; if none, the next days (BR-BKG-03).
- **A2 Longer procedure:** the receptionist sets a longer duration requested by the doctor (BR-VIS-03).
- **A3 New patient record:** the receptionist tells the patient that their data will be stored and ticks **consent given**, with the channel (WhatsApp, social media, phone, in person). The system records date and user (FR-DPR-01).

**Exception flows**
- **E1 Slot taken meanwhile** (e.g. by the other receptionist): the system refuses the save, explains why and refreshes the free slots. Nobody can override this (BR-OVR-01).
- **E2 No free slot in the period shown:** the receptionist moves to later dates; there is no limit on how far ahead (BR-SCH-08).

#### UC-06 Reschedule an appointment

| | |
|---|---|
| **Actor** | Receptionist |
| **Precondition** | Appointment is **Booked** |
| **Postcondition** | Appointment moved; old slot free at once; history kept |

**Main flow**
1. The receptionist finds the appointment by patient name or phone.
2. The receptionist picks a new slot as in UC-05 steps 3–6.
3. The system moves the appointment and frees the old slot.

**Alternate flows**
- **A1 Balance due at this appointment (R2):** the outstanding balance moves with the appointment (BR-PAY-07).
- **A2 Very late patient:** started from check-in (UC-08 A1).

**Exception flows**
- **E1 New slot taken meanwhile:** as UC-05 E1.

#### UC-07 Cancel an appointment

| | |
|---|---|
| **Actor** | Receptionist |
| **Precondition** | Appointment is **Booked** |
| **Postcondition** | Appointment **Cancelled**; slot free at once; history kept |

**Main flow**
1. The receptionist finds the appointment and chooses Cancel.
2. The system marks it **Cancelled** and frees the slot. No fee, no limit (BR-BKG-06).

**Exception flows**
- **E1 Outstanding balance is due at this appointment (R2):** the system refuses to cancel and offers to reschedule instead (BR-PAY-10).

#### UC-08 Check a patient in

| | |
|---|---|
| **Actor** | Receptionist |
| **Precondition** | Appointment is **Booked** for today |
| **Postcondition** | Status **Arrived**; patient appears in the doctor's daily list |

**Main flow**
1. The receptionist finds today's appointment and confirms the patient's identity (name and phone).
2. The receptionist checks the patient in; the system sets **Arrived**.
3. If the patient has not yet signed the consent form, the system reminds the receptionist and prints it; the patient signs and the receptionist marks it **signed** (FR-DPR-01).
4. In R2, continue with UC-14 (visit fee).

**Alternate flows**
- **A1 Very late patient:** the receptionist judges the patient very late (about 1 hour) and reschedules to the earliest free slot (BR-ATT-03, UC-06).
- **A2 Late check-in:** a patient may be checked in at any time on the day until the end-of-day review (BR-ATT-04).
- **A3 Patient hasn't come (provisional No-show):** the start time has passed and the patient isn't there; the receptionist marks the appointment **No-show (provisional)**. Its time is free at once for a walk-in (UC-05 A1) or a patient moved earlier (A4). It is confirmed at the end-of-day review (UC-10); if the patient turns up later, they are rescheduled to the earliest free slot (A1, BR-ATT-03).
- **A4 Move a waiting patient earlier:** a checked-in patient is waiting for a later time and their doctor is free (e.g. after A3); the receptionist moves the appointment to now, with the same doctor, so they go in first (BR-ATT-07). Example: patients at 14:00, 14:30, 15:00, 15:30; the 14:00 patient hasn't come, the 14:30 patient arrived at 14:15 → 14:00 is marked No-show (provisional) and the 14:30 patient is moved to 14:15.

**Exception flows**
- **E1 No appointment found:** treat as a walk-in (UC-05 A1).

#### UC-09 Mark a visit completed

| | |
|---|---|
| **Actor** | Doctor, or nurse on the doctor's account |
| **Precondition** | Patient is **Arrived** |
| **Postcondition** | Status **Completed**; reception sees the doctor is free |

**Main flow**
1. The doctor opens their daily list for today.
2. The doctor marks the current patient's visit completed.
3. The system sets **Completed** and shows the doctor as available on the reception screen.

**Exception flows**
- **E1 Marked by mistake:** the doctor cannot undo it. The doctor tells reception; only the Receptionist Admin (or the Owner) can set the visit back to **Arrived**, at any time, with a reason (audited).

#### UC-10 End-of-day review

| | |
|---|---|
| **Actors** | Receptionist, then Receptionist Admin |
| **Trigger** | End of the working day |
| **Postcondition** | Every appointment of the day is Completed, Cancelled, rescheduled or a confirmed No-show; the day is closed |

**Main flow**
1. The system lists today's appointments still **Arrived** (not completed), grouped by doctor.
2. The receptionist reviews them with each doctor; on the doctor's confirmation marks each one **Completed**. The system records that it was completed by the receptionist on the doctor's confirmation (BR-ATT-06).
3. The system lists today's appointments still **Booked** (not checked in) and the provisional No-shows.
4. The receptionist marks the Booked ones **No-show** and confirms the provisional ones (BR-ATT-02). No fee, no restriction (BR-ATT-05).
5. The system shows any unresolved items from UC-04 ("not reached").
6. The Receptionist Admin checks the day a second time and **closes** it (BR-ATT-06).

**Alternate flows**
- **A1 Patient arrived but left without being seen:** the receptionist cancels the appointment with a reason; in R2 the visit fee is refunded (BR-PAY-14, UC-17).

**Exception flows**
- **E1 Close with open items:** the system refuses to close the day while any appointment is still Booked or Arrived.
- **E2 Change after close:** only the Receptionist Admin (or the Owner) can change appointments of a closed day; each change needs a reason and is audited.

#### UC-11 Handle a patient's data request

| | |
|---|---|
| **Actor** | Receptionist Admin |
| **Trigger** | A patient asks to see, correct or delete their data (PDPL) |
| **Postcondition** | Request handled and recorded |

**Main flow**
1. The admin finds the patient and the request type.
2. **See:** the system exports the patient's personal data and appointment history as a PDF.
3. **Correct:** the admin edits the data; the change is audited.
4. **Delete:** the system anonymizes the patient (name and phone removed); visits and payments stay for reports and legal records.

**Exception flows**
- **E1 Outstanding balance:** deletion is refused until the balance is paid or written off (BR-PAY-13).

#### UC-12 Apply the retention period

| | |
|---|---|
| **Actor** | System (scheduled, monthly) |
| **Postcondition** | Patients whose last visit is more than 10 years old are anonymized (BR-ACC-11) |

**Main flow**
1. The system finds patients with no visit in the last 10 years.
2. It anonymizes them as in UC-11 step 4 and logs how many were processed.

#### UC-22 Manage branches

| | |
|---|---|
| **Actor** | Owner — BR-ORG-03 |
| **Postcondition** | Branch created, changed or deactivated; change audited |

**Main flow**
1. The owner opens the list of branches.
2. The owner creates a branch: name (Arabic / English), address, phone, and its **first Receptionist Admin** (an existing staff member or a new person) — BR-ORG-08.
3. The owner or the new Receptionist Admin adds the other staff (UC-02), either existing or new.
4. The Receptionist Admin of the new branch sets up doctors' schedules (UC-03) and, in R2, the branch price list (UC-13).

**Alternate flows**
- **A1 Edit:** the owner changes the name, address or phone.
- **A2 Deactivate:** the branch takes no new bookings and disappears from every branch list, the owner's too; its history, audit trail and reports are kept but not shown, also to the owner (dashboard, reports, audit trail), until it is reactivated. Future booked appointments are listed for rescheduling first.
- **A3 Reactivate:** the owner makes a deactivated branch active again.

**Exception flows**
- **E1 Name already used:** the system refuses.

#### UC-23 View the owner dashboard

| | |
|---|---|
| **Actor** | Owner — BR-ACC-13 |
| **Postcondition** | None (read only) |

**Main flow**
1. The owner opens the dashboard; it shows **all branches combined** for today.
2. The owner chooses the period (today, this week, this month, custom) and the view: all branches combined, one branch, or branches **side by side**.
3. The system shows: appointments, completed visits, no-shows, cancellations, doctor utilisation (booked hours ÷ working hours), new patients; per branch and per doctor; with the change from the previous period.
4. **R2:** the dashboard also shows revenue, discounts, insurer amounts and outstanding balances (§4, FR-RPT-01 … 04).

**Alternate flows**
- **A1 Open details:** a figure opens the matching list or report.

#### UC-24 View and edit a profile

| | |
|---|---|
| **Actor** | Any user (own profile); Receptionist Admin (staff of their branch); Owner (any user) — BR-ACC-14, 15 |
| **Postcondition** | Changes saved and audited |

**Main flow**
1. The user opens **My profile** from their name in the menu.
2. The system shows name, email, phone, date joined, and their branches with the role in each.
3. The user edits their name, phone or language, or changes their password (current password required), and saves. After a password change, the user's other open sessions end.

**Alternate flows**
- **A1 Staff profile:** the Receptionist Admin opens the profile of a member of their branch from Accounts (UC-02); the owner can open any user's profile. They can change the email (the user is emailed at the old and new address) and the role in the branch (UC-02). The Owner changes their own email on their own profile after re-entering their password, with the same notice (BR-ACC-15).
- **A2 Activity log (owner):** the owner opens the *Activity* tab of a profile: the user's audit trail entries (what, when, branch, old / new value, reason), filtered by period, branch and type (FR-AUD-02).

**Exception flows**
- **E1 Email already used:** the system refuses.
- **E2 Wrong current password:** the password is not changed.

#### UC-25 View the audit trail

| | |
|---|---|
| **Actor** | Receptionist Admin (their branch); Owner (all branches) — BR-ACC-14 |
| **Postcondition** | The viewing is itself recorded (FR-DPR-05) |

**Main flow**
1. The user opens the audit trail; it shows the latest entries first: when, who (with role), branch, what, record, old value, new value, reason.
2. The user filters by any combination of: **period** (from / to), **user**, **role**, **branch** (Owner only), **type** (appointment, schedule, account, branch, patient data, day close, price, payment, view / export), **action** (create, change, status change, cancel, deactivate / reactivate, view, export), **only entries with a reason**, and **free text** (patient, record or reason).
3. The system shows the number of matching entries; the user opens an entry to see all its details.

**Alternate flows**
- **A1 Export:** the user exports the filtered entries to PDF or Excel; the export is recorded.
- **A2 Clear filters:** all filters go back to the defaults (this month, everything).

**Exception flows**
- **E1 Nothing matches:** the system says so and offers to clear the filters.

### 3.3 Release 2 — payments and reporting

#### UC-13 Manage the price list

| | |
|---|---|
| **Actor** | Receptionist Admin (BR-ACC-09) |
| **Postcondition** | New prices apply to bookings made from the effective date |

**Main flow**
1. The admin sets a price for each **field × visit type**, and for each **procedure** (BR-PAY-01, 02).
2. The admin sets the effective date; the system keeps old prices.

**Business effect:** each appointment keeps the visit price valid **on its booking date** (BR-PAY-11). Extra charges use the price valid on the visit date.

#### UC-14 Take the visit fee at check-in

| | |
|---|---|
| **Actor** | Receptionist |
| **Precondition** | Patient checked in (UC-08) |
| **Postcondition** | Visit fee paid in full and linked to the visit |

**Main flow**
1. The system shows the booked visit price and any outstanding balance from earlier visits (BR-PAY-07).
2. If the patient is insured, the receptionist selects the insurance company; the system applies the 30% insurance discount and the company's coverage % automatically (BR-INS-04, 06).
3. The receptionist adds any other discount: type (new patient, apology), percentage up to 50% and a reason (BR-DSC-01 … 08).
4. The system calculates the amount to pay (§4).
5. The receptionist records the payment method (cash, card, bank transfer) and the amount; it must be paid **in full** (BR-PAY-03, 05).
6. The system prints a receipt (FR-PAY-12).

**Alternate flows**
- **A1 Several discounts:** applied one after another, each up to 50% (BR-DSC-07, 08).
- **A2 Balance due today:** continue with UC-16.

**Exception flows**
- **E1 Discount over 50% or without reason:** refused (BR-OVR-02, BR-DSC-04).
- **E2 Amount less than the visit fee:** refused; the visit fee cannot be split (BR-PAY-06).

#### UC-15 Charge extras after the visit, with optional split

| | |
|---|---|
| **Actor** | Receptionist |
| **Trigger** | Doctor gives the list of services performed (BR-PAY-04) |
| **Postcondition** | Extras paid in full, or split with the remainder due at the next appointment |

**Main flow**
1. The receptionist enters the services from the doctor's list; the system prices them from the price list.
2. The system applies the same insurance and discounts as the visit and shows the total.
3. The patient pays in full; the receptionist records method and amount; the system prints a receipt.

**Alternate flows**
- **A1 Split payment:** the patient pays at least 50% now (BR-PAY-06). The receptionist books the next appointment (UC-05); the system records the remainder as an **outstanding balance due at that appointment** (BR-PAY-07, 09) and blocks its cancellation (BR-PAY-10).

**Exception flows**
- **E1 Split without a next appointment, or under 50% now:** refused (BR-PAY-09, 06).

#### UC-16 Collect an outstanding balance

| | |
|---|---|
| **Actor** | Receptionist |
| **Precondition** | Patient has an outstanding balance |

**Main flow**
1. At check-in the system shows the balance and its due date.
2. The receptionist records the payment; the balance is reduced or cleared; the system prints a receipt.

**Alternate flows**
- **A1 Partial payment of the balance:** the remainder stays due at the next booked appointment.
- **A2 Unpaid after 1 year:** the system notifies the accountant, who must confirm it as **bad debt** (BR-PAY-13).

#### UC-17 Refund or correct a payment

| | |
|---|---|
| **Actor** | Receptionist Admin or Owner (BR-OVR-04, BR-ACC-13) |
| **Postcondition** | Refund or correction recorded with reason; original kept in history |

**Main flow**
1. The admin selects the payment and chooses **refund** (clinic cancelled a paid visit, BR-PAY-12, or the patient left without being seen, BR-PAY-14) or **correct** (wrong amount or method).
2. The admin enters a reason; the system records the change against the original payment and prints a refund receipt. Nothing is deleted.

**Exception flows**
- **E1 Day already reconciled:** the correction appears in the next day's reconciliation as an adjustment.

#### UC-18 Reconcile the day

| | |
|---|---|
| **Actors** | Receptionist, Accountant |
| **Trigger** | End of the working day (BR-PAY-08) |
| **Postcondition** | Cash counted and handed over; difference, if any, recorded |

**Main flow**
1. The system produces the daily report (FR-RPT-01).
2. The receptionist counts the cash and enters the counted amount; the system shows the difference from the expected cash total.
3. The receptionist hands the cash to the accountant, who confirms the amount received in the system.

**Exception flows**
- **E1 Difference:** a reason is required; the difference stays visible in the report.

#### UC-19 View reports

| | |
|---|---|
| **Actors** | Owner, Accountant |

**Main flow**
1. The user selects a report and a period (day, month, custom range), branch and doctor.
2. The system shows it on screen and can export it (PDF, Excel).

Reports: FR-RPT-01 … 06.

#### UC-20 View own visits and earnings

| | |
|---|---|
| **Actor** | Doctor (BR-ACC-02) |

**Main flow**
1. The doctor opens "My earnings" and enters the **earnings PIN** (BR-ACC-10).
2. The system shows the doctor's own number of visits and **share amount** per day, week and month. It does not show the amount the clinic received.

**Alternate flows**
- **A1 First use:** the doctor sets the PIN (4–6 digits) after confirming their password.
- **A2 Forgotten PIN:** only the doctor can reset it, with their account password and a code sent to their email.

**Exception flows**
- **E1 Wrong PIN 5 times:** the earnings page is locked until the PIN is reset.

#### UC-21 Manage doctors' share % and insurance companies

| | |
|---|---|
| **Actor** | Owner (BR-ACC-12) |
| **Postcondition** | New values apply to visits from their effective date |

**Main flow**
1. **Share %:** the owner sets a doctor's share % (default 20%) and the date it applies from (BR-CMP-05).
2. **Insurance companies:** the owner adds or edits a company and its coverage % and the date it applies from (BR-INS-06).
3. The system keeps the old values; visits before the effective date keep the old %.

**Exception flows**
- **E1 % outside 0–100:** refused.
- **E2 Deactivate a company used by open balances or future appointments:** allowed; existing visits keep the company.

## 4. Calculation rules

All amounts are in EGP and **stored as whole piasters** (minor units: 1 EGP = 100 piasters, so 20.00 EGP is stored as `2000`), never as decimal numbers. When a percentage gives a fraction of a piaster, it is rounded to the nearest piaster (half up) at that step. *Example: 30% of 3.33 EGP = 99.9 piasters → 100 piasters.* Amounts are shown with 2 decimals.

### 4.1 Patient not insured

| Step | Calculation | Example (1,000 EGP, new-patient 30%, then apology 50%) |
|---|---|---|
| 1 | Price = price list on the **booking date** (BR-PAY-11) | 1,000 |
| 2 | Each discount in order, on the amount left (BR-DSC-08) | 1,000 → 700 → 350 |
| 3 | Patient pays | **350** |
| 4 | Clinic receives | 350 |
| 5 | Doctor's share = amount received × the doctor's share % on the visit date, here 20% (BR-CMP-02, 04, 05) | 70 |

### 4.2 Patient insured

| Step | Calculation | Example (1,000 EGP, 80% coverage, apology 50%) |
|---|---|---|
| 1 | Price on the booking date | 1,000 |
| 2 | Insurance discount 30%, automatic (BR-INS-04) | 700 |
| 3 | Insurer's share = the company's coverage % × step 2 (BR-INS-06) | 560 |
| 4 | Patient's share = rest | 140 |
| 5 | Other discounts apply to the patient's share only (BR-INS-05) | 140 → 70 |
| 6 | Patient pays | **70** |
| 7 | Clinic receives = insurer + patient (BR-CMP-04) | 630 |
| 8 | Doctor's share, here 20% (BR-CMP-05) | 126 |

### 4.3 Split payment

Only extra charges can be split. At least 50% now, the rest due at the next booked appointment, at most 1 year (BR-PAY-06, 07, 09, 13). *Example: extras 600 → pays 300 now → balance 300 due at the next appointment.*

## 5. Functional requirements

"The system shall …". Each requirement traces to a use case, a business requirement and, where relevant, business rules.

### 5.1 Accounts and access — `FR-USR`

| ID | Requirement | UC | BRQ · Rules | Rel. | Priority |
|---|---|---|---|---|---|
| FR-USR-01 | Allow sign-in with email and password; one account per person. | UC-01 | BRQ-20 | R1 | Must |
| FR-USR-02 | Enforce the role permissions of §2.2 on every action. | all | BRQ-20 · BR-ACC-01, 06 … 10 | R1 | Must |
| FR-USR-03 | Let the Owner create the Receptionist Admin and Accountant accounts, and the Receptionist Admin create receptionist and doctor accounts; when adding a person to a branch, allow choosing an existing staff member or creating a new one, with a role per branch; accounts are deactivated, never deleted. | UC-02 | BRQ-20, 23 · BR-ACC-06, 07, 12, BR-ORG-04 | R1 | Must |
| FR-USR-04 | Let each user choose Arabic or English and remember the choice. | UC-01 | BRQ-26 | R1 | Must |
| FR-USR-06 | After sign-in, show only the branches the user is active in (also when there is one), let the user open one and switch later; apply the user's role in the open branch and show only that branch's data. | UC-01 | BRQ-20, 23 · BR-ORG-04, 06 | R1 | Must |
| FR-USR-07 | Let the Owner or the branch's Receptionist Admin deactivate and reactivate a person in that branch only; the person loses access to that branch at once. | UC-02 | BRQ-20, 23 · BR-ORG-05 | R1 | Must |
| FR-USR-08 | Give every user a profile (name, email, phone, date joined, branches and roles); let users edit their own name, phone, language and password; let only the Owner or the branch's Receptionist Admin change the email (the Owner's own after re-entering the password). | UC-24 | BRQ-20 · BR-ACC-15 | R1 | Must |
| FR-USR-09 | Keep at least one active Receptionist Admin in every active branch: require a new branch's first Receptionist Admin, and require a replacement when the last one is deactivated or changes role. | UC-02, UC-22 | BRQ-20, 23 · BR-ORG-08 | R1 | Must |
| FR-USR-10 | Refuse any change by a Receptionist Admin to another Receptionist Admin's membership, role or profile; only the Owner can make it. | UC-02 | BRQ-20 · BR-ORG-09 | R1 | Must |
| FR-USR-11 | Show the Owner the staff of all branches, with each person's branches and roles, filters by branch and role, and search by name, email or phone. | UC-02 | BRQ-20, 23 · BR-ACC-13 | R1 | Must |
| FR-USR-05 | Protect the doctor's earnings page with a separate earnings PIN, with set, reset and lockout. | UC-20 | BRQ-19 · BR-ACC-10 | R2 | Should |

### 5.2 Organization and schedules — `FR-SCH`

| ID | Requirement | UC | BRQ · Rules | Rel. | Priority |
|---|---|---|---|---|---|
| FR-SCH-01 | Store branches, fields and doctors; each doctor belongs to one field and works in one or more branches; patients, fields and visit types are shared by all branches. | UC-02 | BRQ-23 · BR-ORG-01, 02, 07 | R1 | Must |
| FR-SCH-02 | Store each doctor's weekly shifts and the 30-minute break per shift, and repeat them weekly. | UC-03 | BRQ-01 · BR-SCH-01, 02, 06 | R1 | Must |
| FR-SCH-03 | Refuse a standing weekly schedule under 8 hours; allow a single week under 8 hours only with a reason. | UC-03 | BRQ-01 · BR-SCH-07, BR-OVR-03 | R1 | Must |
| FR-SCH-04 | Record lateness, absence, leaving early and leave; block that time for booking. | UC-04 | BRQ-02 · BR-SCH-05 | R1 | Must |
| FR-SCH-05 | List all appointments affected by a schedule change or unavailability, with patient name and phone, until each is resolved. | UC-03, UC-04 | BRQ-02 · BR-BKG-04 | R1 | Must |
| FR-SCH-06 | Suggest free doctors in the same field and the earliest free slots for an affected appointment. | UC-04 | BRQ-08 · BR-BKG-05 | R1 | Must |
| FR-SCH-08 | Let only the Owner create, edit, deactivate and reactivate branches; never delete a branch; a deactivated branch takes no new bookings. | UC-22 | BRQ-23 · BR-ORG-03 | R1 | Must |
| FR-SCH-09 | Refuse shifts of one doctor that overlap across branches. | UC-03 | BRQ-01, 23 · BR-ORG-07 | R1 | Must |
| FR-SCH-07 | Store visit types with default durations (New 30, Follow-up 15, Procedure 30 minutes), editable by the Receptionist Admin. | UC-05 | BRQ-03 · BR-VIS-01, 02 | R1 | Must |

### 5.3 Patients and booking — `FR-BKG`

| ID | Requirement | UC | BRQ · Rules | Rel. | Priority |
|---|---|---|---|---|---|
| FR-BKG-01 | Store patients with name, phone and insured flag; allow several patients per phone number. | UC-05 | BRQ-06 · BR-BKG-01, 08 | R1 | Must |
| FR-BKG-02 | Find patients by phone or name (partial match) in under 1 second (NFR-PRF-01). | UC-05 | BRQ-06 | R1 | Must |
| FR-BKG-03 | Show only free slots for a field or doctor, sized by visit duration, within schedules and outside breaks, unavailability and other appointments; with no limit on how far ahead. | UC-05 | BRQ-04 · BR-SCH-03, 04, 08 | R1 | Must |
| FR-BKG-04 | Re-check the slot at save and refuse a conflicting booking, also when two users save at the same moment; no override for any role. | UC-05 | BRQ-04 · BR-SCH-04, BR-OVR-01 | R1 | Must |
| FR-BKG-05 | Show new, changed and cancelled appointments to all users within 5 seconds without reloading the page. | UC-05 … 07 | BRQ-05 | R1 | Must |
| FR-BKG-06 | Allow a longer duration for a procedure appointment. | UC-05 | BRQ-03 · BR-VIS-03 | R1 | Must |
| FR-BKG-07 | Show today's free slots first for walk-ins. | UC-05 | BRQ-07 · BR-BKG-03 | R1 | Should |
| FR-BKG-08 | Reschedule and cancel booked appointments at any time without fee; free the slot at once. | UC-06, UC-07 | BRQ-07 · BR-BKG-06 | R1 | Must |
| FR-BKG-09 | Move an appointment to another doctor of the same field, recording the patient's approval. | UC-04 | BRQ-08 · BR-BKG-05 | R1 | Must |
| FR-BKG-10 | Refuse to cancel an appointment at which an outstanding balance is due; move the balance when it is rescheduled. | UC-06, UC-07 | BRQ-13 · BR-PAY-07, 10 | R2 | Must |

### 5.4 Attendance and visits — `FR-ATT`

| ID | Requirement | UC | BRQ · Rules | Rel. | Priority |
|---|---|---|---|---|---|
| FR-ATT-01 | Keep each appointment in one status: Booked, Arrived, Completed, Cancelled, No-show (§6.2). | all | BRQ-09 | R1 | Must |
| FR-ATT-02 | Check patients in, at any time on the appointment day until the day is closed. | UC-08 | BRQ-09 · BR-ATT-01, 04 | R1 | Must |
| FR-ATT-03 | Show each doctor their own daily list with status. | UC-09 | BRQ-09 | R1 | Must |
| FR-ATT-04 | Let the doctor (or nurse on the doctor's account) mark a visit completed and show the doctor as available to reception. Only the Receptionist Admin (or the Owner) can undo "Completed", with a reason. | UC-09 | BRQ-09 · BR-ACC-08 | R1 | Must |
| FR-ATT-05 | At the end-of-day review, list visits not completed, appointments not checked in and provisional No-shows; let the receptionist complete visits on the doctor's confirmation, mark No-shows and confirm the provisional ones. | UC-10 | BRQ-10 · BR-ATT-02, 06 | R1 | Must |
| FR-ATT-06 | Let only the Receptionist Admin (or the Owner) close the day, and only when no appointment is still Booked or Arrived; changes after closing need a reason. | UC-10 | BRQ-10 · BR-ATT-06 | R1 | Must |
| FR-ATT-07 | Treat a confirmed No-show as final, with no fee and no booking restriction. | UC-10 | BRQ-10 · BR-ATT-04, 05 | R1 | Must |
| FR-ATT-08 | During the day, after the start time, let reception mark a patient who hasn't come as No-show (provisional) and free the time at once; let reception move a checked-in patient earlier with the same doctor into free time; reschedule a provisional No-show who arrives later to the earliest free slot. | UC-08 | BRQ-09, 10 · BR-ATT-02, 03, 07 | R1 | Must |

### 5.5 Prices and payments — `FR-PAY`

| ID | Requirement | UC | BRQ · Rules | Rel. | Priority |
|---|---|---|---|---|---|
| FR-PAY-01 | Store prices per branch × field × visit type and per procedure, with effective dates; keep history. | UC-13 | BRQ-11 · BR-PAY-01, 02, BR-ACC-09 | R2 | Must |
| FR-PAY-02 | Store the visit price valid on the booking date with each appointment. | UC-05 | BRQ-11 · BR-PAY-11 | R2 | Must |
| FR-PAY-03 | Calculate amounts as in §4: insurance discount, coverage, discounts in order, each ≤ 50%, each with a reason. | UC-14, UC-15 | BRQ-14, 15 · BR-DSC-01 … 08, BR-INS-02, 04, 05, BR-OVR-02 | R2 | Must |
| FR-PAY-04 | Record each payment with amount, method (cash, card, bank transfer), user and time, linked to its visit. | UC-14 … 16 | BRQ-12 · BR-PAY-03, 05 | R2 | Must |
| FR-PAY-05 | Require the visit fee in full at check-in. | UC-14 | BRQ-12 · BR-PAY-03 | R2 | Must |
| FR-PAY-06 | Allow splitting extra charges only with ≥ 50% paid now and a next appointment booked; record the balance due at that appointment. | UC-15 | BRQ-13 · BR-PAY-06, 07, 09 | R2 | Must |
| FR-PAY-07 | Show a patient's outstanding balances at search, booking and check-in. | UC-14, UC-16 | BRQ-13 · BR-PAY-07 | R2 | Must |
| FR-PAY-08 | Notify the accountant in the system when a balance is unpaid after 1 year; it becomes bad debt only when the accountant confirms. | UC-16 | BRQ-13 · BR-PAY-13 | R2 | Must |
| FR-PAY-09 | Record the insurance company for insured visits and apply its coverage % automatically. | UC-14 | BRQ-15 · BR-INS-01, 02, 06 | R2 | Must |
| FR-PAY-10 | Let only the Receptionist Admin (or the Owner) refund or correct a payment, with a reason, keeping the original. | UC-17 | BRQ-16 · BR-PAY-12, 14, BR-OVR-04 | R2 | Must |
| FR-PAY-11 | Flag appointments moved by the clinic as eligible for an apology discount (once, one visit). | UC-04 | BRQ-14 · BR-DSC-05 | R2 | Could |
| FR-PAY-12 | Print a numbered receipt in Arabic or English for every payment and refund: clinic, patient, visit, charges, discounts, insurer share, amount paid, method, balance due, user, time; allow reprint marked "copy". | UC-14 … 17 | BRQ-12 | R2 | Must |
| FR-PAY-13 | Let the Owner set each doctor's share % with an effective date (default 20%); keep the history. | UC-21 | BRQ-18 · BR-CMP-05, BR-ACC-12 | R2 | Must |
| FR-PAY-14 | Let the Owner manage insurance companies and their coverage % with an effective date; keep the history. | UC-21 | BRQ-15 · BR-INS-06, BR-ACC-12 | R2 | Must |

### 5.6 Reports — `FR-RPT`

All reports can be filtered by branch and period and exported to PDF and Excel.

| ID | Report | Users | BRQ · Rules | Rel. | Priority |
|---|---|---|---|---|---|
| FR-RPT-01 | **Daily report:** payments by method and doctor, discounts with reasons, insurer amounts, new and collected balances, refunds and corrections, expected cash total, counted cash and difference. | Receptionist, Accountant, Owner | BRQ-17 · BR-PAY-08 | R2 | Must |
| FR-RPT-02 | **Visits:** number of visits per day / month, per branch, field, doctor, visit type and status (incl. no-shows). | Accountant, Owner | BRQ-18 | R2 | Must |
| FR-RPT-03 | **Revenue per doctor:** amount received, share % and share amount per doctor per month (§4). | Accountant, Owner | BRQ-18 · BR-CMP-01 … 04 | R2 | Must |
| FR-RPT-04 | **Outstanding balances:** patient, amount, due appointment, age; bad debt. | Accountant, Owner | BRQ-13 · BR-PAY-13 | R2 | Must |
| FR-RPT-05 | **Insured visits:** per insurer, the amounts owed, for manual follow-up. | Accountant | BRQ-15 · BR-INS-03 | R2 | Must |
| FR-RPT-06 | **My earnings:** the doctor's own number of visits and share amount per day, week, month, behind the PIN; not the amount the clinic received. | Doctor | BRQ-19 · BR-ACC-02, 10 | R2 | Should |
| FR-RPT-07 | **Owner dashboard (scheduling):** appointments, completed, no-shows, cancellations, doctor utilisation and new patients, for all branches combined, one branch or branches side by side, per period, with the change from the previous period. | Owner | BRQ-18, 23 · BR-ACC-13 | R1 | Should |
| FR-RPT-08 | **Owner dashboard (money):** add revenue, discounts, insurer amounts and outstanding balances to the dashboard, using the §4 calculations. | Owner | BRQ-17, 18 · BR-ACC-01 | R2 | Should |

### 5.7 Audit and data protection — `FR-AUD`, `FR-DPR`

| ID | Requirement | UC | BRQ · Rules | Rel. | Priority |
|---|---|---|---|---|---|
| FR-AUD-01 | Record every create, change and status change of appointments, schedules, accounts, prices and payments: who, when, old and new value, reason if any. | all | BRQ-21 · BR-ACC-04 | R1 | Must |
| FR-AUD-02 | Let the Receptionist Admin (their branch) and the Owner (all branches) view the audit trail of all users, filtered by period, user, role, branch, type, action, reason and free text, and export it; show the Owner each user's activity on their profile; record each view and export; nobody can change or delete it. | — | BRQ-21 | R1 | Must |
| FR-DPR-01 | Record consent in two steps: verbal consent at booking (date, channel, user), then the signed paper form at the first visit (date, user); print the form in Arabic or English; remind reception at check-in while it is unsigned. | UC-05, UC-08 | BRQ-22 · BR-ACC-05 | R1 | Must |
| FR-DPR-02 | Store no medical or clinical notes; free-text fields are limited to booking and payment reasons. | — | BRQ-22 · BR-ACC-03 | R1 | Must |
| FR-DPR-03 | Export a patient's data, correct it, and anonymize the patient on request. | UC-11 | BRQ-22 · BR-ACC-05 | R1 | Must |
| FR-DPR-04 | Anonymize patients whose last visit is more than 10 years ago, monthly. | UC-12 | BRQ-22 · BR-ACC-11 | R1 | Must |
| FR-DPR-05 | Log who viewed or exported patient lists and reports. | — | BRQ-22 · BR-ACC-05 | R1 | Should |

### 5.8 Go-live — `FR-MIG`

| ID | Requirement | BRQ | Rel. | Priority |
|---|---|---|---|---|
| FR-MIG-01 | Allow schedules, doctors and accounts to be set up, and future paper appointments to be entered through normal booking, before the go-live date; report any that conflict with a schedule. | BRQ-25 | R1 | Must |
| FR-MIG-02 | Allow the price list to be entered before R2 goes live. | BRQ-11 · D-03 | R2 | Must |

## 6. Conceptual data model

### 6.1 Entities and relationships

```mermaid
erDiagram
  BRANCH ||--o{ BRANCH_MEMBER : has
  USER ||--o{ BRANCH_MEMBER : "works in"
  BRANCH ||--o{ WEEKLY_SHIFT : "hosts"
  BRANCH ||--o{ APPOINTMENT : "takes"
  BRANCH ||--o{ PRICE_ITEM : "prices"
  FIELD ||--o{ DOCTOR : "specialty of"
  USER |o--o| DOCTOR : "account of"
  DOCTOR ||--o{ WEEKLY_SHIFT : works
  DOCTOR ||--o{ UNAVAILABILITY : has
  BRANCH ||--o{ UNAVAILABILITY : "blocks"
  PATIENT ||--o{ APPOINTMENT : books
  PATIENT ||--o{ CONSENT : gives
  DOCTOR ||--o{ APPOINTMENT : sees
  VISIT_TYPE ||--o{ APPOINTMENT : "type of"
  APPOINTMENT ||--o{ CHARGE : "billed as"
  PRICE_ITEM ||--o{ CHARGE : "priced from"
  CHARGE ||--o{ DISCOUNT : reduced_by
  INSURANCE_COMPANY ||--o{ APPOINTMENT : covers
  INSURANCE_COMPANY ||--o{ COVERAGE_RATE : "has"
  DOCTOR ||--o{ SHARE_RATE : "earns"
  APPOINTMENT ||--o{ PAYMENT : "paid by"
  APPOINTMENT ||--o{ BALANCE : "creates"
  APPOINTMENT ||--o{ BALANCE : "is due at"
  BRANCH ||--o{ DAY_CLOSE : closes
  USER ||--o{ AUDIT_ENTRY : makes
```

| Entity | Meaning | Key attributes | Release |
|---|---|---|---|
| BRANCH | A clinic location | name (AR / EN), address, phone, active | R1 |
| FIELD | Medical specialty (shared by all branches) | name (AR / EN) | R1 |
| USER | A person who signs in | name, email, phone, date joined, language, active | R1 |
| BRANCH_MEMBER | A person working in a branch | user, branch, role, active | R1 |
| DOCTOR | A doctor | name, field, linked user | R1 |
| WEEKLY_SHIFT | Repeating working time | branch, weekday, start, end, break start, valid from / to | R1 |
| UNAVAILABILITY | Lateness, absence, leaving early, leave, reduced week, in one branch | branch, type, from, to, reason | R1 |
| VISIT_TYPE | New, Follow-up, Procedure | default duration | R1 |
| PATIENT | A patient (shared by all branches) | name, phone, insured flag, anonymized flag | R1 |
| CONSENT | Data-protection consent | verbal: date, channel, user · form: signed date, user | R1 |
| APPOINTMENT | A booking and its visit | branch, patient, doctor, visit type, start, duration, status, booked price, reason (cancel / move) | R1 |
| DAY_CLOSE | End-of-day review result | branch, date, closed by, time | R1 |
| AUDIT_ENTRY | One recorded change | user, time, entity, old / new value, reason | R1 |
| PRICE_ITEM | A price | branch, field × visit type or procedure, amount, effective from | R2 |
| CHARGE | Visit fee or extra service on an appointment | price item, amount, type | R2 |
| DISCOUNT | A discount on a charge | type, %, reason, order | R2 |
| INSURANCE_COMPANY | An insurer | name, active | R2 |
| COVERAGE_RATE | An insurer's coverage % | %, effective from (set by Owner) | R2 |
| SHARE_RATE | A doctor's share % | %, effective from (set by Owner) | R2 |
| PAYMENT | Money received or refunded (all money fields in whole piasters, §4) | receipt number, amount, method, kind (payment / refund / correction), user, time, reason | R2 |
| BALANCE | Amount still owed from a split | origin appointment, due appointment, amount, status (open / paid / bad debt) | R2 |

### 6.2 Appointment status

```mermaid
stateDiagram-v2
  [*] --> Booked
  Booked --> Booked: rescheduled / moved to another doctor
  Booked --> Cancelled
  Booked --> Arrived: check-in
  state "No-show (provisional)" as Provisional
  Booked --> Provisional: not here after the start time
  Provisional --> Booked: arrives later, rescheduled
  Provisional --> NoShow: confirmed at end-of-day review
  Booked --> NoShow: end-of-day review
  Arrived --> Arrived: moved earlier (same doctor, same day)
  Arrived --> Completed: doctor, or receptionist at end-of-day review
  Completed --> Arrived: undo by Receptionist Admin, with reason
  Arrived --> Cancelled: left without being seen (fee refunded)
  Cancelled --> [*]
  NoShow --> [*]
  Completed --> [*]
```

## 7. Non-functional requirements

Each target is measurable; the **Test** column says how it is verified.

| ID | Area | Requirement | Target | Test | Rel. |
|---|---|---|---|---|---|
| NFR-PRF-01 | Performance | Patient search and free-slot search | ≤ 1 s for 95% of requests | Load test with 10 concurrent users per branch and 2 years of data | R1 |
| NFR-PRF-02 | Performance | Saving a booking, check-in or payment | ≤ 2 s for 95% of requests | Same load test | R1 |
| NFR-PRF-03 | Performance | Daily report / monthly report | ≤ 5 s / ≤ 10 s | Same load test | R2 |
| NFR-PRF-04 | Performance | Owner dashboard, all branches, one month | ≤ 3 s | Same load test | R1 |
| NFR-CON-01 | Concurrency | No double booking when two users save the same slot at the same moment | 0 double bookings in 1,000 simultaneous attempts; exactly one succeeds each time | Automated concurrency test | R1 |
| NFR-CON-02 | Concurrency | Changes visible to other users | ≤ 5 s | Two-browser test | R1 |
| NFR-AVL-01 | Availability | System available during clinic opening hours | ≥ 99.5% per month (about 1 hour downtime) | Uptime monitoring | R1 |
| NFR-AVL-02 | Availability | Paper fallback during internet outages: the day's appointment list per doctor, with patient phones, can be printed | Printed each morning | Manual check | R1 |
| NFR-REC-01 | Recovery | Data loss after a failure (RPO) | ≤ 1 hour | Restore test | R1 |
| NFR-REC-02 | Recovery | Time to restore service (RTO) | ≤ 4 hours | Restore test every 3 months | R1 |
| NFR-SEC-01 | Security | All traffic encrypted | HTTPS only, TLS 1.2 or higher | Security scan | R1 |
| NFR-SEC-02 | Security | Passwords | ≥ 10 characters; stored with a strong one-way hash | Code review | R1 |
| NFR-SEC-03 | Security | Repeated failed sign-ins | Locked 15 minutes after 5 failures | Test | R1 |
| NFR-SEC-04 | Security | Idle sessions | Signed out after 30 minutes idle | Test | R1 |
| NFR-SEC-05 | Security | Earnings PIN | 4–6 digits, hashed; asked again after 5 minutes idle; locked after 5 wrong tries | Test | R2 |
| NFR-SEC-06 | Security | Permissions checked on the server, not only hidden in the screen | 100% of actions in §2.2 | Automated permission tests per role | R1 |
| NFR-PRV-01 | Privacy | Data encrypted at rest, including backups | All stored data | Hosting configuration review | R1 |
| NFR-PRV-02 | Privacy | Hosting outside Egypt only under the PDPC permit (D-01) | Permit on file before go-live | Owner confirmation | R1 |
| NFR-PRV-03 | Privacy | Data breach | Affected patients identified within 24 h, so the owner can notify the PDPC within 72 h | Breach drill once a year | R1 |
| NFR-PRV-04 | Privacy | Retention | Anonymized ≤ 1 month after reaching 10 years | Automated test with dated data | R1 |
| NFR-AUD-01 | Audit | Audit trail cannot be changed or deleted, and is kept 10 years | No update / delete possible for any role | Permission test | R1 |
| NFR-USE-01 | Usability | A new receptionist books correctly after training | ≤ 1 day (BO-06) | Observed with the next new receptionist | R1 |
| NFR-USE-02 | Usability | Booking a returning patient | ≤ 60 seconds, ≤ 5 steps | Timed test with receptionists | R1 |
| NFR-USE-03 | Usability | Every screen, message, report and export in Arabic (right-to-left) and English | 100% of texts | Review in both languages | R1 |
| NFR-USE-04 | Usability | Readable on all devices used | Reception from 1366 × 768; doctor screens (daily list, complete visit, my earnings) also on phones from 360 px wide | Test | R1 |
| NFR-CMP-01 | Compatibility | Browsers | Current and previous version of Chrome and Edge; on phones, Chrome (Android) and Safari (iPhone) | Test | R1 |
| NFR-PRN-01 | Printing | Receipts and consent forms | Print correctly in Arabic and English on A4: receipts, consent forms and the paper fallback list | Test | R2 |
| NFR-SCL-01 | Scalability | Growth without redesign | 5 branches, 25 doctors, 60 users, 300 appointments / day / branch with NFR-PRF targets met | Load test | R1 |
| NFR-LOC-01 | Localization | Formats | Dates dd/mm/yyyy, 24-hour or 12-hour by language, EGP shown with 2 decimals, Africa/Cairo time | Review | R1 |
| NFR-ACC-01 | Accuracy | Money calculations | Stored as integer piasters; 0 rounding differences between receipts, daily report and monthly reports for the same visits | Automated tests with the §4 examples | R2 |

## 8. Glossary

| Term | Meaning |
|---|---|
| **Anonymize** | Remove a patient's name and phone so they cannot be identified; visit and payment numbers stay for reports. |
| **Apology discount** | A discount given because the clinic caused a problem, e.g. the doctor was absent (BR-DSC-05). |
| **Appointment** | A booking of one patient with one doctor at a date, time and duration. After check-in it is also called a **visit**. |
| **Audit trail** | The permanent record of who changed what and when. |
| **Branch** | A clinic location. Staff can work in several branches with a role in each; patients are shared by all branches. |
| **Activity log** | The audit trail entries of one user, shown on their profile to the Owner. |
| **Branch member** | A person's membership of a branch, with their role there; can be deactivated for that branch only. |
| **Bad debt** | An outstanding balance unpaid after 1 year, recorded as not expected to be collected (BR-PAY-13). |
| **Baselined** | A document approved by the sponsor; changed only through a change request. |
| **Break** | The fixed 30-minute pause in the middle of each shift; no bookings allowed. |
| **Check-in** | Reception confirms the patient has arrived; status becomes Arrived. |
| **Coverage** | The percentage of the price paid by the insurance company (e.g. 80%), set per company by the owner. |
| **Day close** | The end of the end-of-day review, done by the Receptionist Admin. |
| **Earnings PIN** | A short code, known only to the doctor, needed to open their earnings page. |
| **End-of-day review** | Daily check of all appointments: complete forgotten visits, mark no-shows, second check by the Receptionist Admin. |
| **Extra charges** | Services or procedures charged after the visit, from the doctor's list. |
| **Field** | Medical specialty, e.g. Internal Medicine, Orthopedics, Dentistry. |
| **Insurance discount** | Fixed 30% off the price for insured patients, applied before coverage (BR-INS-04). |
| **No-show** | A patient who did not come. Can be marked provisionally during the day, once the start time has passed, to free the time; final when confirmed at the end-of-day review. |
| **Outstanding balance** | The unpaid part of a split payment, due at the next booked appointment. |
| **PDPL / PDPC** | Egypt's Personal Data Protection Law No. 151 of 2020 / the Personal Data Protection Center that enforces it. |
| **Receptionist Admin** | A receptionist who also manages settings: accounts, schedules, leave, price list. |
| **Profile** | A user's personal details (name, email, phone, date joined) with their branches and roles. |
| **Release (R1, R2)** | A version of the system handed to users. R1 = scheduling, R2 = payments and reporting. |
| **Shift** | A continuous working period of a doctor on a weekday. |
| **Slot** | A free time period in a doctor's schedule long enough for the visit type. |
| **Split payment** | Paying extra charges partly now (≥ 50%) and the rest at the next appointment. |
| **Unavailability** | Time a doctor cannot see patients: lateness, absence, leaving early, leave. |
| **Receipt** | Printed proof of a payment or refund, given to the patient. |
| **Share %** | The percentage of the amount received for a visit that goes to the doctor; set per doctor by the owner (now 20%). |
| **Visit fee** | The price of the visit type, paid in full at check-in. |
| **Visit type** | New, Follow-up or Procedure; sets the default duration and price. |
| **Walk-in** | A patient who comes without an appointment and is booked on the spot. |

## 9. Open questions and assumptions

### 9.1 Answered (2026-12-05)

| # | Question | Answer |
|---|---|---|
| Q1 | Devices for doctors | Computer in each room (main), also their own phone → NFR-USE-04, NFR-CMP-01 |
| Q2 | Receipts | Printed receipt → FR-PAY-12 |
| Q3 | Consent for WhatsApp / phone bookings | Verbal consent ticked at booking, signed form at first visit → FR-DPR-01 |
| Q4 | Doctor's share % | 20% now; owner sets it per doctor, with an effective date → FR-PAY-13 |
| Q5 | Earnings PIN reset | Only the doctor, with password and email code → UC-20 |
| Q6 | Insurance and discounts on extra charges | Yes, same calculation → UC-15 |
| Q7 | Internet outage | No offline mode in this project; staff use paper until the internet is back → NFR-AVL-02 |
| Q8 | Bad debt after 1 year | Accountant is notified and must confirm → FR-PAY-08 |
| Q9 | Patient leaves without being seen | Cancelled with a reason; fee refunded → UC-10, UC-17 |
| Q10 | Who creates Receptionist Admin and Accountant accounts | The owner → FR-USR-03 |
| Q11 | Insurance coverage % | Kept per company, set by the owner, applied automatically → FR-PAY-14 |

Q4, Q9, Q10 and Q11 change approved documents; they are handled in a change request (see revision history).

### 9.2 Answered later (2026-12-05)

| # | Question | Answer |
|---|---|---|
| Q12 | What the doctor sees in "My earnings" | Number of visits and own share only → UC-20, FR-RPT-06 |
| Q13 | Receipt printer | 80 mm receipt printer → NFR-PRN-01 (changed to A4 by #47) |
| Q14 | Undoing "Completed" | The doctor cannot undo; only the Receptionist Admin, at any time, with a reason → UC-09, FR-ATT-04 |

### 9.3 Small assumptions — confirmed (2026-12-05)

| # | Point | Answer |
|---|---|---|
| Q15 | Part-paid balance | The rest stays due at the next booked appointment → UC-16 |
| Q16 | Price of extra charges | Price list valid on the visit day → UC-13 |
| Q17 | Money and rounding | Stored as whole piasters (minor units), rounded to the nearest piaster when a percentage is applied → §4, NFR-ACC-01 |

No open questions remain.

## 10. Traceability

| BRQ | Use cases | Functional requirements |
|---|---|---|
| BRQ-01 | UC-02, 03 | FR-SCH-01 … 03 |
| BRQ-02 | UC-04 | FR-SCH-04, 05 |
| BRQ-03 | UC-05 | FR-SCH-07, FR-BKG-06 |
| BRQ-04 | UC-05 | FR-BKG-03, 04, NFR-CON-01 |
| BRQ-05 | UC-05 … 07 | FR-BKG-05, NFR-CON-02 |
| BRQ-06 | UC-05 | FR-BKG-01, 02 |
| BRQ-07 | UC-05 … 07 | FR-BKG-07, 08 |
| BRQ-08 | UC-04, 06 | FR-SCH-06, FR-BKG-09 |
| BRQ-09 | UC-08, 09 | FR-ATT-01 … 04, 08 |
| BRQ-10 | UC-08, 10 | FR-ATT-05 … 08 |
| BRQ-11 | UC-13 | FR-PAY-01, 02, FR-MIG-02 |
| BRQ-12 | UC-14, 15 | FR-PAY-04, 05, 12, NFR-PRN-01 |
| BRQ-13 | UC-15, 16 | FR-PAY-06 … 08, FR-BKG-10, FR-RPT-04 |
| BRQ-14 | UC-14 | FR-PAY-03, 11 |
| BRQ-15 | UC-14, 19, 21 | FR-PAY-03, 09, 14, FR-RPT-05 |
| BRQ-16 | UC-17 | FR-PAY-10 |
| BRQ-17 | UC-18 | FR-RPT-01 |
| BRQ-18 | UC-19, 21, 23 | FR-PAY-13, FR-RPT-02, 03, 07, 08, NFR-PRF-04 |
| BRQ-19 | UC-20 | FR-USR-05, FR-RPT-06, NFR-SEC-05 |
| BRQ-20 | UC-01, 02, 24 | FR-USR-01 … 03, 06 … 11, NFR-SEC-01 … 06 |
| BRQ-21 | all, UC-24, 25 | FR-AUD-01, 02, NFR-AUD-01 |
| BRQ-22 | UC-11, 12 | FR-DPR-01 … 05, NFR-PRV-01 … 04 |
| BRQ-23 | UC-01, 02, 22, 23 | FR-SCH-01, 08, 09, FR-USR-03, 06, 07, 09, 11, FR-RPT-07, NFR-SCL-01 |
| BRQ-24 | — | NFR-USE-01, 02, 04 |
| BRQ-25 | — | FR-MIG-01 |
| BRQ-26 | UC-01 | FR-USR-04, NFR-USE-03, NFR-LOC-01 |

## 11. Approval

| Role | Name | Decision | Date |
|---|---|---|---|
| Sponsor — Clinic Owner (SH-01) | Clinic owner | ✅ [Approved](https://github.com/AmrUIWizard/clinic-system/issues/7#issuecomment-7443003263) | 2026-12-05 |

Consulted before approval: receptionists, doctors, accountant, designer, development team.

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-05 | Initial SRS: use cases, functional requirements, calculation rules, conceptual data model, NFRs, glossary | #7 | — |
| 0.2 | 2026-12-05 | Answers Q1–Q11: doctors on room computer or phone, printed receipts, two-step consent, share % and insurer coverage set by the owner (UC-21), PIN reset by doctor, paper fallback instead of offline, bad debt confirmed by accountant, refund when patient leaves unseen | #7 | — |
| 0.3 | 2026-12-05 | Q12–Q14: doctor sees own share only; 80 mm receipt printer; only the Receptionist Admin can undo "Completed" | #7 | — |
| 0.4 | 2026-12-05 | Q15–Q17 confirmed: part-paid balance, visit-day price for extras, money stored as whole piasters (NFR-ACC-01) | #7 | — |
| 1.0 | 2026-12-05 | Baselined: approved by the sponsor | #7 | Clinic owner |
| 1.1 | 2026-12-07 | Branch management: new UC-22 (owner manages branches), FR-SCH-08, 09, FR-USR-06, 07; UC-01 branch list after sign-in; UC-02 add existing staff, role and deactivation per branch; FR-SCH-01, FR-USR-03, FR-PAY-01 updated; §2.2 roles per branch; §6.1 BRANCH_MEMBER, branch on shifts, appointments and prices | #42 | Clinic owner |
| 1.2 | 2026-12-07 | Owner powers and profiles: §2.2 owner can do all Receptionist Admin tasks, new rows; UC-02 owner staff list, last Receptionist Admin, admins at the same level; UC-22 first Receptionist Admin; new UC-23 owner dashboard, UC-24 profile, UC-25 audit trail with filters (Receptionist Admin: own branch; Owner: all); new FR-USR-08 … 11, FR-RPT-07, 08, NFR-PRF-04; FR-AUD-02 activity per user; USER phone, photo, date joined | #44 | Clinic owner |
| 1.3 | 2026-12-07 | No profile photo: removed from §2.2, UC-24, FR-USR-08, USER and the glossary. UC-02 set-password link valid 24 hours. UC-04 and §6.1: unavailability is recorded per branch (BR-ORG-07). §2.1 email service (Resend) for account emails. UC-22 A2: a deactivated branch's data is hidden, also from the owner, until reactivated | — | Clinic owner |
| 1.4 | 2026-12-07 | Provisional No-show and moving a waiting patient earlier: §2.2 new row, UC-08 A3, A4, UC-10, FR-ATT-05, 07, new FR-ATT-08, §6.2, glossary. All printing on A4: §2.3, NFR-PRN-01 | #47 | Clinic owner |
| 1.5 | 2026-12-07 | §1.4 references and header updated to current versions; FR-ATT-08 added to the BRQ-09, BRQ-10 traceability; Q13 notes the A4 change | #47, #49 | Clinic owner |
| 1.6 | 2026-12-08 | Decisions from the backlog review: UC-01 A2 and UC-24 sessions end after a password reset or change; UC-02 A2 who deactivates a whole account, new E5 (deactivate oneself); UC-03 8 hours over all branches; UC-04 new A4 (recorded by mistake); UC-24 A1 and FR-USR-08 the Owner's own email; references to Business Rules v1.7 | #51 | Clinic owner |
