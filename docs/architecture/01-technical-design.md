# Technical Design Document

| | |
|---|---|
| **Phase** | 3 · Design |
| **Version** | 1.3 (Baselined) |
| **Author** | Tech Lead |
| **Approver** | Clinic Owner (Sponsor) |
| **Status** | Approved — changes now require a Change request issue |
| **Related issue** | #9 |
| **Based on** | [SRS](../product/analysis/05-software-requirements.md) v1.6 · [Business Rules Catalog](../product/analysis/03-business-rules-catalog.md) v1.7 · [BRD](../product/analysis/04-business-requirements.md) v1.2 · [Wireframes](../product/ux/02-wireframes.md) v1.5 · [ADRs](../adr/README.md) 01 – 15 |

[← Back to Architecture](README.md)

---

The SRS says **what** the system must do; this document says **how**. It cites SRS IDs instead of repeating them, and links to the ADRs for each choice. Release 1 (scheduling) is designed in full; Release 2 (payments, reports) only as far as R1 must leave room for it.

## Contents

1. [Design drivers](#1-design-drivers)
2. [Architecture overview](#2-architecture-overview)
3. [Technology stack](#3-technology-stack)
4. [Data model](#4-data-model)
5. [Key mechanisms](#5-key-mechanisms)
6. [API design](#6-api-design)
7. [Cross-cutting concerns](#7-cross-cutting-concerns)
8. [Go-live](#8-go-live)
9. [Alternatives considered](#9-alternatives-considered)
10. [Risks and open questions](#10-risks-and-open-questions)
11. [Traceability](#11-traceability)

---

## 1. Design drivers

The requirements and constraints that shape the architecture most.

| Driver | ID | What it forces |
|---|---|---|
| No double booking, also at the same moment | FR-BKG-04 · NFR-CON-01 | Database constraint, not a check in code ([ADR 02](../adr/02-preventing-double-booking.md)) |
| Changes visible to everyone ≤ 5 s, "doctor is free" with sound | FR-BKG-05 · NFR-CON-02 · FR-ATT-04 | Push over WebSocket ([ADR 07](../adr/07-real-time-updates.md)) |
| Patient and free-slot search ≤ 1 s; saves ≤ 2 s; dashboard ≤ 3 s | NFR-PRF-01, 02, 04 | Indexes, slots computed on demand ([ADR 05](../adr/05-slot-generation.md)) |
| 5 branches, 25 doctors, 60 users, 300 appointments / day / branch | NFR-SCL-01 | One database is plenty; `branch_id` on branch data |
| Several branches, staff in several branches, role per branch | BRQ-23 · BRD C-04 · BR-ORG-01 … 09 | Branch scoping in one place ([ADR 01](../adr/01-modular-monolith.md)) |
| Permissions on the server for every action | FR-USR-02 · NFR-SEC-06 | One permission table + per-role tests (§7.1) |
| Audit that nobody can change, kept 10 years | FR-AUD-01, 02 · NFR-AUD-01 | Append-only table, `INSERT` / `SELECT` only ([ADR 04](../adr/04-audit-trail.md)) |
| Arabic (RTL) and English; Africa/Cairo; EGP | NFR-USE-03 · NFR-LOC-01 | Translations, logical CSS, time zone rules (§7.4) |
| Money exact to the piaster | NFR-ACC-01 | Integer piasters everywhere (§4.1) |
| Available ≥ 99.5%; RPO 1 h, RTO 4 h | NFR-AVL-01 · NFR-REC-01, 02 | **Not met in test production** (free plans, no backups); required before production (§7.5) |
| USD 20k, 6 months, small team | BRD C-01, C-02 | One backend, one database, free plans, generated client ([ADR 01](../adr/01-modular-monolith.md), [08](../adr/08-application-stack.md)) |
| Hosting outside Egypt | BRD C-06 · D-01 | Not a concern for now; Frankfurt region ([ADR 06](../adr/06-hosting-and-database.md)) |

---

## 2. Architecture overview

### 2.1 System context

```mermaid
flowchart LR
  RA(["Receptionist Admin"])
  R(["Receptionist"])
  D(["Doctor / nurse"])
  O(["Owner"])
  AC(["Accountant (R2)"])
  SYS["Clinic system"]
  PR["A4 printer"]
  EM["Resend (email)"]
  SE["Sentry (errors, uptime)"]

  RA & R & D & O & AC -->|browser| SYS
  SYS -->|print dialog| PR
  SYS -->|set / reset password links| EM
  SYS -->|errors| SE
```

No other integrations: no SMS / WhatsApp, payment gateway or insurer systems (SRS §2.1).

### 2.2 Containers

```mermaid
flowchart TB
  B["Browser<br/>(reception PC, doctor's phone)"]
  subgraph Vercel["Vercel (Frankfurt)"]
    W["apps/web<br/>TanStack Start<br/>pages + server functions"]
    A["apps/api<br/>Fastify<br/>REST + /ws"]
    C["Vercel Cron<br/>monthly anonymization"]
  end
  P[("PostgreSQL 18<br/>Neon")]
  RD[("Redis<br/>Upstash")]
  M["Resend"]
  S["Sentry"]

  B -->|HTTPS, cookie| W
  W -->|SDK, Bearer token + internal key| A
  B -.->|WebSocket, one-time ticket| A
  C -->|secret header| A
  A --> P
  A --> RD
  A --> M
  W & A --> S
```

- The browser talks only to `apps/web`; server functions call the API through the generated SDK ([ADR 03](../adr/03-authentication.md)). The WebSocket is the only direct browser → API connection.
- **Test production:** WebSocket doesn't run on Vercel functions, so real-time updates are off until the API moves to a long-running server ([ADR 06](../adr/06-hosting-and-database.md), [07](../adr/07-real-time-updates.md)).

### 2.3 Modules

One backend, split into modules that own their tables and call each other only through their exported service functions ([ADR 01](../adr/01-modular-monolith.md)).

| Module | Owns | Main use cases |
|---|---|---|
| **Accounts** | users, credentials, sessions, email tokens, branch members | UC-01, 02, 24 |
| **Organization & Schedules** | branches, fields, doctors, visit types, weekly shifts, unavailability, call list | UC-03, 04, 22 |
| **Booking** | patients, consent, appointments | UC-05 … 07 |
| **Attendance** | check-in, completion, no-show, day close | UC-08 … 10 |
| **Data Protection** | patient export, anonymization | UC-11, 12 |
| **Audit** | audit entries, audit trail views and exports | UC-25 |
| **Reporting** | owner dashboard (R1); reports (R2) — reads only | UC-23, (UC-19) |
| **Billing** (R2) | prices, charges, discounts, payments, balances, receipts, shares, insurers | UC-13 … 18, 21 |

```mermaid
flowchart LR
  ACC[Accounts] --- ORG[Organization & Schedules]
  ORG --> BKG[Booking]
  BKG --> ATT[Attendance]
  BKG & ATT & ORG & ACC --> AUD[Audit]
  DPR[Data Protection] --> BKG
  DPR --> AUD
  REP[Reporting] -.reads.-> BKG & ATT & ORG
  BIL["Billing (R2)"] --> BKG
  BIL --> AUD
```

### 2.4 Repository layout

```
apps/                  deployed
  docs/                VitePress: reads ../../docs in place; static docs site (ADR 14)
  web/                 TanStack Start: routes (thin), modules/<module>, components, providers, Lingui catalogs
  api/                 Fastify
    src/common/             errors, logging, request context, auth hooks, permissions, branch scope
    src/infrastructure/     database, Redis, mailer, export, real-time
    src/modules/<module>/   <module>.module.ts · .lib.ts · .constants.ts · <surface>/ routes + service · __tests__/
packages/              shared code
  db/                  Drizzle tables (one file per module), migrations incl. hand-written constraints, seed
  sdk/                 Zod schemas and error codes per module (hand-written) + generated OpenAPI spec and client
  ui/                  shared UI components (shadcn/ui based)
tooling/
  typescript/          shared tsconfig
```

- A module imports another module only through its `index.ts`; Biome's import rules block reaching into another module's files.
- A module writes only its own tables (its file in `packages/db`); a read may join another module's table.
- File names, surfaces and rules: [Modules](02-modules.md); types: [TypeScript conventions](03-typescript-conventions.md) ([ADR 15](../adr/15-folder-structure.md)).

---

## 3. Technology stack

| Area | Choice | Why | ADR |
|---|---|---|---|
| Monorepo | Turborepo, Bun 1.4 (package manager, scripts), TypeScript | Already in place; task caching | 08 |
| Frontend | TanStack Start, TanStack Router, TanStack Query | Typed routes and server functions; data refetch after real-time events | 08 |
| UI | Tailwind CSS, shadcn/ui (Radix) | Matches the prototype's design tokens; accessible components; RTL with logical properties | — |
| Backend | Fastify on Node 24 | Fast, plugin ecosystem (WebSocket, rate limit, OpenAPI) | 08 |
| Database | PostgreSQL 18 (Neon in test production) | Exclusion constraints, `pg_trgm`, transactions | 02, 06 |
| Database access | Drizzle ORM and migrations; raw SQL for constraints | Typed queries close to SQL | 08 |
| Validation and API contract | Zod → OpenAPI → generated client (`@hey-api/openapi-ts`) | One source of truth; frontend fails to compile on API change | 08 |
| Real-time | `@fastify/websocket` + Redis pub/sub | Instant push across API instances | 07, 09 |
| Short-lived data | Redis (Upstash) | Lockout counters, rate limits, WebSocket tickets, idempotency keys | 09 |
| Authentication | Own session tokens, Argon2id | Instant sign-out, full control | 03 |
| Email | Resend | Account emails only | 10 |
| Exports | Headless Chromium (PDF), ExcelJS (Excel), on the server | Correct Arabic in PDF | 11 |
| Translations | Lingui | Arabic and English, compile-time catalogs | 08 |
| Dates and time zone | `date-fns` with `@date-fns/tz` | Africa/Cairo with daylight saving time | — |
| Errors and uptime | Sentry (free plan) | Browser and API errors, alerts | 12 |
| Tests | Vitest, Playwright, k6 (load) | Unit / integration with real PostgreSQL, end-to-end, load | 13 |
| Lint and format | Biome | One fast tool instead of ESLint + Prettier | 08 |
| Docs site | VitePress | Reads `docs/` in place; search, sidebar, Mermaid; static | 14 |
| CI and hooks | GitHub Actions, Lefthook | Required checks before merge; fast checks before push | 13 |
| Hosting | Vercel, Neon, Upstash (free plans); Docker Compose locally | No servers for test production | 06 |

---

## 4. Data model

SRS §6 turned into tables. Release 1 in full; Release 2 sketched in §4.6 so R1 tables don't need to change.

### 4.1 Conventions

| Rule | How |
|---|---|
| Keys | `id uuid` (UUID v7, time-ordered) generated by the API |
| Times | `timestamptz` (stored in UTC); local dates `date`; weekly times as **minutes from midnight** (`smallint`) in Africa/Cairo time |
| Money (R2) | `bigint` **piasters** (1 EGP = 100); never floats (NFR-ACC-01) |
| Percentages (R2) | `integer` **basis points** (1% = 100), so 12.5% is exact |
| Names | Bilingual where the SRS asks (`name_ar`, `name_en`); people's names in one column as typed |
| Never delete | `active boolean` (+ `deactivated_at`) on branches, users, members, doctors, fields, visit types; appointments are cancelled, never deleted (BR-ACC-04) |
| Branch scope | `branch_id` on weekly shifts, unavailability, appointments, call list, day close, R2 prices and payments (BR-ORG-07) |
| Changes | Every row has `created_at`, `updated_at`; who and why is in the audit trail |
| Optimistic locking | `version integer` on rows edited from forms (appointments, patients, users, branches); a stale save returns **409** |
| Text | Case-insensitive email (`citext`); free text limited to 500 characters, only for reasons (FR-DPR-02) |

### 4.2 Diagram (R1)

```mermaid
erDiagram
  branch ||--o{ branch_member : has
  app_user ||--o{ branch_member : "works in"
  app_user ||--|| credential : "signs in with"
  app_user ||--o{ session : has
  app_user ||--o| doctor : "is"
  field ||--o{ doctor : "specialty of"
  doctor ||--o{ weekly_shift : works
  branch ||--o{ weekly_shift : hosts
  doctor ||--o{ unavailability : has
  branch ||--o{ unavailability : blocks
  patient ||--o| consent : gives
  patient ||--o{ appointment : books
  doctor ||--o{ appointment : sees
  branch ||--o{ appointment : takes
  visit_type ||--o{ appointment : "type of"
  appointment ||--o{ call_list_item : "needs a call"
  branch ||--o{ day_close : closes
  app_user ||--o{ audit_entry : makes
```

### 4.3 Accounts

| Table | Columns (type) | Keys, constraints, indexes |
|---|---|---|
| `app_user` | `id`, `name text`, `email citext`, `phone text`, `language ('ar','en')`, `is_owner boolean`, `active boolean`, `joined_on date`, `version`, timestamps | `UNIQUE (email)`; **one Owner:** `UNIQUE (is_owner) WHERE is_owner`; `pg_trgm` on `name`, index on `phone` |
| `credential` | `user_id`, `password_hash text` (Argon2id), `password_changed_at` | PK `user_id` |
| `session` | `id bytea` (sha256 of token), `user_id`, `branch_id` (open branch, nullable), `csrf_hash bytea`, `idle_expires_at`, `absolute_expires_at`, `last_seen_at`, `created_at` | PK `id`; index `(user_id)`; expired rows removed daily |
| `email_token` | `id bytea` (sha256), `user_id`, `purpose ('set_password','reset_password')`, `expires_at`, `used_at` | PK `id`; 24 h for `set_password`, 30 min for `reset_password` |
| `branch_member` | `id`, `user_id`, `branch_id`, `role ('receptionist_admin','receptionist','doctor','accountant')`, `active boolean`, `version`, timestamps | `UNIQUE (user_id, branch_id)`; index `(branch_id, role) WHERE active` |

- The Owner has no `branch_member` rows; `is_owner` gives the owner role in every active branch (BR-ACC-13).
- "At least one active Receptionist Admin per active branch" (BR-ORG-08) is checked in the Accounts service inside the transaction, after locking the branch row ([ADR 01](../adr/01-modular-monolith.md)).

### 4.4 Organization and schedules

| Table | Columns (type) | Keys, constraints, indexes |
|---|---|---|
| `branch` | `id`, `name_ar`, `name_en`, `address`, `phone`, `active`, `version`, timestamps | `UNIQUE (lower(name_ar))`, `UNIQUE (lower(name_en))` (UC-22 E1) |
| `field` | `id`, `name_ar`, `name_en`, `active` | Seeded: Internal Medicine, Orthopedics, Dentistry (BR-ORG-02) |
| `doctor` | `user_id`, `field_id`, `ready boolean`, `ready_changed_at` | PK `user_id`; a doctor is a user with a field (UC-02); `ready` = W-11 *Ready* switch |
| `visit_type` | `id`, `code ('new','follow_up','procedure')`, `name_ar`, `name_en`, `default_minutes smallint`, `active` | Seeded 30 / 15 / 30 (FR-SCH-07) |
| `weekly_shift` | `id`, `branch_id`, `doctor_id`, `weekday smallint` (ISO: 1 = Monday … 7 = Sunday), `start_minute`, `end_minute`, `break_start_minute`, `valid_from date`, `valid_to date` (null = open-ended) | `CHECK (start_minute < end_minute)`; break of 30 min inside the shift; **`EXCLUDE` no overlap per doctor across branches** ([ADR 02](../adr/02-preventing-double-booking.md)); index `(branch_id, doctor_id, weekday)` |
| `unavailability` | `id`, `branch_id`, `doctor_id`, `kind ('late','absent','leaving_early','leave','reduced_week')`, `starts_at`, `ends_at`, `reason`, `created_by` | `CHECK (starts_at < ends_at)`; `reason NOT NULL` for `reduced_week` (BR-OVR-03); index `(doctor_id, branch_id, starts_at)` |
| `call_list_item` | `id`, `branch_id`, `appointment_id`, `cause ('schedule_change','unavailability')`, `cause_id`, `state ('open','not_reached','resolved')`, `resolved_by`, `resolved_at`, timestamps | `UNIQUE (appointment_id) WHERE state <> 'resolved'`; index `(branch_id, state)` |

- Standing schedule ≥ 8 h per week (FR-SCH-03) is a rule over several rows, so it is checked in the service; `reduced_week` unavailability with a reason allows one short week.

### 4.5 Patients, appointments, day close, audit

| Table | Columns (type) | Keys, constraints, indexes |
|---|---|---|
| `patient` | `id`, `name text`, `phone text` (11 digits), `insured boolean`, `anonymized_at`, `version`, timestamps | Shared by all branches; several patients per phone (BR-BKG-08); `pg_trgm` on `name`; `pg_trgm` on `phone` for partial match; on anonymization `name = ''`, `phone = NULL` |
| `consent` | `patient_id`, `verbal_on`, `verbal_channel ('whatsapp','social_media','phone','in_person')`, `verbal_by`, `form_signed_on`, `form_by` | PK `patient_id` (FR-DPR-01) |
| `appointment` | `id`, `branch_id`, `patient_id`, `doctor_id`, `visit_type_id`, `starts_at`, `ends_at`, `status ('booked','arrived','completed','cancelled','no_show')`, `no_show_confirmed_at` (null = provisional, FR-ATT-08), `checked_in_at`, `completed_by`, `completed_on_confirmation boolean`, `move_approved boolean`, `apology_eligible boolean` (R2), `booked_price_piasters bigint` (R2, null in R1), `reason text`, `created_by`, `version`, timestamps | `CHECK (starts_at < ends_at)`; **`EXCLUDE` no overlap per doctor** for booked / arrived / completed ([ADR 02](../adr/02-preventing-double-booking.md)); indexes `(doctor_id, starts_at)`, `(branch_id, starts_at)`, `(patient_id, starts_at DESC)` |
| `day_close` | `branch_id`, `day date`, `closed_by`, `closed_at` | PK `(branch_id, day)` (FR-ATT-06) |
| `audit_entry` | As in [ADR 04](../adr/04-audit-trail.md): `id`, `at`, `user_id` (null = system job), `role`, `branch_id`, `type`, `entity_id`, `action`, `old jsonb`, `new jsonb`, `reason` | API role has `INSERT`, `SELECT` only; indexes `(branch_id, at DESC)`, `(user_id, at DESC)`, `(type, entity_id)`; `pg_trgm` on `reason` |

### 4.6 Release 2 sketch

Designed now so R1 tables stay as they are.

| Table | Key columns | Notes |
|---|---|---|
| `price_item` | `branch_id`, `field_id`, `visit_type_id` or `procedure_name`, `amount_piasters`, `effective_from` | Per branch × field × visit type (FR-PAY-01); a change is a new row with a date; `UNIQUE (branch_id, field_id, visit_type_id, procedure_name, effective_from)` |
| `insurance_company`, `coverage_rate` | `name`, `active`; `company_id`, `basis_points`, `effective_from` | Effective-dated (FR-PAY-14) |
| `share_rate` | `doctor_id`, `basis_points`, `effective_from` | Default 20% (FR-PAY-13) |
| `charge`, `discount` | `appointment_id`, `price_item_id`, `amount_piasters`, `kind`; `charge_id`, `kind`, `basis_points`, `reason`, `position` | Discounts applied in order, each ≤ 50% (FR-PAY-03) |
| `payment` | `branch_id`, `appointment_id`, `receipt_no`, `kind ('payment','refund','correction')`, `amount_piasters`, `method`, `corrects_payment_id`, `user_id`, `at`, `reason` | Never updated; a correction is a new row (FR-PAY-10) |
| `balance` | `origin_appointment_id`, `due_appointment_id`, `amount_piasters`, `status` | Split payments (FR-PAY-06) |
| `receipt_counter` | `branch_id`, `year`, `last_no` | **Receipt numbering:** per branch and year, e.g. `NC-2027-000123`; the row is locked (`FOR UPDATE`) in the payment transaction, so numbers have no gaps and no repeats |

`appointment.booked_price_piasters` (FR-PAY-02) and `apology_eligible` (FR-PAY-11) already exist in R1, unused.

---

## 5. Key mechanisms

### 5.1 Free-slot calculation

FR-BKG-03, 06, 07 · FR-SCH-06 · [ADR 05](../adr/05-slot-generation.md)

A pure function `freeSlots(doctor, branch, day, duration)`:

```mermaid
flowchart TD
  A["Shifts of the doctor in this branch,<br/>for the weekday, valid on the day"] --> B["Convert local minutes to times<br/>with Africa/Cairo rules"]
  B --> C["Remove the break"]
  C --> D["Remove unavailability<br/>in this branch"]
  D --> E["Remove appointments of the doctor<br/>in every branch (booked, arrived, completed)"]
  E --> F["Today: remove times before now"]
  F --> G["Start times every 15 min (visit ≤ 15 min)<br/>or 30 min; keep those where the visit fits"]
  G --> H["Free start times"]
```

- Branch inactive, or doctor not an active member of the branch → no slots.
- **Search by field:** the function runs for each active doctor of the field in the branch; results merged by time.
- **Walk-ins** (FR-BKG-07): the booking screen asks for today first.
- **Earliest free slots** (FR-SCH-06): day by day from the given date, up to 60 days per request; *Later dates* continues (no limit, BR-SCH-08).
- Three queries per doctor and day (shifts, unavailability, appointments); within NFR-PRF-01 with the indexes in §4.

### 5.2 Double-booking prevention at save

FR-BKG-04 · NFR-CON-01 · [ADR 02](../adr/02-preventing-double-booking.md)

```mermaid
sequenceDiagram
  participant R1 as Receptionist 1
  participant R2 as Receptionist 2
  participant A as API
  participant DB as PostgreSQL
  R1->>A: book Dr. X 10:00–10:30
  R2->>A: book Dr. X 10:15–10:30
  A->>DB: BEGIN, lock doctor, check shift, break, unavailability, day not closed
  A->>DB: INSERT appointment (1), audit entry, COMMIT
  A->>DB: BEGIN, lock doctor, check …
  A->>DB: INSERT appointment (2)
  DB-->>A: 23P01 exclusion violation
  A-->>R2: 409 "This time was just taken" + fresh free slots
  A-->>R1: 201 Created
  A->>A: publish appointment.changed
```

- The **exclusion constraint** is the guarantee; nothing can bypass it.
- **Doctor lock:** bookings, schedule changes and unavailability for a doctor take `pg_advisory_xact_lock(doctor)`. A booking saved at the same moment as an absence then sees the absence (refused), or the absence sees the booking (it goes on the call list) — never neither.
- Reschedule and move are updates protected the same way.

### 5.3 Real-time updates and "doctor is free"

FR-BKG-05 · NFR-CON-02 · FR-ATT-04 · W-02, W-11 · [ADR 07](../adr/07-real-time-updates.md), [09](../adr/09-redis.md)

```mermaid
sequenceDiagram
  participant D as Doctor (W-11)
  participant W as Web server
  participant A as API
  participant RD as Redis
  participant R as Reception (W-02)
  R->>W: get WebSocket ticket
  W->>A: POST /auth/ws-ticket
  A-->>R: ticket (30 s, one use)
  R->>A: open /ws?ticket=…
  A->>A: join channels branch:ID and user:ID
  D->>A: mark visit completed (via web server)
  A->>A: COMMIT
  A->>RD: PUBLISH branch:ID doctor.free
  RD-->>A: (every API instance)
  A-->>R: doctor.free (doctorId)
  R->>R: play sound, refetch Today board
```

| Event | Sent when | Screen reaction |
|---|---|---|
| `appointment.changed {id, doctorId, day}` | Any appointment write | Refetch the day / lists showing it |
| `doctor.free {doctorId}` | Visit completed, *Ready* switched on, or the next patient marked No-show (provisional) | **Sound** and FREE on W-02; *Move earlier* offered if a patient is waiting |
| `doctor.status {doctorId}` | *Ready* off, late, absent | Update status on W-02 |
| `callList.changed {}` | Item added or resolved | Warning bar on W-02, W-07 |
| `day.closed {day}` | Day closed | W-08, lock edits |
| `access.revoked {userId?, branchId}` | Member, account or branch deactivated | Back to the branch list |

- Events are published **after commit**; they carry ids only. On reconnect the client refetches the current screen.
- Test production has no WebSocket; screens show data as of the last load (§10, R-01).

### 5.4 Appointment state machine on the server

SRS §6.2 · FR-ATT-01 … 07 · FR-BKG-08, 09 · BR-ATT-06

One function `transition(appointment, action, actor, input)` owns every status change; no other code sets `status`.

| From → to | Action | Who | Conditions |
|---|---|---|---|
| — → Booked | book | R, RA, O | Free slot (§5.1); branch active; day not closed; consent given (FR-DPR-01) |
| Booked → Booked | reschedule, move | R, RA, O | New slot free; a move needs the same field and `move_approved` (FR-BKG-09) |
| Booked → Cancelled | cancel | R, RA, O | Reason; (R2) no balance due at it (FR-BKG-10) |
| Booked → Arrived | check in | R, RA, O | On the appointment day, until the day is closed; first visit needs the signed form (W-06) |
| Booked → No-show (provisional) | mark not arrived | R, RA, O | Today, after the start time; frees the time at once (FR-ATT-08) |
| No-show (provisional) → Booked | patient came — reschedule | R, RA, O | Same day; to the earliest free slot (BR-ATT-03) |
| Booked or provisional → No-show (confirmed) | confirm no-show | R, RA, O | End-of-day review; sets `no_show_confirmed_at`; final (FR-ATT-07) |
| Arrived → Arrived | move earlier | R, RA, O | Same doctor, same day, the doctor is free, the new time is free (BR-ATT-07) |
| Arrived → Completed | complete | Doctor (own) | Today |
| Arrived → Completed | complete on confirmation | R, RA, O | End-of-day review; `completed_on_confirmation = true` (BR-ATT-06) |
| Completed → Arrived | undo complete | RA, O | Reason, any time |
| Arrived → Cancelled | left without being seen | R, RA, O | Reason; (R2) refund |
| any change on a **closed day** | — | RA, O only | Reason (FR-ATT-06) |

- The update is `UPDATE … WHERE id = $1 AND status = $expected AND version = $v`; zero rows → **409**, the screen refreshes.
- The same table drives the buttons on W-05 (only allowed actions shown) and the server check (NFR-SEC-06).

### 5.5 Schedule change or unavailability → call list

FR-SCH-04 … 06 · UC-03 A2 · UC-04 · W-07

```mermaid
flowchart TD
  A["Save new schedule or unavailability<br/>(doctor lock held)"] --> B["Find booked / arrived appointments of the doctor<br/>in this branch that now fall outside working time"]
  B --> C["Insert call_list_item (open) for each"]
  C --> D["COMMIT; publish callList.changed"]
  D --> E["W-07: list with patient name and phone,<br/>'already here' first"]
  E --> F{"Receptionist calls the patient"}
  F -->|moved to free doctor, same field| G["reschedule with move_approved → item resolved"]
  F -->|rescheduled| G
  F -->|not reached| H["state = not_reached; shown again at end of day"]
```

- An item is resolved automatically when its appointment is rescheduled, moved or cancelled.
- Suggestions (FR-SCH-06): free doctors of the same field in the branch at the same time, and the earliest free slots of the same doctor (§5.1).

### 5.6 Day close

FR-ATT-05, 06 · UC-10 · W-08

```mermaid
sequenceDiagram
  participant RA as Receptionist Admin
  participant A as API
  participant DB as PostgreSQL
  RA->>A: POST /days/2027-01-10/close
  A->>DB: BEGIN, advisory lock (branch, day) exclusive
  A->>DB: count booked, arrived and provisional no-shows for branch and day
  alt any left
    A-->>RA: 409 with the three lists (W-08 tabs)
  else none
    A->>DB: INSERT day_close, audit entry, COMMIT
    A-->>RA: 201, publish day.closed
  end
```

- Provisional no-shows must be confirmed before the day can close (W-08 tab 2).
- Every appointment write takes the same advisory lock in **shared** mode, so nothing changes the day while it is being closed.
- After closing, only RA / O can change that day's appointments, with a reason (§5.4).

### 5.7 Monthly anonymization

FR-DPR-03, 04 · NFR-PRV-04 · UC-11, 12

```mermaid
flowchart TD
  C["Vercel Cron, 1st of each month 03:00"] -->|"secret header"| A["POST /internal/jobs/anonymize"]
  A --> B["Patients not anonymized, whose last appointment<br/>(or creation, if none) is more than 10 years ago"]
  B --> D["In batches of 500, one transaction each:<br/>name = '', phone = NULL, anonymized_at = now()"]
  D --> E["One audit entry per batch (user = system),<br/>count processed"]
```

- UC-11 *Delete* uses the same function for one patient, by the Receptionist Admin; (R2) refused while a balance is open.
- Appointments, consent dates and (R2) payments stay; they point to an anonymized patient. Audit entries never held the name or phone ([ADR 04](../adr/04-audit-trail.md)).
- The job is safe to run twice; a missed month is caught next month, still within NFR-PRV-04.

### 5.8 Printing and exports

NFR-AVL-02 · FR-DPR-01, 03, 05 · FR-AUD-02 · FR-PAY-12 (R2) · [ADR 11](../adr/11-server-side-exports.md)

**Printing** (A4, from the browser): print pages in `apps/web` with `@page { size: A4 }` styles; the user's browser print dialog sends them to the printer.

| Printout | Content | When |
|---|---|---|
| Paper fallback list | Each doctor's appointments for the day with patient name and phone | Each morning (NFR-AVL-02); recorded as a view (FR-DPR-05) |
| Consent form | Patient name, date, form text, signature lines; in the patient's chosen language | First visit (FR-DPR-01) |
| Receipt (R2) | As FR-PAY-12, on A4 (#47) | R2 |

**Exports** (server-side): PDF from HTML in headless Chromium, Excel with ExcelJS — audit trail (UC-25 A1), patient data (UC-11), R2 reports. Each export writes an audit entry before the file is returned.

### 5.9 Owner dashboard

FR-RPT-07 · NFR-PRF-04 · UC-23 · W-25

- One SQL query per figure, grouped by branch and doctor, over `appointment` for the period and, again, for the previous period.
- **Appointments, completed, no-shows, cancellations:** counts by status.
- **New patients:** patients whose first appointment falls in the period.
- **Doctor utilisation:** booked hours ÷ working hours. Booked hours count booked, arrived and completed appointments; **no-shows and cancellations are not counted** (Q2). Working hours come from the same shift and unavailability rules as §5.1.
- Deactivated branches are left out ([ADR 01](../adr/01-modular-monolith.md)). One month for 5 branches is about 45,000 appointments — well within 3 s with `(branch_id, starts_at)`; no cache ([ADR 09](../adr/09-redis.md)).

---

## 6. API design

### 6.1 Conventions

| Topic | Rule |
|---|---|
| Style | REST over JSON, under `/v1`; described by OpenAPI generated from the Zod schemas; the web uses the generated client ([ADR 08](../adr/08-application-stack.md)) |
| Auth | `Authorization: Bearer <session token>` + `X-Internal-Key` from the web server; `/ws` by one-time ticket; cron by secret ([ADR 03](../adr/03-authentication.md)) |
| Branch | The open branch comes from the session, never from the request; Owner-only cross-branch endpoints take `branchIds` |
| Validation | Every body, query and path validated with Zod; unknown fields refused |
| Errors | `application/problem+json`: `{ type, title, status, code, detail, errors[] }`; `code` is a stable key the web translates: lowercase, prefixed with the owning module (e.g. `booking_slot_taken`); codes shared by every module have no prefix ([ADR 15](../adr/15-folder-structure.md)) |
| Status codes | 400 invalid input · 401 not signed in · 403 not allowed / `branch_access_revoked` · 404 not found · **409** conflict (slot taken, overlap, stale version, rule broken) · 429 rate limit |
| Pagination | Cursor-based: `?cursor=&limit=` (max 100) → `{ items, nextCursor }`; the audit trail also returns `total` (UC-25) |
| Repeated saves | `POST` that creates (booking, R2 payment) accepts `Idempotency-Key`; the first response is kept 24 h in Redis and returned for repeats, so a double click books once |
| Concurrency | Edits send `version`; a stale one gets 409 |
| Dates and money | ISO 8601 with offset for times; `YYYY-MM-DD` for local dates; money as integer piasters |
| Versioning | `/v1` stays while the only client is our web app, regenerated with every change; a breaking change for other clients would get `/v2` |
| Rate limits | Sign-in and password reset: 10 / min per IP; everything else 300 / min per user (Redis store) |

### 6.2 Endpoints (R1)

Roles: **R** Receptionist · **RA** Receptionist Admin · **D** Doctor · **AC** Accountant · **O** Owner · **Any** signed-in user. RA also has every R right; O has every RA right in every branch (BR-ACC-13).

| Method and path | Roles | Purpose | UC / FR |
|---|---|---|---|
| `POST /auth/sign-in` | public | Sign in; returns session token | UC-01 · FR-USR-01 · NFR-SEC-03 |
| `POST /auth/sign-out` | Any | End session | NFR-SEC-04 |
| `GET /auth/branches` | Any | Branches the user may open | FR-USR-06 |
| `POST /auth/branch` | Any | Open or switch branch | FR-USR-06 |
| `POST /auth/password/forgot` · `POST /auth/password/reset` | public | Reset link (30 min) and new password | UC-01 A2 |
| `POST /auth/password/set` | public (token) | First password (24 h link) | UC-02 · BR-ACC-07 |
| `POST /auth/ws-ticket` | Any | One-time WebSocket ticket | ADR 07 |
| `GET /me` · `PATCH /me` · `POST /me/password` | Any | Own profile, language, password | UC-24 · FR-USR-04, 08 |
| `GET /users` | RA (branch), O (all, filters) | Staff list | UC-02 A5 · FR-USR-11 |
| `POST /users` | RA (R, D), O (any role) | New person + membership; sends set-password link | UC-02 · FR-USR-03 |
| `GET /users/{id}` · `PATCH /users/{id}` | RA (branch staff), O | Staff profile; change email | UC-24 A1 · FR-USR-08, 10 |
| `GET /users/{id}/activity` | O | Activity tab | UC-24 A2 · FR-AUD-02 |
| `POST /users/{id}/password-link` | RA, O | Send a new set-password link | UC-02 |
| `POST /users/{id}/deactivate` · `/reactivate` | RA, O | Whole account | UC-02 A2 · FR-USR-03, 10 |
| `POST /branches/{id}/members` | RA (own), O | Add existing staff with role | UC-02 · FR-USR-03 |
| `PATCH /members/{id}` | RA (own, not another RA), O | Role, deactivate / reactivate, `replacementMemberId` | UC-02 A1, A3, A6 · FR-USR-07, 09, 10 |
| `GET /branches` · `POST /branches` · `PATCH /branches/{id}` | O | List, create (with first RA), edit, deactivate / reactivate | UC-22 · FR-SCH-08 · FR-USR-09 |
| `GET /fields` · `GET /visit-types` · `PATCH /visit-types/{id}` | Any · RA | Lists; default durations | FR-SCH-01, 07 |
| `GET /doctors` | Any | Doctors of the branch, by field | FR-SCH-01 |
| `GET /doctors/{id}/schedule` · `PUT /doctors/{id}/schedule` | RA | Weekly shifts from a date; affected appointments → call list | UC-03 · FR-SCH-02, 03, 09 |
| `POST /unavailability` · `DELETE /unavailability/{id}` | R (late, absent, leaving early), RA (leave, reduced week) | Block time; call list | UC-04 · FR-SCH-04, 05 |
| `GET /call-list` · `PATCH /call-list/{id}` | R | Affected appointments; mark not reached | FR-SCH-05 |
| `GET /patients` · `POST /patients` | R | Search (name / phone, partial); add | FR-BKG-01, 02 |
| `GET /patients/{id}` · `PATCH /patients/{id}` | R; correct: RA | Profile with appointments; correct data | W-21 · UC-11 |
| `PUT /patients/{id}/consent` | R | Verbal consent; signed form | FR-DPR-01 |
| `GET /slots` | R | Free times by doctor or field, visit type, day | FR-BKG-03, 06, 07 |
| `GET /slots/earliest` | R | Earliest free slots, same doctor or field | FR-SCH-06 |
| `GET /appointments` · `GET /appointments/{id}` | R, D (own) | Lists by day and doctor; details | W-02, W-05 |
| `POST /appointments` | R | Book (409 if taken) | UC-05 · FR-BKG-04 |
| `POST /appointments/{id}/reschedule` | R | New time or doctor (same field, patient approved) | UC-06 · FR-BKG-08, 09 |
| `POST /appointments/{id}/cancel` | R | Cancel with reason | UC-07 · FR-BKG-08 |
| `POST /appointments/{id}/check-in` | R | Arrived | UC-08 · FR-ATT-02 |
| `POST /appointments/{id}/complete` | D (own); R at end of day | Completed | UC-09, 10 · FR-ATT-04, 05 |
| `POST /appointments/{id}/undo-complete` | RA | Back to Arrived, reason | UC-09 E1 · FR-ATT-04 |
| `POST /appointments/{id}/no-show` | R | No-show: provisional during the day, `{ confirm: true }` at the end-of-day review | UC-08 A3 · UC-10 · FR-ATT-07, 08 |
| `POST /appointments/{id}/move-earlier` | R | Move a checked-in patient to now, same doctor | UC-08 A4 · FR-ATT-08 |
| `GET /today` | R | Board: doctors with status, today's appointments | W-02 · FR-ATT-04 |
| `GET /doctors/me/day` · `PUT /doctors/me/ready` | D | My day; *Ready* switch | W-11 · FR-ATT-03, 04 |
| `GET /days/{day}/review` · `POST /days/{day}/close` | R; close: RA | End-of-day lists; close | UC-10 · FR-ATT-05, 06 |
| `GET /print/day-list?day=` | R | Data for the paper fallback list | NFR-AVL-02 |
| `GET /patients/{id}/export` · `POST /patients/{id}/anonymize` | RA | PDF of data; anonymize | UC-11 · FR-DPR-03 |
| `GET /audit` · `GET /audit/export` | RA (branch), O | Filtered list with total; PDF / Excel | UC-25 · FR-AUD-02 |
| `GET /dashboard` | O | Figures by period and view | UC-23 · FR-RPT-07 |
| `POST /internal/jobs/anonymize` | cron | Monthly anonymization | UC-12 · FR-DPR-04 |
| `GET /health` | public | Database and Redis reachable | ADR 12 |

Every endpoint that changes data writes an audit entry; every list or export of patients or of the audit trail writes a view / export entry (FR-DPR-05).

---

## 7. Cross-cutting concerns

### 7.1 Security

NFR-SEC-01 … 04, 06 · FR-USR-02 · [ADR 03](../adr/03-authentication.md)

- **Sign-in and sessions** as in ADR 03: Argon2id, 256-bit session tokens stored as hashes, 30 min idle and 12 h absolute expiry, lockout after 5 failures for 15 min (Redis key is a hash of the email, not the email).
- **Permissions in one table:** `permissions.ts` lists each action with the roles allowed, written from SRS §2.2. Every route declares its action; a Fastify hook checks it before the handler. The per-role tests read the same table, so a route without a declared action fails CI.
- **Branch scope:** every query on branch data goes through `scoped(db, session)` which adds `branch_id = <open branch>`. Integration tests sign in as each role in branch A and check that nothing from branch B is returned.
- **Receptionist Admin rules:** BR-ORG-08 (last admin) and BR-ORG-09 (admins can't change each other) are checked in the Accounts service and covered by tests.
- **Transport and headers:** HTTPS only on Vercel (TLS 1.2+); HSTS, a strict Content-Security-Policy, `X-Frame-Options: DENY` from `apps/web`.
- **Secrets** (database URL, internal key, cron secret, Resend and Sentry keys) live in Vercel environment variables, never in Git.

### 7.2 Privacy

NFR-PRV-01 · FR-DPR-01 … 05

Data-protection law and the hosting permit are not a concern for now (BRD C-06, D-01); the system is still built so they can be met later:

- Encryption at rest by Neon and Upstash (NFR-PRV-01); Redis holds no personal data.
- No clinical notes: free text only for reasons, max 500 characters (FR-DPR-02).
- Export, correct and anonymize a patient (§5.7, §5.8); views and exports of patient lists and the audit trail are recorded (FR-DPR-05).
- Error reports and logs carry ids only ([ADR 12](../adr/12-monitoring-with-sentry.md)).

### 7.3 Audit

FR-AUD-01, 02 · NFR-AUD-01 · [ADR 04](../adr/04-audit-trail.md)

- Written by each module through `audit.record(tx, entry)` **in the same transaction** as the change.
- The API's database role has `INSERT` and `SELECT` only on `audit_entry`; migrations use a separate role. Tests prove `UPDATE` and `DELETE` fail.
- Kept at least 10 years; nothing ever deletes it.
- Receptionist Admin sees their branch; Owner sees all except deactivated branches; patient changes record field names, not values.

### 7.4 Localization and time

NFR-USE-03 · NFR-LOC-01 · FR-USR-04

- **Languages:** Lingui catalogs for Arabic and English in `apps/web`; the API returns error **codes**, translated by the web. Emails and exports are rendered in the user's language by the API.
- **Right-to-left:** `<html lang dir>` set from the user's language; CSS logical properties (`margin-inline-start`, …) and Tailwind's RTL variants; icons that point a direction are mirrored.
- **Fonts:** Geist (Latin) and IBM Plex Sans Arabic, as in the prototype.
- **Formats** in one `format.ts`: dates `dd/mm/yyyy`; **24-hour times and Latin digits (0–9) in both languages**, as in the prototype; EGP with 2 decimals.
- **Time zone:** all times stored in UTC; everything shown and every "day" computed in **Africa/Cairo** with `@date-fns/tz`. Egypt has daylight saving time again since 2023 (clocks move on the last Friday of April and the last Thursday of October), so shifts are stored as local minutes and converted per day; tests cover both switch days.
- **Clinic day:** "today", day close and the fallback list use the Cairo date, not the server's.

### 7.5 Environments, deployment, backup and monitoring

[ADR 06](../adr/06-hosting-and-database.md) · [ADR 12](../adr/12-monitoring-with-sentry.md)

| Environment | Web and API | Database | Redis | Email | Errors |
|---|---|---|---|---|---|
| **Local** | `bun dev` | PostgreSQL 18 in Docker Compose | Redis in Docker Compose | Console | Off |
| **Preview** (each pull request) | Vercel preview | Neon branch per preview | Upstash | Resend test sender | Sentry `preview` |
| **Test production** (`main`) | Vercel, Frankfurt | Neon main branch | Upstash | Resend | Sentry `production` |
| **Production** | Decided in a later ADR before go-live | | | | |

- **Deployment:** merging to `main` deploys both apps through Vercel's Git integration. The API's build runs `drizzle-kit migrate` first. Migrations are backward compatible (add, then switch, then remove in a later release) so the old version keeps working during a deploy.
- **Backup and restore: not supported in test production.** We rely only on what Neon's free plan keeps, without a guarantee. NFR-REC-01 (RPO 1 h) and NFR-REC-02 (RTO 4 h) must be met by the production set-up, with a restore test every 3 months.
- **Docs site:** `apps/docs` is a third Vercel project: `main` → the docs site, each pull request → a preview; its build fails on a dead link in `docs/` ([ADR 14](../adr/14-docs-site.md)).
- **Monitoring:** Sentry for browser and API errors, alerts by email, uptime check on `/health` (NFR-AVL-01 measured there); structured logs with ids only.

### 7.6 CI and test strategy

[ADR 13](../adr/13-ci-and-pre-push-checks.md)

**Required before merge:** Biome, type check, build, SDK up to date, migrations on an empty database (database connection), unit and integration tests, end-to-end tests. **Before push:** Biome, type check and unit tests of changed packages.

| Test | Tool | What | Requirement |
|---|---|---|---|
| Unit | Vitest | Free-slot function incl. DST days; state machine table; permission table; format helpers; (R2) every SRS §4 example | FR-BKG-03 · FR-ATT-01 · NFR-ACC-01 |
| Integration | Vitest + real PostgreSQL | Every endpoint; **per-role permission tests** generated from §2.2; branch scoping; audit entry per write; audit can't be changed | NFR-SEC-06 · FR-AUD-01 · NFR-AUD-01 |
| Concurrency | Vitest + real PostgreSQL | 1,000 simultaneous bookings of one slot: exactly one succeeds, the rest get 409 | NFR-CON-01 |
| End-to-end | Playwright | Key journeys (book, check in, complete, call list, close day) in Arabic and English; two browsers: change visible ≤ 5 s | NFR-CON-02 · NFR-USE-03 |
| Load | k6, before each release | 10 users per branch, 5 branches, 2 years of generated data: search ≤ 1 s, save ≤ 2 s, dashboard ≤ 3 s | NFR-PRF-01, 02, 04 · NFR-SCL-01 |
| Devices | Manual | 1366 × 768 reception, 360 px phone; Chrome, Edge, Safari iPhone | NFR-USE-04 · NFR-CMP-01 |
| Retention | Integration with dated data | Patients reach 10 years → anonymized by the next run | NFR-PRV-04 |

---

## 8. Go-live

FR-MIG-01 · BRD A-03

1. **Seed** (command line, once): the Owner account, fields (BR-ORG-02), visit types (FR-SCH-07).
2. The Owner creates the first branch with its Receptionist Admin (UC-22); the Receptionist Admin adds receptionists and doctors (UC-02) and enters weekly schedules (UC-03).
3. **Future paper appointments** are entered through normal booking before the go-live date. Because booking only offers free times, any paper appointment that doesn't fit a schedule is refused with the reason (outside the shift, in the break, taken); the receptionist notes it on paper and resolves it with the patient. No conflict list is stored in the system (Q4).
4. On go-live day, staff use the system; the paper list is printed each morning as the fallback (NFR-AVL-02).

---

## 9. Alternatives considered

| Decision | Chosen | Main alternatives | ADR |
|---|---|---|---|
| Architecture | Modular monolith | Microservices, plain monolith | [01](../adr/01-modular-monolith.md) |
| Double booking and shift overlap | PostgreSQL exclusion constraints | Check in code, row locks, serializable transactions | [02](../adr/02-preventing-double-booking.md) |
| Authentication | Own session tokens | JWT, auth library | [03](../adr/03-authentication.md) |
| Audit trail | App-written, append-only table | Database triggers, log service | [04](../adr/04-audit-trail.md) |
| Free slots | Computed on demand | Stored slot rows, cache | [05](../adr/05-slot-generation.md) |
| Hosting | Vercel + Neon (free), Docker locally | VPS, AWS / GCP | [06](../adr/06-hosting-and-database.md) |
| Real-time | WebSocket from the API | Polling, server-sent events, managed service | [07](../adr/07-real-time-updates.md) |
| Stack | Separate frontend + backend, generated SDK | Full-stack framework only | [08](../adr/08-application-stack.md) |
| Short-lived data | Redis | PostgreSQL only, in-memory | [09](../adr/09-redis.md) |
| Email | Resend | Amazon SES, clinic mailbox | [10](../adr/10-email.md) |
| Exports | Server-side, Chromium PDF + ExcelJS | In the browser, PDF drawing library | [11](../adr/11-server-side-exports.md) |
| Monitoring | Sentry free plan | Vercel logs only, self-hosted | [12](../adr/12-monitoring-with-sentry.md) |
| CI | Pre-push + required CI checks | Local only, CI only | [13](../adr/13-ci-and-pre-push-checks.md) |
| Docs site | VitePress, on Vercel | Plain HTML, Docusaurus, Starlight, Fumadocs | [14](../adr/14-docs-site.md) |

---

## 10. Risks and open questions

### 10.1 Risks

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| R-01 | No WebSocket on Vercel: real-time updates and the "doctor is free" sound don't work in test production | FR-BKG-05, FR-ATT-04 can't be tested there | Test them locally and in CI e2e; move the API to a long-running server before go-live |
| R-02 | Free plans: no backups, Neon sleeps when idle, Vercel Hobby is non-commercial | Data loss; slow first request; not allowed for real use | Accepted for test production only; production plans decided before go-live |
| R-03 | Chromium for PDFs is large and slow to start on serverless | Slow or failing exports | Size checked in CI; row limit; fall back to a separate export function if needed |
| R-04 | Branch scoping relies on code, not the database | Data leak between branches | One `scoped()` helper; per-role, per-branch tests required in CI |
| R-05 | Daylight saving time | Wrong slot times on switch days | Local-minute shifts; tests on both switch days |
| R-06 | Small team, 6 months for both releases (C-02) | Delay | R1 first; R2 only sketched; generated client and strong CI to avoid rework |
| R-07 | Sentry free quota runs out | Errors not seen for the rest of the month | Sampling; alert on quota |

### 10.2 Open questions

| # | Question | Owner | Affects |
|---|---|---|---|
| Q1 | ✅ Everything prints on **A4**, receipts included (SRS §2.3 and NFR-PRN-01 changed by #47). | Clinic owner | §5.8, R2 |
| Q2 | ✅ No-shows (provisional or confirmed) don't count as booked hours in doctor utilisation. | Clinic owner | §5.9 |
| Q3 | ✅ As in the prototype: 24-hour times, Latin digits, in both languages. | Clinic owner | §7.4 |
| Q4 | ✅ Refusing at entry with the reason is enough; no stored conflict list. | Clinic owner | §8 |

---

## 11. Traceability

Every R1 requirement → where this document covers it. R2 items are listed in §4.6 and deferred.

| Requirement | Design |
|---|---|
| FR-USR-01, 02 | §7.1, §6.2 (`/auth`), ADR 03 |
| FR-USR-03, 07, 09, 10, 11 | §4.3, §6.2 (`/users`, `/members`), §7.1 |
| FR-USR-04, 08 | §6.2 (`/me`), §7.4 |
| FR-USR-06 | §6.2 (`/auth/branches`), ADR 03 |
| FR-SCH-01, 07, 08 | §4.4, §6.2 (`/branches`, `/doctors`, `/visit-types`) |
| FR-SCH-02, 03, 09 | §4.4, §5.5, ADR 02 |
| FR-SCH-04, 05, 06 | §5.5, §5.1 |
| FR-BKG-01, 02 | §4.5, §6.2 (`/patients`) |
| FR-BKG-03, 06, 07 | §5.1 |
| FR-BKG-04 | §5.2, ADR 02 |
| FR-BKG-05 | §5.3, ADR 07 (risk R-01) |
| FR-BKG-08, 09 | §5.4 |
| FR-ATT-01 … 08 | §5.4, §5.6 |
| FR-AUD-01, 02 | §7.3, ADR 04 |
| FR-DPR-01 | §4.5 (`consent`), §5.4, §5.8 |
| FR-DPR-02 | §4.1, §7.2 |
| FR-DPR-03, 04 | §5.7, §5.8 |
| FR-DPR-05 | §5.8, §6.2, ADR 04 |
| FR-MIG-01 | §8 |
| FR-RPT-07 | §5.9 |
| NFR-PRF-01, 02, 04 · NFR-SCL-01 | §5.1, §5.9, §4 indexes, §7.6 load test |
| NFR-CON-01 | §5.2, §7.6 |
| NFR-CON-02 | §5.3, §7.6 (R-01) |
| NFR-AVL-01 | §7.5 monitoring (R-02) |
| NFR-AVL-02 | §5.8 |
| NFR-REC-01, 02 | §7.5 — **deferred to production** (no backups in test production) |
| NFR-SEC-01 … 04, 06 | §7.1, ADR 03 |
| NFR-PRV-01, 04 | §7.2, §5.7 |
| NFR-PRV-02, 03 | Not a concern for now (§1, §7.2) |
| NFR-AUD-01 | §7.3 |
| NFR-USE-01, 02 | UX (wireframes); verified with staff, §7.6 |
| NFR-USE-03, NFR-LOC-01 | §7.4 |
| NFR-USE-04, NFR-CMP-01 | §3 (UI), §7.6 |
| R2: FR-PAY-*, FR-RPT-01 … 06, 08, FR-USR-05, NFR-SEC-05, NFR-PRN-01, NFR-ACC-01, NFR-PRF-03 | Deferred; data model sketched in §4.6, receipts in §5.8 |

---

## Revision history

| Version | Date | Change | Source |
|---|---|---|---|
| 0.1 | 2026-12-07 | First draft for review: drivers, architecture, stack, data model, key mechanisms, API, cross-cutting concerns, go-live, risks, traceability; ADRs 11 – 13 | #9 |
| 0.2 | 2026-12-07 | Owner's answers Q1 – Q4; provisional No-show and move earlier (state machine, day close, endpoints, events); based on SRS 1.4 | #9, #47 |
| 1.0 | 2026-12-07 | Baselined: approved by the sponsor | #9 |
| 1.1 | 2026-12-08 | §2.4, §3, §7.5, §9: docs site (`apps/docs`, ADR 14); §4.5 consent channels match SRS UC-05 A3; header based on SRS 1.6, Business Rules 1.7, BRD 1.2, Wireframes 1.5, ADRs 01 – 14 | #51 |
| 1.2 | 2026-12-10 | §2.2, §3, §7.5: PostgreSQL 18 instead of 17 | #165 |
| 1.3 | 2026-12-10 | §2.4: folder structure, tables in `packages/db`, `tooling/`; §6.1: module-prefixed error codes (ADR 15) | ADR 15 |
