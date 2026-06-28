# IGEMS01

IGEMS01 is the Next.js rewrite of the IT Governance and Employee Management System. It is an internal IT portal for helpdesk tickets, knowledge base content, employee onboarding and offboarding, asset tracking, SLA reporting, governance profiles, employee administration, lookup administration, CSV import/export, audit logging, notifications, and email dispatch.

## Current Status

- Repository: https://github.com/wakirby/IGEMS01
- Main branch: `master`
- Runtime: Node.js 20+
- Framework: Next.js 15 with App Router
- Database: MySQL or MariaDB through `mysql2` and Drizzle ORM
- Authentication: Microsoft Entra ID in production, optional credentials picker in local development
- Local WAMP finding: WAMP MariaDB is listening on port `3307`, not `3306`

## Important Hosting Note

This is not a PHP application that Apache can serve directly from `C:\wamp64\www`. It must run as a Node.js process. Apache, IIS, or Nginx can sit in front of it as a reverse proxy and forward HTTPS traffic to the Node app, usually on `http://127.0.0.1:3000`.

## Useful Commands

```powershell
npm ci
npm run build
npm start
```

For local development:

```powershell
npm run dev
```

For database schema creation:

```powershell
npx drizzle-kit push --force
```

## Environment

Copy `.env.example` to `.env.local` for local development or create equivalent production environment variables on the web server. Do not commit `.env.local`.

For local WAMP MariaDB on this machine, use:

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_NAME=igems01
```

For most production MySQL or MariaDB servers, the port is commonly `3306` unless the host config says otherwise.

## Deployment Documentation

Use [DEPLOYMENT.md](DEPLOYMENT.md) for the full go-live procedure and [docs/GO-LIVE-CHECKLIST.md](docs/GO-LIVE-CHECKLIST.md) for the final operational checklist.

## Known Go-Live Work

Issue `#2` tracks the deployment/bootstrap documentation work:

https://github.com/wakirby/IGEMS01/issues/2

The main bootstrap concern is the first production database setup. Tables can be created with Drizzle, but the first IT Admin employee and required reference rows must exist before the application can be administered through the UI.
