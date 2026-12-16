# Domain Requirements — Admin Login & RBAC (`admin-auth`)

> **Status:** Planned
> **Last Updated:** 2026-12-16
> **Owner Repo(s):** `fe` (Admin Login UI), `be` (Auth endpoints & middleware)

---

## Functional Requirements

| ID | Priority | Requirement | Status |
|---|---|---|---|
| `REQ-AUTH-001` | Must | Workshop administrators can sign in via email/username + password on a dedicated Admin Login view (`/admin/login`). | **Planned** |
| `REQ-AUTH-002` | Must | Passwords must be stored using strong one-way hashing (`Argon2id` or `bcrypt`) — never plaintext or reversible encryption. | **Planned** |
| `REQ-AUTH-003` | Must | Authenticated sessions use short-lived access tokens (`HttpOnly`, `Secure`, `SameSite=Lax/Strict` cookie or bearer JWT) with refresh/logout revocation support. | **Planned** |
| `REQ-AUTH-004` | Must | Support role-based access control (RBAC) with at least `ADMIN` (full control: catalog, orders, users, settings) and `OPERATOR` (view orders, download fabrication files, update fabrication/shipping status). | **Planned** |
| `REQ-AUTH-005` | Must | Protect login endpoint against brute-force attacks with rate limiting and failed-attempt logging. | **Planned** |
| `REQ-AUTH-006` | Must | Machine-to-machine authentication (scoped API token) for `job-prep-service` (and future `printer-service` / `cnc-service`) separate from human admin credentials. | **Planned** |

## Out of Scope (v1)
- Public customer account registration / buyer login (buyers check out as guests with order tracking token).
- Social OAuth login for admins.
