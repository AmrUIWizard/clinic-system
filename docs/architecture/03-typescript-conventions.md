# TypeScript conventions

| | |
|---|---|
| **Version** | 0.2 (Draft) |
| **Decision** | [ADR 15](../adr/15-folder-structure.md) |
| **See also** | [Modules](02-modules.md) |

[← Back to Architecture](README.md)

---

How we write types so the compiler catches mistakes instead of hiding them. Short version: **derive types, check values at the edges, never lie to the compiler.**

## 1. Compiler settings

Set once in `tooling/typescript`; packages extend them and never turn them off.

| Setting | What it means for you |
|---|---|
| `strict` | No implicit `any`; `null` and `undefined` must be handled |
| `noUncheckedIndexedAccess` | `rows[0]` is `Row \| undefined`; check it before use |
| `verbatimModuleSyntax` | A type-only import is written `import type` |
| `erasableSyntaxOnly` (API, packages) | Node runs the `.ts` files directly, so no `enum`, no namespace with values, no constructor parameter properties |

## 2. One source for every type

Never type the same shape twice; derive it.

| Shape | Source | Example |
|---|---|---|
| Table row | Drizzle | `type User = typeof appUser.$inferSelect` |
| New row | Drizzle | `type NewUser = typeof appUser.$inferInsert` |
| Request, response, form | Zod in `packages/sdk` | `type BookRequest = z.infer<typeof bookRequest>` |
| Part of a row | `Pick` / `Omit` | `Pick<User, "id" \| "name">` |
| Fixed list of values | `as const` array | `const roles = [...] as const; type Role = (typeof roles)[number]` |
| A function's result | `Awaited<ReturnType<…>>` | only when the function is the source of truth |

## 3. Assertions: don't lie to the compiler

An assertion tells TypeScript "trust me". It is checked by nobody, so a wrong one turns into a bug at runtime.

| Don't | Do instead |
|---|---|
| `value as T` | Check the value: Zod `parse`, a type guard, or `if` / `in` / `typeof` narrowing |
| `value as unknown as T` | Never. Fix the type at its source |
| `row!` (non-null assertion) | `if (!row) throw …`, or `assertFound(row)` |
| `any` | `unknown`, then narrow |
| `// @ts-ignore` | Fix the error. In tests only: `// @ts-expect-error <reason>` |
| `const x: T = { … }` to check an object | `const x = { … } satisfies T`: checks the object and keeps its exact type |

**Allowed:** `as const`. A plain `as T` is allowed only where narrowing can't follow (for example a generic library type), with a suppression comment on the line above saying why:

```ts
// biome-ignore lint/plugin/no-type-assertion: drizzle types the column as string
const code = row.code as VisitTypeCode;
```

### Check values at the edges

Anything that comes from outside the code is `unknown` until it is checked:

| Edge | Checked by |
|---|---|
| HTTP body, query, path | the route's Zod schema (FND-05) |
| `process.env` | `env.ts`, once at start; the rest of the code imports the typed result |
| JSON from Redis, a WebSocket message, `localStorage` | a Zod schema, then use the parsed value |
| A database row | already typed by Drizzle; check only for "not found" |

```ts
// Don't
const url = process.env.DATABASE_URL as string;

// Do: env.ts (with Zod from FND-05; until then it checks each variable by hand)
const Env = z.object({ DATABASE_URL: z.url(), PORT: z.coerce.number().default(3001) });
export const env = Env.parse(process.env);
```

### Narrowing helpers

| Helper | Use | Lives in |
|---|---|---|
| `x is T` type guard | Reusable check on `unknown` | next to the type |
| `assertFound(row)` | `asserts row is T`; throws `not_found` | `apps/api/src/common/errors` |
| `assertNever(x)` | Default branch of a `switch` over a union: adding a value breaks the build | `apps/api/src/common/errors` (moves to `packages/core` when the web needs it) |

```ts
switch (appointment.status) {
  case "booked": …
  case "arrived": …
  default: assertNever(appointment.status); // fails to compile when a status is added
}
```

## 4. Declaring types

| Rule | Example |
|---|---|
| `type`, not `interface` | `type Slot = { startsAt: Date; endsAt: Date }` |
| A module's own types go in `<module>.types.ts`: one namespace, types only | `export namespace Booking { export type Slot = …; export type Day = … }`, used as `Booking.Slot` |
| No `enum`; use an `as const` array and its union type | `visitTypeCodes`, `roles` |
| `import type` / `export type` for types | `import type { Drizzle } from "@repo/db"` |
| Functions exported from `index.ts` declare their return type | the module's public surface doesn't change by accident |
| Optional only when "missing" has a meaning; otherwise required | `phone: string \| null` (stored as null), not `phone?: string` |
| `readonly` arrays for inputs a function must not change | `(ids: readonly string[]) => …` |

## 5. What checks these

| Rule | Checked by |
|---|---|
| No `any` | Biome `noExplicitAny` (recommended set) |
| No `!` | Biome `noNonNullAssertion` |
| No `@ts-ignore` | Biome `noTsIgnore` |
| `import type` / `export type` | `verbatimModuleSyntax` · Biome `useImportType`, `useExportType` |
| `type`, not `interface` | Biome `useConsistentTypeDefinitions` |
| No `enum` | `erasableSyntaxOnly` · Biome `noEnum` |
| Every `switch` case handled | Biome `useExhaustiveSwitchCases` · `assertNever` |
| No `as T` without a reason | Biome plugin `tooling/biome/no-type-assertion.grit` |

All of these are on in the root `biome.json`, so `bun run check` and the editor report them.

## Revision history

| Version | Date | Change | Source |
|---|---|---|---|
| 0.1 | 2026-12-10 | First draft | ADR 15 |
| 0.2 | 2026-12-10 | Rules turned on; `as` suppressed with `biome-ignore` and a reason | ADR 15 |
