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
| `repo` | Monorepo tooling & config |

Add `!` for breaking changes: `feat(api)!: change booking response shape`

Examples:

```
docs(product): add problem statement
docs(adr): add 0001 monolith vs services
feat(web): add booking calendar view
fix(api): reject booking outside doctor hours
```

## Branches

```
type/issue-number-short-name
```

e.g. `docs/14-receptionist-interview`, `feat/52-booking-form`

## Pull requests

- Every change goes through a PR.
- PR title follows the commit convention (we squash merge).
- Link the issue with `Closes #N`.