# Contributing

[← Back to README](README.md)

## Commits — [Conventional Commits](https://www.conventionalcommits.org)

```
type(scope): short description in imperative mood
```

| Type | Use |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `refactor` | Code change without behavior change |
| `test` | Tests |
| `chore` | Tooling, config, maintenance |
| `ci` / `build` | Pipelines / build system |

| Scope | Area |
|---|---|
| `product` | BA / user-facing docs |
| `planning` | Milestones, timeline |
| `arch` | System-wide technical docs |
| `adr` | Architecture decision records |
| `web` | Frontend app |
| `api` | Backend app |
| `ui` | Shared UI package |
| `db` | Database / schema |
| `shared` | Shared types & utilities |
| `repo` | Monorepo tooling, config, `.github/`, README, CONTRIBUTING |

Add `!` for breaking changes: `feat(api)!: change booking response shape`

Examples:

```
docs(product): add problem statement
docs(adr): add 0001 monolith vs services
feat(web): add booking calendar view
fix(api): reject booking outside doctor hours
```

## Issues

Open every issue from a template (blank issues are disabled):

| Template | Use when | Label |
|---|---|---|
| Documentation task | Writing or updating a document | `documentation` |
| Open question | Something a stakeholder must answer | `question` |
| Decision needed | Conflicting views or a choice for the decision owner | `decision` |
| Change request | Changing a signed-off (v1.0+) requirements document | `change-request` |
| User story | User-facing functionality | `story` |

Templates live in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/).

## Branches

```
type/issue-number-short-name
```

e.g. `docs/14-receptionist-interview`, `feat/52-booking-form`

Omit the issue number only for repo maintenance with no issue, e.g. `chore/github-templates`.

## Pull requests

- Every change goes through a PR.
- Fill in the [PR template](.github/pull_request_template.md) (applied automatically).
- PR title follows the commit convention (we squash merge).
- Link the issue with `Closes #N`.

## Changing requirements documents

1. **Draft (v0.x)** – update freely via PR. Link the source (interview notes, issue) in the PR description.
2. **Conflicting views** – do not resolve silently. Open a **Decision needed** issue, record both views, get the decision owner's answer, then update the doc.
3. **Baselined (v1.0+, signed off)** – changes need a **Change request** issue with impact analysis (affected docs/stories) and approval from the sponsor before the PR.
4. Every change bumps the document version and adds a row to its revision history.
