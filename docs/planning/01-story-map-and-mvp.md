# Story Map and MVP

| | |
|---|---|
| **Phase** | 4 · Backlog |
| **Version** | 1.0 (Approved) |
| **Author** | Product Owner / Team lead |
| **Related issue** | #12 |
| **Based on** | [Epics and User Stories](../product/backlog/01-epics-and-stories.md) v1.0 · [User Journeys](../product/ux/01-user-journeys.md) v1.1 · MVP decision #16 |

[← Back to Planning](README.md)

---

## 1. MVP

- **MVP = Release 1, scheduling** (#16): every R1 story of E01 – E08, **83 stories, 279 points**.
- **R1 *Should* items are in the MVP** (team lead, 2026-12-08): owner dashboard DSH-01 … 03 (FR-RPT-07), walk-in today first BKG-06 (FR-BKG-07), view log AUD-08 (FR-DPR-05), docs site FND-14.
- **Not in the MVP:** Release 2, E09 Prices and payments and E10 Reports (#16).
- **First cut if time runs short** ([Release Plan §5](03-release-plan.md#5-staying-inside-6-months)): the *Should* items above (16 points), in this order: FND-14, AUD-08, BKG-06, DSH-03, DSH-02, DSH-01.

## 2. Story map

Columns follow the work in the clinic (the journeys); rows are slices. Read across a row to see what a slice lets people do.

| Slice | Platform | Set up the clinic | Book (J-01) | Doctor changes (J-02, J-08) | Run the day (J-03, J-05) | Close the day (J-04) | Oversee (J-07) | Go live |
|---|---|---|---|---|---|---|---|---|
| **Walking skeleton** (I1) | FND-01 … 09, 11 | ACC-01 … 04 | | | | | | |
| **MVP** (I2 – I7) | FND-10, 12, 13, 14 | ACC-05 … 15 · ORG-01, 02, 03, 04, 05, 07, 12 | BKG-01 … 12 | ORG-06, 08 … 11 | ATT-01 … 11 | ATT-12 … 14 | AUD-01 … 08 · DSH-01 … 03 | GOL-01 … 05 |
| *MVP line* | | | | | | | | |
| **Release 2** | | PAY-01, 11, 12, 13 | PAY-02 | PAY-10 | PAY-03 … 07 | PAY-08, 09 · RPT-01 | RPT-02 … 05, 07 · RPT-06 | |

## 3. Sizes

**Story points** compare stories with each other; they are not hours. Scale: 1 · 2 · 3 · 5 · 8. With a planning velocity of 15 a week, an **8** is half a sprint, so it is split at refinement when possible.

| Points | Meaning | Example |
|---|---|---|
| 1 | A small change in one place | ORG-02 edit a branch |
| 2 | One endpoint and one screen, simple rules | ACC-04 language |
| 3 | A screen with a few rules and roles | ACC-09 change a role |
| 5 | Several rules, states or screens; real-time or exports | ACC-01 sign-in with lockout |
| 8 | New mechanism or hard rules; split if possible | BKG-04 free times · BKG-05 booking with the concurrency test |

| Epic | Stories and points | Total |
|---|---|---|
| [E01 Technical foundation](../product/backlog/epics/E01-foundation.md) | FND-01 5 · 02 2 · 03 5 · 04 3 · 05 5 · 06 5 · 07 5 · 08 8 · 09 3 · 10 8 · 11 2 · 12 2 · 13 5 · 14 3 | 61 |
| [E02 Accounts and access](../product/backlog/epics/E02-accounts.md) | ACC-01 5 · 02 3 · 03 3 · 04 2 · 05 3 · 06 5 · 07 2 · 08 3 · 09 3 · 10 3 · 11 3 · 12 2 · 13 3 · 14 3 · 15 3 | 46 |
| [E03 Organization and schedules](../product/backlog/epics/E03-organization.md) | ORG-01 5 · 02 1 · 03 5 · 04 2 · 05 8 · 06 3 · 07 3 · 08 5 · 09 2 · 10 5 · 11 3 · 12 2 | 44 |
| [E04 Patients and booking](../product/backlog/epics/E04-booking.md) | BKG-01 3 · 02 3 · 03 3 · 04 8 · 05 8 · 06 1 · 07 2 · 08 5 · 09 3 · 10 2 · 11 2 · 12 3 | 43 |
| [E05 Attendance and visits](../product/backlog/epics/E05-attendance.md) | ATT-01 5 · 02 2 · 03 3 · 04 3 · 05 2 · 06 1 · 07 2 · 08 1 · 09 2 · 10 2 · 11 3 · 12 5 · 13 3 · 14 2 | 36 |
| [E06 Audit and data protection](../product/backlog/epics/E06-audit.md) | AUD-01 5 · 02 2 · 03 2 · 04 3 · 05 1 · 06 3 · 07 3 · 08 2 | 21 |
| [E07 Owner dashboard](../product/backlog/epics/E07-dashboard.md) | DSH-01 5 · 02 3 · 03 2 | 10 |
| [E08 Go-live](../product/backlog/epics/E08-go-live.md) | GOL-01 2 · 02 1 · 03 2 · 04 8 · 05 5 | 18 |
| **R1 · MVP** | 83 stories | **279** |
| E09 Prices and payments (R2) | 13 stories, rough: **L ≈ 60** | |
| E10 Reports (R2) | 7 stories, rough: **M ≈ 30** | |

**Splitting candidates** (8 points): FND-08 (permission table / branch scope), FND-10 (WebSocket / Redis / web hook), ORG-05 (shifts / cross-branch overlap), BKG-04 (one doctor / by field), BKG-05 (save and conflict / *Copy for WhatsApp* and idempotency), GOL-04 (needs its ADR first).

## Revision history

| Version | Date | Change | Issue | Approved by |
|---|---|---|---|---|
| 1.0 | 2026-12-08 | MVP slice, story map, sizes of R1 stories, rough R2 sizes | #12 | Clinic owner |
