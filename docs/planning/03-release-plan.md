# Release Plan

| | |
|---|---|
| **Phase** | 4 · Backlog |
| **Version** | 1.1 (For review) |
| **Author** | Product Owner / Team lead |
| **Related issue** | #12 |
| **Based on** | [Story Map and MVP](01-story-map-and-mvp.md) v1.0 · [BRD](../product/analysis/04-business-requirements.md) v1.2 §8 – 10 · [Technical Design](../architecture/01-technical-design.md) v1.1 §7.5, §8 · [Wireframes](../product/ux/02-wireframes.md) v1.5 §5 |

[← Back to Planning](README.md)

---

## 1. Team and rhythm

| Item | Value |
|---|---|
| Team | One developer, part-time, **15 – 20 hours a week**, working with an **AI coding assistant**; also team lead and Product Owner |
| Time frame | **6 months for both releases** (BRD C-02): sprint 1 starts **Monday 2026-12-14**, R2 ready by **2027-06-13** |
| Sprint | **1 week**, Monday – Sunday |
| Sprint planning | Monday, 30 min: pick the top **Ready** stories up to the velocity; set the board's *Iteration* field |
| Tasks | At sprint planning, each chosen story is split into **sub-issues per layer** (`[API]`, `[SDK]`, `[Web]`, `[Test]`), labelled `area:*` and assigned. Points stay on the story. The story closes only when all its sub-issues are done and it is demoed |
| During the sprint | One branch and one pull request per story (`feat/<issue>-<short-name>`); merged when done (Definition of Done) |
| Sprint end | Sunday, 30 min: what is done, one thing to improve, refine the next sprint's stories |
| Increment end | Demo to the owner (D-02); feedback → new stories or change requests |
| Re-forecast | After sprints **4, 8, 12 …** with the measured velocity (§5) |

Only the **next sprint** is planned in detail. The increments below are a forecast, not a promise.

## 2. Velocity and forecast

- **Planning velocity: 15 points a week** (range 12 – 18): about **1 hour per point**, with the AI assistant writing the first version of code and tests and the developer reading, correcting and testing it. Replaced by the measured average after sprint 4.
- **R1 · MVP: 279 points. R2: about 90 points** (rough). Together 369 points: **25 sprints at 15**, inside the 26 weeks of C-02 with **one week of buffer**.
- Holidays and sick days are not included; the buffer and the cut list (§5) cover them.

| Velocity | R1 · MVP ready | R2 ready | Inside 6 months? |
|---|---|---|---|
| 18 | 2027-04-04 | 2027-05-09 | ✅ 5 weeks spare |
| **15 (plan)** | **2027-04-25** | **2027-06-06** | ✅ 1 week spare |
| 12 | 2027-05-30 | 2027-07-18 | ❌ 5 weeks late → §5 |

## 3. Increments

Each increment ends with something the owner can try. Each one is a **GitHub milestone**; its due date is the plan (15 points / week).

| Increment | Goal — what the owner can try | Stories | Points | Ends (plan) |
|---|---|---|---|---|
| **I1 Walking skeleton** | Sign in, choose a branch, see the home screen for the role, in Arabic and English, on test production; CI and monitoring in place | FND-01 … 09, FND-11, ACC-01 … 04 | 56 | S4 · 2027-01-10 |
| **I2 Accounts and branches** | The Owner creates branches; Receptionist Admins add staff; profiles, password reset, real-time | FND-10, FND-12, ACC-05 … 15, ORG-01, 02, 04 | 51 | S8 · 2027-02-07 |
| **I3 Schedules and booking** | Weekly schedules, late / absent / leave; find or add patients; book, cancel, without double booking | ORG-05 … 09, BKG-01 … 08, BKG-11 | 56 | S11 · 2027-02-28 |
| **I4 Changes and the call list** | Reschedule and move; the call list; live updates; deactivate a branch | BKG-09, 10, 12, ORG-03, ORG-10 … 12 | 23 | S13 · 2027-03-14 |
| **I5 The clinic day** | Today board, check-in, consent form, doctor's day, *Ready*, sound, No-show, move earlier, end of day, day close | ATT-01 … 14 | 36 | S15 · 2027-03-28 |
| **I6 Oversight** | Audit trail and exports, patient data requests, monthly anonymization, owner dashboard | FND-13, AUD-01 … 08, DSH-01 … 03 | 36 | S18 · 2027-04-18 |
| **I7 Go-live R1** | Seed, paper appointments entered, fallback list, production hosting, load test, docs site | GOL-01 … 05, FND-14 | 21 | S19 · **2027-04-25** |
| **R2 Payments and reports** | E09, E10 — detailed at the start of R2 (S20) | PAY-01 … 13, RPT-01 … 07 | ≈ 90 | S25 · **2027-06-06** |

Every story's dependencies are in the same or an earlier increment (checked against the story files).

## 4. First two sprints (M4 exit criterion)

| Sprint | Dates | Stories | Points |
|---|---|---|---|
| S1 | 2026-12-14 – 12-20 | FND-01 monorepo and Biome (#54) · FND-02 Docker Compose and health check (#55) · FND-03 database and migrations (#56) | 12 |
| S2 | 2026-12-21 – 12-27 | FND-04 pre-push and CI (#57) · FND-05 API contract (#58) · FND-06 test production on Vercel (#59) | 13 |

Both are a little under 15: the first sprints include learning the stack and setting up the AI workflow. All six stories are Ready: testable criteria, dependencies inside S1 – S2, no screens.

## 5. Staying inside 6 months

The plan fits only if the velocity is about **15**. It is checked after sprint 4 (**2027-01-10**, end of I1) and every 4 sprints after.

| Measured velocity | Action |
|---|---|
| **≥ 15** | Keep the plan |
| **13 – 14** | Use the buffer and cut, in this order, until the forecast fits: FND-14 docs site (3), AUD-08 (2), BKG-06 (1), DSH-03 (2), DSH-02 (3), DSH-01 (5) → 16 points; then R2 *Could* PAY-10 apology discount |
| **< 13** | Raise it with the owner: more hours per week, a smaller R2 (Musts only), or a change request to C-02 |

## 6. Go-live and other activities

| Activity | When | Who | Source |
|---|---|---|---|
| Clinic name and logo (colours: green) | **Before I1 ends** — 2027-01-10 (FND-07 uses them) | Owner | Wireframes §5 point 1 |
| Consent form text | Before I5 — 2027-03-14 (ATT-03 prints it) | Owner, legal adviser | Wireframes §5 point 2 |
| Production-hosting ADR | During I5, before GOL-04 | Team lead | Technical Design §7.5, R-01, R-02 |
| Users try each increment | At each increment demo | Receptionists, doctors | BRD D-02 |
| Set-up: branch, staff, schedules (GOL-01) | I7, the 2 weeks before R1 go-live | Owner, Receptionist Admin | FR-MIG-01 |
| Future paper appointments entered (GOL-02) | The last week before R1 go-live | Receptionists | FR-MIG-01, BRQ-25, A-03 |
| Staff training, about 1 day | The week before each go-live | Team lead | A-05, NFR-USE-01 |
| **R1 go-live**: cut-over day announced by the owner; paper list printed each morning | ≈ 2027-04-26 | Owner | BRD R-05, NFR-AVL-02 |
| Doctors confirm the *Ready* switch | First weeks after R1 go-live | Doctors | Wireframes §5 point 6 |
| Price list entered (PAY-13) | Before R2 go-live | Accountant | FR-MIG-02, D-03 |
| **R2 go-live** | ≈ 2027-06-07 | Owner | BRD C-02 |
| Data-protection approvals (D-01) | Not a concern for now | Owner | BRD C-06 |

## 7. How the work is tracked on GitHub

| Feature | Used for |
|---|---|
| **Milestones** | The increments I1 … I7 and R2, with the due dates of §3; M0 … M4 stay for the documentation phases |
| **Project board** "Clinic System" | The product backlog in order. Fields: *Status* (Backlog, Todo = Ready, In progress, In Review, Done), *Estimate* (points), *Iteration* (1-week sprints S1, S2 … from 2026-12-14) |
| **Epic issues** | One per epic, with its stories as **sub-issues** |
| **Story issues** | One per R1 story, from the story files, with its size and increment; R2 stories are opened at the start of R2 |
| **Blocked by** | Each story's *Depends on* is linked as GitHub "blocked by" |
| **Task sub-issues** | `[API]`, `[SDK]`, `[Web]`, `[Test]` under a story, created at sprint planning (§1) |
| **Iteration** | Set only at sprint planning, for the coming week |

Story issues: #54 – #94 (FND, ACC, ORG) and #97 – #138 (BKG, ATT, AUD, DSH, GOL). Epic issues: #139 – #148. Each epic file's *Stories* table links them.

## Revision history

| Version | Date | Change | Issue | Approved by |
|---|---|---|---|---|
| 1.0 | 2026-12-08 | Team and rhythm, velocity and forecast inside 6 months with an AI assistant, increments, first two sprints, re-forecast and cut rules, go-live activities, tracking on GitHub | #12 | Clinic owner |
| 1.1 | 2026-12-08 | §7: tracking set up on the existing board "Clinic System" (points in *Estimate*, *Todo* = Ready), blocked-by links, issue numbers | — | — |
