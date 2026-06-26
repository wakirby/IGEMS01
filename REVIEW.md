# Review Report
Date: 2026-06-26
Reviewer model: claude-opus-4-8

## Summary
- Issues found: 17 (15 distinct fix groups + 2 manual items)
- Auto-fixed: 15
- Manual items: 2

The project did not type-check or build when the review started (hundreds of
`tsc` errors, then a webpack Edge-runtime failure). It now passes `tsc --noEmit`
and `next build` cleanly. Each fix is a separate commit.

## Fixed Issues
| # | File | Line | Severity | Issue | Fix applied | Commit |
|---|------|------|----------|-------|-------------|--------|
| 1 | src/lib/db/schema.ts | many (134) | Critical | `int(...).unsigned()` is not a method in drizzle-orm 0.38 — entire schema failed to compile | Converted all to `int("name", { unsigned: true })` | 020154d |
| 2 | src/lib/csv.ts | 7, 21 | High | (a) CSV injection: cells starting with `= + - @` execute as formulas in Excel. (b) `toCsv` signature (`Record<string,unknown>[]`) didn't match any of the 7 export call sites (`string[][]`) | Prefix formula-trigger cells with `'`; changed `toCsv` to accept `unknown[][]` | 18ac9cf |
| 3 | src/lib/sla.ts | 18, 73 | High | `responsePercent`/`resolutionPercent` consumed by SLA page, SLA API, breach table but never returned by `computeSla` — `undefined` at runtime + type error | Added both fields (capped 0–1) to `SlaResult` and the computation | ffd5a1e |
| 4 | src/app/(app)/assets/actions.ts | 30–110 | High | Asset create/assign/return used field names that don't exist in schema/validators (`name`, `assetTypeId`, `manufacturer`, `purchasedAt`, `assignedAt`, `returnedAt`, `condition`) | Rewrote to match validators/schema; derive `assetId` from the assignment on return | a082f46 |
| 5 | src/components/ui/Table.tsx | 47 | High | 6 components import `TableBody` which was never exported — compile failure | Added `TableBody` component/export | dee3600 |
| 6 | src/components/admin/EmployeeRoleSelector.tsx, src/components/sla/SlaConfigTable.tsx | 47, 45 | Medium | `<Alert kind=... message=...>` — Alert API is `variant` + children | Converted to correct API | dee3600 |
| 7 | src/components/sla/SlaConfigTable.tsx, src/components/admin/LookupTable.tsx | n/a | Low | `<Button size="xs">` — not a valid size | Changed to `sm` | dee3600 |
| 8 | src/lib/validators/sla.ts | 3 | Medium | Validator expected `{ policies: [...] }` but the live form + action submit a single `{ policyId, responseHours, resolutionHours }` — every save would fail validation | Changed schema to single-policy shape matching the boundary | dee3600 |
| 9 | src/app/(app)/offboarding/actions.ts, assets/actions.ts | 24, 39 | Medium | `date` columns assigned `string`; drizzle expects `Date` | Wrapped values in `new Date(...)` | 106901b / a082f46 |
| 10 | src/app/(app)/tickets/[id]/page.tsx | 96 | High | Comment author lookup only queried `authorIds[0]` — every comment after the first rendered "Unknown" author | Query all authors with `inArray` | 106901b |
| 11 | src/app/(app)/admin/lookups/page.tsx, src/app/api/lookups/[table]/route.ts | 20, 21 | Medium | Selected `jobTitles.name` — the column is `title` | Aliased `jobTitles.title` | 106901b |
| 12 | src/app/api/offboarding/export/route.ts | 18 | Medium | Selected `employeeOffboarding.plannedLastDay` — column is `departureDate` | Corrected field | 106901b |
| 13 | src/app/(app)/kb/page.tsx, tickets/[id]/page.tsx | 38, 96 | Low | `[...new Set(...)]` failed under the configured TS target | Switched to `Array.from(new Set(...))` | 106901b |
| 14 | src/auth.ts | 10, 101, 119 | Medium | `Session.user` augmentation merged with `AdapterUser`, producing `never`/`emailVerified` type errors | Cast assignment via `typeof session.user` | a30d246 |
| 15 | src/app/api/{employees,governance,assets,onboarding,offboarding}/export, api/sla/data, api/tickets/export | top | High | API routes checked only authentication, not authorization. Any logged-in employee could export all employee PII, all assets, all governance profiles, every ticket | Added per-route role gate (matching each module's page role) and applied `ticketScope` to ticket export | 30f66d7 |
| 16 | src/app/(app)/tickets/[id]/page.tsx, tickets/actions.ts | 26, 138, 82 | High | IDOR: any user could view/comment on any ticket by ID; `changeStatus` had no auth check; non-IT users could post internal comments | Applied `ticketScope` to detail + comment lookups; require IT staff for status changes and internal comments | 50588bb |
| 17 | src/components/shared/MarkdownRenderer.tsx | 42 | High | XSS: Markdown link `href` passed through unvalidated — `[x](javascript:alert(1))` produced an executable link | Allow only http(s)/mailto/relative schemes; escape quotes in href | fd78847 |
| 18 | src/app/(app)/kb/[id]/page.tsx | 34 | High | Article `visibility` (All Staff / Supervisors+ / IT Only) was never enforced — any employee could read IT-only articles by ID | Gate detail view on viewer's role | 9a29d19 |
| 19 | src/auth.ts, src/auth.config.ts, src/middleware.ts | n/a | Critical | `middleware.ts` imported the DB-backed `auth`, pulling `mysql2` into the Edge runtime — `next build` failed (`node:diagnostics_channel` unhandled) | Split into Edge-safe `auth.config.ts` (no DB) for middleware + full `auth.ts` for Node | 19fe49c |
| 20 | src/app/(app)/tickets/new/actions.ts | 4 | Medium | `"use server"` file re-exported a value — build error (only async functions allowed) | Import action directly from `../actions`; deleted the re-export file | 19fe49c |
| 21 | src/lib/email.ts | 53, 69, 83 | Medium | User-controlled ticket subject/name interpolated into email HTML unescaped (HTML injection) | Added `escapeHtml` for all interpolated user values | 780e473 |

## Manual Items

### KB list & export do not filter by article visibility
- File: src/app/(app)/kb/page.tsx, src/app/api/kb/export/route.ts
- Severity: Medium
- Issue: The article detail view now enforces `visibility`, but the KB list page and the KB CSV export still return every article (including "IT Only" / "Supervisors+") to any authenticated user. Only titles/metadata are exposed in the list, but the export includes the same rows for everyone.
- Options:
  1. Add a visibility WHERE clause to both queries mirroring the detail-page rule (role ≥ 4 for IT Only, ≥ 2 for Supervisors+) — recommended for consistency.
  2. Gate the KB export route behind `ROLE_IT_STAFF` and leave the list as title-only (accept titles being visible to all).
  3. Leave as-is if KB titles/metadata are intentionally discoverable by all staff (confirm this is the product intent).

### Dev credentials endpoint exposes the employee directory
- File: src/app/api/auth/dev-users/route.ts
- Severity: Low (dev-only)
- Issue: `GET /api/auth/dev-users` returns id/name/email/role for up to 20 employees with no authentication. It is gated by `AUTH_DEV_MODE === "true"`, so it is inert in production, but if `AUTH_DEV_MODE` were ever set in a shared/staging environment it would leak directory data.
- Options:
  1. Leave as-is and document that `AUTH_DEV_MODE` must never be enabled outside local dev.
  2. Additionally restrict the route to localhost/non-production `NODE_ENV` as defense in depth.
  3. Remove the endpoint and drive the dev bypass from a static seed list instead of the live DB.

## Code Health
The architecture is sound (clean role-scope helper, Zod validators at action
boundaries, server actions guarded by `requireRole`, design tokens used
consistently with no raw hex), but the code as delivered had clearly never been
compiled or built — it was riddled with API-version mismatches (drizzle
`.unsigned()`, missing `TableBody`, wrong Alert/Button props) and several
fields/validators that didn't match the schema. The most critical area was
authorization: API export routes and the ticket detail/comment paths trusted
authentication alone, allowing cross-user data access (IDOR) and PII export by
any employee — all now closed. With type-check and production build green and the
access-control gaps fixed, the app is close to ship-ready pending the two manual
items above (KB visibility consistency and the dev-mode endpoint policy).
