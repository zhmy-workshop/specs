---
id: SIG-041
title: Add forgot-password and email reset-password flow for registered users
type: idea
status: enriched
domain: admin-auth
actor: buyer
reported_by: "@zhy1co"
date: 2026-12-25
promoted_to: []
---

# SIG-041: Add forgot-password and email reset-password flow for registered users

## 1. Captured Observation (Problem or Idea)
Registered users currently have no self-service way to recover access if they forget their password. Because passwords are stored as one-way Argon2id hashes (never plaintext or reversible encryption), neither users nor admins can look up an existing password.

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (and workshop `admin`/`operator` accounts sharing unified auth).
- **Why does it matter:** Without a reset flow, any forgotten password locks the user out permanently until manual intervention.
- **Proposed direction:**
  - Add a *"Forgot password?"* link in `AuthModal` (login tab).
  - Add `POST /api/v1/auth/forgot-password` (always returns `200` to prevent email enumeration, rate-limited) issuing a time-limited, single-use hashed reset token via email.
  - Add `POST /api/v1/auth/reset-password` validating the token, updating the Argon2id password hash, revoking active sessions, and clearing the token.
  - Pairs naturally with `SIG-011` (email confirmation) and `SIG-012` (change password tab).

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
