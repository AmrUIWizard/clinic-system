# Analysis — Phase 1

| | |
|---|---|
| **Milestone** | M1 · Analysis |
| **Input** | [Discovery documents](../discovery/) — Problem Statement v1.3, interview notes |
| **Output** | Approved requirements (BRD + SRS) ready for UX and technical design |

[← Back to README](../../../README.md)

---

## 1. Documents

| # | Document | What it answers | Issue | Status |
|---|---|---|---|---|
| 01 | [AS-IS Process Models](01-as-is-processes.md) | How does the clinic work **today**? | #4 | ✅ Baselined v1.0 |
| 02 | [TO-BE Process Models](02-to-be-processes.md) | How will it work **with the system**? | #4 | ✅ Baselined v1.1 |
| 03 | [Business Rules Catalog](03-business-rules-catalog.md) | Which **policies** must always hold? | #5 | ✅ Baselined v1.6 |
| 04 | [Business Requirements Document (BRD)](04-business-requirements.md) | What does the **business** need, and why? | #6 | ✅ Baselined v1.1 |
| 05 | [Software Requirements Specification (SRS)](05-software-requirements.md) | What exactly must the **software** do? | #7 | ✅ Baselined v1.4 |

## 2. How the documents fit together

```mermaid
flowchart LR
  N["Interview notes<br/>(discovery)"] --> AS["AS-IS<br/>processes"]
  N --> BR["Business<br/>rules"]
  AS --> TB["TO-BE<br/>processes"]
  BR --> TB
  TB --> BRD["BRD"]
  BR --> BRD
  BRD --> SRS["SRS"]
  SRS --> NEXT(["UX, design,<br/>user stories"])
```

- **AS-IS** shows today's problems.
- **Business rules** are the policies the system must enforce.
- **TO-BE** shows how the system removes the problems while following the rules.
- **BRD** and **SRS** turn all of that into requirements.

## 3. How to read the process models

Process models are drawn with [Mermaid](https://mermaid.js.org/) and render directly on GitHub.

### Shapes and colours

```mermaid
flowchart LR
  S(["Start / end"]) --> T["Step by a person"]
  T --> D{"Decision?"}
  D -- Yes --> P["Problem step<br/>(AS-IS)"]
  D -- No --> Y["System step<br/>(TO-BE)"]
  Y -.->|occasionally| X["Side activity"]

  class P pain
  class Y sys
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
  classDef sys fill:#d6f5e0,stroke:#2a8a4a,color:#000
```

| Shape | Meaning |
|---|---|
| Rounded box | Start or end of the process (the trigger or the result) |
| Rectangle | A step someone performs |
| Diamond | A decision; the arrows are labelled with the answers |
| 🟥 Red box | A step where a problem happens today (AS-IS only) |
| 🟩 Green box | A step done by the system (TO-BE only) |
| Dashed arrow | Something that happens occasionally or on a different schedule |
| Labelled box around steps | A **lane** — the actor who performs those steps |

### Each process section contains

1. **Header table** — trigger, actors, result, and sources or release.
2. **Diagram** — the flow across actors.
3. **Step table** — each step's letter from the diagram, who does it and what happens; plus the pain point (AS-IS) or what changes and which business rules apply (TO-BE).

### Reading order

Start with the **Overview** table at the top of each document, then open the process you need. Read AS-IS and TO-BE for the same `P-xx` side by side to see what the system changes. The TO-BE document ends with **Pain points resolved** and **Points resolved during TO-BE modelling**.

## 4. Releases

A release is a version of the software delivered to users. The project is delivered in two releases within the 6-month budget ([Problem Statement §7](../discovery/01-problem-statement.md#7-scope)):

| Release | Contents |
|---|---|
| **R1 — MVP** | Scheduling: doctor schedules, booking, rescheduling, check-in, no-shows |
| **R2** | Payments & reporting: payments, partial payments, discounts, insurance recording, revenue reports |

Every process and business rule is tagged with the release it belongs to.

## 5. Conventions

### IDs

| Prefix | Meaning | Defined in |
|---|---|---|
| `P-xx` | Process | AS-IS / TO-BE process models |
| `BR-<area>-xx` | Business rule | Business Rules Catalog |
| `BRQ-xx` | Business requirement | BRD |
| `UC-xx` | Use case | SRS |
| `FR-<area>-xx` | Functional requirement | SRS |
| `NFR-<area>-xx` | Non-functional requirement | SRS |
| `PP-xx` | Pain point | Problem Statement §3 |
| `F-xx` | Interview finding | Interview notes index |
| `CBR-xx` | Candidate rule from interviews | Interview notes index |
| `BO-xx` | Business objective | Problem Statement §6 |

IDs never change or get reused, so references stay valid.

### Baselined documents

A ✅ **baselined** document has been approved by the sponsor. It is changed only through a **Change request** issue that the sponsor approves (example: [#29](https://github.com/AmrUIWizard/clinic-system/issues/29)); each change bumps the version and adds a revision-history row.

### Status icons

| Icon | Meaning |
|---|---|
| ✅ | Confirmed by a stakeholder or decided in an issue |
| 🟡 | Assumed by the BA — must be confirmed |
| ❓ | Open — tracked in an issue |
| 🟥 | Pain point in a process step |
| 🟩 | System step in a TO-BE process |
| ⚠️ | Warning — e.g. a whole process is assumed |

### `§` symbol

`§` means **section**. "Problem Statement §7" = section 7 of the Problem Statement.
