# Usability Check

| | |
|---|---|
| **Phase** | 2 · UX |
| **Version** | 0.2 (Template — not run yet) |
| **Author** | Business Analyst / Designer |
| **Related issue** | #8 |
| **Tested on** | [Clickable wireframes](https://amruiwizard.github.io/clinic-system/docs/product/ux/prototype/) — version: commit `_______` |
| **Plan** | [User Journeys §5](01-user-journeys.md#5-usability-check-plan) |

[← Back to UX](README.md) · [Wireframes](02-wireframes.md)

---

## 1. Goal and exit criterion

Check that the receptionists can do the key front-desk tasks on the clickable wireframes **without help**, before the screens are built.

**M2 exit criterion:** every task T1 … T5 is completed without help by both receptionists, and T1 takes 60 s or less (NFR-USE-02). Any *critical* finding must be fixed in the wireframes before M2 closes.

## 2. Setup

| Item | Value |
|---|---|
| Date and place | ____ · clinic reception desk |
| Participants | P1 — receptionist (role: Receptionist) · P2 — Receptionist Admin |
| Moderator / note taker | ____ / ____ |
| Device | Reception computer, browser full screen |
| Language | Arabic first; English if the participant asks |
| Before each task | Press **Reset sample data**, open the task from the start page |

**Rules for the moderator:** read the task aloud, then stay silent. Ask the participant to think aloud. Do not point at the screen. If the participant is stuck for 60 s, help once and mark the task **with help**.

## 3. Tasks

| Task | Journey | Screens | Success when |
|---|---|---|---|
| T1 Book a returning patient for orthopedics tomorrow | J-01 | W-02, W-04 | Booked in ≤ 60 s without help; time copied for WhatsApp |
| T2 Book a new walk-in for Internal Medicine today | J-01 | W-04, W-06 | New patient saved with consent ticked; booked today |
| T3 Dr. Mona is 1 hour late — handle her 4 patients | J-02 | W-02, W-07, reschedule dialog | All 4 resolved; the patient already waiting handled first |
| T4 Check in Laila Fathy (first visit) and take the visit fee | J-03 | W-05, W-06, W-13 | Consent form marked signed; amount correct; receipt shown |
| T5 Close the day (1 forgotten visit, 2 no-shows) | J-04 | W-08 | Day closed by the Receptionist Admin |

## 4. Results per task

Completed: **Yes** · **With help** · **No**. Time in seconds. Errors = wrong clicks the participant had to undo.

| Task | P1 completed | P1 time | P1 errors | P2 completed | P2 time | P2 errors | Notes |
|---|---|---|---|---|---|---|---|
| T1 | | | | | | | |
| T2 | | | | | | | |
| T3 | | | | | | | |
| T4 | | | | | | | |
| T5 | | | | | | | |

**Summary:** __ of 10 task attempts completed without help · T1 average time __ s (target ≤ 60 s).

## 5. Findings

One row per problem seen. Severity: **Critical** = could not finish the task or a wrong result (e.g. wrong amount, double booking) · **Major** = finished but slow, confused or needed help · **Minor** = small hesitation or wording.

| ID | What happened | Task | Screen | Severity | What the participant said | Proposed change | Decision |
|---|---|---|---|---|---|---|---|
| F-01 | | | W-__ | | | | Change / Keep / Later |

## 6. Questions to ask after the tasks

From [Wireframes §5](02-wireframes.md#5-open-points-for-the-prototype):

| # | Question | Answer P1 | Answer P2 |
|---|---|---|---|
| Q1 | When a doctor becomes free, do you want a sound or pop-up, or is the status colour enough? | | |
| Q2 | Is "Copy for WhatsApp" useful, or do you type the time yourself? | | |
| Q3 | Was anything on the Today screen missing or not needed? | | |
| Q4 | Arabic wording: was any label unclear? | | |

## 7. Changes to the wireframes

Every *Change* decision from §5 becomes a change in the clickable wireframes and a new version of [Wireframes](02-wireframes.md).

| Finding | Change made | Screen | Wireframes version |
|---|---|---|---|
| | | | |

## 8. Result

| | |
|---|---|
| Exit criterion met? | Yes / No |
| Critical findings open | __ |
| Decision | Close M2 and baseline the UX documents v1.0 / Fix and test again |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-05 | Template: setup, tasks T1 … T5, result and findings tables | #8 | — |
| 0.2 | 2026-12-05 | Task screens updated for wireframes v0.3 (patient chosen inside Book; reschedule dialog) | #8 | — |
