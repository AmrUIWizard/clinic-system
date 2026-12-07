# Business Requirements Document (BRD)

| | |
|---|---|
| **Phase** | 1 · Analysis |
| **Version** | 1.2 (Baselined) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |
| **Status** | Approved — changes now require a Change request issue |
| **Related issue** | #6 |
| **Based on** | [Problem Statement](../discovery/01-problem-statement.md) v1.3 · [Stakeholder Register](../discovery/02-stakeholder-register.md) v1.2 · [TO-BE Process Models](02-to-be-processes.md) v1.0 · [Business Rules Catalog](03-business-rules-catalog.md) v1.2 |

[← Back to Analysis](README.md)

---

## 1. Purpose

This document states **what the clinic needs** from the Clinic Management System and **why**, in business terms. It is the agreement between the clinic owner and the project team on objectives, scope and high-level requirements.

- It does **not** describe screens or technology. Those come in the SRS (#7), UX (#8) and technical design (#9).
- Detailed policies are not repeated here. Each requirement points to the [business rules](03-business-rules-catalog.md) (`BR-…`) it must enforce.

**Readers:** the clinic owner (approval), receptionists, doctors and the accountant (review), and the delivery team (input for the SRS and design).

## 2. Business context

The clinic has 1 branch, 3 doctors (rooms for up to 5), 2 receptionists and 4 nurses. Appointments, schedules and payments are handled on paper and through WhatsApp, social media and phone. No software is used today.

The root cause of the clinic's problems is that there is **no single, shared, real-time record** of schedules, appointments, visits and payments. Paper cannot be updated by two people at once, cannot enforce doctor availability, and cannot be summarized into reports.

| ID | Pain point |
|---|---|
| PP-01 | Double booking — rare, but damages reputation through public reviews |
| PP-02 | Booking an unavailable doctor — every affected patient is called by hand |
| PP-03 | No visit audit — patients and services per day / month / doctor are unknown |
| PP-04 | No financial trail — payments, methods and partial payments not organized |
| PP-05 | Knowledge lives in people's heads — schedules, discount rules |
| PP-06 | Outstanding balances untracked |

Details: [Problem Statement §1–4](../discovery/01-problem-statement.md#1-background).

## 3. Business objectives and success metrics

Priority order decided by the sponsor in #16. Targets apply 6 months after launch.

| Priority | ID | Objective | KPI | Baseline | Target | How it is measured |
|---|---|---|---|---|---|---|
| 1 | BO-01 | Eliminate double bookings | Double-booking incidents / month | Rare (not measured) | 0 | System prevents them; any incident reported by reception is logged |
| 1 | BO-02 | Eliminate bookings with unavailable doctors | Such incidents / month | Not measured | 0 | Same as BO-01 |
| 2 | BO-03 | Full visit visibility | % of visits recorded in the system | 0% | 100% | Visits in the system vs. patients seen (spot checks by the owner) |
| 2 | BO-04 | Financial traceability | % of payments linked to a visit | 0% | 100% | Daily report: every payment belongs to a visit |
| 2 | BO-05 | Track outstanding balances | % of split payments with a recorded due amount | 0% | 100% | Outstanding-balance report |
| 3 | BO-06 | Reduce dependence on memory | Time for a new receptionist to book correctly without help | Not measured | ≤ 1 day | Observed when the next receptionist is trained |

## 4. Scope

### 4.1 In scope

Delivered in two releases within the 6-month project. A **release** is a version of the system handed to users.

| Release | Business capability | Requirements |
|---|---|---|
| **R1 — MVP: scheduling** | Doctor schedules, breaks, leave and absence | BRQ-01 … 03 |
| | Booking, rescheduling and cancelling without double bookings | BRQ-04 … 08 |
| | Check-in, visit completion, no-shows and daily lists | BRQ-09, BRQ-10 |
| | User roles, audit trail, data protection | BRQ-20 … 22 |
| | Ready for more branches and staff; easy to learn; Arabic and English; paper bookings moved in | BRQ-23 … 26 |
| **R2 — payments & reporting** | Price list, payments, split payments, outstanding balances | BRQ-11 … 13 |
| | Discounts, insurance recording, refunds and corrections | BRQ-14 … 16 |
| | Daily reconciliation, monthly reports, doctors' own figures | BRQ-17 … 19 |

### 4.2 Out of scope

| Item | Status | Decided in |
|---|---|---|
| Patient feedback tracking | Future release | #17 |
| Automated insurance claims | Future — insurer share followed up manually (insurer coverage settings are in scope, BRQ-15) | #19, #38 |
| HR functions | Future | Owner |
| Medical records / clinical notes | Excluded (BR-ACC-03) | Owner |
| Online self-booking by patients | Not requested | — |
| Automated messages to patients (SMS / WhatsApp) | Not requested — reception still calls patients | TO-BE P-03 |
| Full accounting, payroll, expenses | Not requested — the system provides per-doctor revenue only | BR-CMP-01 |
| Historical paper records | Not migrated (A-03) | — |

## 5. Stakeholders and users

Full analysis: [Stakeholder Register](../discovery/02-stakeholder-register.md).

| Stakeholder | Role in this project | Uses the system as | From |
|---|---|---|---|
| SH-01 Clinic Owner | Sponsor, approves this BRD | **Owner** — reports | R2 |
| SH-02 Receptionists (2) | Main daily users | **Receptionist**; one is the **Receptionist Admin** (settings) | R1 |
| SH-03 Doctors (3) | Users; can block adoption | **Doctor** — own daily list, mark visits completed, own figures | R1 / R2 |
| SH-04 Patients | Indirect — served by reception | — | — |
| SH-05 Accountant | User for finance | **Accountant** — payments, balances, reports | R2 |
| SH-06 Nurses (4) | Indirect — act on the doctor's account | Doctor's account, without earnings (BR-ACC-10) | R1 |
| SH-07 Regulator (PDPC) | External — data protection | — | — |
| SH-11 Insurance companies | External — paid manually | — | — |

## 6. Business requirements

Each requirement says **what** the business needs. **Priority** uses MoSCoW: **Must** = the release fails without it; **Should** = important, but the release still works without it.

### 6.1 Doctor schedules and availability

| ID | Requirement | Objective · Pain point | Rules | Release | Priority |
|---|---|---|---|---|---|
| BRQ-01 | The clinic must hold each doctor's weekly schedule, fixed break and leave in one place, maintained by the Receptionist Admin, and use it for every booking. | BO-02 · PP-02, PP-05 | BR-SCH-01, 02, 06, 07, BR-OVR-03, BR-ACC-06, 07 | R1 | Must |
| BRQ-02 | Reception must be able to record a doctor's lateness or absence as soon as it is reported and immediately see every affected appointment with the patient's phone number. | BO-02 · PP-02 | BR-SCH-05, BR-BKG-04 | R1 | Must |
| BRQ-03 | Every appointment must have a visit type (New, Follow-up, Procedure) that sets its duration; a procedure can be booked longer when the doctor asks in advance. | BO-01 · PP-05 | BR-VIS-01 … 03 | R1 | Must |

### 6.2 Booking and changes

| ID | Requirement | Objective · Pain point | Rules | Release | Priority |
|---|---|---|---|---|---|
| BRQ-04 | Reception must only be able to book a slot that is free and inside the doctor's availability. A double booking must be impossible, even when two receptionists book at the same moment, and nobody can override this. | BO-01, BO-02 · PP-01, PP-02 | BR-SCH-03, 04, 08, BR-OVR-01 | R1 | Must |
| BRQ-05 | All staff must see the same, up-to-date appointment list; a booking, change or cancellation is visible to everyone immediately. | BO-01 · PP-01, PP-05 | — | R1 | Must |
| BRQ-06 | Patients must be recorded once and found again by name and phone number, with the data needed for a booking. | BO-06 · PP-05 | BR-BKG-01, 08 | R1 | Must |
| BRQ-07 | Reception must be able to book by field or by doctor (including walk-ins for today), and reschedule or cancel at a patient's request at any time, freeing the slot at once. | BO-01 · PP-01 | BR-BKG-02, 03, 06, 07, BR-PAY-10 | R1 | Must |
| BRQ-08 | When a doctor becomes unavailable, reception must be able to move a patient to a free doctor in the same field (with the patient's approval) or to the earliest free slot. | BO-02 · PP-02 | BR-BKG-04, 05 | R1 | Must |

### 6.3 Attendance and visits

| ID | Requirement | Objective · Pain point | Rules | Release | Priority |
|---|---|---|---|---|---|
| BRQ-09 | The clinic must record what happened to every appointment — booked, arrived, completed, cancelled or no-show. Reception checks patients in; the doctor (or the nurse on the doctor's account) marks the visit completed; each doctor sees their own daily list. | BO-03 · PP-03 | BR-ATT-01, BR-ATT-06, BR-ACC-08 | R1 | Must |
| BRQ-10 | At the end of the day, reception must review the day's visits with each doctor — completing any visit the doctor forgot to mark — and mark appointments that were not checked in as no-shows; the Receptionist Admin then checks the day again. Very late patients are rescheduled. | BO-03 · PP-03 | BR-ATT-02 … 06 | R1 | Must |

### 6.4 Prices and payments

| ID | Requirement | Objective · Pain point | Rules | Release | Priority |
|---|---|---|---|---|---|
| BRQ-11 | The clinic must hold one price list per field × visit type, plus procedures, maintained by the Receptionist Admin. A visit is charged at the price on the day it was booked. | BO-04 · PP-04, PP-05 | BR-PAY-01, 02, 11, BR-ACC-09 | R2 | Must |
| BRQ-12 | Every payment — the visit fee at check-in and extra charges after the visit — must be recorded against its visit, with the payment method (cash, card, bank transfer), and the patient given a printed receipt. | BO-04 · PP-04 | BR-PAY-03 … 05 | R2 | Must |
| BRQ-13 | The clinic must track split payments and outstanding balances: who owes what and when it is due, shown at every visit, with unpaid balances written off as bad debt after 1 year. | BO-05 · PP-06 | BR-PAY-06, 07, 09, 10, 13 | R2 | Must |
| BRQ-14 | Discounts must follow the clinic's rules (reasons, limits, combining) and every discount must be recorded with its reason. | BO-04 · PP-05 | BR-DSC-01 … 08, BR-OVR-02 | R2 | Must |
| BRQ-15 | For insured patients the clinic must record the insurance company, apply the insurance discount and the company's coverage % (set by the owner), record what the patient paid, and list the amounts owed by each insurer for manual follow-up. | BO-04 · PP-04 | BR-INS-01 … 06, BR-ACC-12 | R2 | Must |
| BRQ-16 | Refunds (when the clinic cancels a paid visit, or the patient leaves without being seen) and corrections to saved payments must be recorded; only the Receptionist Admin can correct or cancel a payment. | BO-04 · PP-04 | BR-PAY-12, 14, BR-OVR-04 | R2 | Must |

### 6.5 Reporting

| ID | Requirement | Objective · Pain point | Rules | Release | Priority |
|---|---|---|---|---|---|
| BRQ-17 | At the end of each day, reception and the accountant must have a report of the day's payments by method and doctor, discounts, insurance amounts, outstanding balances and the expected cash total. | BO-04, BO-05 · PP-04 | BR-PAY-08 | R2 | Must |
| BRQ-18 | The owner and the accountant must be able to see visits and revenue per clinic and per doctor for any day or month, including each doctor's share (the doctor's share %, set per doctor by the owner, of the final amount received). | BO-03, BO-04 · PP-03, PP-04 | BR-CMP-01 … 05, BR-ACC-01, 12 | R2 | Must |
| BRQ-19 | Each doctor should be able to see their own visits and earnings (daily, weekly, monthly), protected by an earnings PIN. | BO-03 · PP-03 | BR-ACC-02, 10 | R2 | Should |

### 6.6 Access, audit and data protection

| ID | Requirement | Objective · Pain point | Rules | Release | Priority |
|---|---|---|---|---|---|
| BRQ-20 | Each user must only see and do what their role allows: Receptionist Admin, Receptionist, Doctor, Accountant, Owner. Clinic-wide revenue is visible only to the owner and the accountant. | — · PP-04 | BR-ACC-01, 06 … 10 | R1 (roles) · R2 (finance) | Must |
| BRQ-21 | Every change to an appointment or payment must record who made it and when. | BO-03, BO-04 · PP-03 | BR-ACC-04 | R1 | Must |
| BRQ-22 | Patient data must be handled according to Egypt's PDPL (Law 151 of 2020): no clinical notes stored, and records kept 10 years after the last visit, then deleted or anonymized. | — | BR-ACC-03, 05, 11 | R1 | Must |

### 6.7 Growth, adoption and transition

| ID | Requirement | Objective · Pain point | Rules | Release | Priority |
|---|---|---|---|---|---|
| BRQ-23 | The clinic must be able to add branches, doctors, fields and staff without rebuilding the system. | — (constraint C-04) | BR-ORG-01, 02 | R1 | Must |
| BRQ-24 | The system must be simple enough for non-technical staff: a new receptionist books correctly within 1 day. | BO-06 · PP-05 | — | R1 | Must |
| BRQ-25 | Future appointments on paper must be entered into the system before launch, so the paper sheet can stop on day one. | BO-01 · PP-01 | — | R1 | Must |
| BRQ-26 | The system must be available in **Arabic and English**. | BO-06 · PP-05 | — | R1 | Must |

## 7. Business process changes

How each process changes is described in the [TO-BE Process Models](02-to-be-processes.md).

| Process | Release | Main change | Requirements |
|---|---|---|---|
| P-01 Booking | R1 | Only free slots shown; double booking blocked at save | BRQ-04 … 07 |
| P-02 Doctor schedules | R1 | Entered once by the Receptionist Admin; used by every booking | BRQ-01 |
| P-03 Doctor late or absent | R1 | Affected appointments listed; alternatives suggested | BRQ-02, BRQ-08 |
| P-04 Cancel / reschedule | R1 | Freed slot visible to everyone at once | BRQ-07 |
| P-05 Check-in, visit, no-show | R1 | Statuses replace marks on paper; end-of-day no-show list | BRQ-09, BRQ-10 |
| P-06 Payment | R2 | Prices, discounts, insurance and balances calculated and stored | BRQ-11 … 16 |
| P-07 End-of-day reconciliation | R2 | Daily and monthly reports generated | BRQ-17, BRQ-18 |

## 8. Assumptions

| ID | Assumption | If wrong |
|---|---|---|
| A-01 | Reception has a computer and internet access. | Hardware or connectivity must be added to the budget |
| A-02 | Each appointment is with exactly one doctor. | Booking and revenue split need redesign |
| A-03 | Only **future** paper appointments are migrated at launch, not historical records. | Extra data-entry effort before launch |
| A-04 | ✅ Confirmed by the owner: the interface is needed in **Arabic and English** (now BRQ-26). | — |
| A-05 | ✅ Staff are available for about one day of training before each release. | Slower adoption; BO-06 at risk |
| A-06 | ✅ Doctors (or nurses) mark visits completed during the day; anything missed is caught in the end-of-day review with reception and checked again by the Receptionist Admin (BR-ATT-06). | Visit data incomplete; BO-03 at risk |

## 9. Constraints

| ID | Constraint |
|---|---|
| C-01 | Budget about **USD 20,000**. |
| C-02 | Maximum duration **6 months** for both releases. |
| C-03 | Users are non-technical; the system must be simple. |
| C-04 | Must support **2–3 additional branches within 2 years**. |
| C-05 | Clinic-wide revenue and other doctors' figures visible only to the owner and the accountant; each doctor sees only their own figures, behind an earnings PIN. |
| C-06 | Must comply with Egypt's Personal Data Protection Law No. 151 of 2020 (#22). Data **may be hosted outside Egypt**, covered by the owner's PDPC approvals (D-01). |

## 10. Dependencies and risks

### Dependencies

| ID | Dependency | Owner |
|---|---|---|
| D-01 | ✅ PDPC approvals before go-live: license for processing sensitive (health and financial) data, and permit for hosting data outside Egypt | Clinic owner |
| D-02 | Receptionists, doctors and the accountant available to review the SRS and test each release | Clinic owner |
| D-03 | ✅ Current written price list provided for setup before R2 | Accountant |

### Risks

| ID | Risk | Mitigation |
|---|---|---|
| R-01 | Remaining data-protection details (e.g. DPO, breach procedure) not settled in time | Resolve as non-functional requirements in the SRS (#7); hosting and license covered by D-01 |
| R-02 | Processes described in interviews differ from reality (no observation done) | Validate the TO-BE flows with receptionists during UX (#8) |
| R-03 | Fixed budget vs. growing scope | Strict release split; new needs go through change requests |
| R-04 | Doctors do not mark visits completed, so visit data is incomplete | Low: one action for the doctor or nurse; end-of-day review with reception; second check by the Receptionist Admin (BR-ATT-06) |
| R-05 | Staff keep using paper in parallel after launch | Migrate future bookings first (BRQ-25); owner announces a cut-over day |

## 11. Open questions

None. Answered 2026-12-05: interface in Arabic and English (BRQ-26); hosting outside Egypt allowed with the owner's PDPC approvals (C-06, D-01).

## 12. Traceability

| Objective | Requirements |
|---|---|
| BO-01 No double bookings | BRQ-03 … 05, BRQ-07, BRQ-25 |
| BO-02 No bookings with unavailable doctors | BRQ-01, 02, 04, 08 |
| BO-03 Full visit visibility | BRQ-09, 10, 18, 19, 21 |
| BO-04 Financial traceability | BRQ-11, 12, 14 … 18, 21 |
| BO-05 Track outstanding balances | BRQ-13, 17 |
| BO-06 Less dependence on memory | BRQ-06, 24, 26 |

| Pain point | Requirements |
|---|---|
| PP-01 Double booking | BRQ-04, 05, 07, 25 |
| PP-02 Unavailable doctor | BRQ-01, 02, 04, 08 |
| PP-03 No visit audit | BRQ-09, 10, 18, 19, 21 |
| PP-04 No financial trail | BRQ-11, 12, 15 … 18, 20 |
| PP-05 Knowledge in people's heads | BRQ-01, 03, 05, 06, 11, 14, 24, 26 |
| PP-06 Outstanding balances untracked | BRQ-13 |

## 13. Approval

| Role | Name | Decision | Date |
|---|---|---|---|
| Sponsor — Clinic Owner (SH-01) | Clinic owner | ✅ [Approved](https://github.com/AmrUIWizard/clinic-system/issues/6#issuecomment-7442478749) | 2026-12-05 |

Consulted before approval (RACI): receptionists, doctors, accountant, delivery team.

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-05 | Initial BRD from the Problem Statement, Stakeholder Register, TO-BE models and Business Rules Catalog | #6 | — |
| 0.2 | 2026-12-05 | Owner answers: Arabic and English (BRQ-26); hosting outside Egypt with PDPC approvals; end-of-day visit review (BRQ-10, A-06, R-04); A-05, D-01, D-03 confirmed; BRQ-19 stays Should | #6 | — |
| 1.0 | 2026-12-05 | Baselined: approved by the sponsor | #6 | Clinic owner |
| 1.1 | 2026-12-05 | Printed receipts (BRQ-12); insurer coverage set by the owner now in scope (BRQ-15, §4.2); refund when patient leaves unseen (BRQ-16); share % per doctor set by the owner (BRQ-18) | #38 | Clinic owner |
| 1.2 | 2026-12-07 | Header: *Based on* lists the versions v1.1 was approved with | #49 | Clinic owner |
