# Business Rules Catalog

| | |
|---|---|
| **Phase** | 1 · Analysis |
| **Version** | 0.4 (Draft) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |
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
| BR-SCH-06 | The exact time of the 30-minute break is set per doctor and shift. | 🟡 | R1 | BA — confirm with doctors |
| BR-SCH-07 | Each doctor must be scheduled for at least 8 hours per week; within that, the schedule is agreed between the doctor and reception. | ✅ | R1 | Owner (2026-12-05) |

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
| BR-BKG-06 | Patients may cancel or reschedule at any time, without a fee or limit. | ✅ | R1 | Receptionists (2026-12-05) |
| BR-BKG-07 | The clinic does not handle emergencies. | ✅ | R1 | Receptionists |

## 5. Attendance

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-ATT-01 | Reception verifies the booking when the patient arrives (check-in). | ✅ | R1 | #20 |
| BR-ATT-02 | Appointments not checked in by the end of the day are marked **No-show** during the end-of-day review. | ✅ | R1 | Receptionists (2026-12-05) |
| BR-ATT-03 | A patient who arrives very late (e.g. about 1 hour) is rescheduled to the earliest free slot; reception judges what counts as very late. | ✅ | R1 | Receptionists (2026-12-05) |

## 6. Pricing & payment

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-PAY-01 | Prices come from a price list per **field × visit type**; all doctors in the same field charge the same price. | ✅ | R2 | Accountant |
| BR-PAY-02 | Procedures are charged from the price list according to what was performed. | ✅ | R2 | Accountant |
| BR-PAY-03 | The visit fee is paid **in full at check-in**, before the visit. | ✅ | R2 | #20 |
| BR-PAY-04 | Extra charges are determined after the visit from the price list; the **doctor has the final say**, and reception enters the services from the doctor's list. | ✅ | R2 | #20, Owner (2026-12-05) |
| BR-PAY-05 | Accepted payment methods: cash, card, bank transfer. | ✅ | R2 | Accountant |
| BR-PAY-06 | Only **extra charges** can be split, with **at least 50%** paid immediately. | ✅ | R2 | #20 |
| BR-PAY-07 | The remaining amount of a split payment is due at the patient's **next booked appointment**. | ✅ | R2 | #20, Accountant (2026-12-05) |
| BR-PAY-08 | All payments and outstanding amounts of the day are reported to the accountant at end of day. | ✅ | R2 | Accountant, #20 |
| BR-PAY-09 | A split payment is allowed only if the patient has booked a next appointment. | ✅ | R2 | Accountant (2026-12-05) |

## 7. Discounts

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-DSC-01 | Discounts may be given to new patients, as an apology for an appointment problem, or to insurance holders. | ✅ | R2 | Accountant |
| BR-DSC-02 | Reception decides whether to give a discount. | ✅ | R2 | Receptionists |
| BR-DSC-03 | Standard discount is 30%; up to 50% if the patient is very upset. | ✅ | R2 | Receptionists |
| BR-DSC-04 | Every discount requires a written reason. | ✅ | R2 | Receptionists |
| BR-DSC-05 | An apology discount applies once, to a single visit. | ✅ | R2 | Receptionists |
| BR-DSC-06 | New-patient discounts follow the same range as apology discounts: 30% standard, up to 50%. | ✅ | R2 | Accountant (2026-12-05) |

## 8. Insurance

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-INS-01 | For an insured patient, record the insurance company name and the amount paid by the patient. | ✅ | R2 | #19 |
| BR-INS-02 | An insured patient pays only their share; coverage differs per company (e.g. 80% or 100%). | ✅ | R2 | #19 |
| BR-INS-03 | The insurer's share is followed up manually by the accountant, outside the system. | ✅ | R2 | #19 |
| BR-INS-04 | The insurance discount (BR-DSC-01) is separate from coverage and applied **first**: insured patients get 30% off the list price, then the insurer's coverage % is applied to the discounted price. *Example: 1,000 EGP visit, 80% coverage → discounted price 700; patient pays 140 (20%), insurer owes 560 (80%).* | ✅ | R2 | Accountant (2026-12-05) |

## 9. Doctor compensation

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-CMP-01 | A doctor earns a base salary plus about 20% per visit. The system provides per-doctor revenue; payroll stays outside. | ✅ | R2 | Accountant |
| BR-CMP-02 | The doctor's ~20% share is calculated on the amount **after any discount**. | ✅ | R2 | #21 |
| BR-CMP-03 | For insured patients, the doctor's share is calculated on the **price after the insurance discount** (BR-INS-04), regardless of how it is split between patient and insurer. *Example: 1,000 EGP visit → 700 after discount → doctor's share 20% × 700 = 140.* | ✅ | R2 | Accountant (2026-12-05), #21 |

## 10. Access & privacy

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-ACC-01 | Clinic-wide revenue and other doctors' figures are visible only to the owner and the accountant. | ✅ | R2 | Doctors, #18 |
| BR-ACC-02 | Each doctor can see their own visits and earnings at any time (daily, weekly, monthly). | ✅ | R2 | #18 |
| BR-ACC-03 | No medical or clinical notes are stored. | ✅ | R1 | Owner |
| BR-ACC-04 | Every change to an appointment or payment records who made it and when. | 🟡 | R1 | Problem Statement §7 (audit trail) |
| BR-ACC-05 | Patient data must comply with Egypt's Personal Data Protection Law No. 151 of 2020 (PDPL); specific obligations are defined as NFRs in the SRS. | ✅ | R1 | #22 |
| BR-ACC-06 | Only a **Receptionist Admin** can manage settings: doctor accounts, schedules, breaks and leave. Other receptionists handle day-to-day operations only. | ✅ | R1 | Owner (2026-12-05) |
| BR-ACC-07 | Doctor accounts are created by the Receptionist Admin using the doctor's email. | ✅ | R1 | Owner (2026-12-05) |
| BR-ACC-08 | Visits are marked completed by the doctor, or by the nurse using the doctor's account; there is no separate nurse role. | ✅ | R1 | Owner (2026-12-05) |
| BR-ACC-09 | The price list is maintained by the Receptionist Admin. | 🟡 | R2 | BA — owner said "settings etc."; confirm |
| BR-ACC-10 | Nurses must not see the doctor's earnings. Because nurses may use the doctor's account (BR-ACC-08), the earnings page is protected by a separate **earnings PIN** known only to the doctor and different from the account password. | ✅ | R2 | Owner (2026-12-05), #18 |

## 11. Organization

| ID | Rule | Status | Release | Source |
|---|---|---|---|---|
| BR-ORG-01 | The clinic can have multiple branches; doctors, receptionists and schedules belong to a branch. | 🟡 | R1 | Problem Statement C-04 |
| BR-ORG-02 | Each doctor belongs to exactly one field. Current fields: Internal Medicine, Orthopedics, Dentistry. | ✅ | R1 | #23 |

## 12. Traceability to interview notes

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
