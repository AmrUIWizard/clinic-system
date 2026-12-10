# 15. Folder structure for the repo, the apps and the modules

**Status:** ✅ Accepted · **Date:** 2026-12-10 · **Drivers:** ADR 01, 08 · Technical Design §2.4 · NFR-SEC-06

[← Back to ADRs](README.md)

## Context

- ADR 01 splits the API into modules; Technical Design §2.4 gave each one only `routes.ts · service.ts · schema.ts`. It does not say where error codes, helpers other modules call, types, surfaces or tests go, and nothing describes the web app's layout.
- With 8 modules and two apps, every developer would place files differently.
- Tables are needed outside the API too: the seed, migrations, the migration check and database tests.
- The web app must translate every API error `code` (FND-07); the code list has to be visible to it.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Keep §2.4 as it is | No change | Files grow without a place; each module looks different |
| **Fixed layout for repo, modules and web, tables in `packages/db`** | One answer to "where does this go?"; seed and tooling don't import the API | Files move once; table ownership kept by file name and lint, not by folder |

## Decision

**Repo:** `apps/*` are deployed, `packages/*` are shared code, `tooling/*` is config only. An app never imports another app.

| Folder | Holds |
|---|---|
| `tooling/typescript` | shared tsconfig (moved from `packages/typescript-config`) |
| `tooling/vitest`, `tooling/biome` | shared Vitest config; Biome plugins |
| `packages/db` | Drizzle tables, one file per module (`src/schema/<module>.ts`), column helpers, migrations, seed, connection factory |
| `packages/sdk` | Zod contract per module, error codes per module, generated OpenAPI spec and client |
| `packages/ui` | design-system components, no business logic |
| `packages/core`, `packages/testing` | added when a second copy of the code appears |

Shared dependency versions live in one Bun `catalog` in the root `package.json`.

**API (`apps/api/src`):** `common/` (how every request behaves: errors, logging, request context, auth hooks) · `infrastructure/` (database, Redis, mailer, real-time) · `modules/<module>/` (business). Dependencies point one way: modules → infrastructure → common.

**Module ownership (ADR 01) stays:** a module writes only to the tables in its own `packages/db` schema file. A read may join another module's table; any other use goes through the owning module's `index.ts`. Reporting only reads.

**Error codes:** lowercase `snake_case`, prefixed with the owning module (`booking_slot_taken`); codes shared by every module have no prefix (`validation_failed`, `stale_version`, `branch_access_revoked`). They are declared in `packages/sdk`, so the web gets their type and can translate each one.

Details, file names and checklists: [Modules](../architecture/02-modules.md) · [TypeScript conventions](../architecture/03-typescript-conventions.md).

## Consequences

- ➕ Every module looks the same; a new one starts from a checklist.
- ➕ Seed, migrations and database tests no longer depend on `apps/api`.
- ➖ Files move once (`platform/` is split, `schema.ts` and `drizzle/` move to `packages/db`); Biome globs and Drizzle paths change with them.
- ➖ Table ownership is shown by the file name, not the folder; lint can't tell a read from a write, so a write to another module's table must be caught in review.
- Technical Design §2.4 and §6.1 are updated to match (v1.3).
