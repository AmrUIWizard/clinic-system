# Architecture Decision Records

| | |
|---|---|
| **Milestone** | M3 · Design |
| **Related issue** | #10 |
| **Based on** | [SRS](../product/analysis/05-software-requirements.md) v1.6 · [Business Rules Catalog](../product/analysis/03-business-rules-catalog.md) v1.7 |
| **Used by** | [Technical Design Document](../architecture/01-technical-design.md) (#9) |

[← Back to README](../../README.md)

---

One file per architectural choice: the problem, the options, what we chose and what it costs. An accepted ADR is not edited; a new ADR supersedes it.

## Index

| # | Decision | Status |
|---|---|---|
| 01 | [Modular monolith](01-modular-monolith.md) | ✅ Accepted |
| 02 | [Prevent double booking and overlapping shifts with database constraints](02-preventing-double-booking.md) | ✅ Accepted |
| 03 | [Session-token authentication, built in-house](03-authentication.md) | ✅ Accepted |
| 04 | [Audit trail written by the app, append-only table](04-audit-trail.md) | ✅ Accepted |
| 05 | [Compute free slots on demand](05-slot-generation.md) | ✅ Accepted |
| 06 | [Hosting on Vercel, PostgreSQL on Neon, Docker for local setup](06-hosting-and-database.md) | ✅ Accepted |
| 07 | [Real-time updates over WebSocket](07-real-time-updates.md) | ✅ Accepted |
| 08 | [Application stack](08-application-stack.md) | ✅ Accepted |
| 09 | [Redis for real-time events and rate limits](09-redis.md) | ✅ Accepted |
| 10 | [Send account emails through Resend](10-email.md) | ✅ Accepted |
| 11 | [Generate PDF and Excel exports on the server](11-server-side-exports.md) | ✅ Accepted |
| 12 | [Error tracking and monitoring with Sentry](12-monitoring-with-sentry.md) | ✅ Accepted |
| 13 | [CI and pre-push checks required before merge](13-ci-and-pre-push-checks.md) | ✅ Accepted |
| 14 | [Docs site with VitePress](14-docs-site.md) | ✅ Accepted |
| 15 | [Folder structure for the repo, the apps and the modules](15-folder-structure.md) | ✅ Accepted |

**Status:** 🟡 Proposed (open for review) · ✅ Accepted (binding) · ⛔ Superseded (replaced, kept for history)

**Naming:** `NN-short-title.md`; numbers are never reused.

## Template

```markdown
# NN. Decision as a title

**Status:** Proposed · **Date:** yyyy-mm-dd · **Drivers:** requirement IDs

[← Back to ADRs](README.md)

## Context
- The problem and its constraints, with IDs.

## Options
| Option | ➕ | ➖ |
|---|---|---|

## Decision
What we chose and why, in a few lines.

## Consequences
- What follows from it, good and bad.
```

## Revision history

| Version | Date | Change | Source |
|---|---|---|---|
| 1.0 | 2026-12-07 | Index, template; ADRs 01 … 10 accepted, checked against SRS v1.3 (branches, owner powers, audit trail filters, dashboard) | #10 |
| 1.1 | 2026-12-07 | ADRs 11 – 13 accepted: server-side exports, Sentry, CI and pre-push checks | #9 |
| 1.2 | 2026-12-08 | ADR 14 accepted (docs site); ADR 03 amended: all sessions end after a password reset or change | #51 |
| 1.3 | 2026-12-10 | ADR 15 proposed: folder structure, tables in `packages/db`, module-prefixed error codes | — |
