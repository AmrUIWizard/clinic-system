# UX — Phase 2

| | |
|---|---|
| **Milestone** | M2 · UX |
| **Input** | [SRS](../analysis/05-software-requirements.md) v1.0, [TO-BE Process Models](../analysis/02-to-be-processes.md) v1.0 |
| **Output** | Journeys, wireframes, clickable prototype, usability check with receptionists |
| **Exit criterion** | Receptionists complete the key tasks on the prototype without help |

[← Back to README](../../../README.md)

> ▶ **[Open the clickable wireframes](https://claude.ai/artifact/Ji516T8cuEGLYUgALrZUVQ)** — all screens, Arabic / English, sample data (Ctrl / ⌘ + click for a new tab)

---

## 1. Documents

| # | Document | What it answers | Issue | Status |
|---|---|---|---|---|
| 01 | [User Journeys](01-user-journeys.md) | What is a real situation **like** for each user, today and with the system? | #8 | 📝 Draft v0.1 |
| 02 | [Wireframes](02-wireframes.md) · [▶ open](https://claude.ai/artifact/Ji516T8cuEGLYUgALrZUVQ) | What is on **each screen**, and how do screens connect? | #8 | 📝 Draft v0.2 |
| 03 | [Clickable prototype](https://claude.ai/artifact/Ji516T8cuEGLYUgALrZUVQ) (source: [prototype/index.html](prototype/index.html)) | Can receptionists **use** it without help? | #8 | 📝 Draft v0.1 — same page as the wireframes |
| 04 | Usability check results | What did we learn, and what changes? | #8 | ⏳ — plan in [Journeys §5](01-user-journeys.md#5-usability-check-plan) |

## 2. How the documents fit together

```mermaid
flowchart LR
  SRS["SRS<br/>use cases"] --> J["User journeys<br/>J-xx"]
  J --> P["Design principles<br/>P1 … P9"]
  P --> W["Wireframes<br/>W-xx"]
  SRS --> W
  W --> PR["Clickable<br/>prototype"]
  PR --> U["Usability check<br/>T1 … T5"]
  U -.->|findings| W
```

## 3. IDs

| Prefix | Meaning | Defined in |
|---|---|---|
| `J-xx` | User journey | User Journeys |
| `P1 … P9` | Design principle | User Journeys §4 |
| `T1 … T5` | Usability test task | User Journeys §5 |
| `W-xx` | Wireframe (screen) | Wireframes |

Wireframes reference the SRS (`UC-xx`, `FR-…`, `NFR-…`) and business rules (`BR-…`), so every screen element can be traced to a requirement.
