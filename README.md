# ECS — Excavation & Civil Siteworks

> **Enterprise Full-Stack Web Application & Management Portal for Heavy Earthmoving, Civil Infrastructure, and Site Preparation.**

Inspired by industry leaders including [Lalonde Excavation](https://lalondeexcavation.com/), **ECS** is built with high-contrast industrial aesthetics, conversion-focused user journeys, and robust full-stack architecture powered by **NestJS**, **React 19**, **PostgreSQL 16**, and **Prisma ORM**.

---

## 🏗️ System Architecture & Tech Stack

```
excavation-civil-siteworks/
├── frontend/                  # React 19 + TypeScript + Vite + Tailwind CSS v4
│   ├── src/
│   │   ├── components/        # Navbar, Footer, WhatsAppButton, SEOHelmet, Admin components
│   │   ├── pages/             # Public Pages (Home, About, Services, Projects, Equipment, Quote, Contact)
│   │   │   └── admin/         # Secure Admin Portal (Dashboard, Enquiries, Services, Projects, Equipment, Settings, Users)
│   │   ├── context/           # AuthContext (JWT session management)
│   │   ├── services/          # Axios API client with automatic JWT token & interceptors
│   │   └── types/             # Shared TypeScript type definitions
├── backend/                   # NestJS 12 + TypeScript + Express
│   ├── prisma/                # Prisma schema (11 relational models) & seed scripts
│   ├── src/
│   │   ├── auth/              # JWT authentication, bcrypt hashing, RolesGuard
│   │   ├── dashboard/         # Aggregated KPI metrics & recent activity feeds
│   │   ├── enquiries/         # Public lead capture & Admin enquiry lifecycle management
│   │   ├── services/          # Core services catalog & CRUD
│   │   ├── projects/          # Showcase portfolio & before/after case studies
│   │   ├── equipment/         # Fleet machinery tracking & status
│   │   ├── settings/          # Company metadata, contact lines, operating hours
│   │   ├── seo/               # Dynamic per-route OpenGraph & meta tags
│   │   ├── users/             # RBAC user accounts (SUPER_ADMIN, ADMIN, EDITOR)
│   │   └── audit/             # Tamper-evident administrative action logging
```

### Technology Highlights
* **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide React, React Router DOM v7, Axios.
* **Backend:** NestJS 12, Express, Passport JWT, Bcrypt, Class-Validator, Swagger OpenAPI.
* **Database:** PostgreSQL 16 on port `5433` with connection pool and Prisma ORM 6.19.

---

## 🌟 Key Features & Conversion Architecture

### 1. Lalonde Excavation-Inspired Public Experience
* **Top Announcement Bar:** Regional coverage, licensed/bonded/insured trust badges, operating hours, and direct click-to-call hotline (`360.328.8669`).
* **Hero Section:**
  * Trust pill: `★ 5.0 Star Rated • Licensed, Bonded & Insured`
  * High-contrast bold typography with industrial amber accents
  * Dual primary CTAs: *"Get My Free Estimate"* + *"See Excavation Results"*
  * Trust stat counters: **20+** Years Experience, **500+** Projects Delivered, **< 2 hrs** Response Time, **5.0 ★** Google Rating.
* **Why Choose Us / Owner's Promise:** 4 core value pillars (*Modern Equipment*, *Safety-First Approach*, *Clean Job Sites*, *Environmental Respect*) and superintendent leadership guarantee.
* **Core Capabilities Grid:** Residential, Commercial, Civil, and Environmental service cards with quick bid requests.
* **Our Proven 4-Step Process:**
  1. *Free On-Site Assessment*
  2. *Tailored Scope & Quote*
  3. *Excavation Begins*
  4. *Clean Site & Sign-Off*
* **Recent Results Portfolio:** Filterable showcase with project scope, duration, volume moved, and high-res imagery.
* **Verified Customer Reviews:** 5-star testimonials with client names and project scopes.
* **Interactive FAQ Accordion:** Instant answers regarding site surveys, utility locates (811), permits, and equipment access.
* **High-Converting Estimate Request Form:** Project type selector, postal code/location, project dimensions, and interactive timeline chips (*Within 1 month*, *Within 3 months*, *Within 6 months*, *Just planning ahead*).

### 2. Enterprise Admin Management Portal (`/admin`)
* **Secure JWT Authentication:** Cookie and bearer header support with role-based permissions (`SUPER_ADMIN`, `ADMIN`, `EDITOR`).
* **Interactive KPI Dashboard:** Real-time enquiry counts, active equipment utilization, project status, and audit log history.
* **Lead / Enquiry Management:** Full lifecycle tracking (`NEW` -> `CONTACTED` -> `QUOTATION_SENT` -> `CONVERTED` -> `CLOSED`) with internal notes.
* **Content Management System (CMS):**
  * **Services:** Create, edit, feature, and reorder core civil and earthmoving services.
  * **Projects:** Publish case studies with before/after photos and specifications.
  * **Equipment Fleet:** Manage excavators, dozers, laser graders, and track availability status.
  * **Site Settings:** Edit company phone, emergency hotline, dispatch address, and business hours.
  * **SEO Engine:** Update per-page meta titles, descriptions, and OpenGraph tags dynamically.
  * **User Administration:** Invite and manage staff with granular role permissions.

---

## 🚀 Getting Started

### 1. Prerequisites
* **Node.js:** v20+ / v22+
* **npm:** v10+
* **PostgreSQL:** v16

### 2. Database Configuration
The application runs on a dedicated PostgreSQL 16 cluster configured with the user-provided credentials:
* **Host:** `127.0.0.1`
* **Port:** `5433`
* **Database:** `excavation_siteworks`
* **Username:** `excavation_siteworks`
* **Password:** `Sagar@12345`

The database connection string in `backend/.env`:
```env
DATABASE_URL="postgresql://excavation_siteworks:Sagar%4012345@127.0.0.1:5433/excavation_siteworks?schema=public"
```

To initialize or migrate the database:
```bash
cd backend
npx prisma migrate dev --name init
npm run seed
```

### 3. Starting the Monorepo

To run both backend and frontend concurrently:
```bash
npm run dev
```

* **Frontend Public Portal:** [http://localhost:5173](http://localhost:5173)
* **Backend API Base:** [http://localhost:3000/api](http://localhost:3000/api)
* **Interactive Swagger UI:** [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

---

## 🔐 Admin Portal Access

Navigate to [http://localhost:5173/admin/login](http://localhost:5173/admin/login):

| Field | Default Value | Role |
|---|---|---|
| **Email** | `admin@ecs.com` | `SUPER_ADMIN` |
| **Password** | `Admin@12345` | Full administrative rights |

---

## 📡 API Catalog Summary

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/services` | List published services | Public |
| `GET` | `/api/projects` | List published projects | Public |
| `GET` | `/api/equipment` | List public machinery fleet | Public |
| `POST` | `/api/enquiries` | Submit estimate request | Public |
| `POST` | `/api/auth/login` | Staff / Admin authentication | Public |
| `GET` | `/api/admin/dashboard/overview` | Aggregated dashboard metrics | JWT (Admin) |
| `GET` | `/api/admin/enquiries` | List all customer leads | JWT (Admin) |
| `PATCH`| `/api/admin/enquiries/:id/status`| Update lead status | JWT (Admin) |
| `POST` | `/api/admin/enquiries/:id/notes` | Add staff internal note | JWT (Admin) |
| `POST` | `/api/admin/services` | Create new service | JWT (Admin) |
| `POST` | `/api/admin/projects` | Create new showcase project | JWT (Admin) |
| `POST` | `/api/admin/equipment` | Add heavy equipment machine | JWT (Admin) |
| `PATCH`| `/api/admin/settings` | Update company information | JWT (Super Admin) |
| `GET` | `/api/users` | List staff accounts | JWT (Super Admin) |

Full OpenAPI specification is available at `http://localhost:3000/api/docs`.

---

## 🐳 Docker Deployment & Development

The entire monorepo is fully containerized with **Docker** and **Docker Compose** across PostgreSQL 16, NestJS API, and React 19 Frontend.

### Quick Commands

```bash
# Start with live hot-reloading (Development Mode)
npm run docker:dev

# Start in production mode (Optimized Nginx + Node build)
npm run docker:prod

# Stop all containers
npm run docker:down

# View live logs
npm run docker:logs
```

For complete architecture details, port mappings, database operations, and volume persistence, see the [Docker Documentation](file:///home/ditsdev158/excavation-civil-siteworks/DOCKER.md).

---

## 📦 Production Build

To produce optimized production bundles:

```bash
# Build both frontend and backend
npm run build

# Or individually
npm --prefix backend run build
npm --prefix frontend run build
```

---

## 🛡️ License & Compliance
Built for **ECS — Excavation & Civil Siteworks**. All rights reserved.
