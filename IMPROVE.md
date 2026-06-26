# Improvement Report
Date: 2026-06-26

## Applied Improvements
| # | Area | Change | Commit |
|---|------|--------|--------|
| 1 | Cleanup | Merged duplicate `import type { SessionUser }` and `import type { RoleId }` from `@/lib/types` into a single statement in `src/auth.ts` | 0a1fc66 |
| 2 | Cleanup | Removed unused `NextResponse` import from `src/app/api/kb/export/route.ts` (route uses `getSessionUser()` which throws on auth failure; `NextResponse` was never called) | 0a1fc66 |

## Manual Items Status
- KB visibility filtering: fixed in c5637e9 — `inArray(kbArticles.visibility, visibleTo(user))` applied to both the list page query and the export route query.
- Dev-users NODE_ENV guard: fixed in c5637e9 — endpoint now returns 404 if `NODE_ENV === "production"` regardless of `AUTH_DEV_MODE`.

## Verification

### Auto-fix review: Pass

All 15 auto-fix commits verified clean:

- **020154d** — `int("name", { unsigned: true })` pattern consistent throughout schema.ts. No regressions.
- **18ac9cf** — `toCsv` signature changed to `unknown[][]`; all 7 export call sites already pass `string[][]` which satisfies `unknown[][]`. CSV injection prefix logic correct.
- **ffd5a1e** — `responsePercent` / `resolutionPercent` added to `SlaResult` with correct 0–1 cap. Consumed correctly by `sla/page.tsx` and `api/sla/data/route.ts`.
- **a082f46** — Asset actions rewritten to match schema field names (`assetTag`, `equipmentCatalogId`, `purchaseDate`, `warrantyExpires`). `returnAsset` correctly derives `assetId` from the assignment row before updating.
- **dee3600** — `TableBody` exported; `Alert` using `variant` + children; `Button size="sm"` throughout. No broken component contracts.
- **106901b** — `inArray(employees.id, authorIds)` loads all comment authors in one query (was only loading `authorIds[0]`). Date columns wrapped in `new Date()`. `jobTitles.title` aliased correctly. `employeeOffboarding.departureDate` used correctly.
- **a30d246** — Session type cast via `as unknown as typeof session.user` avoids `never`/`emailVerified` merge conflict with `AdapterUser`.
- **30f66d7** — All export routes now check `session.user.maxRoleId < ROLE_*` before querying. Ticket export applies `ticketScope(session.user)`. Logic is role >= threshold, consistent with PLAN.md auth model.
- **50588bb** — Ticket detail and comment paths gate on `ticketScope`; `changeStatus` checks `isItStaff`; `isInternal` comments require IT staff. No logic inversion.
- **fd78847** — `isSafeHref` allows http(s)/mailto/relative; unsafe schemes return text node instead of link. Quote escaping via `href.replace(/"/g, "%22")` is correct.
- **9a29d19** — KB article detail enforces `minRoleForVisibility` against `user.maxRoleId`; higher role id = more access = correct direction.
- **19fe49c** — `auth.config.ts` has no DB imports (Edge-safe); `auth.ts` imports DB-backed providers. Middleware imports `auth.config.ts`. Build passes.
- **780e473** — `escapeHtml` applied to all user-interpolated values in email HTML. Raw values still used in plain-text fallbacks (correct — no HTML injection vector there).
- **3862973** — Residual type fixes; no behavioral changes.
- **c5637e9** — KB list and export use `visibleTo(user)` helper consistently. Dev-users endpoint has production guard.

### Performance: No issues found

- No full-library imports (lodash, moment, date-fns, etc.) — only `clsx`, `drizzle-orm`, `zod`, `nodemailer`, `next-auth`.
- No raw `<img>` tags — no `next/image` violations.
- No N+1 query patterns: comment author lookup uses `inArray` (fixed in 106901b); onboarding/offboarding task lists use a single JOIN query; asset history uses a single JOIN query; KB category map uses a single batch query outside the row loop.
- Dashboard has 5 separate COUNT queries — these are independent counts across different status groups; combining them would require raw SQL CASE aggregation. Acceptable at current scale with proper DB indexes already defined.
- All dependencies in `package.json` are used. No dead dependencies.

### Dead code removed: Yes (2 items)

1. Duplicate `import type { RoleId }` line in `src/auth.ts`
2. Unused `import { NextResponse }` in `src/app/api/kb/export/route.ts`

No commented-out code blocks, no dead variables, no unreachable branches, no debug `console.log` statements found. All `console.error` calls are intentional — they are in catch blocks in infrastructure libs (email, audit, notifications) where failures must be logged but must not surface to the caller.

## Final Assessment

The codebase is ship-ready: it compiles clean, passes `next build`, all critical security gaps (IDOR, PII export bypass, XSS, CSV injection, HTML injection, role-stripping Edge middleware) are closed, and the two manual review items (KB visibility consistency and dev-users production guard) are fixed. A future developer should know that the SLA page and the SLA API route both hard-code `responseHours: 4` and `resolutionHours: 24` rather than reading live `sla_policies` rows — this is a known gap that will silently produce incorrect SLA state display if policies are ever changed via the config page.
