# Clinic Management System

> Replacing paper-and-phone appointment handling with a single digital source of truth for doctor schedules, appointments, visits and payments.

**Status:** 🟡 Phase 0 — Discovery

---

## Why this project exists

Today the clinic runs on phone calls, paper appointment books and the receptionists' memory. This causes:

- **Double bookings** — two patients booked in the same slot with the same doctor.
- **Bookings with unavailable doctors** — patients booked when the doctor is off-schedule or absent.
- **No visibility** — we cannot tell how many patients came, or how many each doctor saw.
- **No financial trail** — payments are not linked to visits, so revenue per doctor/day is unknown.
- **Knowledge lives in people's heads** — schedules depend on receptionists remembering them.

---

## Documentation map

Documents are added phase by phase. ✅ = available · ⏳ = planned

| Phase | Document | Owner | Status |
|---|---|---|---|
| 0 · Discovery | Problem Statement & Vision | BA | ⏳ |
| 0 · Discovery | Stakeholder Register | BA | ⏳ |
| 0 · Discovery | Elicitation Plan & Interview Guides | BA | ⏳ |
| 0 · Planning | Milestones & Timeline | BA / PM | ⏳ |
| 1 · Analysis | AS-IS / TO-BE Process Models | BA | ⏳ |
| 1 · Analysis | Business Requirements Document (BRD) | BA | ⏳ |
| 1 · Analysis | Business Rules Catalog | BA | ⏳ |
| 1 · Analysis | Software Requirements Specification (SRS) | BA | ⏳ |
| 2 · UX | User Journeys & Wireframes | Designer | ⏳ |
| 3 · Design | Technical Design Doc | Tech Lead | ⏳ |
| 3 · Design | Architecture Decision Records | Engineers | ⏳ |
| 4 · Backlog | Epics, User Stories, MVP Slice | BA / PO | ⏳ |

---

## Repository structure

This is a [Turborepo](https://turborepo.com) monorepo. Product docs, frontend and backend live in one repository.

```
.
├── apps/
│   ├── web/              ← frontend app (+ apps/web/docs for frontend-only docs)
│   └── api/              ← backend app (planned)
├── packages/
│   ├── ui/               ← shared UI components
│   ├── eslint-config/    ← shared lint config
│   └── typescript-config/← shared TS config
└── docs/
    ├── product/          ← BA docs: discovery, BRD, rules, SRS
    ├── architecture/     ← system-wide technical docs
    ├── adr/              ← architecture decision records
    └── planning/         ← milestones, timeline
```

**Rule of thumb:** cross-cutting docs live in `/docs`; docs about one app live inside that app.

---

## Getting started

```bash
# install dependencies
pnpm install

# run all apps in dev mode
pnpm dev

# build everything
pnpm build
```

> Replace `pnpm` with the package manager you chose when creating the repo.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for commit, branch and pull request conventions.

---

## Roadmap

| Milestone | Goal |
|---|---|
| M0 · Discovery | Validate problem, stakeholders, baselines |
| M1 · Analysis | BRD, business rules, SRS |
| M2 · UX | Journeys, wireframes, prototype |
| M3 · Design | Technical design, ADRs |
| M4 · Backlog Ready | Stories, MVP slice, release plan |
| R1 · MVP | First release (defined at end of M4) |