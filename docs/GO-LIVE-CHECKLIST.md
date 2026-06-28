# IGEMS01 Go-Live Checklist

Use this checklist before making IGEMS01 active for users.

## Server

- [ ] Node.js 20 or newer installed.
- [ ] npm available.
- [ ] Git available.
- [ ] MySQL or MariaDB running.
- [ ] Server firewall allows HTTPS inbound.
- [ ] Database port is known. Local WAMP MariaDB on this workstation uses `3307`.
- [ ] Production domain chosen.
- [ ] TLS certificate installed.
- [ ] Reverse proxy configured to forward to `http://127.0.0.1:3000`.

## Repository

- [ ] Server has cloned `https://github.com/wakirby/IGEMS01`.
- [ ] Server is on the intended commit.
- [ ] `npm ci` completes successfully.
- [ ] `.env.local` or server environment variables are configured.
- [ ] `.env.local` is not committed.

## Environment

- [ ] `DB_HOST` set.
- [ ] `DB_PORT` set.
- [ ] `DB_NAME` set.
- [ ] `DB_USER` set.
- [ ] `DB_PASSWORD` set.
- [ ] `NEXT_PUBLIC_SITE_URL` set to the HTTPS production URL.
- [ ] `AUTH_SECRET` set to a strong random value.
- [ ] `AUTH_MICROSOFT_ENTRA_ID_ID` set.
- [ ] `AUTH_MICROSOFT_ENTRA_ID_SECRET` set.
- [ ] `AUTH_MICROSOFT_ENTRA_ID_ISSUER` set.
- [ ] `AUTH_DEV_MODE=false`.
- [ ] SMTP host, port, user, password, from, and notification recipient are set.

## Microsoft Entra ID

- [ ] App registration exists.
- [ ] Client secret created and stored safely.
- [ ] Production callback URL added.
- [ ] Local callback URL added if local SSO testing is needed.
- [ ] First admin user's Entra object ID is known.

## Database

- [ ] Database `igems01` created.
- [ ] Application database user created.
- [ ] Application user has required privileges.
- [ ] Tables created with `npx drizzle-kit push --force` or committed migrations.
- [ ] Stable role rows inserted with IDs 1 through 5.
- [ ] Stable ticket status rows inserted with IDs 1 through 7.
- [ ] Stable ticket priority rows inserted with IDs 1 through 4.
- [ ] SLA policy rows inserted.
- [ ] First IT Admin employee row inserted.
- [ ] First IT Admin role assignment inserted.
- [ ] Business lookup data imported or ready to import.

## Build And Start

- [ ] `npm run build` passes with `AUTH_DEV_MODE=false`.
- [ ] App starts with `npm start`.
- [ ] Process manager configured.
- [ ] Process manager restarts app after reboot.
- [ ] Reverse proxy reaches the app.

## Smoke Test

- [ ] `/login` loads over HTTPS.
- [ ] Microsoft Entra sign-in works.
- [ ] First IT Admin lands in the app.
- [ ] `/admin/setup` opens for IT Admin.
- [ ] Database status is connected.
- [ ] SLA settings display.
- [ ] Employee admin opens.
- [ ] Lookup admin opens.
- [ ] Test ticket can be created.
- [ ] Test ticket detail opens.
- [ ] CSV export works for an admin module.
- [ ] `/api/auth/dev-users` does not expose users in production.

## Operations

- [ ] Database backup scheduled.
- [ ] Restore test completed.
- [ ] Production secrets stored in a password manager.
- [ ] Deployment commit recorded.
- [ ] Rollback procedure documented.
- [ ] Server access list reviewed.
