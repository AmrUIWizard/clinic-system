# Usability Check

| | |
|---|---|
| **Phase** | 2 · UX |
| **Version** | 1.0 (Baselined) |
| **Author** | Business Analyst / Designer |
| **Related issue** | #8 |
| **Tested on** | [Clickable wireframes](https://amruiwizard.github.io/clinic-system/docs/product/ux/prototype/) — run 1 on wireframes v0.3 (commit `bf38203`), re-test of T3 and T5 on wireframes v1.0 |
| **Plan** | [User Journeys §5](01-user-journeys.md#5-usability-check-plan) |

[← Back to UX](README.md) · [Wireframes](02-wireframes.md)

---

## 1. Goal and exit criterion

Check that the receptionists can do the key front-desk tasks on the clickable wireframes **without help**, before the screens are built.

**M2 exit criterion:** every task T1 … T5 is completed without help by both receptionists. Any *critical* finding must be fixed in the wireframes before M2 closes.

## 2. Setup

| Item | Value |
|---|---|
| Date and place | 2026-12-05 · clinic reception desk |
| Participants | P1 — receptionist (role: Receptionist) · P2 — Receptionist Admin |
| Moderator / note taker | Business Analyst / Designer |
| Device | Reception computer, browser full screen |
| Language | Arabic first; English if the participant asks |
| Before each task | Press **Reset sample data**, open the task from the start page |

**Rules for the moderator:** read the task aloud, then stay silent. Ask the participant to think aloud. Do not point at the screen. If the participant is stuck for 60 s, help once and mark the task **with help**.

## 3. Tasks

| Task | Journey | Screens | Success when |
|---|---|---|---|
| T1 Book a returning patient for orthopedics tomorrow | J-01 | W-02, W-04 | Booked without help; time copied for WhatsApp |
| T2 Book a new walk-in for Internal Medicine today | J-01 | W-04, W-06 | New patient saved with consent ticked; booked today |
| T3 Dr. Mona is 1 hour late — handle her 4 patients | J-02 | W-02, W-07, reschedule dialog | All 4 resolved; the patient already waiting handled first |
| T4 Check in Laila Fathy (first visit) and take the visit fee | J-03 | W-05, W-06, W-13 | Consent form marked signed; amount correct; receipt shown |
| T5 Close the day (1 forgotten visit, 2 no-shows) | J-04 | W-08 | Day closed by the Receptionist Admin |

## 4. Results per task

Completed: **Yes** · **With help** · **No**. Run 1 is on wireframes v0.3; the re-test is after the change in §7.

| Task | P1 run 1 | P2 run 1 | Re-test (P1 · P2) | Notes |
|---|---|---|---|---|
| T1 | Yes | Yes | — | Easy |
| T2 | Yes | Yes | — | Easy |
| T3 | With help | With help | Yes · Yes | Needed help in run 1 (F-01); done without help after the instruction box was added |
| T4 | Yes | Yes | — | Easy |
| T5 | With help | With help | Yes · Yes | Needed help in run 1 (F-02); done without help after the instruction box was added |

**Summary:** run 1 — 6 of 10 attempts without help, every task ended with the correct result. Re-test — T3 and T5 done without help by both. **All tasks T1 … T5 are now completed without help.**

## 5. Findings

One row per problem seen. Severity: **Critical** = could not finish the task or a wrong result (e.g. wrong amount, double booking) · **Major** = finished but slow, confused or needed help · **Minor** = small hesitation or wording.

| ID | What happened | Task | Screen | Severity | What the participant said | Proposed change | Decision |
|---|---|---|---|---|---|---|---|
| F-01 | Did not know the order of work on the call list (who first, quick move or reschedule, what to do when the patient does not answer) and needed help | T3 | W-07 | Major | "What do I do first?" | Add a short "How to work through the call list" box with numbered steps above the list | Change — done |
| F-02 | Did not know what had to be done before the day could be closed, and in which tab | T5 | W-08 | Major | "Why can't I close the day?" | Add a short "How to close the day" box with numbered steps above the tabs | Change — done |

## 6. Questions to ask after the tasks

From [Wireframes §5](02-wireframes.md#5-open-points-for-the-prototype):

| # | Question | Answer |
|---|---|---|
| Q1 | When a doctor becomes free, do you want a sound or pop-up, or is the status colour enough? | A sound is a great option. |
| Q2 | Is "Copy for WhatsApp" useful, or do you type the time yourself? | It is useful. |
| Q3 | Was anything on the Today screen missing or not needed? | Yes, something was missing; the designer added it during the session, so now everything is fine. |
| Q4 | Arabic wording: was any label unclear? | No — the Arabic is perfect. |

## 7. Changes to the wireframes

Every *Change* decision from §5 becomes a change in the clickable wireframes and a new version of [Wireframes](02-wireframes.md).

| Finding | Change made | Screen | Wireframes version |
|---|---|---|---|
| F-01 | "How to work through the call list" info box with 5 numbered steps (already-here first, quick move, reschedule window, not reached, done when all resolved); can be hidden and shown again | W-07 | 1.0 |
| F-02 | "How to close the day" info box with 5 numbered steps (one per tab, then close by the Receptionist Admin); can be hidden and shown again | W-08 | 1.0 |
| Q1 | Sound when a doctor becomes free — recorded as a decision for the build (the wireframes cannot play sound) | W-02 | 1.0 |

## 8. Result

| | |
|---|---|
| Exit criterion met? | **Yes** — every task T1 … T5 completed without help by both receptionists (T3 and T5 after the change in §7) |
| Critical findings open | 0 (Major F-01 and F-02 fixed) |
| Decision | Close M2 and baseline the UX documents v1.0 |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-05 | Template: setup, tasks T1 … T5, result and findings tables | #8 | — |
| 0.2 | 2026-12-05 | Task screens updated for wireframes v0.3 (patient chosen inside Book; reschedule dialog) | #8 | — |
| 0.3 | 2026-12-05 | Run 1 results: T1, T2, T4 easy; T3 and T5 needed help (F-01, F-02); all tasks ended correctly | #8 | — |
| 1.0 | 2026-12-05 | Baselined: F-01 and F-02 fixed with instruction boxes, T3 and T5 re-tested without help, answers Q1 … Q4 recorded, exit criterion met | #8 | Clinic owner |
