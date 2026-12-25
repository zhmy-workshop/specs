---
id: SIG-021
title: Missing payment mock step after clicking "Naruči"
type: problem
status: enriched
domain: web-shop
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-021: Missing payment mock step after clicking "Naruči"

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): There is no payment mock flow — clicking **"Naruči"** finishes right away with no payment step at all. Add a payment mock step after clicking "Naruči" so checkout/payment outcomes (including approved and declined states) can be tested end-to-end.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` and workshop `admin`/`operator` (validates the full checkout and payment retry flow before a real payment gateway is wired in).
- **Why does it matter:** Without a mock payment step after "Naruči", it is impossible to test order payment states, declined-payment handling, or payment retry (`SIG-013`).
- **Evidence / Examples:**
  - App feedback (2026-12-24 / clarified 2026-12-25): *"Payment mock"* → *"there are no payment mock, when i click on naruci thats all"*.
  - `fe/src/components/OrderDrawer.tsx` (`fe` `3d6f978`) currently only copies a formatted plain-text order summary to the clipboard (`navigator.clipboard.writeText` via `drawerCopyOrder`) with no backend checkout submission or payment mock step.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
