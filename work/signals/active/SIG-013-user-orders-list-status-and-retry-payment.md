---
id: SIG-013
title: Show user order list with status and option to pay again if declined
type: idea
status: enriched
domain: order-management
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-013: Show user order list with status and option to pay again if declined

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): Allow a user to see a list of their orders and each order's status, and give them the option to pay again if a payment was declined.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (tracks placed orders and recovers easily from declined payments) and workshop `admin`/`operator` (fewer abandoned orders and support inquiries).
- **Why does it matter:** Buyers need transparent post-checkout order tracking and a frictionless retry path whenever a payment attempt fails, rather than re-creating a custom 3D map order from scratch.
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"for user to see list of his orders and its status (can pay again if declined)"*.
  - `fe/src/components/OrderDrawer.tsx` only shows in-memory cart items with no persistent buyer order history, status tracking, or payment retry flow.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
