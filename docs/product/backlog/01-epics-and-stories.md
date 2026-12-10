# Epics and User Stories

| | |
|---|---|
| **Phase** | 4 · Backlog |
| **Version** | 1.3 (Approved) |
| **Author** | Business Analyst / Product Owner |
| **Related issue** | #11 |
| **Based on** | [SRS](../analysis/05-software-requirements.md) v1.5 · [Business Rules](../analysis/03-business-rules-catalog.md) v1.6 · [Wireframes](../ux/02-wireframes.md) v1.5 · [User Journeys](../ux/01-user-journeys.md) v1.1 · [Usability Check](../ux/03-usability-check.md) v1.0 · [Technical Design](../../architecture/01-technical-design.md) v1.0 · [ADRs](../../adr/README.md) 01 – 13 |

[← Back to README](../../../README.md)

---

## 1. How to read this

- **Epics** follow the SRS areas. Each epic has its own file under [`epics/`](epics/): a **Stories** table at the top linking to each story, the stories, and the epic's decisions and open questions.
- **Story ID:** `<CODE>-NN`, e.g. `ACC-03`. The code is the epic's (table in §2). IDs are never reused.
- **Story:** *As a / I want / so that*, then **Traces to** (UC, FR, BR, NFR, W-xx, Technical Design §, ADR) and **Depends on**.
- **R1 stories** are written in full; **R2 stories** (E09, E10) are one line each, detailed at the start of R2.
- **Acceptance criteria** are Given / When / Then rows. Each story covers:
  - the main flow;
  - the use case's alternate (A) and exception (E) flows it owns;
  - at least one **must-not** case (wrong role, wrong branch, rule broken).
- **Vertical slices:** a story includes API, screen, translations (AR / EN) and tests. Only E01 has "As a developer" stories.
- **Not repeated in every story:** what the Definition of Done (#12) covers, see §3 — permission tests per role, audit entry per write, Arabic and English, phone / computer layout.
- **Source of truth:** these files. When approved, each R1 story is opened as a **User story** issue (`story` label) and its number is added to the epic's Stories table.
- **Stories table:** kept in step with the story headings, each with an *↑ Stories* link back; story headings use only letters, digits and spaces, so links work on GitHub and on the docs site (FND-14).

## 2. Epics

| Epic | Code | Scope | Release | Stories | Decisions / notes |
|---|---|---|---|---|---|
| [E01 Technical foundation](epics/E01-foundation.md) | FND | Monorepo, environments, CI, API contract, permissions, branch scope, audit, real-time, email, exports, monitoring, docs site | R1 (first) | 14 | FND-14 needs ADR 14 (#51) |
| [E02 Accounts and access](epics/E02-accounts.md) | ACC | Sign-in, sessions, branch choice, accounts per branch, Receptionist Admin rules, profiles | R1 | 15 | D1 – D4 |
| [E03 Organization and schedules](epics/E03-organization.md) | ORG | Branches (Owner), fields and visit types, weekly shifts, unavailability, call list | R1 | 12 | D5, D6 |
| [E04 Patients and booking](epics/E04-booking.md) | BKG | Patient search, new patient and consent, profile, free times, book, walk-in, reschedule, move, cancel, live updates | R1 | 12 | |
| [E05 Attendance and visits](epics/E05-attendance.md) | ATT | Today board, check-in, consent form, doctor's day, completion, *Ready*, sound, provisional No-show, move earlier, end-of-day review, day close | R1 | 14 | |
| [E06 Audit and data protection](epics/E06-audit.md) | AUD | Audit trail and export, activity tab, patient data requests, monthly anonymization, view log | R1 | 8 | |
| [E07 Owner dashboard](epics/E07-dashboard.md) | DSH | R1 scheduling figures, period and view, details (computer only) | R1 (Should) | 3 | |
| [E08 Go-live](epics/E08-go-live.md) | GOL | Seed, future paper appointments, paper fallback list, production hosting, load test | R1 (last) | 5 | GOL-04 needs a production-hosting ADR |
| [E09 Prices and payments](epics/E09-payments.md) | PAY | Price list, fees, extras, split, balances, refunds, receipts on A4, daily cash, shares, insurers | R2 (rough) | 13 | |
| [E10 Reports](epics/E10-reports.md) | RPT | Daily, visits, revenue per doctor, balances, insured visits, my earnings, dashboard money | R2 (rough) | 7 | |
| **Total** | | | | **103** (83 R1 · 20 R2) | |

**Walking skeleton** (first increment, I1): sign in, choose a branch, see the empty home screen for the role, in Arabic and English, deployed from `main` with CI green.

**Order, sizes and increments:** [Story Map and MVP](../../planning/01-story-map-and-mvp.md) and [Release Plan](../../planning/03-release-plan.md).

## 3. Where the NFRs go

| NFR | Placed in |
|---|---|
| NFR-SEC-01 HTTPS · NFR-SEC-06 permissions on the server · NFR-USE-03 Arabic and English · NFR-USE-04 devices · NFR-LOC-01 formats · NFR-CMP-01 browsers | **Definition of Done** (#12) for every story; the checks are built in FND-06, FND-08, FND-07 |
| NFR-SEC-02 passwords · NFR-SEC-03 lockout | ACC-01, ACC-05, ACC-07, ACC-14 |
| NFR-SEC-04 idle sessions | ACC-02 |
| NFR-AUD-01 audit can't change | FND-09 |
| NFR-CON-01 no double booking | BKG-05 |
| NFR-CON-02 changes visible ≤ 5 s | FND-10, BKG-12 (and the 5 s rows in ORG-10, ATT-01, ATT-04, ATT-05) |
| NFR-PRF-01 search ≤ 1 s | BKG-01, BKG-04, ORG-11 |
| NFR-PRF-02 saves ≤ 2 s · NFR-USE-02 returning patient ≤ 60 s | BKG-05 |
| NFR-PRF-04 dashboard ≤ 3 s | DSH-01, GOL-05 |
| NFR-SCL-01 growth | GOL-05 |
| NFR-AVL-02 paper fallback list | GOL-03 |
| NFR-PRV-04 retention | AUD-07 |
| NFR-AVL-01 · NFR-REC-01, 02 · NFR-PRV-01, 02, 03 | GOL-04 (needs the production-hosting ADR; not met in test production, Technical Design §7.5) |
| NFR-USE-01 trained in ≤ 1 day | Training in the release plan (#12) |
| NFR-SEC-05 · NFR-PRF-03 · NFR-PRN-01 · NFR-ACC-01 | E09, E10 (R2) |

## 4. Traceability

Built from each story's **Traces to** line. Every FR has at least one story; the R1 *Should* FRs are placed: FR-BKG-07 → BKG-06, FR-DPR-05 → AUD-08, FR-RPT-07 → E07.

<details>
<summary><b>Release 1</b> — 45 FRs</summary>

| FR | Release | Priority | Stories |
|---|---|---|---|
| FR-ATT-01 | R1 | Must | BKG-08 |
| FR-ATT-02 | R1 | Must | ATT-02 |
| FR-ATT-03 | R1 | Must | ATT-04 |
| FR-ATT-04 | R1 | Must | ATT-01, ATT-05, ATT-06, ATT-07, ATT-08 |
| FR-ATT-05 | R1 | Must | ATT-12 |
| FR-ATT-06 | R1 | Must | ATT-13, ATT-14 |
| FR-ATT-07 | R1 | Must | ATT-12 |
| FR-ATT-08 | R1 | Must | ATT-09, ATT-10, ATT-11 |
| FR-AUD-01 | R1 | Must | FND-09 |
| FR-AUD-02 | R1 | Must | FND-13, AUD-01, AUD-02, AUD-03 |
| FR-BKG-01 | R1 | Must | BKG-02, BKG-03 |
| FR-BKG-02 | R1 | Must | BKG-01 |
| FR-BKG-03 | R1 | Must | BKG-04, ATT-01 |
| FR-BKG-04 | R1 | Must | BKG-05 |
| FR-BKG-05 | R1 | Must | FND-10, BKG-12 |
| FR-BKG-06 | R1 | Must | BKG-07 |
| FR-BKG-07 | R1 | Should | BKG-06 |
| FR-BKG-08 | R1 | Must | BKG-03, BKG-09, BKG-11 |
| FR-BKG-09 | R1 | Must | BKG-10 |
| FR-DPR-01 | R1 | Must | BKG-02, BKG-03, ATT-03 |
| FR-DPR-02 | R1 | Must | FND-05, BKG-03 |
| FR-DPR-03 | R1 | Must | FND-13, AUD-04, AUD-05, AUD-06 |
| FR-DPR-04 | R1 | Must | AUD-07 |
| FR-DPR-05 | R1 | Should | FND-13, AUD-08, GOL-03 |
| FR-MIG-01 | R1 | Must | GOL-01, GOL-02 |
| FR-RPT-07 | R1 | Should | DSH-01, DSH-02 |
| FR-SCH-01 | R1 | Must | ORG-04, ORG-05 |
| FR-SCH-02 | R1 | Must | ORG-05 |
| FR-SCH-03 | R1 | Must | ORG-05, ORG-07 |
| FR-SCH-04 | R1 | Must | ORG-08, ORG-09 |
| FR-SCH-05 | R1 | Must | ORG-06, ORG-08, ORG-09, ORG-10, ORG-12 |
| FR-SCH-06 | R1 | Must | ORG-11 |
| FR-SCH-07 | R1 | Must | ORG-04 |
| FR-SCH-08 | R1 | Must | ORG-01, ORG-02, ORG-03 |
| FR-SCH-09 | R1 | Must | ORG-05 |
| FR-USR-01 | R1 | Must | ACC-01 |
| FR-USR-02 | R1 | Must | FND-08 |
| FR-USR-03 | R1 | Must | ACC-06, ACC-08, ACC-09, ACC-12 |
| FR-USR-04 | R1 | Must | ACC-04, ACC-14 |
| FR-USR-06 | R1 | Must | ACC-03 |
| FR-USR-07 | R1 | Must | ACC-10 |
| FR-USR-08 | R1 | Must | ACC-14, ACC-15 |
| FR-USR-09 | R1 | Must | ACC-11, ORG-01 |
| FR-USR-10 | R1 | Must | ACC-09, ACC-10, ACC-15 |
| FR-USR-11 | R1 | Must | ACC-13 |

</details>

<details>
<summary><b>Release 2</b> — 24 FRs</summary>

| FR | Release | Priority | Stories |
|---|---|---|---|
| FR-BKG-10 | R2 | Must | PAY-05 |
| FR-MIG-02 | R2 | Must | PAY-13 |
| FR-PAY-01 | R2 | Must | PAY-01 |
| FR-PAY-02 | R2 | Must | PAY-02 |
| FR-PAY-03 | R2 | Must | PAY-03 |
| FR-PAY-04 | R2 | Must | PAY-03 |
| FR-PAY-05 | R2 | Must | PAY-03 |
| FR-PAY-06 | R2 | Must | PAY-04 |
| FR-PAY-07 | R2 | Must | PAY-05 |
| FR-PAY-08 | R2 | Must | PAY-09 |
| FR-PAY-09 | R2 | Must | PAY-03 |
| FR-PAY-10 | R2 | Must | PAY-06 |
| FR-PAY-11 | R2 | Could | PAY-10 |
| FR-PAY-12 | R2 | Must | PAY-07 |
| FR-PAY-13 | R2 | Must | PAY-11 |
| FR-PAY-14 | R2 | Must | PAY-12 |
| FR-RPT-01 | R2 | Must | RPT-01 |
| FR-RPT-02 | R2 | Must | RPT-02 |
| FR-RPT-03 | R2 | Must | RPT-03 |
| FR-RPT-04 | R2 | Must | RPT-04 |
| FR-RPT-05 | R2 | Must | RPT-05 |
| FR-RPT-06 | R2 | Should | RPT-06 |
| FR-RPT-08 | R2 | Should | RPT-07 |
| FR-USR-05 | R2 | Should | RPT-06 |

</details>

## 5. Changes to baselined documents

Decisions made while writing the stories (E02 D1 – D4, E03 D5, D6), a consent-channel mismatch in the Technical Design and the new docs site (FND-14) are carried into the SRS, the Business Rules, the Technical Design, ADR 03 and a new ADR 14 by change request **#51**. The stories already match the change.

## Revision history

| Version | Date | Change | Issue | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-08 | Draft: structure, epic list, E01 and E02 stories, NFR placement, open questions | #11 | — |
| 0.2 | 2026-12-08 | Story tables moved into each epic file with links; D1 – D4 decided (E02); FND-14 docs site; E03 stories | #11 | — |
| 1.0 | 2026-12-08 | E04 – E10 written; D5, D6 decided; full traceability; changes to baselined documents raised as #51 | #11 | Clinic owner |
| 1.1 | 2026-12-08 | Walking skeleton is the first increment (I1), not the first sprint; order and sizes moved to the planning documents | #12, #96 | Clinic owner |
| 1.2 | 2026-12-10 | E01: FND-02 and FND-04 use PostgreSQL 18 instead of 17 | #165 | Clinic owner |
| 1.3 | 2026-12-11 | E01: FND-05 AC 4 uses module-prefixed error codes (`booking_slot_taken`, ADR 15) | #174 | Clinic owner |
