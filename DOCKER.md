# Docker Deployment & Development Guide

This repository includes a production-grade, containerized setup for the full-stack application (**PostgreSQL 16**, **NestJS API**, and **React 19 + Vite Frontend**) using Docker and Docker Compose.

---

## 🏗️ Architecture Overview

```
                      ┌────────────────────────────────────────┐
                      │              Docker Host               │
                      │                                        │
                      │  Port 80 (Prod) / Port 5173 (Dev)      │
                      │                   │                    │
                      │                   ▼                    │
                      │       ┌──────────────────────┐         │
                      │       │  excavation-frontend │         │
                      │       │  (Nginx / Vite HMR)  │         │
                      │       └──────────┬───────────┘         │
                      │                  │ /api reverse proxy  │
                      │                  ▼                     │
                      │       ┌──────────────────────┐         │
                      │       │  excavation-backend  │◄─Port 3000
                      │       │    (NestJS API)      │         │
                      │       └──────────┬───────────┘         │
                      │                  │ TCP :5432           │
                      │                  ▼                     │
                      │       ┌──────────────────────┐         │
                      │       │    excavation-db     │◄─Port 5433
                      │       │ (PostgreSQL 16 Alpine│         │
                      │       └──────────────────────┘         │
                      │                   │                    │
                      │                   ▼                    │
                      │      Volume: postgres_data             │
                      └────────────────────────────────────────┘
```

---

## ⚡ Quick Start

### 1. Development Mode (with Live Hot-Reloading)
Runs all services with source code bind-mounted. Edits in `backend/` or `frontend/` instantly trigger hot reload inside the containers.

```bash
# Using npm script:
npm run docker:dev

# Or directly with Docker Compose:
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

* **Frontend:** `http://localhost:5173`
* **Backend API & Swagger Docs:** `http://localhost:3000/api/docs`
* **PostgreSQL (Host connection):** `localhost:5433`

---

### 2. Production Mode (Optimized Nginx & Node Build)
Compiles production bundles, runs an optimized Nginx server on port 80 with SPA fallback routing, and runs the compiled NestJS backend.

```bash
# Using npm script:
npm run docker:prod

# Or directly with Docker Compose:
docker compose up --build -d
```

* **Production Website:** `http://localhost/` (Port 80)
* **Backend API:** `http://localhost:3000/api`
* **Swagger API Documentation:** `http://localhost:3000/api/docs`
* **PostgreSQL:** `localhost:5433`

---

## 🛠️ Management & Useful Commands

| Command | Description |
|---|---|
| `npm run docker:up` | Start containers in background (production mode) |
| `npm run docker:dev` | Start containers with hot-reloading (development mode) |
| `npm run docker:down` | Stop and remove running containers |
| `npm run docker:logs` | Follow live container logs across all services |
| `npm run docker:build` | Rebuild container images without starting |

---

## 🗄️ Database Migrations & Seeding

The backend container uses an automatic entrypoint script ([docker-entrypoint.sh](file:///home/ditsdev158/excavation-civil-siteworks/backend/docker-entrypoint.sh)) that runs on container startup:
1. `npx prisma generate` (Generates Prisma Client engine)
2. `npx prisma migrate deploy` (Applies all pending PostgreSQL migrations)
3. `npm run seed` (Seeds super admin user, machinery catalog, site settings, and services if `SEED_DATABASE=true`)

### Manual Database Operations

* **Access PostgreSQL CLI (psql):**
  ```bash
  docker exec -it excavation-db psql -U excavation_siteworks -d excavation_siteworks
  ```

* **Manually Run Seed Script:**
  ```bash
  docker exec -it excavation-backend npm run seed
  ```

* **Create a New Migration inside Container:**
  ```bash
  docker exec -it excavation-backend npx prisma migrate dev --name <migration_name>
  ```

---

## 🔒 Environment Configuration

Copy [.env.docker.example](file:///home/ditsdev158/excavation-civil-siteworks/.env.docker.example) to `.env` to customize credentials, ports, or secrets:

```env
POSTGRES_USER=excavation_siteworks
POSTGRES_PASSWORD=Sagar@12345
POSTGRES_PASSWORD_ENCODED=Sagar%4012345
POSTGRES_DB=excavation_siteworks
DB_PORT=5433

BACKEND_PORT=3000
JWT_SECRET=ecs_super_secret_jwt_key_2026_dev
SEED_DATABASE=true

FRONTEND_PORT=80
FRONTEND_URL=http://localhost
```

---

## 🧹 Cleaning Up Docker Resources

To stop containers and delete the database volume to start fresh:

```bash
docker compose down -v
```
