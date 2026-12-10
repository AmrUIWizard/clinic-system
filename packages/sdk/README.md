# @repo/sdk

The API contract shared by `apps/api` and `apps/web` (ADR 08, FND-05).

| Import | Holds | Used by |
|---|---|---|
| `@repo/sdk` | Hand-written Zod schemas and error codes: `src/common/` (problem+json, pagination, reason text) and one folder per module | API (validation, OpenAPI), web (forms, error codes) |
| `@repo/sdk/client` | The client generated from `openapi.json`: one function per route, typed requests and responses | web server functions only |

**Never edit `openapi.json` or `src/generated/` by hand.** After changing a route or a schema:

```bash
bun sdk:generate   # API routes → openapi.json → src/generated
bun sdk:check      # fails if the committed files differ from what the API generates (CI `sdk` job)
```

The API test `api-contract.test.ts` also fails when `openapi.json` is stale, so `bun run test` catches it too.

**How it is generated:** `apps/api/src/openapi.ts` builds the app (without connecting) and writes the spec; `tooling/sdk-generator` runs [`@hey-api/openapi-ts`](https://heyapi.dev). The generator needs TypeScript's JavaScript API, which TypeScript 7 no longer ships, so `tooling/sdk-generator` alone keeps TypeScript 6; everything else, including the type check of the generated code, uses TypeScript 7.
