# Definition of Ready and Done

| | |
|---|---|
| **Phase** | 4 · Backlog |
| **Version** | 1.0 (Approved) |
| **Author** | Team lead |
| **Related issue** | #12 |
| **Based on** | [User story template](../../.github/ISSUE_TEMPLATE/05-user-story.yml) · [Technical Design](../architecture/01-technical-design.md) v1.1 §7.5, §7.6 · [ADR 13](../adr/13-ci-and-pre-push-checks.md) |

[← Back to Planning](README.md)

---

## 1. Definition of Ready — a story may enter a sprint when

| # | Check | Why |
|---|---|---|
| 1 | Small enough for one sprint: **≤ 5 points** preferred; an 8 only if it can't be split | Planning velocity is 15 points a week; small stories finish and merge every few days |
| 2 | Acceptance criteria are clear and testable, incl. at least one must-not case | Each criterion becomes a test |
| 3 | Traced to UC / FR / BR and W-xx (in the story file) | So nothing is built without a reason |
| 4 | Every story it **depends on** is done, or planned earlier in the same sprint | No waiting halfway |
| 5 | The ADRs it relies on are **accepted** (e.g. GOL-04 needs the production-hosting ADR) | No design decided while coding |
| 6 | No open questions; decisions recorded in the epic file | Same as above |
| 7 | Wireframe available if it has a screen | The prototype is the design |
| 8 | Sized, and on the project board with its increment milestone | So it can be planned |

## 2. Definition of Done — a story is finished when

| # | Check | How it is shown |
|---|---|---|
| 1 | Every acceptance criterion passes as an **automated test** (unit, integration or end-to-end) | Test names point to the scenario numbers |
| 2 | **Permission tests per role** for every new endpoint, incl. the wrong branch (NFR-SEC-06) | Generated from `permissions.ts` (FND-08) |
| 3 | Every write records an **audit entry** in the same transaction (FR-AUD-01) | Integration test per write endpoint (FND-09) |
| 4 | All texts in **Arabic and English**; the screen checked right-to-left (NFR-USE-03) | No missing translations in CI (FND-07) |
| 5 | Works at **1366 × 768**, and at **360 px** for doctor screens (NFR-USE-04) | Checked by hand, screenshot in the PR |
| 6 | **CI green**: Biome, types, build, SDK up to date, migrations, tests, end-to-end (ADR 13) | Required checks on the PR |
| 7 | **Reviewed** in a pull request that says `Closes #<story>` | Self-review with the PR checklist; a second reviewer when there is one |
| 7a | **AI-written code is understood**: the developer has read every line, can explain it, and the tests were checked to test the right thing | Noted in the PR; nothing merged only because the AI said it works |
| 8 | Docs updated where behaviour or design changed (story file, Technical Design, ADR) | Linked in the PR |
| 9 | **Deployed to test production** and tried there | Link in the PR or the issue |

## 3. Done for an increment and a release

| When | Done means |
|---|---|
| **Increment** (I1 … I7) | All its stories done; shown to the owner in a demo; feedback turned into stories or change requests |
| **Release** (R1, R2) | All increments done; users tested it (D-02); staff trained, about 1 day (A-05, NFR-USE-01); go-live checklist in [Release Plan](03-release-plan.md) §6 done |

## Revision history

| Version | Date | Change | Issue | Approved by |
|---|---|---|---|---|
| 1.0 | 2026-12-08 | Definition of Ready, Definition of Done, done for an increment and a release | #12 | Clinic owner |
