# Project Plan

## Overview

IGEMS (IT Governance & Employee Management System) is an internal IT-department portal for IT staff, supervisors, and directors. This project is a full rewrite of an existing PHP/MySQL application into a modern Next.js 15 stack while preserving the existing MariaDB data model and business rules exactly.

The application covers nine functional modules plus lookup administration:

1. **Dashboard** — role-scoped KPI cards, recent tickets, personal notifications.
2. **IT Tickets** — full helpdesk ticketing with `TKT-YYYY-NNNNN` numbering, comments, SLA tracking, and a Delayed status that pauses the SLA clock.
3. **Knowledge Base** — articles with categories, tags, keywords, visibility levels, and a draft/active/archive lifecycle.
4. **Onboarding** — per-employee onboarding instances built from named checklist templates with task completion tracking.
5. **Offboarding** — mirror of Onboarding for departures, with a departure date.
6. **Asset Management** — asset catalog, status lifecycle, assignment history, and remote-deployment flag.
7. **SLA Reports** — response/resolution SLA analytics with configurable per-priority targets.
8. **Governance Profiles** — role-based IT provisioning profiles (AD groups, software, equipment, shared folders, distribution lists) with draft/active/archive lifecycle.
9. **System Admin** — employee and role management.
10. **Lookup Tables** — registry-driven CRUD for all reference tables.

### Authorization model (preserved from existing system)

Five roles ordered by privilege id: Employee (1), Supervisor (2), Director (3), IT Staff (4), IT Admin (5). A user's effective privilege is the **maximum** role id assigned to them. Navigation and data scope follow this hierarchy:

- **Employee**: Dashboard, Tickets (own only), Knowledge Base.
- **Supervisor (>=2)**: adds Onboarding, Offboarding, Asset Management; ticket scope = own + department.
- **Director (>=3)**: adds SLA Reports; ticket scope = department.
- **IT Staff (>=4)**: adds Governance Profiles; ticket scope = all; can be assigned tickets.
- **IT Admin (>=5)**: adds System Admin and Lookup Tables; full access; only role that can edit SLA targets and lookups.

Authentication is Microsoft Entra ID (Azure AD) SSO in production and a credentials-based employee-picker bypass in dev mode (`AUTH_DEV_MODE=true`).

## Architecture

- **Rendering**: Next.js 15 App Router. Pages are React Server Components by default; data is fetched directly in server components and server actions via a shared Drizzle client. Client Components (`"use client"`) are used only for interactive widgets (filters, modals, dual-list selectors, dismissible notifications).
- **Data access**: A single Drizzle ORM instance over a pooled `mysql2` connection (`src/lib/db/index.ts`). All schema lives in `src/lib/db/schema.ts`. No raw SQL except for the atomic ticket-number sequence and full-text search.
- **Mutations**: Next.js Server Actions for form posts (create/update/delete, task toggles, assignment), and Route Handlers (`app/api/**`) for programmatic/JSON endpoints (CSV export, lookup CRUD, notification read, SLA data, dev auth user list). Every mutation path validates input with Zod and enforces the role model server-side.
- **Auth**: NextAuth.js v5 with a Microsoft Entra ID provider and a Credentials provider (dev bypass). A session callback loads the employee record + all role assignments and computes `maxRoleId`. A `requireRole(minRoleId)` helper and a `getSessionUser()` helper centralize authorization. Middleware (`src/middleware.ts`) gates all routes except `/login` and `/api/auth/*`.
- **Authorization scope**: A `ticketScope(user)` helper returns a Drizzle `where` fragment implementing the own/department/all rules so every ticket query and KPI count stays consistent.
- **SLA engine**: Pure functions in `src/lib/sla.ts` compute elapsed time minus `slaPauseMinutes`, compare against the active `slaPolicies` row for the ticket's priority, and classify each ticket as On Track / At Risk (>=75% elapsed) / Breached. Entering Delayed sets `delayedAt`; leaving Delayed accumulates the delta into `slaPauseMinutes`. First IT response (a comment by a non-submitter IT user) stamps `firstResponseAt`.
- **Ticket numbering**: An atomic per-year counter table (`ticket_sequences`) updated via the `LAST_INSERT_ID(last_seq + 1)` upsert pattern — no locks, no `COUNT(*)`.
- **Audit + notifications**: An `auditLog()` helper writes CREATE/UPDATE/DELETE rows with JSON diffs; a `notify()` helper writes per-employee notifications and `dispatchEmail()` (Nodemailer/Office 365) sends transactional mail.
- **Styling**: Tailwind CSS v4 with CSS custom properties as design tokens defined in `src/app/globals.css`. Shared primitives (Badge, Card, Table, Button, StatCard) live in `src/components/ui`.

## Tech Stack

- **Framework**: Next.js 15 (App Router, React Server Components, Server Actions)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 + CSS design tokens
- **Database**: MariaDB (database name `igems01`) via the `mysql2` driver (connection pool)
- **ORM**: Drizzle ORM + drizzle-kit (migrations & introspection)
- **Auth**: NextAuth.js v5 — Microsoft Entra ID provider (prod) + Credentials provider (dev bypass)
- **Validation**: Zod
- **Email**: Nodemailer over Office 365 / Outlook SMTP (`smtp.office365.com:587`, STARTTLS)
- **Runtime**: Node.js 20+

## Folder Structure

```
igems01/
├── PLAN.md
├── DESIGN.md                      # produced in Stage 2
├── .env.example
├── .env.local                     # not committed
├── package.json
├── tsconfig.json
├── next.config.ts
├── drizzle.config.ts
├── postcss.config.mjs
├── middleware.ts                  # at src/ root
├── drizzle/                       # generated SQL migrations
├── public/                        # static assets, icons
└── src/
    ├── middleware.ts              # route auth gate
    ├── auth.ts                    # NextAuth v5 config + handlers
    ├── app/
    │   ├── globals.css            # Tailwind v4 + design tokens
    │   ├── layout.tsx             # root layout
    │   ├── (auth)/
    │   │   └── login/page.tsx
    │   ├── (app)/                 # authenticated shell (sidebar + header)
    │   │   ├── layout.tsx
    │   │   ├── dashboard/page.tsx
    │   │   ├── tickets/
    │   │   │   ├── page.tsx
    │   │   │   ├── new/page.tsx
    │   │   │   ├── [id]/page.tsx
    │   │   │   └── actions.ts
    │   │   ├── kb/
    │   │   │   ├── page.tsx
    │   │   │   ├── new/page.tsx
    │   │   │   ├── [id]/page.tsx
    │   │   │   ├── [id]/edit/page.tsx
    │   │   │   └── actions.ts
    │   │   ├── onboarding/
    │   │   │   ├── page.tsx
    │   │   │   ├── start/page.tsx
    │   │   │   ├── [id]/page.tsx
    │   │   │   └── actions.ts
    │   │   ├── offboarding/
    │   │   │   ├── page.tsx
    │   │   │   ├── start/page.tsx
    │   │   │   ├── [id]/page.tsx
    │   │   │   └── actions.ts
    │   │   ├── assets/
    │   │   │   ├── page.tsx
    │   │   │   ├── new/page.tsx
    │   │   │   ├── [id]/page.tsx
    │   │   │   └── actions.ts
    │   │   ├── sla/
    │   │   │   ├── page.tsx
    │   │   │   ├── config/page.tsx
    │   │   │   └── actions.ts
    │   │   ├── governance/
    │   │   │   ├── page.tsx
    │   │   │   ├── new/page.tsx
    │   │   │   ├── [id]/page.tsx
    │   │   │   ├── [id]/edit/page.tsx
    │   │   │   └── actions.ts
    │   │   └── admin/
    │   │       ├── page.tsx                # employees
    │   │       ├── employees/new/page.tsx
    │   │       ├── employees/[id]/page.tsx
    │   │       ├── lookups/page.tsx
    │   │       └── actions.ts
    │   └── api/
    │       ├── auth/[...nextauth]/route.ts
    │       ├── auth/dev-users/route.ts
    │       ├── tickets/export/route.ts
    │       ├── kb/export/route.ts
    │       ├── onboarding/export/route.ts
    │       ├── offboarding/export/route.ts
    │       ├── assets/export/route.ts
    │       ├── governance/export/route.ts
    │       ├── employees/export/route.ts
    │       ├── notifications/[id]/read/route.ts
    │       ├── sla/data/route.ts
    │       └── lookups/[table]/route.ts
    ├── components/
    │   ├── ui/                    # Badge, Card, StatCard, Button, Table, Modal, ...
    │   ├── layout/                # Sidebar, Header, NavItem, UserMenu
    │   └── shared/                # FilterBar, Pagination, ExportButton, DualListSelector, ...
    ├── lib/
    │   ├── db/
    │   │   ├── index.ts           # Drizzle client + pool
    │   │   └── schema.ts          # all tables
    │   ├── auth/
    │   │   ├── session.ts         # getSessionUser, requireRole
    │   │   └── scope.ts           # ticketScope, role helpers
    │   ├── sla.ts                 # SLA calculations
    │   ├── tickets.ts             # number generation, status transitions
    │   ├── email.ts               # Nodemailer transport + senders
    │   ├── audit.ts               # audit_log writer
    │   ├── notifications.ts       # notify()
    │   ├── csv.ts                 # CSV serialization
    │   ├── format.ts              # date/duration/initials/time-ago
    │   └── validators/            # Zod schemas per module
    └── lib/constants.ts           # role ids, status ids, enums
```

## Database Schema

Database: `igems01`, engine InnoDB, charset `utf8mb4` / `utf8mb4_unicode_ci`. All primary keys are `INT UNSIGNED AUTO_INCREMENT` unless noted. `created_at`/`updated_at` are `DATETIME` with `CURRENT_TIMESTAMP` defaults (and `ON UPDATE` for `updated_at`). This schema is carried over verbatim from the existing system including migrations 003–011.

### Reference / lookup tables

**departments** — `id` PK; `name` varchar(100) NOT NULL; `code` varchar(20) NOT NULL; `is_active` tinyint(1) default 1. UNIQUE(`code`).

**job_titles** — `id` PK; `title` varchar(150) NOT NULL; `is_active` default 1. UNIQUE(`title`).

**locations** — `id` PK; `name` varchar(150) NOT NULL; `address` varchar(255) NULL; `location_type` enum('Office','Remote Site','Warehouse','Retired Storage') default 'Office'; `is_active` default 1.

**user_roles** — `id` PK; `name` varchar(100) NOT NULL; `is_active` default 1. UNIQUE(`name`). Seed: Employee, Supervisor, Director, IT Staff, IT Admin (ids 1–5).

**ticket_categories** — `id` PK; `name` varchar(100) NOT NULL; `is_active` default 1.

**ticket_priorities** — `id` PK; `name` varchar(50) NOT NULL; `sort_order` tinyint default 0; `is_active` default 1. (Low, Medium, High, Critical.)

**ticket_statuses** — `id` PK; `name` varchar(50) NOT NULL; `sort_order` tinyint default 0; `is_active` default 1. Ids: 1 New, 2 Assigned, 3 In Progress, 4 Pending, 5 Resolved, 6 Closed, 7 Delayed (sort_order: New..Pending 1–4, Delayed 5, Resolved 6, Closed 7).

**kb_categories** — `id` PK; `name` varchar(100) NOT NULL; `is_active` default 1. (How-To, Policy, Troubleshooting, FAQ, Onboarding.)

**kb_tags** — `id` PK; `name` varchar(100) NOT NULL; `is_active` default 1. UNIQUE(`name`).

**onboarding_task_types** — `id` PK; `name` varchar(100) NOT NULL; `is_active` default 1. (HR Task, IT Task, Security Task, Manager Task.)

**share_access_levels** — `id` PK; `code` varchar(10) NOT NULL; `name` varchar(50) NOT NULL; `is_active` default 1. UNIQUE(`code`). (RW, RO, FC, NO.)

**equipment_catalog** — `id` PK; `name` varchar(100) NOT NULL; `category` varchar(100) NULL; `is_active` default 1. UNIQUE(`name`).

**software_catalog** — `id` PK; `name` varchar(150) NOT NULL; `vendor` varchar(100) NULL; `license_type` enum('Per User','Shared','Site License','Open Source','Free') default 'Per User'; `version` varchar(50) NULL; `is_active` default 1. UNIQUE(`name`).

**consumables_catalog** — `id` PK; `name` varchar(100) NOT NULL; `category` varchar(100) NULL; `unit` varchar(50) default 'Each'; `reorder_threshold` int default 5; `is_active` default 1. UNIQUE(`name`).

**ad_security_groups** — `id` PK; `name` varchar(150) NOT NULL; `description` varchar(255) NULL; `is_active` default 1. UNIQUE(`name`).

**ad_distribution_lists** — `id` PK; `name` varchar(150) NOT NULL; `email` varchar(255) NULL; `description` varchar(255) NULL; `is_active` default 1. UNIQUE(`name`).

**ad_dynamic_distribution_lists** — `id` PK; `name` varchar(150) NOT NULL; `email` varchar(255) NULL; `filter_rule` text NULL; `description` varchar(255) NULL; `is_active` default 1. UNIQUE(`name`).

**shared_folders** — `id` PK; `name` varchar(150) NOT NULL; `unc_path` varchar(255) NULL; `description` varchar(255) NULL; `is_active` default 1. UNIQUE(`name`).

### Core entity tables

**employees** — `id` PK; `entra_object_id` varchar(100) NULL UNIQUE; `upn` varchar(255) NULL UNIQUE; `employee_number` varchar(50) NULL; `first_name` varchar(100) NOT NULL; `last_name` varchar(100) NOT NULL; `display_name` varchar(200) NOT NULL; `email` varchar(255) NULL; `phone` varchar(50) NULL; `department_id` FK→departments SET NULL; `job_title_id` FK→job_titles SET NULL; `location_id` FK→locations SET NULL; `manager_id` FK→employees(self) SET NULL; `hire_date` date NULL; `status` enum('Active','Inactive','On Leave','Terminated') default 'Active'; `created_at`, `updated_at`. Indexes: department_id, status, job_title_id, location_id, manager_id.

**user_roles assignment — user_role_assignments** — `id` PK; `employee_id` FK→employees CASCADE; `role_id` FK→user_roles CASCADE; `department_id` FK→departments SET NULL (NULL = org-wide); `assigned_by` FK→employees SET NULL; `assigned_at` datetime. UNIQUE(`employee_id`,`role_id`,`department_id`).

**role_permissions** — `id` PK; `role_id` FK→user_roles CASCADE; `module` varchar(100); `can_create`/`can_read`/`can_update`/`can_close`/`can_delete` tinyint(1); `scope` enum('Own','Department','All') default 'Own'. UNIQUE(`role_id`,`module`).

**employee_job_history** — `id` PK; `employee_id` FK→employees CASCADE; `job_title_id` FK→job_titles SET NULL; `department_id` FK→departments SET NULL; `effective_date` date NOT NULL; `changed_by` FK→employees SET NULL; `notes` varchar(255) NULL.

**tickets** — `id` PK; `ticket_number` varchar(20) NOT NULL UNIQUE (`TKT-YYYY-NNNNN`); `subject` varchar(255) NOT NULL; `description` text NOT NULL; `submitter_id` FK→employees SET NULL; `department_id` FK→departments SET NULL; `category_id` FK→ticket_categories SET NULL; `priority_id` FK→ticket_priorities SET NULL; `status_id` FK→ticket_statuses SET NULL; `assigned_to_id` FK→ticket_assignments SET NULL; `resolved_at` datetime NULL; `closed_at` datetime NULL; `created_at`, `updated_at`; **SLA columns (mig 008/010)**: `first_response_at` datetime NULL; `sla_response_breached` tinyint(1) default 0; `sla_resolution_breached` tinyint(1) default 0; `sla_pause_minutes` int unsigned default 0; `delayed_at` datetime NULL. Indexes: submitter, department, status, assigned, category, priority.

**ticket_assignments** — `id` PK; `employee_id` FK→employees CASCADE; `is_active` default 1. UNIQUE(`employee_id`). (Eligible IT-tech assignees; `tickets.assigned_to_id` points here.)

**ticket_comments** — `id` PK; `ticket_id` FK→tickets CASCADE; `author_id` FK→employees SET NULL; `body` text NOT NULL; `is_internal` tinyint(1) default 0; `created_at`. Index: ticket_id.

**sla_policies** (mig 008) — `id` PK; `priority_id` FK→ticket_priorities CASCADE UNIQUE; `response_hours` decimal(5,2) default 4.00; `resolution_hours` decimal(5,2) default 24.00; `is_active` default 1; `updated_by` FK→employees SET NULL; `updated_at` timestamp.

**ticket_sequences** (mig 009) — `year` smallint unsigned PK; `last_seq` int unsigned default 0.

**notifications** — `id` PK; `employee_id` FK→employees CASCADE; `ticket_id` FK→tickets SET NULL; `message` text NOT NULL; `is_read` tinyint(1) default 0; `created_at`. Index: employee_id, (employee_id, is_read, created_at) composite.

**widget_notifications** (mig 011) — `id` PK; `ticket_id` FK→tickets SET NULL; `message` varchar(500) NOT NULL; `created_at`. Index: created_at.

**widget_notification_reads** (mig 011) — composite PK (`notification_id`,`employee_id`); `notification_id` FK→widget_notifications CASCADE; `employee_id` FK→employees CASCADE; `read_at` datetime.

**audit_logs** — `id` PK; `performed_by_id` FK→employees SET NULL; `table_name` varchar(100) NOT NULL; `record_id` int unsigned NOT NULL; `action` enum('CREATE','UPDATE','DELETE'); `old_values` json NULL; `new_values` json NULL; `ip_address` varchar(45) NULL; `performed_at` datetime. Index: (table_name, record_id), performed_by_id.

### Knowledge Base tables

**kb_articles** — `id` PK; `title` varchar(255) NOT NULL; `body` longtext NOT NULL; `category_id` FK→kb_categories SET NULL; `author_id` FK→employees SET NULL; `author_type` enum('Human','AI') default 'Human'; `visibility` enum('All Staff','Supervisors+','IT Only') default 'All Staff'; `status` enum('draft','active','archive') default 'draft' (mig 004, replaced `is_published`); `published_at` datetime NULL; `created_at`, `updated_at`. Indexes: category_id, status, author_id; FULLTEXT(title, body) (mig 007).

**kb_keywords** — `id` PK; `article_id` FK→kb_articles CASCADE; `keyword` varchar(100) NOT NULL. UNIQUE(`article_id`,`keyword`) (mig 002); index keyword.

**kb_article_tags** — `id` PK; `article_id` FK→kb_articles CASCADE; `tag_id` FK→kb_tags CASCADE. UNIQUE(`article_id`,`tag_id`).

**kb_article_sources** — `id` PK; `article_id` FK→kb_articles CASCADE; `url` text NOT NULL; `title` varchar(255) NULL; `retrieved_at` datetime NULL.

### Onboarding / Offboarding tables

**onboarding_checklists** — `id` PK; `name` varchar(150) NOT NULL; `description` text NULL; `is_active` default 1; `created_at`.

**onboarding_tasks** — `id` PK; `checklist_id` FK→onboarding_checklists CASCADE; `task_type_id` FK→onboarding_task_types SET NULL; `title` varchar(200) NOT NULL; `description` text NULL; `sort_order` int default 0; `is_required` default 1; `is_active` default 1.

**employee_onboarding** — `id` PK; `employee_id` FK→employees CASCADE; `checklist_id` FK→onboarding_checklists SET NULL; `started_at` datetime NULL; `completed_at` datetime NULL; `status` enum('Pending','In Progress','Completed','On Hold') default 'Pending'; `notes` text NULL; `created_at`.

**employee_onboarding_tasks** — `id` PK; `employee_onboarding_id` FK→employee_onboarding CASCADE; `task_id` FK→onboarding_tasks RESTRICT; `is_completed` default 0; `completed_by_id` FK→employees SET NULL; `completed_at` datetime NULL; `notes` text NULL. UNIQUE(`employee_onboarding_id`,`task_id`).

**offboarding_checklists** — same shape as onboarding_checklists.

**offboarding_tasks** — `id` PK; `checklist_id` FK→offboarding_checklists CASCADE; `title` varchar(200) NOT NULL; `description` text NULL; `sort_order` int default 0; `is_required` default 1; `is_active` default 1. (No task_type.)

**employee_offboarding** — like employee_onboarding plus `departure_date` date NULL; `checklist_id` FK→offboarding_checklists SET NULL.

**employee_offboarding_tasks** — like employee_onboarding_tasks, referencing offboarding tables.

### Asset tables

**assets** — `id` PK; `asset_tag` varchar(50) NOT NULL UNIQUE; `equipment_catalog_id` FK→equipment_catalog RESTRICT; `serial_number` varchar(100) NULL; `make` varchar(100) NULL; `model` varchar(100) NULL; `location_id` FK→locations SET NULL; `is_remote` tinyint(1) default 0; `status` enum('Available','Assigned','In Repair','Retired') default 'Available'; `purchase_date` date NULL; `warranty_expires` date NULL; `notes` text NULL; `created_at`, `updated_at`. Indexes: status, location, equipment.

**asset_assignments** — `id` PK; `asset_id` FK→assets RESTRICT; `employee_id` FK→employees RESTRICT; `assigned_by` FK→employees SET NULL; `assigned_date` date NOT NULL; `returned_date` date NULL (NULL = still assigned); `is_remote_deployment` tinyint(1) default 0; `remote_location_notes` varchar(255) NULL; `notes` text NULL. Indexes: asset_id, employee_id.

**consumables_inventory** — `id` PK; `consumable_id` FK→consumables_catalog RESTRICT; `location_id` FK→locations RESTRICT; `quantity_total`/`quantity_on_hand`/`quantity_in_use` int default 0; `last_updated` datetime. UNIQUE(`consumable_id`,`location_id`).

**consumables_issued** — `id` PK; `consumable_id` FK→consumables_catalog RESTRICT; `employee_id` FK→employees RESTRICT; `quantity` int default 1; `issued_by` FK→employees SET NULL; `issued_date` date NOT NULL; `notes` text NULL.

### Governance tables

**governance_profiles** — `id` PK; `profile_name` varchar(150) NOT NULL; `seat_count` int unsigned NULL (mig 005); `cost_per_seat` decimal(10,2) NULL (mig 005); `job_title_id` FK→job_titles SET NULL; `department_id` FK→departments SET NULL; `default_onboarding_checklist_id` FK→onboarding_checklists SET NULL; `default_offboarding_checklist_id` FK→offboarding_checklists SET NULL; `vpn_access` tinyint(1) default 0; `remote_access` tinyint(1) default 0; `mfa_required` tinyint(1) default 1; `notes` text NULL; `status` enum('draft','active','archive') default 'draft' (mig 003, replaced `is_active`); `created_by` FK→employees SET NULL; `created_at`, `updated_at`.

**governance_ad_groups** — `id` PK; `governance_profile_id` FK→governance_profiles CASCADE; `ad_security_group_id` FK→ad_security_groups CASCADE. UNIQUE pair.

**governance_dist_lists** — `id` PK; `governance_profile_id` FK CASCADE; `dist_list_id` FK→ad_distribution_lists CASCADE. UNIQUE pair.

**governance_dyn_dist_lists** — `id` PK; `governance_profile_id` FK CASCADE; `dyn_dist_list_id` FK→ad_dynamic_distribution_lists CASCADE. UNIQUE pair.

**governance_equipment** — `id` PK; `governance_profile_id` FK CASCADE; `equipment_catalog_id` FK→equipment_catalog CASCADE; `quantity` int default 1; `notes` varchar(255) NULL. UNIQUE pair.

**governance_software** — `id` PK; `governance_profile_id` FK CASCADE; `software_catalog_id` FK→software_catalog CASCADE; `notes` varchar(255) NULL. UNIQUE pair.

**governance_shared_folders** — `id` PK; `governance_profile_id` FK CASCADE; `shared_folder_id` FK→shared_folders CASCADE; `access_level_id` FK→share_access_levels RESTRICT. UNIQUE(`governance_profile_id`,`shared_folder_id`).

### Composite / full-text indexes (mig 006/007)

- `tickets`: composite indexes on (status_id, priority_id), (department_id, status_id), (assigned_to_id, status_id) for filtered list queries.
- `notifications`: composite (employee_id, is_read, created_at) (mig 001).
- FULLTEXT on `kb_articles`(title, body) (mig 007) for keyword search.

## API Contracts

Mutations are predominantly Server Actions (co-located `actions.ts` per module). Route Handlers below are the JSON/binary HTTP surface. All routes require an authenticated session unless noted; each enforces the role model server-side and returns `401`/`403` on failure.

### Auth

- **GET/POST `/api/auth/[...nextauth]`** — NextAuth handlers (Entra ID + Credentials). Standard NextAuth request/response.
- **GET `/api/auth/dev-users`** — (dev mode only) → `200 { users: { id, displayName, maxRoleName }[] }`. Used by the dev login picker; disabled when `AUTH_DEV_MODE=false`.

### Tickets

- **GET `/api/tickets/export`** — query: `q?, status?, priority?, category?` → `200 text/csv` (filename `tickets.csv`), columns: Ticket #, Subject, Category, Status, Priority, Assigned To, Submitted By, Date. Rows scoped by `ticketScope(user)`.
- Server Actions (`tickets/actions.ts`):
  - `createTicket(input)` — input `{ subject, description, categoryId, priorityId, departmentId? }` → `{ id, ticketNumber }`. Generates number, status=New, writes audit + widget notification + email to assignable IT.
  - `assignTicket(input)` — `{ ticketId, assignedToId }` (IT only) → status→Assigned, notify submitter.
  - `changeStatus(input)` — `{ ticketId, statusId }`; handles Delayed pause/resume (`delayedAt` / `slaPauseMinutes`), stamps `resolvedAt`/`closedAt`.
  - `addComment(input)` — `{ ticketId, body, isInternal }`; first non-submitter IT comment stamps `firstResponseAt`; notify counterpart.
  - All return `{ ok: boolean, error? }`.

### Knowledge Base

- **GET `/api/kb/export`** — query `q?, categoryId?, status?` → CSV (Title, Category, Status, Author, Visibility, Published). Visibility-filtered by role.
- Server Actions (`kb/actions.ts`): `createArticle`, `updateArticle`, `setArticleStatus`, `setTags`, `setKeywords`. Input includes `{ title, body, categoryId, visibility, status, tagIds[], keywords[] }`. IT-only.

### Onboarding / Offboarding

- **GET `/api/onboarding/export`** / **GET `/api/offboarding/export`** — CSV (Employee, Department, Checklist, Status, Progress, Started/Departure, Completed). Supervisor+.
- Server Actions: `startOnboarding({ employeeId, checklistId })` — clones checklist tasks into `employee_onboarding_tasks`, status=In Progress, `startedAt=now`. `toggleTask({ instanceTaskId, isCompleted })` — stamps completed_by/at; when all required tasks done → instance Completed + `completedAt`. Mirror actions for offboarding plus `departureDate`.

### Assets

- **GET `/api/assets/export`** — query `q?, status?, type?` → CSV (Asset Tag, Type, Make/Model, Status, Assigned To, Location, Warranty Exp). Supervisor+.
- Server Actions: `createAsset(input)`, `updateAsset(input)`, `assignAsset({ assetId, employeeId, isRemoteDeployment?, notes? })` — opens assignment row, sets asset status=Assigned; `returnAsset({ assignmentId })` — stamps returned_date, asset→Available; `changeAssetStatus({ assetId, status })`.

### SLA

- **GET `/api/sla/data`** — query `from?, to?, priorityId?, scope=(all|open|closed)?, departmentId?, technicianId?` → `200 { kpis: { totalTickets, responseSlaPct, avgResponseMins, resolutionSlaPct, avgResolutionMins, openSlaIssues }, openIssues: { ticketNumber, subject, priority, department, assignedTo, ageMins, responseStatus, resolutionStatus }[] }`. Director+.
- Server Action `updateSlaTargets({ policies: { priorityId, responseHours, resolutionHours }[] })` — IT Admin only; clamps response>=0.25h, resolution>=response+1h; writes audit. (Mirrors `sla/config.php`.)

### Governance

- **GET `/api/governance/export`** — CSV (Profile, Job Title, Department, MFA, VPN, Remote, AD Groups, Software, Equipment, Shared Folders, Status). IT only.
- Server Actions: `createProfile`, `updateProfile`, `setProfileStatus`, and child-set actions `setAdGroups/setSoftware/setEquipment/setSharedFolders/setDistLists/setDynDistLists` each taking `{ profileId, ids[] }` (folders take `{ shared_folder_id, access_level_id }[]`).

### Employees / Admin

- **GET `/api/employees/export`** — CSV (Name, Email, Department, Job Title, Status, Roles, Hire Date). IT Admin only.
- Server Actions: `createEmployee(input)`, `updateEmployee(input)`, `setEmployeeRoles({ employeeId, roles: { roleId, departmentId? }[] })`, `setEmployeeStatus`.

### Lookups

- **GET `/api/lookups/[table]`** — `200 { rows: Record<string,unknown>[] }` for a whitelisted table key. IT Admin only.
- **POST `/api/lookups/[table]`** — body `{ values: Record<string,unknown> }` → `201 { id }`. Whitelisted columns only.
- **PUT `/api/lookups/[table]`** — body `{ id, values }` → `200 { ok }`.
- **DELETE `/api/lookups/[table]`** — body `{ id }` → `200 { ok }` (or `409` if FK-restricted). Table/column names validated against a server-side registry (port of `lookups.php`).

### Notifications

- **POST `/api/notifications/[id]/read`** — marks notification read for current user → `200 { ok }` (`404` if not owned).

## Component Map

### UI primitives (`components/ui`)
`Button`, `Badge` (status/priority/content-status variants mirroring the PHP badge maps), `Card` + `CardHeader` + `CardBody`, `StatCard` (KPI cards), `Table` + `TableHead`/`TableRow`/`TableCell`, `Modal`, `FormField` (text/email/number/textarea/select/fk-select), `Alert`, `Tabs`, `ProgressBar`, `Avatar` (initials), `EmptyState`.

### Layout (`components/layout`)
`AppShell`, `Sidebar` (role-aware sections: Main / HR & IT / Reports / IT Admin), `NavItem`, `Header` (greeting + date + notification bell), `UserMenu`, `NotificationBell` + `NotificationPanel` (dismissible).

### Shared (`components/shared`)
`FilterBar` (search + dropdown filters, client), `Pagination`, `ExportButton`, `DualListSelector` (port of `dual_list.js` for governance child sets), `DateRangePicker` (with 7d/30d/90d/YTD quick selects), `ConfirmDialog`, `MarkdownRenderer` (KB body), `RelativeTime`.

### Dashboard (`dashboard`)
`DashboardKpis` (Open Tickets, Resolved/Closed, Pending, KB Articles, Onboarding Tasks), `RecentTicketsTable`, `DashboardNotifications`, `NewTicketCta`.

### Tickets (`tickets`)
`TicketFilters`, `TicketTable`, `TicketRow`, `TicketForm` (new), `TicketDetail` (header + meta), `TicketCommentList`, `TicketCommentForm`, `TicketStatusControl`, `TicketAssignControl`, `SlaBadge` (On Track/At Risk/Breached).

### Knowledge Base (`kb`)
`KbFilters`, `KbTable`, `KbArticleForm` (title, body, category, visibility, status, tags, keywords), `KbArticleView` (MarkdownRenderer + sources), `KbStatusBadge`, `TagInput`, `KeywordInput`.

### Onboarding / Offboarding (`onboarding`, `offboarding`)
`OnboardingTable`, `OnboardingProgress`, `StartOnboardingForm` (employee + checklist), `OnboardingDetail`, `OnboardingTaskList`, `OnboardingTaskItem` (toggle). Mirror set for offboarding adding `DepartureDateField`.

### Assets (`assets`)
`AssetKpis` (Available/Assigned/In Repair/Retired), `AssetFilters`, `AssetTable`, `AssetForm`, `AssetDetail`, `AssetAssignmentHistory`, `AssignAssetModal`, `AssetStatusControl`.

### SLA (`sla`)
`SlaFilters` (date range + quick selects + priority/scope/department/technician), `SlaKpis`, `OpenSlaIssuesTable`, `SlaTargetsModal`/`SlaConfigForm`.

### Governance (`governance`)
`GovernanceProfileCard` (badges + counters), `GovernanceGrid`, `GovernanceProfileForm` (uses DualListSelector for each child set + SharedFolderAccessSelector), `GovernanceProfileView`, `GovernanceStatusBadge`.

### Admin (`admin`)
`EmployeeKpis` (Active/Inactive/On Leave/Terminated), `EmployeeFilters`, `EmployeeTable`, `EmployeeForm`, `EmployeeRolesEditor`, `EmployeeStatusControl`, `LookupTablePicker`, `LookupTableEditor` (registry-driven CRUD grid).

### Auth (`auth`)
`LoginCard`, `EntraSignInButton`, `DevUserPicker`.

## Dependencies

Runtime:
- `next` (15.x), `react`, `react-dom`
- `next-auth` (5.x / beta) + `@auth/core`
- `drizzle-orm`, `mysql2`
- `zod`
- `nodemailer`
- `tailwindcss` (v4), `@tailwindcss/postcss`, `postcss`
- `clsx` (conditional class names)

Dev:
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/nodemailer`
- `drizzle-kit`
- `eslint`, `eslint-config-next`

Environment variables (`.env.example`):
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=igems01
DB_USER=root
DB_PASSWORD=
AUTH_SECRET=
AUTH_DEV_MODE=true
AUTH_MICROSOFT_ENTRA_ID_ID=
AUTH_MICROSOFT_ENTRA_ID_SECRET=
AUTH_MICROSOFT_ENTRA_ID_ISSUER=https://login.microsoftonline.com/<tenant>/v2.0
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=noreply@yourdomain.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Milestones
- [x] Stage 1: Plan
- [x] Stage 2: Design
- [x] Stage 3: Code
- [ ] Stage 4: Review
- [ ] Stage 5: Improve

## Open Questions

None. The existing system's schema (schema.sql + migrations 001–011), role/scope model, SLA rules, and module structure fully constrain the rebuild; required tech stack and conventions are fixed by the brief. Default assumptions where the brief was silent (all carried from the existing system): seed the same five roles and lookup values; reuse the existing badge color maps; keep the registry-driven lookups whitelist; and use NextAuth v5 env-var naming for the Entra ID provider.
