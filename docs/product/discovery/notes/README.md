# Interview Notes — Index & Summary

| | |
|---|---|
| **Phase** | 0 · Discovery |
| **Related issue** | #1 Conduct stakeholder interviews |
| **Last updated** | 2026-12-04 |

[← Back to Elicitation Plan](../03-elicitation-plan.md)

---

## 1. Sessions

| Session | Stakeholder | Date | Notes |
|---|---|---|---|
| E-01 + E-09 | Clinic Owner | 2026-12-04 | [clinic-owner](2026-12-04-clinic-owner.md) |
| E-03 + E-09 | Receptionists | 2026-12-04 | [receptionists](2026-12-04-receptionists.md) |
| E-04 + E-09 | Doctors | 2026-12-04 | [doctors](2026-12-04-doctors.md) |
| E-05 + E-09 | Accountant | 2026-12-04 | [accountant](2026-12-04-accountant.md) |

## 2. Open questions from the Problem Statement

| ID | Question | Status | Answer |
|---|---|---|---|
| Q-01 | Doctors, receptionists, branches | ✅ | 5 doctors, 2 receptionists, 1 branch; +2–3 branches in 2 years |
| Q-02 | Slot length rules | ✅ | New & procedure 30 min, follow-up 15 min; doctor can request longer for procedures |
| Q-03 | Walk-ins & emergencies | ✅ | Walk-ins fill free slots or book later; no emergencies |
| Q-04 | Doctor absence / lateness | ✅ | Doctor or nurse informs reception; reception reschedules, swaps doctor (with consent) or offers discounted reschedule |
| Q-05 | Financial reporting needs | ✅ | Daily revenue per clinic & doctor, payment method, outstanding balances |
| Q-06 | Pricing | ✅ | Price list per field × visit type + procedures; reception gives 30–50% discounts with written reason |
| Q-07 | Existing software | ✅ | None — paper only |
| Q-08 | Legal data requirements | 🟡 | Owner unaware of rules; must be verified |

## 3. Key findings

| ID | Finding | Source |
|---|---|---|
| F-01 | Double booking is **rare** but damages reputation (public reviews) | Owner |
| F-02 | Root cause confirmed: no shared real-time record of bookings | Receptionists |
| F-03 | Owner's top priority is **visit and revenue visibility** | Owner |
| F-04 | Bookings arrive mostly via **WhatsApp / social media**, then phone and walk-ins | Receptionists |
| F-05 | **Partial payments** with due dates are common and unmanaged | Owner, Accountant |
| F-06 | Two-step payment: check-in fee + post-visit charges | Accountant |
| F-07 | Prices are per **field × visit type**, plus a procedure price list | Accountant |
| F-08 | Visit duration depends on visit type; doctors have a fixed 30-min break | Doctors |
| F-09 | "Doctor ready" is signalled manually by the nurse | Doctors |
| F-10 | Doctors are paid base + ~20% per visit and want daily / weekly / monthly stats | Doctors, Accountant |
| F-11 | Revenue data is sensitive: owner and accountant only | Doctors |
| F-12 | Multi-branch growth expected within 2 years | Owner |
| F-13 | New need: **patient feedback** tracking | Owner |
| F-14 | Constraints: ~USD 20k, ≤ 6 months; HR and clinical notes out of scope | Owner |

## 4. Candidate business rules

To be confirmed and formalized in the Business Rules Catalog (M1).

| ID | Candidate rule | Source |
|---|---|---|
| CBR-01 | A doctor cannot have two appointments in overlapping time | Receptionists |
| CBR-02 | Appointments can only be booked inside the doctor's schedule, excluding breaks and leave | Receptionists, Doctors |
| CBR-03 | Default duration: new 30 min, procedure 30 min, follow-up 15 min | Doctors |
| CBR-04 | A doctor may extend a procedure's duration by notifying reception | Doctors |
| CBR-05 | Each doctor has a fixed 30-min break mid-shift | Doctors |
| CBR-06 | Price is determined by field and visit type; procedures by price list | Accountant |
| CBR-07 | Discount is 30% standard, max 50%; requires a written reason | Reception |
| CBR-08 | A discount applies once, to a single visit | Reception |
| CBR-09 | Switching doctor requires the patient's approval and the same field | Receptionists |
| CBR-10 | Doctor share = ~20% per visit | Accountant |
| CBR-11 | Revenue figures visible only to owner and accountant | Doctors |

## 5. Conflicts & ambiguities

| Topic | Conflict | Decision owner |
|---|---|---|
| Doctor's own revenue | Doctor wants own earnings, but says only owner & accountant see numbers | Owner |
| MVP priority | Original pain = double booking; owner's success = visit & revenue tracking | Owner |
| Feedback tracking | New need, not in scope | Owner |
| Insurance | Discount only, or claims too? | Owner + Accountant |
| Payment recording | Accountant says reception collects; receptionists didn't mention it | Receptionists |

## 6. Open items

To be opened as GitHub issues:

| Type | Title | Issue |
|---|---|---|
| Decision needed | Can each doctor see their own revenue figures? | #18 |
| Decision needed | MVP priority: scheduling vs. visit & revenue tracking | #16 ✅ |
| Decision needed | Is patient feedback tracking in scope for release 1? | #17 ✅ |
| Open question | Insurance: discount only, or claims to insurers? | #19 ✅ |
| Open question | How does reception record payments and partial payments today? | #20 |
| Open question | Is the doctor's 20% share calculated before or after discount? | #21 |
| Open question | Verify legal data-protection requirements for patient data | #22 |
| Open question | Number of nurses and list of fields / specialties | #23 |
## 7. Impact on discovery documents

To be applied in #3 (Problem Statement v1.0):

- **Problem Statement:** add partial payments, WhatsApp channel, feedback need, multi-branch constraint; mark double booking as rare / high-impact; set budget & deadline constraints; update scope (insurance, expenses, clinical notes out).
- **Stakeholder Register:** confirm Nurse (SH-06); add privacy rule for revenue visibility.
