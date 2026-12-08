# E08 Go-live

| | |
|---|---|
| **Code** | GOL |
| **Release** | R1 — last stories before go-live |
| **Goal** | The clinic switches from paper on a set day with its data in place, a paper fallback each morning, and production hosting that meets the availability and recovery targets. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) FR-MIG-01, NFR-AVL, NFR-REC, NFR-PRV, NFR-SCL · [Wireframes](../../ux/02-wireframes.md) W-20 · [Technical Design](../../../architecture/01-technical-design.md) §7.5, §7.6, §8, §10.1 · [ADR 06](../../../adr/06-hosting-and-database.md) |

[← E07 Owner dashboard](E07-dashboard.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E09 Prices and payments →](E09-payments.md)

**Not stories here** (planned in #12): staff training (NFR-USE-01), users testing the release, the cut-over day, clinic name and logo before the build.

<!-- stories:start -->
## Stories

Epic issue: [#146](https://github.com/AmrUIWizard/clinic-system/issues/146)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [GOL-01](#gol-01-production-seed-and-first-setup) | Production seed and first setup | FND-03, ORG-01 | [#134](https://github.com/AmrUIWizard/clinic-system/issues/134) |
| [GOL-02](#gol-02-enter-future-paper-appointments-before-go-live) | Enter future paper appointments before go-live | BKG-05 | [#135](https://github.com/AmrUIWizard/clinic-system/issues/135) |
| [GOL-03](#gol-03-paper-fallback-list-each-morning) | Paper fallback list each morning | BKG-05 | [#136](https://github.com/AmrUIWizard/clinic-system/issues/136) |
| [GOL-04](#gol-04-production-hosting) | Production hosting | a production-hosting ADR (not written yet) | [#137](https://github.com/AmrUIWizard/clinic-system/issues/137) |
| [GOL-05](#gol-05-load-test-before-release) | Load test before release | BKG-05, DSH-01 | [#138](https://github.com/AmrUIWizard/clinic-system/issues/138) |
<!-- stories:end -->

---

### GOL-01 Production seed and first setup

**As the** Owner **I want** the system ready with my account, the fields and the visit types **so that** I can create the first branch myself.

**Traces to:** FR-MIG-01 · Technical Design §8 steps 1 – 2 · **Depends on:** FND-03, ORG-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | An empty production database | The seed command runs once | The Owner account (set-password link emailed), the fields and the visit types exist; no sample data |
| 2 | — | The Owner signs in | They create the first branch with its RA (ORG-01); the RA adds staff (ACC-06) and schedules (ORG-05) |

[↑ Stories](#stories)

---

### GOL-02 Enter future paper appointments before go-live

**As a** receptionist **I want** to enter the paper appointments booked after the go-live date through normal booking **so that** the system holds every future appointment from day one.

**Traces to:** FR-MIG-01 · Technical Design §8 step 3, §10.2 Q4 · **Depends on:** BKG-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | Schedules are set up | I book a paper appointment dated after go-live | It is saved like any booking |
| 2 | The paper appointment is outside the shift, in the break or the time is taken | I try to book it | Refused with the reason, so I note it on paper and resolve it with the patient |
| 3 | Before go-live | — | Bookings can be made for any future date (BR-SCH-08) |

[↑ Stories](#stories)

---

### GOL-03 Paper fallback list each morning

**As a** receptionist **I want** to print each doctor's appointments for the day with patient phones **so that** we can keep working if the internet fails.

**Traces to:** NFR-AVL-02 · W-20 · FR-DPR-05 · Technical Design §5.8 · **Depends on:** BKG-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | The morning | I choose *Printouts → Day list* | An A4 page per doctor: time, patient name, phone, visit type, in my language |
| 2 | — | I print | A `view` entry is recorded (FR-DPR-05) |
| 3 | I'm a Doctor | I look for it | Not offered |

[↑ Stories](#stories)

---

### GOL-04 Production hosting

**As the** clinic owner **I want** the system on production hosting with backups and real-time **so that** we can rely on it every day.

**Traces to:** NFR-AVL-01 · NFR-REC-01, 02 · NFR-PRV-01, 02, 03 · Technical Design §7.5, R-01, R-02 · **Depends on:** a production-hosting ADR (not written yet)

| # | Given | When | Then |
|---|---|---|---|
| 1 | The production-hosting ADR is accepted | Production is set up | The API runs as a long-running server, so WebSocket, real-time and the sound work (R-01) |
| 2 | Production | — | Backups allow at most 1 hour of data loss; a restore test proves service is back within 4 hours, then every 3 months (NFR-REC-01, 02) |
| 3 | Production | — | Data and backups are encrypted at rest (NFR-PRV-01); uptime is measured on `/health` (NFR-AVL-01) |
| 4 | A data breach | We look up the affected patients | They can be listed within 24 hours from the audit trail and the data (NFR-PRV-03) |

**Notes:** NFR-PRV-02 (hosting permit) is not a concern for now (BRD C-06, D-01); it stays here so it is checked again before go-live.

[↑ Stories](#stories)

---

### GOL-05 Load test before release

**As the** clinic owner **I want** the system tested with five branches of data before go-live **so that** it stays fast as we grow.

**Traces to:** NFR-SCL-01 · NFR-PRF-01, 02, 04 · Technical Design §7.6 · **Depends on:** BKG-05, DSH-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | 5 branches, 25 doctors, 60 users, 300 appointments a day per branch, 2 years of data | k6 runs 10 users per branch | Search and free times ≤ 1 s, saves ≤ 2 s, dashboard ≤ 3 s, for 95% of requests |
| 2 | A target is missed | — | Go-live waits until it is fixed |

[↑ Stories](#stories)
