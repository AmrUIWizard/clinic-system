# Interview Notes — Index & Summary

| | |
|---|---|
| **Phase** | 0 · Discovery |
| **Related issue** | [#1 Conduct stakeholder interviews](https://github.com/AmrUIWizard/clinic-system/issues/1) |
| **Last updated** | 2026-12-05 |

[← Back to Elicitation Plan](../03-elicitation-plan.md)

---

## 1. Sessions

| Session | Stakeholder | Date | Notes |
|---|---|---|---|
| E-01 + E-09 | Clinic Owner | 2026-12-04 | [clinic-owner](2026-12-04-clinic-owner.md) |
| E-03 + E-09 | Receptionists | 2026-12-04 | [receptionists](2026-12-04-receptionists.md) |
| E-04 + E-09 | Doctors | 2026-12-04 | [doctors](2026-12-04-doctors.md) |
| E-05 + E-09 | Accountant | 2026-12-04 | [accountant](2026-12-04-accountant.md) |
| Follow-up | Receptionists — payments | 2026-12-04 | [#20 answer](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7423954525) |
| Follow-up | Owner, Accountant — M1 open items | 2026-12-05 | [#18](https://github.com/AmrUIWizard/clinic-system/issues/18#issuecomment-7426594437), [#21](https://github.com/AmrUIWizard/clinic-system/issues/21#issuecomment-7426600450), [#22](https://github.com/AmrUIWizard/clinic-system/issues/22#issuecomment-7426606809), [#23](https://github.com/AmrUIWizard/clinic-system/issues/23#issuecomment-7426609816), [#23 confirmation](https://github.com/AmrUIWizard/clinic-system/issues/23#issuecomment-7427487784) |

## 2. Open questions from the Problem Statement

| ID | Question | Status | Answer |
|---|---|---|---|
| Q-01 | Doctors, receptionists, branches | ✅ | 3 doctors today (rooms for up to 5), 2 receptionists, 4 nurses, 1 branch; +2–3 branches in 2 years — [#23](https://github.com/AmrUIWizard/clinic-system/issues/23#issuecomment-7427487784) |
| Q-02 | Slot length rules | ✅ | New & procedure 30 min, follow-up 15 min; doctor can request longer for procedures |
| Q-03 | Walk-ins & emergencies | ✅ | Walk-ins fill free slots or book later; no emergencies |
| Q-04 | Doctor absence / lateness | ✅ | Doctor or nurse informs reception; reception reschedules, swaps doctor (with consent) or offers discounted reschedule |
| Q-05 | Financial reporting needs | ✅ | Daily revenue per clinic & doctor, payment method, outstanding balances |
| Q-06 | Pricing | ✅ | Price list per field × visit type + procedures; reception gives 30–50% discounts with written reason |
| Q-07 | Existing software | ✅ | None — paper only |
| Q-08 | Legal data requirements | ✅ | Must comply with Egypt's PDPL, Law No. 151 of 2020 — [#22](https://github.com/AmrUIWizard/clinic-system/issues/22#issuecomment-7426606809) |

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

Formalized in the [Business Rules Catalog](../../analysis/03-business-rules-catalog.md) (see its traceability table).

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
| CBR-12 | The check-in visit fee is always paid in full before the visit | Receptionists ([#20](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7424086636)) |
| CBR-13 | Extra charges are decided by the doctor after the visit, from the price list | Receptionists ([#20](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7423954525)) |
| CBR-14 | Only extra charges can be split, with at least 50% paid immediately | Receptionists ([#20](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7424086636)) |
| CBR-15 | The remaining amount is due on the patient's next visit date | Receptionists ([#20](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7424086636)) |

## 5. Conflicts & ambiguities

| Topic | Conflict | Decision owner | Status |
|---|---|---|---|
| Doctor's own revenue | Doctor wants own earnings, but says only owner & accountant see numbers | Owner | ✅ [Each doctor sees own figures](https://github.com/AmrUIWizard/clinic-system/issues/18#issuecomment-7426594437) |
| MVP priority | Original pain = double booking; owner's success = visit & revenue tracking | Owner | ✅ [Scheduling first](https://github.com/AmrUIWizard/clinic-system/issues/16#issuecomment-7421011878) |
| Feedback tracking | New need, not in scope | Owner | ✅ [Future release](https://github.com/AmrUIWizard/clinic-system/issues/17#issuecomment-7421012539) |
| Insurance | Discount only, or claims too? | Owner + Accountant | ✅ [Manual recording](https://github.com/AmrUIWizard/clinic-system/issues/19#issuecomment-7421013251) |
| Payment recording | Accountant says reception collects; receptionists didn't mention it | Receptionists | ✅ [Answered](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7423954525) |
| Number of doctors | Q-01 says 5 doctors; #23 says 3 doctors | Owner | ✅ [3 active, capacity 5](https://github.com/AmrUIWizard/clinic-system/issues/23#issuecomment-7427487784) |

## 6. Open items

Tracked as GitHub issues. ✅ links go to the answer comment.

| Type | Title | Issue | Status |
|---|---|---|---|
| Decision needed | Can each doctor see their own revenue figures? | [#18](https://github.com/AmrUIWizard/clinic-system/issues/18) | ✅ [Yes — own figures only](https://github.com/AmrUIWizard/clinic-system/issues/18#issuecomment-7426594437) |
| Decision needed | MVP priority: scheduling vs. visit & revenue tracking | [#16](https://github.com/AmrUIWizard/clinic-system/issues/16) | ✅ [Scheduling first](https://github.com/AmrUIWizard/clinic-system/issues/16#issuecomment-7421011878) |
| Decision needed | Is patient feedback tracking in scope for release 1? | [#17](https://github.com/AmrUIWizard/clinic-system/issues/17) | ✅ [Future release](https://github.com/AmrUIWizard/clinic-system/issues/17#issuecomment-7421012539) |
| Open question | Insurance: discount only, or claims to insurers? | [#19](https://github.com/AmrUIWizard/clinic-system/issues/19) | ✅ [Manual recording](https://github.com/AmrUIWizard/clinic-system/issues/19#issuecomment-7421013251) |
| Open question | How does reception record payments and partial payments today? | [#20](https://github.com/AmrUIWizard/clinic-system/issues/20) | ✅ [Answered](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7423954525) |
| Open question | Is the doctor's 20% share calculated before or after discount? | [#21](https://github.com/AmrUIWizard/clinic-system/issues/21) | ✅ [After discount](https://github.com/AmrUIWizard/clinic-system/issues/21#issuecomment-7426600450) |
| Open question | Verify legal data-protection requirements for patient data | [#22](https://github.com/AmrUIWizard/clinic-system/issues/22) | ✅ [PDPL — Law 151/2020](https://github.com/AmrUIWizard/clinic-system/issues/22#issuecomment-7426606809) |
| Open question | Number of nurses and list of fields / specialties | [#23](https://github.com/AmrUIWizard/clinic-system/issues/23) | ✅ [3 fields, 3 doctors (capacity 5), 4 nurses](https://github.com/AmrUIWizard/clinic-system/issues/23#issuecomment-7427487784) |

## 7. Impact on discovery documents

✅ Applied in [#3](https://github.com/AmrUIWizard/clinic-system/issues/3) — Problem Statement v1.0 and Stakeholder Register v1.0:

- **Problem Statement:** partial payments, WhatsApp channel, feedback need, multi-branch constraint; double booking marked rare / high-impact; budget & deadline constraints; updated scope.
- **Stakeholder Register:** Nurse (SH-06) confirmed; privacy rule for revenue visibility.

✅ Doctor count corrected through change request [#29](https://github.com/AmrUIWizard/clinic-system/issues/29) — Problem Statement v1.1 and Stakeholder Register v1.1.