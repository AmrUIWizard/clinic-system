# E01 Technical foundation

| | |
|---|---|
| **Code** | FND |
| **Release** | R1 — first sprint, before any feature work |
| **Goal** | Everything later stories rely on: one repo that builds, tests and deploys; the API contract; permissions and branch scope; audit; real-time; email; exports; monitoring; and a docs site to read `docs/` easily |
| **Sources** | [Technical Design](../../../architecture/01-technical-design.md) §2.4, §3, §6.1, §7 · [ADRs](../../../adr/README.md) 01 – 13 |

[↑ Epics and Stories](../01-epics-and-stories.md) · [E02 Accounts and access →](E02-accounts.md)

<!-- stories:start -->
## Stories

Epic issue: [#139](https://github.com/AmrUIWizard/clinic-system/issues/139)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [FND-01](#fnd-01-monorepo-with-the-web-and-api-apps-the-sdk-package-and-biome) | Monorepo with the web and api apps the sdk package and Biome | — | [#54](https://github.com/AmrUIWizard/clinic-system/issues/54) |
| [FND-02](#fnd-02-local-environment-with-docker-compose-and-a-health-check) | Local environment with Docker Compose and a health check | FND-01 | [#55](https://github.com/AmrUIWizard/clinic-system/issues/55) |
| [FND-03](#fnd-03-database-migrations-database-roles-and-dev-seed) | Database migrations database roles and dev seed | FND-02 | [#56](https://github.com/AmrUIWizard/clinic-system/issues/56) |
| [FND-04](#fnd-04-pre-push-checks-and-required-ci-checks) | Pre-push checks and required CI checks | FND-01, 03 | [#57](https://github.com/AmrUIWizard/clinic-system/issues/57) |
| [FND-05](#fnd-05-api-contract-from-zod-to-openapi-to-a-generated-client) | API contract from Zod to OpenAPI to a generated client | FND-01 | [#58](https://github.com/AmrUIWizard/clinic-system/issues/58) |
| [FND-06](#fnd-06-test-production-and-previews-on-vercel-neon-and-upstash) | Test production and previews on Vercel Neon and Upstash | FND-03, 05 | [#59](https://github.com/AmrUIWizard/clinic-system/issues/59) |
| [FND-07](#fnd-07-web-app-frame-in-arabic-and-english-with-right-to-left-layout) | Web app frame in Arabic and English with right-to-left layout | FND-01 | [#60](https://github.com/AmrUIWizard/clinic-system/issues/60) |
| [FND-08](#fnd-08-permission-table-branch-scope-and-rate-limits) | Permission table branch scope and rate limits | FND-03, 05 | [#61](https://github.com/AmrUIWizard/clinic-system/issues/61) |
| [FND-09](#fnd-09-audit-helper-and-append-only-audit-table) | Audit helper and append-only audit table | FND-03 | [#62](https://github.com/AmrUIWizard/clinic-system/issues/62) |
| [FND-10](#fnd-10-real-time-updates-over-websocket-and-redis) | Real-time updates over WebSocket and Redis | FND-08, ACC-01 | [#63](https://github.com/AmrUIWizard/clinic-system/issues/63) |
| [FND-11](#fnd-11-error-tracking-logs-and-uptime-with-sentry) | Error tracking logs and uptime with Sentry | FND-06 | [#64](https://github.com/AmrUIWizard/clinic-system/issues/64) |
| [FND-12](#fnd-12-mailer-for-account-emails) | Mailer for account emails | FND-02 | [#65](https://github.com/AmrUIWizard/clinic-system/issues/65) |
| [FND-13](#fnd-13-server-side-pdf-and-excel-export-helper) | Server-side PDF and Excel export helper | FND-05, 09 | [#66](https://github.com/AmrUIWizard/clinic-system/issues/66) |
| [FND-14](#fnd-14-docs-site-for-reading-the-project-documents) | Docs site for reading the project documents | FND-01, 04 | [#67](https://github.com/AmrUIWizard/clinic-system/issues/67) |
<!-- stories:end -->

---

### FND-01 Monorepo with the web and api apps the sdk package and Biome

**As a** developer **I want** the apps and packages laid out as in the Technical Design **so that** every later story has a fixed place to go.

**Traces to:** Technical Design §2.4, §3 · ADR 01, 08 · **Depends on:** —

| # | Given | When | Then |
|---|---|---|---|
| 1 | A fresh clone | I run `bun install` and `bun dev` | `apps/web` (TanStack Start) and `apps/api` (Fastify, Node 24) both start, and the web page shows text fetched from the API |
| 2 | The repo | I list it | It has `apps/web`, `apps/api` (`src/modules/`, `src/platform/`, `drizzle/`), `packages/sdk`, `packages/ui`, `packages/typescript-config`; `apps/docs` comes with FND-14 |
| 3 | The repo | I run `bun run check` | Biome lints and checks formatting of every package; `packages/eslint-config` and Prettier are removed |
| 4 | Module A's file imports a file inside module B (not B's `index.ts`) | Biome runs | It fails (ADR 01) |

[↑ Stories](#stories)

---

### FND-02 Local environment with Docker Compose and a health check

**As a** developer **I want** to start the database and Redis with one command **so that** anyone can run the system locally.

**Traces to:** ADR 06, 09 · Technical Design §7.5 · **Depends on:** FND-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | Docker is installed | I run `docker compose up -d` | PostgreSQL 18 and Redis run with the settings from `.env.example` |
| 2 | Both are up | I call `GET /health` | 200 with `database: ok`, `redis: ok` |
| 3 | Redis is stopped | I call `GET /health` | 503 naming Redis |
| 4 | The README | A new developer follows "Getting started" | They run the system without asking anyone |

[↑ Stories](#stories)

---

### FND-03 Database migrations database roles and dev seed

**As a** developer **I want** Drizzle migrations, the conventions of the data model and a dev seed **so that** every table is created the same way everywhere.

**Traces to:** Technical Design §4.1, §8 · ADR 02, 04, 08 · **Depends on:** FND-02

| # | Given | When | Then |
|---|---|---|---|
| 1 | An empty database | I run `bun db:migrate` | All migrations apply, incl. hand-written SQL (extensions `btree_gist`, `pg_trgm`, `citext`) |
| 2 | Migrations applied | I compare them with the Drizzle schema | There is no difference |
| 3 | Two database roles | The API connects | It uses the **app** role; migrations use the **migration** role |
| 4 | A dev database | I run `bun db:seed` | The Owner, the fields (BR-ORG-02), the visit types (FR-SCH-07) and one sample branch with a Receptionist Admin exist, so I can sign in |
| 5 | The seed already ran | I run it again | Nothing is duplicated |

**Notes:** ids are UUID v7; times `timestamptz`; `active` + `deactivated_at` instead of delete; `version` on form-edited rows (§4.1).

[↑ Stories](#stories)

---

### FND-04 Pre-push checks and required CI checks

**As a** developer **I want** fast checks before push and full checks on every pull request **so that** `main` always builds and passes its tests.

**Traces to:** ADR 13 · Technical Design §7.6 · **Depends on:** FND-01, 03

| # | Given | When | Then |
|---|---|---|---|
| 1 | `bun install` ran | I push | Lefthook runs Biome, the type check and unit tests of the changed packages; a failure stops the push |
| 2 | A pull request | CI runs | Jobs `check`, `build`, `sdk`, `db`, `test`, `e2e` run, with PostgreSQL 18 and Redis as services |
| 3 | Any job fails | I try to merge | GitHub refuses: the jobs are **required checks** on `main` |
| 4 | Nothing changed in a package | CI runs again | Turborepo's cache skips its tasks |

[↑ Stories](#stories)

---

### FND-05 API contract from Zod to OpenAPI to a generated client

**As a** developer **I want** one set of Zod schemas to validate the API and generate the client **so that** the web app fails to compile when the API changes.

**Traces to:** ADR 08 · FR-DPR-02 · Technical Design §4.1, §6.1 · **Depends on:** FND-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | A route with Zod schemas in `packages/sdk` | I run `bun sdk:generate` | The OpenAPI spec and the client are generated into `packages/sdk` |
| 2 | A schema changed, client not regenerated | CI `sdk` job runs | It fails |
| 3 | A request with an unknown or invalid field | The API receives it | 400 `application/problem+json` with `code` and `errors[]`; the handler never runs |
| 4 | Any error | The API answers | The body is `{ type, title, status, code, detail, errors[] }`; `code` is a stable key, e.g. `booking_slot_taken` (ADR 15) |
| 5 | A request without a valid `X-Internal-Key` | It reaches any route except `/health` and `/ws` | 401, compared in constant time (ADR 03) |
| 6 | A list endpoint | Called with `?cursor=&limit=` | Returns `{ items, nextCursor }`; `limit` above 100 is refused |
| 7 | Any schema | It has free text | Only reason fields take free text, up to 500 characters; there is no field for medical notes (FR-DPR-02) |

[↑ Stories](#stories)

---

### FND-06 Test production and previews on Vercel Neon and Upstash

**As a** developer **I want** every merge deployed and every pull request previewed **so that** the clinic can try the work as it grows.

**Traces to:** ADR 06 · Technical Design §7.5 · **Depends on:** FND-03, 05

| # | Given | When | Then |
|---|---|---|---|
| 1 | A merge to `main` | Vercel builds | Web and API deploy to test production (Frankfurt); the API build runs `drizzle-kit migrate` first |
| 2 | A pull request | Vercel builds | A preview with its own Neon branch |
| 3 | Secrets (database URL, internal key, Resend, Sentry, cron secret) | I search the repo | None are in Git; they are Vercel environment variables |
| 4 | Test production | I open it over HTTP | I'm sent to HTTPS; HSTS, CSP and `X-Frame-Options: DENY` are set (NFR-SEC-01) |

**Notes:** WebSocket doesn't run on Vercel (R-01); real-time is tested locally and in CI.

[↑ Stories](#stories)

---

### FND-07 Web app frame in Arabic and English with right-to-left layout

**As a** staff member **I want** the app in my language with the layout of the wireframes **so that** every screen looks and reads the same.

**Traces to:** NFR-USE-03, 04 · NFR-LOC-01 · NFR-CMP-01 · Wireframes §2 · Technical Design §7.4 · **Depends on:** FND-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | The app frame | I open any page | Top bar, side menu (on top on a phone) and content area as in Wireframes §2; the menu depends on the role |
| 2 | Arabic chosen | A page opens | `<html lang="ar" dir="rtl">`; layout mirrored with logical CSS; IBM Plex Sans Arabic |
| 3 | English chosen | A page opens | `lang="en" dir="ltr"`; Geist |
| 4 | A date, time or amount | It is shown | `dd/mm/yyyy`, 24-hour time and Latin digits in both languages, in Africa/Cairo time (`format.ts`) |
| 5 | A text without a translation | CI runs | It fails (no missing Arabic or English) |
| 6 | An API error `code` | It reaches the page | The translated message is shown, never the raw code |
| 7 | A 1366 × 768 screen and a 360 px phone | I open the frame | Nothing overlaps or scrolls sideways |

[↑ Stories](#stories)

---

### FND-08 Permission table branch scope and rate limits

**As the** clinic owner **I want** every action checked on the server for the role in the open branch **so that** no one sees or changes what their role does not allow, even by calling the API directly.

**Traces to:** FR-USR-02 · NFR-SEC-06 · SRS §2.2 · BR-ACC-13 · Technical Design §6.1, §7.1, R-04 · ADR 01, 03, 09 · **Depends on:** FND-03, 05

| # | Given | When | Then |
|---|---|---|---|
| 1 | `permissions.ts` written from SRS §2.2 | A route is added | It must declare its action; a route without one fails CI |
| 2 | A role not allowed for an action | It calls the route | 403; the handler never runs |
| 3 | The Owner, in any active branch | Calls a Receptionist Admin action | Allowed (BR-ACC-13) |
| 4 | A user with branch A open | Any query on branch data | It goes through `scoped()`; tests per role prove nothing from branch B is returned |
| 5 | A request that carries a `branchId` | Except Owner cross-branch endpoints | The open branch comes from the session; the request value is ignored or refused |
| 6 | One user | Sends more than 300 requests in a minute | 429 (Redis store) |

[↑ Stories](#stories)

---

### FND-09 Audit helper and append-only audit table

**As the** clinic owner **I want** every change recorded with who, when and what, and impossible to change **so that** I can trust the history.

**Traces to:** FR-AUD-01 · NFR-AUD-01 · BR-ACC-04 · ADR 04 · Technical Design §7.3 · **Depends on:** FND-03

| # | Given | When | Then |
|---|---|---|---|
| 1 | A module writes a change | It calls `audit.record(tx, entry)` | The entry (user, role at that moment, branch, type, entity, action, changed fields old / new, reason) is saved in the **same transaction** |
| 2 | The change's transaction fails | — | No audit entry is left; if the audit insert fails, the change is rolled back |
| 3 | The app database role | It runs `UPDATE` or `DELETE` on `audit_entry` | The database refuses (test in CI) |
| 4 | A change to a patient's own details | It is audited | `old` / `new` list only the field names, not the values |
| 5 | A write endpoint | Integration tests run | Each write endpoint is checked for its audit entry |

[↑ Stories](#stories)

---

### FND-10 Real-time updates over WebSocket and Redis

**As a** receptionist **I want** the screen to update when someone else changes something **so that** I never work from stale data.

**Traces to:** FR-BKG-05 · NFR-CON-02 · ADR 07, 09 · Technical Design §5.3 · **Depends on:** FND-08, ACC-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | A signed-in user | The page asks a server function for a ticket | The API returns a one-time ticket, valid 30 s |
| 2 | A ticket | The browser opens `/ws?ticket=…` | It joins `branch:<open branch>` and `user:<id>`; a used or expired ticket is refused |
| 3 | Two browsers in the same branch | One saves a change | After commit an event with **ids only** is published through Redis; the other screen refetches within **5 s** (Playwright test) |
| 4 | A user in branch B | An event is published for branch A | They don't receive it |
| 5 | The connection drops | It reconnects | The current screen refetches |
| 6 | An `access.revoked` event for me in my open branch | It arrives | The branch closes and the branch list opens |

[↑ Stories](#stories)

---

### FND-11 Error tracking logs and uptime with Sentry

**As a** developer **I want** errors and downtime reported **so that** I hear about problems before the clinic does.

**Traces to:** NFR-AVL-01 · ADR 12 · Technical Design §7.5 · **Depends on:** FND-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | An error in the web app or the API | It happens in preview or test production | It shows in Sentry with the release (Git commit) and ids only |
| 2 | Any event sent to Sentry | — | No request body, query string, cookie, header, name or phone (`beforeSend`, test) |
| 3 | `/health` fails | The uptime check runs | The developer and the owner get an email |
| 4 | API logs | — | Structured JSON with ids, never names or phones |

[↑ Stories](#stories)

---

### FND-12 Mailer for account emails

**As a** developer **I want** one `mailer` used for every account email **so that** emails are sent the same way and never leak patient data.

**Traces to:** ADR 10 · BR-ACC-07 · **Depends on:** FND-02

| # | Given | When | Then |
|---|---|---|---|
| 1 | Local or CI | An email is sent | It is written to the console, not sent |
| 2 | Preview or test production | An email is sent | Resend sends it from `MAIL_FROM` |
| 3 | A template | It is rendered for Arabic and for English | RTL / LTR HTML and a plain-text part; only the person's name and a link |
| 4 | Sending fails | After the change committed | The change stands; the error goes to Sentry |

[↑ Stories](#stories)

---

### FND-13 Server-side PDF and Excel export helper

**As a** developer **I want** one export helper for PDF and Excel **so that** the audit trail, patient data and R2 reports export the same way, with correct Arabic.

**Traces to:** FR-AUD-02 · FR-DPR-03, 05 · ADR 11 · Technical Design §5.8, R-03 · **Depends on:** FND-05, 09
**When:** can be scheduled just before E06, its first user.

| # | Given | When | Then |
|---|---|---|---|
| 1 | Rows and a template | I export as PDF | An A4 PDF in the user's language, Arabic shaped and right-to-left |
| 2 | Rows | I export as Excel | One sheet, right-to-left for Arabic, dates as dates |
| 3 | An export | Before the file is returned | An audit entry with `action = 'export'` is written |
| 4 | More than 50,000 rows | Export is asked | Refused with a message to narrow the filters |
| 5 | The API bundle with Chromium | CI `build` runs | It stays under the function size limit |

[↑ Stories](#stories)

---

### FND-14 Docs site for reading the project documents

**As a** reader of the project documents (clinic owner, staff, new developer) **I want** to read `docs/` as a clean website with a sidebar, search and diagrams **so that** I don't have to browse Markdown files on GitHub.

**Traces to:** new — not in the SRS (a reading aid, not a clinic feature) · needs **ADR 14** and a change request for Technical Design §2.4, §7.5 · **Depends on:** FND-01, 04

| # | Given | When | Then |
|---|---|---|---|
| 1 | `apps/docs` | I run `bun dev` | The docs site starts next to web and api and reads the files **in place** from `docs/`; nothing is copied or duplicated |
| 2 | The site | I open it | A Notion-like reading view: sidebar tree following the folders (Product, Architecture, ADRs, Backlog, Planning), page outline on the side, previous / next links, light and dark |
| 3 | A Markdown file links to another with a relative path, e.g. `../adr/03-authentication.md` | I click it on the site | The right page opens; the same link still works on GitHub |
| 4 | A page with a Mermaid diagram or a wide table | I open it | The diagram is drawn; the table scrolls inside the page |
| 5 | Any page | I press `Ctrl / ⌘ + K` and type `double booking` | Matching pages and headings are listed (search runs in the browser, no server) |
| 6 | A link inside `docs/` that points to a missing file or heading | CI builds the docs | The build fails |
| 7 | A new Markdown file is added under `docs/` | The site is rebuilt | It appears in the sidebar without editing a config by hand |
| 8 | The clickable prototype (`docs/product/ux/prototype/index.html`) | I follow its link on the site | It opens as the working prototype |
| 9 | A merge to `main` that changes `docs/` | — | The site is deployed (target decided in ADR 14) |

**Notes**
- Proposed tool: **VitePress** — reads Markdown from a folder in place, keeps relative `.md` links working, has built-in search and a clean reading layout; Mermaid through a plugin; builds to static files. Alternatives for ADR 14: Starlight (Astro), Fumadocs (would share TanStack Start), plain HTML (we would build navigation and search ourselves).
- Not Ready until ADR 14 is accepted through change request #51 (tool, deployment, who may read it).
- Story headings and other headings avoid symbols so that `#anchor` links are the same on GitHub and on the site.

[↑ Stories](#stories)
