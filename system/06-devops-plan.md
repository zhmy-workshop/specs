# DevOps & Deployment Plan — žmi_radionica (`zhmy_workshop`)

> **Status:** Living Source of Truth
> **Last Updated:** 2026-12-16

---

## 1. Repository & Branching Model (All Repos)

Every repository (`specs`, `fe`, and future `be`, `job-prep-service`, `printer-service`, `cnc-service`, `deploy`) follows the same branch protection flow:

```text
feature/TASK-NNN-*  ──(PR + CI)──▶  dev (protected)  ──▶  release/vX.Y.Z  ──(PR + CI)──▶  main (protected)
```

- **`main`:** Production branch. Only accepts PRs from `release/*` (or `hotfix/*`) with passing CI.
- **`dev`:** Integration branch. Accepts PRs from `feature/*` with passing CI.
- **Versioning:** Semantic Versioning tags (`vX.Y.Z`) per repo so `deploy` can pin exact tested versions of each service.

---

## 2. Independent Deployment Strategy (Single-Service Change)

Because each deployable unit lives in its own repository:
- **Change in `fe` only:** `fe` CI builds `dist/` (or `fe` Docker image) and deploys static assets / `fe` container. `be` and `job-prep-service` are untouched.
- **Change in `be` only:** `be` CI runs tests + DB migration check, builds `be` Docker image, and rolls out `be` container only.
- **Change in `job-prep-service` only:** `job-prep-service` CI builds worker image/package; the workshop machine pulls the new version and restarts the worker daemon.
- **Change in `specs` only:** No runtime redeployment; triggers documentation/contract review.

---

## 3. Environments

| Environment | Purpose | Deployed Services | Hosting Target |
|---|---|---|---|
| **Local Dev** | Developer machine | `fe` (`npm run dev`), plus `deploy/docker-compose.dev.yml` for `be`, DB, Queue, MinIO, `job-prep-service` | Local Docker / Node |
| **Staging** *(Planned)* | Pre-release integration & test orders | `dev` branch builds of `fe`, `be`, staging DB/Queue/Storage | `TBD` |
| **Production** | Live **žmi_radionica** store & workshop | `main` branch releases of `fe`, `be`, managed DB/Queue/Storage + Workshop PC running `job-prep-service` | `TBD` (Cloud VPS / Managed PaaS + Local Workshop Machine) |

---

## 4. Current Live CI/CD (`fe`)
- **Build Command:** `npm run build` (`tsc --noEmit && vite build`)
- **CI Checks:** `Build & Typecheck` + `Branch Flow Guard` (configured in `fe/.github/`)
- **Hosting:** `TBD` (Static SPA output in `fe/dist/`)

---

## 5. Planned Infrastructure & Operations (`be` + `job-prep-service`)

### 5.1 Packing Into 1 System (`deploy` Repo — Planned)
- Maintain a `deploy` repository containing:
  - `docker-compose.yml` for local full-stack spin-up and single-host VPS deployment.
  - `.env.example` documenting every required environment variable (never commit real secrets).
  - Reverse proxy config (e.g., Caddy or Nginx) routing `/` → `fe` and `/api/*` → `be` over HTTPS.

### 5.2 Remote Workshop Machine (`job-prep-service`)
- Runs as a Docker container or system service (`systemd` / Windows Service) on the workshop PC.
- **Network Security:** Connects **outbound-only** over TLS to the cloud Queue/API and Object Storage using a scoped machine API key/token. No public ports opened on the workshop router.
- **Auto-Restart & Health:** Configured with `restart: unless-stopped` and periodic heartbeat reporting to `be` so Admin UI can show whether the workshop machine is `ONLINE` or `OFFLINE`.

### 5.3 Secrets, Backups & Observability *(Planned)*
- **Secrets:** Managed via environment variables / secret manager (DB credentials, JWT signing key, S3 keys, worker token).
- **Backups:** Automated daily encrypted backups of Primary DB + lifecycle retention policy on Object Storage fabrication artifacts.
- **Logs & Alerts:** Structured JSON logs per service; alert workshop owner on failed fabrication jobs or dead-letter queue entries.
