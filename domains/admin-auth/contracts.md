# Domain Contracts — Admin Login & RBAC (`admin-auth`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

## Admin Auth Endpoints (`be` — Planned)

| Method | Path | Description | Auth |
|---|---|---|---|
| `POST` | `/api/v1/admin/auth/login` | Authenticate admin with `{ email, password }`; sets session cookie / returns user profile | Public (Rate-Limited) |
| `POST` | `/api/v1/admin/auth/logout` | Revoke current session & clear cookies | Authenticated Admin |
| `POST` | `/api/v1/admin/auth/refresh` | Rotate refresh token & issue new access token | Refresh Cookie |
| `GET` | `/api/v1/admin/auth/me` | Return current `{ id, email, displayName, role }` | Authenticated Admin |

## Error Codes
- `401 UNAUTHORIZED` — Missing, expired, or invalid credentials/session.
- `403 FORBIDDEN` — Valid session, but role lacks permission for the target action.
- `429 TOO_MANY_REQUESTS` — Login rate limit exceeded.
