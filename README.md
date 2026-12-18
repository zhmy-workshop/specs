# žmi_radionica (`zhmy_workshop`) — Specifications & Ontology Control Plane

This repository is the **single canonical specification** for the entire **`zhmy_workshop`** multi-repo system (`fe`, future `be`, `job-prep-service`, `printer-service`, `cnc-service`, and `deploy`).

> **Core Principle — Living Source of Truth vs. Reusable Stage Skills vs. Working Folders**
> - **`ontology/`, `system/`, and `domains/` are the Living Source of Truth.** They always represent the **current state of the system** so the entire stack can be rebuilt from specifications alone.
> - **`01-signal/` through `04-evolve/` hold ONLY reusable stage skills (`SKILL.md`) and templates.** No work items live flat inside those folders.
> - **`work/` holds all active and completed working folders**, strictly organized into hierarchical subdirectories per initiative/story (`active/` vs `done/`/`archive/`).

---

## 1. Repository Structure

### Living Source of Truth (Current State & Rebuild Blueprint)
- [`ontology/`](./ontology/) — Modeled semantic schemas (`domains.yaml`, `actors-and-repos.yaml`, `entities.yaml`, `contracts.yaml`, `actions.yaml`) + compiled property graph & report in [`ontology/dist/`](./ontology/dist/ONTOLOGY-REPORT.md)
- [`system/`](./system/) — [`01-hld.md`](./system/01-hld.md), [`02-architecture.md`](./system/02-architecture.md), [`03-diagrams/`](./system/03-diagrams/), [`04-requirements.md`](./system/04-requirements.md), [`05-test-plan.md`](./system/05-test-plan.md), [`06-devops-plan.md`](./system/06-devops-plan.md), [`07-adr/`](./system/07-adr/), [`08-user-journeys.md`](./system/08-user-journeys.md)
- [`domains/`](./domains/) — [`map-studio/`](./domains/map-studio/), [`web-shop/`](./domains/web-shop/), [`admin-auth/`](./domains/admin-auth/), [`order-management/`](./domains/order-management/), [`job-prep-and-fabrication/`](./domains/job-prep-and-fabrication/), [`_TEMPLATE/`](./domains/_TEMPLATE/)

### Reusable Stage Skills & Templates (`01`–`04`)
- [`01-signal/`](./01-signal/SKILL.md) — Stage 1 Skill + `_TEMPLATE.md`
- [`02-explore/`](./02-explore/SKILL.md) — Stage 2 Skill + `_TEMPLATE-EPIC.md`, `_TEMPLATE-STORY.md`
- [`03-govern/`](./03-govern/SKILL.md) — Stage 3 Skill + `_TEMPLATE.md`, `_TEMPLATE-TASK.md`
- [`04-evolve/`](./04-evolve/SKILL.md) — Stage 4 Skill + `_TEMPLATE.md`

### Hierarchical Working Folders (`work/`)
- `work/signals/{active,done}/` — Captured/enriched vs. explored/parked Signals (`SIG-NNN-*.md`)
- `work/explore/{active,archive}/<EPIC-or-STORY-folder>/` — Future Epics, Rolling-Wave Iterations, and Stories (archived once promoted into Living Docs)
- `work/govern/{active,done}/<STORY-or-GOV-folder>/` — Task Plans (`TASK-NNN`), execution states (`pending-planning → planned → implementing → validating → done`), and Gov verification gates
- `work/evolve/{active,validated}/` — Live production & physical workshop outcome logs (`EVO-NNN-*.md`)

### Ontology Control Plane (`tools/ontology/`)
- `npm run ontology:build` — Validate & compile `ontology/dist/ontology-graph.json` + `ONTOLOGY-REPORT.md`
- `npm run ontology:ui` — Interactive browser Graph Explorer, Blast Radius, and Health UI (`http://127.0.0.1:4173/`)
- `npm run ontology:mcp` — `zhmy-ontology` stdio MCP server for Antigravity agents across all repos

---

## 2. Branching & Protection Model (All Repos)

```text
feature/TASK-NNN-*  ──(PR + CI)──▶  dev (protected)  ──▶  release/vX.Y.Z  ──(PR + CI)──▶  main (protected)
```
