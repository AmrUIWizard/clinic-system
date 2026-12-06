# 08. Application stack

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** NFR-USE-03, 04 · NFR-CMP-01 · NFR-SEC-06 · NFR-CON-01 · BRD C-01, C-02

[← Back to ADRs](README.md)

## Context

- Arabic (RTL) and English everywhere (NFR-USE-03).
- Reception PCs from 1366 × 768; doctor screens on phones from 360 px (NFR-USE-04); Chrome, Edge, Safari (NFR-CMP-01).
- Permissions checked on the server for every action (NFR-SEC-06).
- One monorepo (Turborepo + Bun, TypeScript) already in place.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Full-stack framework only (API inside the frontend) | One app | Business logic mixed with UI; harder to test and reuse |
| **Separate frontend + backend, generated SDK** | Clear API boundary; rules in one place; shared types | Two deployments |

## Decision

| Part | Choice |
|---|---|
| Frontend | **TanStack Start** — `apps/web` |
| Backend | **Fastify** — `apps/api`, modules from ADR 01 |
| Database access | **Drizzle** ORM and migrations; raw SQL where needed (ADR 02 constraint) |
| Validation | **Zod** schemas in `packages/sdk`; the API validates with them, frontend forms import them |
| API style | REST over JSON, described as **OpenAPI** generated from those Zod schemas |
| Frontend ↔ API | **Client generated from the OpenAPI spec** into `packages/sdk`, called only from TanStack server functions (ADR 03) |
| Translations | **Lingui** — Arabic (RTL) and English |
| Tests | **Vitest** (unit, integration with real PostgreSQL), **Playwright** (end-to-end) |
| Lint and format | **Biome** (replaces ESLint and Prettier) |

## Consequences

- All rules and permission checks live in the API; the frontend only shows and calls.
- `packages/sdk` holds the hand-written schemas and the generated client. Changing an endpoint regenerates the client, so the frontend fails to compile instead of failing at runtime.
- The generated client is committed; CI regenerates it and fails if it differs.
- `packages/eslint-config` and Prettier are removed when code starts.
