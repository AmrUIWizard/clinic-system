# Clinic Management System

> Replacing paper-and-phone appointment handling with a single digital source of truth for doctor schedules, appointments, visits and payments.

**Status:** 🟢 Phase 5 — Build · R1 in progress ([board](https://github.com/users/AmrUIWizard/projects/5) · [release plan](docs/planning/03-release-plan.md))

---

## Why this project exists

Today the clinic runs on WhatsApp messages, phone calls, paper appointment sheets and the receptionists' memory. This causes:

- **Double bookings** — rare, but each one damages the clinic's reputation through public reviews.
- **Bookings with unavailable doctors** — when a doctor is late or absent, every patient must be called and rescheduled by hand.
- **No visibility** — we cannot tell how many patients came, which services they had, or how many each doctor saw.
- **No financial trail** — payments, payment methods and partial payments are not organized, so revenue and outstanding balances are unknown.
- **Knowledge lives in people's heads** — schedules and discount rules depend on memory.

Details: [Problem Statement](docs/product/discovery/01-problem-statement.md)

---

## Scope at a glance

| Release | Focus |
|---|---|
| **R1 · MVP** | Doctor schedules, booking without double bookings, check-in / no-show, daily visit lists |
| **R2** | Payments, partial payments, discounts, insurance (manual), revenue reports |
| **Future** | Patient feedback, insurance automation, HR |

Full scope: [Problem Statement §7](docs/product/discovery/01-problem-statement.md#7-scope)

---

## Documentation map

Documents are added phase by phase. ✅ = baselined · 📝 = draft / working doc · ⏳ = planned

| Phase | Document | Owner | Status |
|---|---|---|---|
| 0 · Discovery | [Problem Statement & Vision](docs/product/discovery/01-problem-statement.md) | BA | ✅ v1.3 |
| 0 · Discovery | [Stakeholder Register](docs/product/discovery/02-stakeholder-register.md) | BA | ✅ v1.2 |
| 0 · Discovery | [Elicitation Plan & Interview Guides](docs/product/discovery/03-elicitation-plan.md) | BA | 📝 Completed |
| 0 · Discovery | [Interview Notes](docs/product/discovery/notes/README.md) | BA | 📝 Completed |
| 0 · Planning | [Milestones & Timeline](docs/planning/03-release-plan.md#3-increments) | BA / PM | ✅ v1.1 |
| 1 · Analysis | [AS-IS](docs/product/analysis/01-as-is-processes.md) / [TO-BE](docs/product/analysis/02-to-be-processes.md) Process Models | BA | ✅ v1.0 (TO-BE v1.1) |
| 1 · Analysis | [Business Rules Catalog](docs/product/analysis/03-business-rules-catalog.md) | BA | ✅ v1.7 |
| 1 · Analysis | [Business Requirements Document (BRD)](docs/product/analysis/04-business-requirements.md) | BA | ✅ v1.2 |
| 1 · Analysis | [Software Requirements Specification (SRS)](docs/product/analysis/05-software-requirements.md) | BA | ✅ v1.6 |
| 2 · UX | [User Journeys](docs/product/ux/01-user-journeys.md) & [Wireframes](docs/product/ux/02-wireframes.md) · [▶ clickable](https://amruiwizard.github.io/clinic-system/docs/product/ux/prototype/) · [Usability Check](docs/product/ux/03-usability-check.md) | Designer | ✅ v1.0 (User Journeys v1.1, Wireframes v1.5) |
| 3 · Design | [Technical Design Doc](docs/architecture/01-technical-design.md) | Tech Lead | ✅ v1.3 |
| 3 · Design | [Architecture Decision Records](docs/adr/README.md) | Engineers | ✅ 01 – 15 |
| 4 · Backlog | [Epics & User Stories](docs/product/backlog/01-epics-and-stories.md) | BA / PO | ✅ v1.3 |
| 4 · Backlog | [Story Map & MVP](docs/planning/01-story-map-and-mvp.md) · [Definition of Ready / Done](docs/planning/02-definition-of-ready-and-done.md) · [Release Plan](docs/planning/03-release-plan.md) | PO / Team lead | ✅ v1.0 – 1.1 |

---

## Repository structure

This is a [Turborepo](https://turborepo.com) monorepo. Product docs, frontend and backend live in one repository.

```
.
├── apps/
│   ├── web/              ← frontend: TanStack Start (+ apps/web/docs for frontend-only docs)
│   └── api/              ← backend: Fastify; src/common, src/infrastructure, src/modules
├── packages/
│   ├── db/               ← Drizzle tables, migrations, seed
│   ├── sdk/              ← API contract shared by web and api
│   └── ui/               ← shared UI components
├── tooling/
│   ├── typescript/       ← shared TS config
│   ├── vitest/           ← shared test config
│   └── biome/            ← lint plugins
└── docs/
    ├── product/          ← BA docs: discovery, BRD, rules, SRS
    ├── architecture/     ← system-wide technical docs
    ├── adr/              ← architecture decision records
    └── planning/         ← milestones, timeline
```

**Rule of thumb:** cross-cutting docs live in `/docs`; docs about one app live inside that app. Where code goes: [Modules](docs/architecture/02-modules.md) · [TypeScript conventions](docs/architecture/03-typescript-conventions.md).

---

## Getting started

**You need:** [Bun](https://bun.sh) 1.4, [Node.js](https://nodejs.org) 24 or later, and [Docker](https://docs.docker.com/get-docker/) with Docker Compose.

```bash
git clone https://github.com/AmrUIWizard/clinic-system.git
cd clinic-system
cp .env.example .env      # local settings; change a port here if it is taken
docker compose up -d      # PostgreSQL 18 and Redis
bun install
bun db:migrate            # create the tables
bun db:seed               # dev data: Owner, fields, visit types, a sample branch
bun dev                   # web: http://localhost:3000 · api: http://localhost:3001
```

**Check it works:** open http://localhost:3000 (it shows a message from the API), and http://localhost:3001/health should return `{"status":"ok","database":"ok","redis":"ok"}`.

| Command | Does |
|---|---|
| `bun run check` | Biome: lint and format check (`bun run check:fix` to fix) |
| `bun run check-types` | TypeScript in every package |
| `bun run test` | Tests (needs `docker compose up -d` and `bun db:migrate`) |
| `bun db:generate` | After changing a table in `packages/db/src/schema/`: write the migration for it (`bun run check` fails until you do) |
| `bun sdk:generate` · `bun sdk:check` | After changing a route or a schema: regenerate the OpenAPI spec and client in `packages/sdk` · check they are up to date |
| `bun db:migrate` · `bun db:seed` | Apply migrations · add the dev data (safe to run again; sign in as `owner@clinic.local` or `admin@clinic.local` with `SEED_PASSWORD`) |
| `docker compose down` | Stop the database and Redis; add `-v` to delete their data too |

**If something fails:** `/health` names the part that is down (503). `docker compose ps` shows whether both containers are *healthy*. A port in use → change it in `.env` (e.g. `POSTGRES_PORT=5433` and the port in both database URLs). Database roles missing (`role "clinic_app" does not exist`) → the database was created before they existed: `docker compose down -v`, then start again from `docker compose up -d`.

**Database roles:** the API connects as `clinic_app` (read and write rows only) and migrations run as `clinic_migration` (owns the tables), see [`docker/postgres/01-roles.sh`](docker/postgres/01-roles.sh).

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for commit, branch, issue and pull request conventions.

---

## Roadmap

| Milestone | Goal | Status |
|---|---|---|
| M0 · Discovery | Validate problem, stakeholders, priorities | ✅ Done |
| M1 · Analysis | Processes, business rules, BRD, SRS | ✅ Done |
| M2 · UX | Journeys, wireframes, prototype | ✅ Done |
| M3 · Design | Technical design, ADRs | ✅ Done |
| M4 · Backlog Ready | Stories, MVP slice, release plan | ✅ Done |
| R1 · MVP | Scheduling release: increments I1 … I7 ([Release Plan](docs/planning/03-release-plan.md#3-increments)), forecast 2027-04-25 | 🟡 In progress |
| R2 | Payments and reports, forecast 2027-06-06 (6 months, BRD C-02) | ⏳ |