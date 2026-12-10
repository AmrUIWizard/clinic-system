# 13. CI and pre-push checks required before merge

**Status:** ✅ Accepted · **Date:** 2026-12-07 · **Drivers:** NFR-CON-01, 02 · NFR-SEC-06 · NFR-AUD-01 · NFR-ACC-01 · ADR 02, 04, 08

[← Back to ADRs](README.md)

## Context

- Nothing should reach `main` unless it builds, type-checks, connects to the database and passes every test, end-to-end included.
- Several guarantees are only true against **real PostgreSQL**: the overlap constraints (ADR 02), the audit table's missing `UPDATE` / `DELETE` rights (ADR 04).
- The generated API client must match the API (ADR 08).
- Small team: checks must be automatic, not remembered.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Local checks only | Fast | Easy to skip |
| CI only | Can't be skipped | Mistakes found late, after pushing |
| **Fast checks before push + full checks in CI, required for merge** | Quick feedback; nothing merges unchecked | Two places to keep in step |

## Decision

**Before push** (Git hook with Lefthook, installed by `bun install`): Biome check, type check and unit tests of the changed packages, through Turborepo's cache.

**CI** (GitHub Actions, on every pull request and on `main`), with PostgreSQL 18 (amended 2026-12-10, #165; was 17) and Redis as service containers:

| Job | What it checks |
|---|---|
| `check` | Biome (lint and format), type check of every package |
| `build` | Builds `apps/web` and `apps/api`; the API bundle stays under the function size limit |
| `sdk` | Regenerates the OpenAPI spec and client; fails if they differ from the committed ones |
| `db` | Connects to PostgreSQL, runs all migrations on an empty database, then checks they leave no difference with the Drizzle schema |
| `test` | Unit and integration tests (Vitest) against the real database: permission tests per role, audit entry per write, audit can't be changed, the 1,000-attempt double-booking test |
| `e2e` | Playwright on Chromium against the built apps, the API as a long-running server (so WebSocket works): key journeys in Arabic and English, two-browser update ≤ 5 s |

- All jobs are **required status checks** on `main`; a pull request can't merge while one fails.
- Documentation-only pull requests run the jobs too; each job finishes at once when only `docs/` changed, so the required checks still report.
- Turborepo caches task results between runs.

## Consequences

- A red check blocks the merge; fixing it is part of the change.
- CI minutes cost nothing while the repository is public; if it becomes private, the free monthly minutes may run short and e2e can run on pull requests only.
- Load tests (NFR-PRF, NFR-SCL-01) are not in CI; they run before each release (Technical Design §7.6).
