# žmi_radionica (`zhmy_workshop`) — Specifications & 4-Stage Spec Kit

This repository is the **single canonical specification** for the entire **`zhmy_workshop`** multi-repo system (`fe`, future `be`, `job-prep-service`, `printer-service`, `cnc-service`, and `deploy`).

> **Core Principle — Rebuildable Source of Truth vs. Change History**
> - **`system/` and `domains/` are the Living Source of Truth.** They always represent the **current state of the system** (with upcoming capabilities explicitly marked `Planned`) and are updated with every delivered change so the entire stack can be rebuilt from specifications alone.
> - **`02-explore/` Epics represent FUTURE work only.** Once an Epic is delivered, its changes are promoted into `system/` and `domains/`, and the Epic is moved to [`02-explore/archive/`](./02-explore/archive/) as a historical record of *how* we got here — **never** as the current source of truth.

---

## Repository Structure

### 1. Living Source of Truth (Current State & Rebuild Blueprint)

| Folder | Contents | Purpose |
|---|---|---|
| [`system/`](./system/) | [`01-hld.md`](./system/01-hld.md), [`02-architecture.md`](./system/02-architecture.md), [`03-diagrams/`](./system/03-diagrams/), [`04-requirements.md`](./system/04-requirements.md), [`05-test-plan.md`](./system/05-test-plan.md), [`06-devops-plan.md`](./system/06-devops-plan.md), [`07-adr/`](./system/07-adr/) | System-wide High-Level Design, Architecture, Diagrams, Master Requirements/NFRs, System Test Plan, DevOps Plan, and ADRs. |
| [`domains/`](./domains/) | [`map-studio/`](./domains/map-studio/), [`web-shop/`](./domains/web-shop/), [`admin-auth/`](./domains/admin-auth/), [`order-management/`](./domains/order-management/), [`job-prep-and-fabrication/`](./domains/job-prep-and-fabrication/), [`_TEMPLATE/`](./domains/_TEMPLATE/) | Isolated, capability-level living specs (`requirements.md`, `design.md`, `contracts.md`, `test-cases.md`). |

### 2. 4-Stage Change Workflow (Future Work & History)

```mermaid
flowchart LR
    S["1. SIGNAL\nReport ideas, buyer needs\n& workshop problems"] --> E["2. EXPLORE\nScope FUTURE Epics,\nStories & Tasks"]
    E --> G["3. GOVERN\nImplement PRs, verify QA,\nUPDATE Living Docs & Archive Epic"]
    G --> V["4. EVOLVE\nTrack real outcomes,\nprints, sales & feedback"]
    V -. "New insights" .-> S
```

| Stage | Folder | ID Prefix | Purpose |
|---|---|---|---|
| **1. Signal** | [`01-signal/`](./01-signal/) | `SIG-NNN` | Capture raw ideas, customer requests, bugs, 3D print/CNC issues, or store opportunities. |
| **2. Explore** | [`02-explore/`](./02-explore/) | `EPIC-NNN`, `STORY-NNN`, `TASK-NNN` | Scope **future work only** (deltas) with target living docs to update and acceptance criteria. Delivered Epics move to [`02-explore/archive/`](./02-explore/archive/). |
| **3. Govern** | [`03-govern/`](./03-govern/) | `GOV-NNN` | Track implementation PRs across repos, verify Definition of Done, and **promote changes into `system/` & `domains/`**. |
| **4. Evolve** | [`04-evolve/`](./04-evolve/) | `EVO-NNN` | Track real-world outcomes (physical test prints, CNC carves, wood frame fitment, buyer feedback) and spawn next Signals. |

---

## How Every Change Flows

1. **Capture a Signal:** Copy [`01-signal/_TEMPLATE.md`](./01-signal/_TEMPLATE.md) → `01-signal/SIG-NNN-short-title.md`.
2. **Explore Future Work:** Create an Epic in [`02-explore/`](./02-explore/) using [`_TEMPLATE-EPIC.md`](./02-explore/_TEMPLATE-EPIC.md), listing which `system/` and `domains/` docs the Epic will change.
3. **Implement & Govern (Mandatory Source-of-Truth Update):**
   - Implement Stories/Tasks in the target repo(s) (`fe`, `be`, `job-prep-service`, etc.) via `feature/TASK-NNN-*` → `dev` → `release/vX.Y.Z` → `main`.
   - Record verification in [`03-govern/GOV-NNN-*.md`](./03-govern/).
   - **Update `system/` and `domains/`** (`HLD`, `Architecture`, `Diagrams`, `Requirements`, `Contracts`, `Test Plan`, `DevOps Plan`, `ADRs`) so they reflect the new current state.
   - When all Stories in an Epic are delivered, move the Epic to [`02-explore/archive/`](./02-explore/archive/).
4. **Evolve:** Record physical workshop & buyer outcomes in [`04-evolve/EVO-NNN-*.md`](./04-evolve/).

---

## Branching & Protection Model (All Repos)

```text
feature/TASK-NNN-*  ──(PR + CI)──▶  dev (protected)  ──▶  release/vX.Y.Z  ──(PR + CI)──▶  main (protected)
```

## Status Labels
- `Signal`: `new` · `triaged` · `promoted` · `parked`
- `Explore`: `draft` · `ready` · `in-progress` · `archived` *(moved to `02-explore/archive/`)*
- `Govern`: `implementing` · `in-review` · `verified`
- `Evolve`: `observing` · `validated` · `iterating`
