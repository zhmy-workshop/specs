# Delivered Epics Archive (Historical Record Only)

> **Important:** Files in this folder are **NOT the source of truth** for the current state of `zhmy_workshop`.

They preserve historical context on *why* and *how* past milestones were broken down and delivered.

For the **current, rebuildable specification** of the system, always read:
- [`../../system/`](../../system/01-hld.md) — High-Level Design, Architecture, Diagrams, Master Requirements, Test Plan, DevOps Plan, ADRs
- [`../../domains/`](../../domains/) — Per-domain Requirements, Design, Contracts, and Test Cases

## Archiving Rule
Move an Epic from `02-explore/EPIC-NNN-*.md` into `02-explore/archive/` **only after**:
1. All Stories/Tasks in the Epic are delivered and verified in `03-govern/GOV-NNN-*.md`.
2. Every affected document in `system/` and `domains/` has been updated to reflect the delivered state.
