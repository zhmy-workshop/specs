# Domain Design — Admin Login & RBAC (`admin-auth`)

> **Status:** Planned
> **Last Updated:** 2026-12-16

## Purpose & Boundaries
`admin-auth` owns authentication and authorization for workshop staff (human users) and remote workshop services (machine tokens).

## Core Entities *(Planned)*
- `AdminUser`: `id`, `email` (unique), `passwordHash`, `displayName`, `role` (`ADMIN` | `OPERATOR`), `active`, `lastLoginAt`, `createdAt`.
- `AdminSession` / `RefreshToken`: `id`, `userId`, `tokenHash`, `expiresAt`, `revokedAt`, `userAgent`, `ipAddress`.
- `ServiceToken`: `id`, `name` (e.g., `workshop-pc-job-prep`), `tokenHash`, `scopes[]` (`jobs:pull`, `jobs:update`), `lastSeenAt`, `revokedAt`.

## Key Flows
1. **Admin Login:** `fe` submits credentials to `POST /api/v1/admin/auth/login` → `be` verifies password hash & rate limits → sets `HttpOnly` session/JWT cookies → `fe` redirects to `/admin/orders`.
2. **Route Protection (`fe` & `be`):** Every `/api/v1/admin/*` endpoint enforces valid session + required role (`ADMIN` / `OPERATOR`). Unauthenticated requests return `401`; insufficient role returns `403`.
3. **Worker Auth:** `job-prep-service` sends `Authorization: Bearer <SERVICE_TOKEN>` on worker endpoints; `be` verifies scope and updates `lastSeenAt` heartbeat.
