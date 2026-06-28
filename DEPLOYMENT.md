# IGEMS01 Deployment Guide

Last updated: 2026-06-28

This guide explains how to prepare IGEMS01 for production and how to run it behind a web server.

## 1. What The Application Needs

IGEMS01 requires:

- Node.js 20 or newer
- npm
- MySQL or MariaDB
- A database user with permission to create and alter IGEMS tables during setup
- Microsoft Entra ID app registration for production login
- SMTP credentials for notification email
- A process manager so the Node app keeps running after logout or restart
- HTTPS through Apache, IIS, Nginx, or a hosting platform proxy

## 2. Repository

Production source is stored at:

```text
https://github.com/wakirby/IGEMS01
```

Clone it on the server:

```powershell
git clone https://github.com/wakirby/IGEMS01.git
cd IGEMS01
npm ci
```

If the repository is already present:

```powershell
git pull
npm ci
```

## 3. Environment Variables

Create production environment variables using `.env.example` as the template. On a simple Windows server deployment, a `.env.local` file in the project root is acceptable if the server filesystem is protected and the file is never committed.

Minimum production values:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=igems01
DB_USER=igems_user
DB_PASSWORD=change_me

SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=notifications@yourdomain.com
SMTP_PASS=change_me
SMTP_FROM=noreply@yourdomain.com
SMTP_TO=you@yourdomain.com

NEXT_PUBLIC_SITE_URL=https://igems.yourdomain.com

AUTH_SECRET=change_me
AUTH_MICROSOFT_ENTRA_ID_ID=00000000-0000-0000-0000-000000000000
AUTH_MICROSOFT_ENTRA_ID_SECRET=change_me
AUTH_MICROSOFT_ENTRA_ID_ISSUER=https://login.microsoftonline.com/00000000-0000-0000-0000-000000000000/v2.0

AUTH_DEV_MODE=false
```

Local WAMP note for this workstation:

```env
DB_HOST=127.0.0.1
DB_PORT=3307
```

WAMP MariaDB was verified listening on `3307`. The earlier `3306` connection failure happened because the app was pointed at the wrong port.

Generate a production secret:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Use the generated value for `AUTH_SECRET`.

## 4. Microsoft Entra ID Setup

Create an app registration in Microsoft Entra ID.

Required values:

- Application client ID: use as `AUTH_MICROSOFT_ENTRA_ID_ID`
- Client secret: use as `AUTH_MICROSOFT_ENTRA_ID_SECRET`
- Tenant issuer URL: use as `AUTH_MICROSOFT_ENTRA_ID_ISSUER`

The issuer format is:

```text
https://login.microsoftonline.com/<tenant-id>/v2.0
```

Add the production callback URL:

```text
https://igems.yourdomain.com/api/auth/callback/microsoft-entra-id
```

For local testing, also add:

```text
http://localhost:3000/api/auth/callback/microsoft-entra-id
```

Production must use:

```env
AUTH_DEV_MODE=false
```

The dev credentials picker is for local development only.

## 5. Database Setup

Create the database and application user. Example SQL:

```sql
CREATE DATABASE igems01 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER 'igems_user'@'localhost' IDENTIFIED BY 'change_me';
GRANT ALL PRIVILEGES ON igems01.* TO 'igems_user'@'localhost';
FLUSH PRIVILEGES;
```

Then create tables from the Drizzle schema:

```powershell
npx drizzle-kit push --force
```

At the time this guide was written, there is no committed `drizzle/` migrations folder. The schema source of truth is:

```text
src/lib/db/schema.ts
```

For go-live, decide whether to:

- Continue using `npx drizzle-kit push --force` for first install, or
- Generate and commit formal migration files before production launch.

Formal migrations are better for long-term production change control.

## 6. Required Reference Data

Several constants depend on fixed IDs:

```text
Roles:
1 Employee
2 Supervisor
3 Director
4 IT Staff
5 IT Admin

Ticket statuses:
1 New
2 Assigned
3 In Progress
4 Pending
5 Resolved
6 Closed
7 Delayed

Ticket priorities:
1 Low
2 Medium
3 High
4 Critical
```

Seed these rows before using the app:

```sql
INSERT INTO user_roles (id, name, is_active) VALUES
(1, 'Employee', 1),
(2, 'Supervisor', 1),
(3, 'Director', 1),
(4, 'IT Staff', 1),
(5, 'IT Admin', 1)
ON DUPLICATE KEY UPDATE name = VALUES(name), is_active = VALUES(is_active);

INSERT INTO ticket_statuses (id, name, sort_order, is_active) VALUES
(1, 'New', 1, 1),
(2, 'Assigned', 2, 1),
(3, 'In Progress', 3, 1),
(4, 'Pending', 4, 1),
(5, 'Resolved', 5, 1),
(6, 'Closed', 6, 1),
(7, 'Delayed', 7, 1)
ON DUPLICATE KEY UPDATE name = VALUES(name), sort_order = VALUES(sort_order), is_active = VALUES(is_active);

INSERT INTO ticket_priorities (id, name, sort_order, is_active) VALUES
(1, 'Low', 1, 1),
(2, 'Medium', 2, 1),
(3, 'High', 3, 1),
(4, 'Critical', 4, 1)
ON DUPLICATE KEY UPDATE name = VALUES(name), sort_order = VALUES(sort_order), is_active = VALUES(is_active);

INSERT INTO sla_policies (priority_id, response_hours, resolution_hours, is_active, updated_at) VALUES
(1, '8.00', '72.00', 1, CURRENT_TIMESTAMP),
(2, '4.00', '24.00', 1, CURRENT_TIMESTAMP),
(3, '2.00', '8.00', 1, CURRENT_TIMESTAMP),
(4, '1.00', '4.00', 1, CURRENT_TIMESTAMP);
```

Add business-specific lookup data through the application import/admin tools after the first admin can sign in.

## 7. First IT Admin Bootstrap

The application requires an employee row and an IT Admin role assignment before a real admin can manage the system.

After tables and role rows exist, insert the first admin. Replace the values with Wayne's production Entra user details.

```sql
INSERT INTO employees
(entra_object_id, upn, employee_number, first_name, last_name, display_name, email, status, created_at, updated_at)
VALUES
('replace-with-entra-object-id', 'wayne@example.com', 'ADMIN001', 'Wayne', 'Kirby', 'Wayne Kirby', 'wayne@example.com', 'Active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

SET @admin_employee_id = LAST_INSERT_ID();

INSERT INTO user_role_assignments
(employee_id, role_id, department_id, assigned_by, assigned_at)
VALUES
(@admin_employee_id, 5, NULL, @admin_employee_id, CURRENT_TIMESTAMP);
```

The Entra object ID must match the ID sent by Microsoft Entra during login. If the object ID is not known yet, confirm it in Entra ID before go-live or add a temporary admin row after checking the login payload in a controlled test.

## 8. Build

Production build:

```powershell
$env:AUTH_DEV_MODE='false'
npm run build
```

Current validation result:

- Build passes when `AUTH_DEV_MODE=false`.
- Build can fail in local dev mode if MySQL is unavailable because `/login` queries dev users during prerender.

## 9. Run The App

Start directly:

```powershell
npm start
```

By default, Next.js serves on:

```text
http://localhost:3000
```

For a different port:

```powershell
$env:PORT='3001'
npm start
```

For production, use a process manager.

Common Windows options:

- NSSM running `npm start` as a Windows service
- PM2 with `pm2 start npm --name igems01 -- start`
- IIS reverse proxy plus a Node process managed by NSSM or PM2

## 10. Apache Reverse Proxy Example

If Apache is the public web server, enable these modules:

```text
proxy_module
proxy_http_module
headers_module
ssl_module
```

Example virtual host:

```apache
<VirtualHost *:443>
    ServerName igems.yourdomain.com

    SSLEngine on
    SSLCertificateFile "C:/path/to/fullchain.pem"
    SSLCertificateKeyFile "C:/path/to/privkey.pem"

    ProxyPreserveHost On
    RequestHeader set X-Forwarded-Proto "https"
    RequestHeader set X-Forwarded-Port "443"

    ProxyPass / http://127.0.0.1:3000/
    ProxyPassReverse / http://127.0.0.1:3000/
</VirtualHost>
```

Also redirect HTTP to HTTPS:

```apache
<VirtualHost *:80>
    ServerName igems.yourdomain.com
    Redirect permanent / https://igems.yourdomain.com/
</VirtualHost>
```

## 11. Smoke Test

After deployment:

1. Open `https://igems.yourdomain.com/login`.
2. Confirm Microsoft login starts.
3. Sign in as the first IT Admin.
4. Open `/admin/setup`.
5. Confirm database status is connected.
6. Confirm SLA policies are visible.
7. Create or import departments, job titles, locations, ticket categories, and employee records.
8. Create a test ticket.
9. Add a comment and verify notifications.
10. Test CSV export for an admin-only module.
11. Confirm `AUTH_DEV_MODE=false` in production.
12. Confirm direct access to `/api/auth/dev-users` does not expose dev users in production.

## 12. Backups

Before go-live:

- Schedule database backups.
- Test restore into a non-production database.
- Back up `.env.local` or production secrets in a password manager.
- Document who can access the server and database.

Suggested database backup command:

```powershell
mysqldump -h 127.0.0.1 -P 3306 -u igems_user -p igems01 > igems01_backup.sql
```

For local WAMP MariaDB on this workstation, use `-P 3307`.

## 13. Rollback Plan

Before each deployment:

```powershell
git rev-parse HEAD
```

Record the commit hash. To roll back:

```powershell
git fetch
git checkout <known-good-commit>
npm ci
npm run build
npm start
```

If using a process manager, restart the managed process after rebuilding.

Database rollback requires restoring from backup. Schema changes should be tested before production.

## 14. Current Known Risks

- No formal migration files are committed yet.
- First-admin bootstrap is manual.
- Reference data must be seeded with stable IDs before normal use.
- Production deployment should verify Microsoft Entra object ID matching against the `employees.entra_object_id` value.
- `AUTH_DEV_MODE` must stay disabled in production.
