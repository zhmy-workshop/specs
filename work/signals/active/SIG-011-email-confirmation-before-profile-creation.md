---
id: SIG-011
title: Send email confirmation link before finalizing user profile creation
type: idea
status: enriched
domain: web-shop
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-011: Send email confirmation link before finalizing user profile creation

## 1. Captured Observation (Problem or Idea)
From hands-on app feedback (`fe`): When creating a username/account, send an email confirmation link to the user's email address so the user needs to confirm it before the profile is created.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (confirms ownership of their email before an account/profile is activated) and workshop `admin` (prevents unverified/spam profiles).
- **Why does it matter:** Verifying email before finalizing profile creation protects account integrity and prepares the storefront for authenticated buyer features such as profile management (`SIG-012`) and order history (`SIG-013`).
- **Evidence / Examples:**
  - App feedback (2026-12-24): *"when creating username and send email confirmstion link to mail so user needs to confirm it before creation of peofile"*.
  - `fe` currently has no buyer registration or email verification flow; `ontology/domains.yaml` only models `admin-auth` for staff.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
