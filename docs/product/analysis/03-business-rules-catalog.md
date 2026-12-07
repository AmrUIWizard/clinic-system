# Business Rules Catalog

| | |
|---|---|
| **Phase** | 1 · Analysis |
| **Version** | 1.7 (Baselined) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |
| **Status** | Approved — changes now require a Change request issue |
| **Related issue** | #5 |

[← Back to README](../../../README.md)

---

## 1. Purpose

Business rules are the policies and constraints the clinic follows, independent of any software. They are the single source for the BRD, SRS and user stories: each requirement that enforces a rule references its ID.

**ID format:** `BR-<area>-<nn>` — IDs never change or get reused; retired rules are marked ❌ Retired.

**Status**

| Status | Meaning |
|---|---|
| ✅ Confirmed | Stated by a stakeholder or decided in an issue |
| 🟡 Assumed | Inferred by the BA — must be confirmed |
| ❓ Open | Known gap — tracked in an issue |

**Release:** R1 = scheduling MVP · R2 = payments & reporting (see [Problem Statement §7](../discovery/01-problem-statement.md#7-scope))

## 2. Scheduling & availability

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-SCH-01 | Each doctor has a weekly schedule defining working days and hours. | ✅ | R1 | Doctors |
| BR-SCH-02 | Each doctor has a fixed 30-minute break in the middle of every shift; no appointments can be booked in it. | ✅ | R1 | Doctors |
| BR-SCH-03 | Appointments can only be booked inside the doctor's schedule, excluding breaks, leave and recorded absences. | ✅ | R1 | Receptionists, Doctors |
| BR-SCH-04 | A doctor cannot have two appointments with overlapping times. | ✅ | R1 | Receptionists |
| BR-SCH-05 | Doctor lateness, leave or absence must be recorded as soon as it is reported, and all affected appointments identified. | ✅ | R1 | Receptionists, Doctors |
| BR-SCH-06 | The exact time of the 30-minute break is set per doctor and shift. | ✅ | R1 | BA, Review (2026-12-05) |
| BR-SCH-07 | Each doctor must be scheduled for at least 8 hours per week, counted over **all the branches** they work in; within that, the schedule is agreed between the doctor and reception. Exception: BR-OVR-03. | ✅ | R1 | Owner (2026-12-05), #51 |
| BR-SCH-08 | Any free slot that fits the visit duration can be booked; there is no limit on how far ahead a patient can book. | ✅ | R1 | Review (2026-12-05) |

## 3. Visit types & durations

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-VIS-01 | Every appointment has one visit type: **New**, **Follow-up** or **Procedure**. | ✅ | R1 | Doctors, Accountant |
| BR-VIS-02 | Default duration: New 30 min, Procedure 30 min, Follow-up 15 min. | ✅ | R1 | Doctors |
| BR-VIS-03 | A procedure may be booked with a longer duration when the doctor requests it in advance. | ✅ | R1 | Doctors |

## 4. Booking & changes

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-BKG-01 | A booking requires: patient name, phone number, field, doctor, visit type, date and time, and whether the patient is insured. | ✅ | R1 | Receptionists |
| BR-BKG-02 | A patient may request a field (any available doctor) or a specific doctor. | ✅ | R1 | Receptionists |
| BR-BKG-03 | Walk-ins are booked into a free slot of the requested field or doctor on the same day, or into a later date if none is free. | ✅ | R1 | Receptionists |
| BR-BKG-04 | When a doctor becomes unavailable, every affected patient must be contacted and rescheduled. | ✅ | R1 | Receptionists |
| BR-BKG-05 | A patient may be moved to another doctor only if that doctor is in the same field, is free, and the patient approves. | ✅ | R1 | Receptionists |
| BR-BKG-06 | Patients may cancel or reschedule at any time, without a fee or limit. Exception: BR-PAY-10. | ✅ | R1 | Receptionists (2026-12-05) |
| BR-BKG-07 | The clinic does not handle emergencies. | ✅ | R1 | Receptionists |
| BR-BKG-08 | A patient is identified by **name and phone number together**; several patients (e.g. family members) may share one phone number. | ✅ | R1 | Review (2026-12-05) |

## 5. Attendance

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-ATT-01 | Reception verifies the booking when the patient arrives (check-in). | ✅ | R1 | #20 |
| BR-ATT-02 | Once an appointment's start time has passed and the patient hasn't come, reception may mark it **No-show (provisional)**; its time is freed at once for other bookings. At the end-of-day review reception confirms the provisional no-shows and marks the remaining appointments not checked in as No-show. | ✅ | R1 | Receptionists (2026-12-05), Owner (2026-12-07), #47 |
| BR-ATT-03 | A patient who arrives very late (e.g. about 1 hour), or after being marked No-show (provisional), is rescheduled to the earliest free slot; reception judges what counts as very late. | ✅ | R1 | Receptionists (2026-12-05), Owner (2026-12-07), #47 |
| BR-ATT-04 | No-show becomes **final** only when reception confirms it at the end-of-day review; a patient who arrived is always checked in first, even late. A confirmed No-show is not reversed. | ✅ | R1 | Review (2026-12-05), Owner (2026-12-07), #47 |
| BR-ATT-05 | A no-show has no consequence: no fee and no limit on future bookings. | ✅ | R1 | Review (2026-12-05) |
| BR-ATT-06 | At the end-of-day review, reception goes through the day's visits with each doctor. If the doctor forgot to mark a visit completed, the receptionist marks it completed with the doctor's confirmation. The Receptionist Admin then checks the day a second time. | ✅ | R1 | Owner (2026-12-05), #34 |
| BR-ATT-07 | A patient who has checked in early can be **moved earlier** with the same doctor, the same day, into free time when the doctor is free (e.g. after a provisional No-show), so they go in first. | ✅ | R1 | Owner (2026-12-07), #47 |

## 6. Pricing & payment

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-PAY-01 | Prices come from a price list per **branch × field × visit type**; all doctors in the same field and branch charge the same price. | ✅ | R2 | Accountant, #42 |
| BR-PAY-02 | Procedures are charged from the price list according to what was performed. | ✅ | R2 | Accountant |
| BR-PAY-03 | The visit fee is paid **in full at check-in**, before the visit. | ✅ | R2 | #20 |
| BR-PAY-04 | Extra charges are determined after the visit from the price list; the **doctor has the final say**, and reception enters the services from the doctor's list. | ✅ | R2 | #20, Owner (2026-12-05) |
| BR-PAY-05 | Accepted payment methods: cash, card, bank transfer. | ✅ | R2 | Accountant |
| BR-PAY-06 | Only **extra charges** can be split, with **at least 50%** paid immediately. | ✅ | R2 | #20 |
| BR-PAY-07 | The remaining amount of a split payment is due at the patient's **next booked appointment**; if that appointment is rescheduled, the amount due moves with it. | ✅ | R2 | #20, Accountant (2026-12-05) |
| BR-PAY-08 | All payments and outstanding amounts of the day are reported to the accountant at end of day. | ✅ | R2 | Accountant, #20 |
| BR-PAY-09 | A split payment is allowed only if the patient has booked a next appointment. | ✅ | R2 | Accountant (2026-12-05) |
| BR-PAY-10 | A patient with an outstanding balance **cannot cancel** the appointment it is due at, only reschedule it, because the balance is for services already given or committed. | ✅ | R2 | Review (2026-12-05) |
| BR-PAY-11 | The visit fee is the price in effect **on the booking date**, even if the price list changes before the visit. | ✅ | R2 | Review (2026-12-05) |
| BR-PAY-12 | If the clinic cancels a visit after the visit fee was paid (e.g. the doctor must leave, P-03), the fee is **refunded**. | ✅ | R2 | Review (2026-12-05) |
| BR-PAY-13 | A split balance must be paid within **1 year** of the date it was split; if it is still unpaid after that, it is recorded as **bad debt** (uncollectible). | ✅ | R2 | Review (2026-12-05) |
| BR-PAY-14 | If a checked-in patient leaves without being seen, the appointment is cancelled with a reason and the visit fee is **refunded**. | ✅ | R2 | Owner (2026-12-05), #38 |

## 7. Discounts

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-DSC-01 | Discounts may be given to new patients, as an apology for an appointment problem, or to insurance holders. | ✅ | R2 | Accountant |
| BR-DSC-02 | Reception decides whether to give a discount, except the insurance discount, which is automatic (BR-INS-04). | ✅ | R2 | Receptionists |
| BR-DSC-03 | Standard discount is 30%; up to 50% if the patient is very upset. 50% is an absolute maximum (BR-OVR-02). | ✅ | R2 | Receptionists |
| BR-DSC-04 | Every discount requires a written reason. | ✅ | R2 | Receptionists |
| BR-DSC-05 | An apology discount applies once, to a single visit. | ✅ | R2 | Receptionists |
| BR-DSC-06 | New-patient discounts follow the same range as apology discounts: 30% standard, up to 50%. | ✅ | R2 | Accountant (2026-12-05) |
| BR-DSC-07 | Discounts may be combined (e.g. a new patient who is also insured) when each has its own reason. | ✅ | R2 | Review (2026-12-05) |
| BR-DSC-08 | When discounts are combined, each is applied to the amount left after the previous one, and the 50% maximum applies to **each discount separately**. *Example: 1,000 → 30% new-patient → 700 → 50% apology → 350.* | ✅ | R2 | Review (2026-12-05) |

## 8. Insurance

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-INS-01 | For an insured patient, record the insurance company name and the amount paid by the patient. | ✅ | R2 | #19 |
| BR-INS-02 | An insured patient pays only their share; coverage differs per company (e.g. 80% or 100%). | ✅ | R2 | #19 |
| BR-INS-03 | The insurer's share is followed up manually by the accountant, outside the system. | ✅ | R2 | #19 |
| BR-INS-04 | The insurance discount (BR-DSC-01) is a **fixed, automatic 30%**, separate from coverage and applied **first**: insured patients get 30% off the list price, then the insurer's coverage % is applied to the discounted price. *Example: 1,000 EGP visit, 80% coverage → discounted price 700; patient pays 140 (20%), insurer owes 560 (80%).* | ✅ | R2 | Accountant (2026-12-05) |
| BR-INS-05 | Any extra discount for an insured patient (e.g. apology) applies to the **patient's share only**; the insurer's amount is unchanged. *Example: 700 after insurance discount → patient share 140 → 50% apology discount → patient pays 70; insurer still owes 560.* | ✅ | R2 | Review (2026-12-05) |
| BR-INS-06 | Each insurance company's **coverage %** is stored in the system, set by the owner, and applied automatically when the company is selected for a visit; a change applies from its effective date. | ✅ | R2 | Owner (2026-12-05), #38 |

## 9. Doctor compensation

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-CMP-01 | A doctor earns a base salary plus about 20% per visit. The system provides per-doctor revenue; payroll stays outside. | ✅ | R2 | Accountant |
| BR-CMP-02 | The doctor's ~20% share is calculated on the amount **after any discount**. | ✅ | R2 | #21 |
| BR-CMP-03 | For insured patients, the doctor's share is calculated on the **price after the insurance discount** (BR-INS-04) and any extra discount (BR-CMP-04), regardless of how it is split between patient and insurer. *Example: 1,000 EGP visit → 700 after discount → doctor's share 20% × 700 = 140.* | ✅ | R2 | Accountant (2026-12-05), #21 |
| BR-CMP-04 | When an insured patient also gets an extra discount (BR-INS-05), the doctor's share is calculated on the **final amount the clinic receives**. *Example: insurer 560 + patient 70 = 630 → doctor's share 20% × 630 = 126.* | ✅ | R2 | Review (2026-12-05) |
| BR-CMP-05 | The doctor's share % is set **per doctor** by the owner (now 20% for every doctor); a change applies to visits from its effective date. | ✅ | R2 | Owner (2026-12-05), #38 |

## 10. Access & privacy

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-ACC-01 | Clinic-wide revenue and other doctors' figures are visible only to the owner and the accountant. | ✅ | R2 | Doctors, #18 |
| BR-ACC-02 | Each doctor can see their own visits and earnings at any time (daily, weekly, monthly). | ✅ | R2 | #18 |
| BR-ACC-03 | No medical or clinical notes are stored. | ✅ | R1 | Owner |
| BR-ACC-04 | Every change to an appointment or payment records who made it and when. | ✅ | R1 | Problem Statement §7, Review (2026-12-05) |
| BR-ACC-05 | Patient data must comply with Egypt's Personal Data Protection Law No. 151 of 2020 (PDPL); specific obligations are defined as NFRs in the SRS. | ✅ | R1 | #22 |
| BR-ACC-06 | Only a **Receptionist Admin** (and the Owner, BR-ACC-13) can manage day-to-day settings **of their branch**: receptionist and doctor accounts, schedules, breaks and leave. Other receptionists handle day-to-day operations only. Owner-only settings: BR-ACC-12. | ✅ | R1 | Owner (2026-12-05) |
| BR-ACC-07 | Doctor accounts are created by the Receptionist Admin using the doctor's email. | ✅ | R1 | Owner (2026-12-05) |
| BR-ACC-08 | Visits are marked completed by the doctor, or by the nurse using the doctor's account; there is no separate nurse role. At the end-of-day review a receptionist may also mark it, with the doctor's confirmation (BR-ATT-06). | ✅ | R1 | Owner (2026-12-05) |
| BR-ACC-09 | The price list of a branch is maintained by its Receptionist Admin. | ✅ | R2 | Owner, Review (2026-12-05), #42 |
| BR-ACC-10 | Nurses must not see the doctor's earnings. Because nurses may use the doctor's account (BR-ACC-08), the earnings page is protected by a separate **earnings PIN** known only to the doctor and different from the account password. | ✅ | R2 | Owner (2026-12-05), #18 |
| BR-ACC-11 | Patient and payment records are kept for **10 years** after the patient's last visit, then deleted or anonymized. Legal confirmation of the period is part of the PDPL NFRs (BR-ACC-05, #22). | ✅ | R1 | Owner (2026-12-05), #22 |
| BR-ACC-12 | Only the **Owner** creates the Receptionist Admin and Accountant accounts, sets each doctor's share % (BR-CMP-05) and manages insurance companies and their coverage % (BR-INS-06). | ✅ | R1 | Owner (2026-12-05), #38 |
| BR-ACC-13 | The **Owner** can do everything a Receptionist Admin can, in every branch (doctors, schedules, breaks, leave, accounts, end of day, price list), in addition to the owner-only tasks. | ✅ | R1 | Owner (2026-12-07), #44 |
| BR-ACC-14 | The **Owner** (all branches) and the **Receptionist Admin** (their branch) can view the audit trail of all users, with filters; the Owner also sees each user's activity on their profile. Viewing and exporting the audit trail is itself recorded. | ✅ | R1 | Owner (2026-12-07), #44 |
| BR-ACC-15 | Every user has a profile (name, email, phone, date joined, branches and roles). Users edit their own name, phone, language and password; the email used to sign in is changed only by the Owner or the branch's Receptionist Admin. The Owner changes their own email after re-entering their password. | ✅ | R1 | Owner (2026-12-07), #44, #51 |

## 11. Organization

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-ORG-01 | The clinic can have multiple branches. Staff (doctors, receptionists, Receptionist Admins, accountants) work in one **or more** branches; schedules, appointments and the day close belong to one branch. | ✅ | R1 | Problem Statement C-04, Review (2026-12-05), #42 |
| BR-ORG-02 | Each doctor belongs to exactly one field. Current fields: Internal Medicine, Orthopedics, Dentistry. | ✅ | R1 | #23 |
| BR-ORG-03 | Only the **Owner** creates, edits and deactivates branches. A branch is never deleted; a deactivated branch keeps its history and takes no new bookings. | ✅ | R1 | Owner (2026-12-07), #42 |
| BR-ORG-04 | A person has **one account** and may work in several branches with a **role per branch** (e.g. Receptionist in one branch, Receptionist Admin in another). To add someone to a branch, its Receptionist Admin (or the Owner, for any branch) picks an existing staff member or creates a new one. | ✅ | R1 | Owner (2026-12-07), #42 |
| BR-ORG-05 | The Owner or a branch's Receptionist Admin can deactivate a person **in that branch only**, at any time. The person keeps their account and other branches but loses access to that branch at once. Deactivating the **whole account** (all branches) is done by the Owner, or by the Receptionist Admin when the person works in no other branch. | ✅ | R1 | Owner (2026-12-07), #42, #51 |
| BR-ORG-06 | After signing in, a person sees **only the branches they are active in** (also when there is just one) and chooses which branch to open; they can switch later. | ✅ | R1 | Owner (2026-12-07), #42 |
| BR-ORG-07 | **Patients**, fields and visit types are shared by all branches. Schedules, unavailability, appointments, day close and prices (R2) are kept per branch. A doctor working in several branches cannot have overlapping shifts. | ✅ | R1 | Owner (2026-12-07), #42 |
| BR-ORG-08 | Every active branch always has **at least one active Receptionist Admin**; it may have several. Deactivating, or changing the role of, the last one requires choosing another member to become Receptionist Admin at the same time. A new branch gets its first Receptionist Admin when it is created. A Receptionist Admin can deactivate themselves only while another active Receptionist Admin remains. | ✅ | R1 | Owner (2026-12-07), #44, #51 |
| BR-ORG-09 | Receptionist Admins are at the **same level**: one cannot deactivate, change the role of, or edit another Receptionist Admin. Only the Owner can. | ✅ | R1 | Owner (2026-12-07), #44 |

## 12. Overrides

Exceptions to the rules above, and who may make them.

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-OVR-01 | **No overbooking:** nobody, including the owner, can book into an occupied slot or a doctor's break. | ✅ | R1 | Review (2026-12-05) |
| BR-OVR-02 | **No discount above 50%**, for anyone. | ✅ | R2 | Review (2026-12-05) |
| BR-OVR-03 | In exceptional cases a doctor may be scheduled for **fewer than 8 hours** in a specific week (BR-SCH-07), agreed between the doctor and the Receptionist Admin, with a written reason. It is temporary, not a standing schedule. | ✅ | R1 | Review (2026-12-05) |
| BR-OVR-04 | Only the **Receptionist Admin** (and the Owner, BR-ACC-13) can correct or cancel a saved payment; the change is recorded (BR-ACC-04). | ✅ | R2 | Review (2026-12-05) |

## 13. Traceability to interview notes

| Candidate rule ([notes](../discovery/notes/README.md#4-candidate-business-rules)) | Business rule |
|---|---|
| CBR-01 | BR-SCH-04 |
| CBR-02 | BR-SCH-03 |
| CBR-03 | BR-VIS-02 |
| CBR-04 | BR-VIS-03 |
| CBR-05 | BR-SCH-02 |
| CBR-06 | BR-PAY-01, BR-PAY-02 |
| CBR-07 | BR-DSC-03, BR-DSC-04 |
| CBR-08 | BR-DSC-05 |
| CBR-09 | BR-BKG-05 |
| CBR-10 | BR-CMP-01 |
| CBR-11 | BR-ACC-01 |
| CBR-12 | BR-PAY-03 |
| CBR-13 | BR-PAY-04 |
| CBR-14 | BR-PAY-06 |
| CBR-15 | BR-PAY-07 |

Rules added from process modelling (#4) trace to the [TO-BE process models](02-to-be-processes.md#points-resolved-during-to-be-modelling).

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-04 | Initial catalog from M0 interviews and #16, #17, #19, #20 | #1, #20 | — |
| 0.2 | 2026-12-05 | Added BR-SCH-07, BR-ATT-03, BR-PAY-09, BR-ACC-06 … 09; confirmed BR-BKG-06; updated BR-ATT-02, BR-PAY-04, BR-PAY-07 from process-modelling answers | #4 | — |
| 0.3 | 2026-12-05 | Answers to #18, #21, #22, #23: BR-ACC-01, 02, 05, BR-CMP-02, BR-ORG-02 updated; BR-CMP-03 and BR-ACC-10 added as open | #18, #21, #22, #23 | — |
| 0.4 | 2026-12-05 | Resolved BR-INS-04, BR-DSC-06, BR-CMP-03, BR-ACC-10 | #18, #21 | — |
| 0.5 | 2026-12-05 | Gap review for #5: added §12 Overrides (BR-OVR-01 … 04), BR-SCH-08, BR-BKG-08, BR-ATT-04, 05, BR-PAY-10 … 12, BR-DSC-07, BR-INS-05; updated BR-SCH-07, BR-BKG-06, BR-PAY-07, BR-DSC-02, 03, BR-INS-04; confirmed all assumed rules; BR-DSC-08, BR-CMP-04, BR-ACC-11 added as open | #5 | — |
| 0.6 | 2026-12-05 | Resolved BR-DSC-08, BR-CMP-04; added BR-PAY-13 (1-year limit, then bad debt); BR-CMP-03 points to BR-CMP-04 | #5 | — |
| 0.7 | 2026-12-05 | Resolved BR-ACC-11: records kept 10 years after the last visit | #5, #22 | — |
| 1.0 | 2026-12-05 | Baselined: all rules confirmed and approved by the sponsor | #5 | Clinic owner |
| 1.1 | 2026-12-05 | Added BR-ATT-06 (end-of-day visit review); BR-ACC-08 allows a receptionist to complete a forgotten visit at the review | #34 | Clinic owner |
| 1.2 | 2026-12-05 | Added BR-PAY-14, BR-INS-06, BR-CMP-05, BR-ACC-12; BR-ACC-06 limited to day-to-day settings | #38 | Clinic owner |
| 1.3 | 2026-12-07 | Branch management: BR-ORG-01 staff in several branches; added BR-ORG-03 … 07 (owner manages branches, role per branch, deactivate per branch, branch list after sign-in, shared vs per-branch data); BR-ACC-06, BR-ACC-09 and BR-PAY-01 per branch | #42 | Clinic owner |
| 1.4 | 2026-12-07 | Added BR-ORG-08 (at least one Receptionist Admin per branch), BR-ORG-09 (admins at the same level), BR-ACC-13 (owner can do all admin tasks), BR-ACC-14 (audit trail of all users for Owner and Receptionist Admin, activity per user), BR-ACC-15 (profiles); BR-ACC-06 and BR-OVR-04 include the Owner | #44 | Clinic owner |
| 1.5 | 2026-12-07 | BR-ACC-15: no profile photo | — | Clinic owner |
| 1.6 | 2026-12-07 | BR-ATT-02, 03, 04: provisional No-show during the day, confirmed at the end-of-day review; added BR-ATT-07 (move a waiting patient earlier) | #47 | Clinic owner |
| 1.7 | 2026-12-08 | Decisions from the backlog review: BR-SCH-07 counted over all branches; BR-ORG-05 who deactivates a whole account; BR-ORG-08 a Receptionist Admin deactivating themselves; BR-ACC-15 the Owner's own email | #51 | Clinic owner |
