# Domain Test Cases — Admin Login & RBAC (`admin-auth`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

| Test ID | Linked Req | Given / Precondition | When / Action | Then / Expected Result | Type |
|---|---|---|---|---|---|
| `TC-AUTH-001` | `REQ-AUTH-001`, `REQ-AUTH-003` | Seeded active admin user | `POST /api/v1/admin/auth/login` with valid credentials | Returns `200`, sets `HttpOnly` cookie, and `GET /api/v1/admin/auth/me` returns user profile & role | Integration |
| `TC-AUTH-002` | `REQ-AUTH-001`, `REQ-AUTH-005` | Valid or invalid email | Submit wrong password repeatedly | Returns generic `401` (no user enumeration) and `429` after rate-limit threshold | Integration |
| `TC-AUTH-003` | `REQ-AUTH-004` | Logged in as `OPERATOR` | Attempt `ADMIN`-only action (e.g., delete product or manage users) | Returns `403 FORBIDDEN` | Integration |
| `TC-AUTH-004` | `REQ-AUTH-003` | Active session | `POST /api/v1/admin/auth/logout` then reuse old token | Subsequent calls to `/api/v1/admin/*` return `401` | Integration |
| `TC-AUTH-005` | `REQ-AUTH-006` | Valid scoped `ServiceToken` | Worker calls job update endpoint | Accepted (`200`); same token rejected (`403`) on human admin endpoints | Integration |
