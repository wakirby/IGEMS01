# Design System

IGEMS design system for the Next.js 15 rewrite. Dark-first professional aesthetic,
with full light-mode support via a theme toggle (existing system behaviour preserved).
All color references in this document use **token names only** — see
`src/styles/tokens.css` for the resolved values.

## Design Tokens

### Colors

Semantic tokens. Each has a light value (`:root`) and a dark value (`.dark` +
`@media (prefers-color-scheme: dark)`). Values below are abbreviated; the file is
authoritative.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-primary` | `#3b5bdb` | `#4c6ef5` | Buttons, links, active nav accent |
| `--color-primary-hover` | `#324fc0` | `#5c7cfa` | Primary hover state |
| `--color-primary-fg` | `#ffffff` | `#ffffff` | Text/icon on primary surfaces |
| `--color-surface` | `#f5f7fa` | `#0d1117` | Page background |
| `--color-surface-raised` | `#ffffff` | `#1a2035` | Cards, panels |
| `--color-surface-elevated` | `#ffffff` | `#1e2738` | Modals, dropdowns, popovers |
| `--color-border` | `#e2e8f0` | `#2a3347` | Default borders, table separators |
| `--color-border-strong` | `#cbd5e1` | `#3a4456` | Emphasised dividers, inputs |
| `--color-text` | `#0f172a` | `#e6edf3` | Primary text |
| `--color-text-muted` | `#64748b` | `#94a3b8` | Secondary/label text |
| `--color-text-subtle` | `#94a3b8` | `#64748b` | Uppercase section labels, hints |
| `--color-error` | `#dc2626` | `#f87171` | Error accent |
| `--color-error-bg` / `-fg` | `#fef2f2` / `#991b1b` | `#2a1515` / `#fca5a5` | Error surfaces |
| `--color-success` | `#16a34a` | `#4ade80` | Success accent |
| `--color-success-bg` / `-fg` | `#f0fdf4` / `#166534` | `#14271a` / `#86efac` | Success surfaces |
| `--color-warning` | `#d97706` | `#fbbf24` | Warning accent |
| `--color-warning-bg` / `-fg` | `#fffbeb` / `#92400e` | `#2a2110` / `#fcd34d` | Warning surfaces |
| `--color-info` | `#2563eb` | `#60a5fa` | Info accent |
| `--color-info-bg` / `-fg` | `#eff6ff` / `#1e40af` | `#15233a` / `#93c5fd` | Info surfaces |
| `--color-focus-ring` | `#3b5bdb` | `#5c7cfa` | Focus outline |
| `--color-sidebar-bg` | `#0f172a` | `#0d1117` | Sidebar (dark in both modes) |
| `--color-sidebar-fg` | `#e2e8f0` | `#e2e8f0` | Sidebar text |
| `--color-sidebar-muted` | `#64748b` | `#64748b` | Sidebar section labels |
| `--color-sidebar-active-bg` | `#1e293b` | `#1e293b` | Active nav item background |
| `--color-sidebar-active-fg` | `#ffffff` | `#ffffff` | Active nav item text |
| `--color-sidebar-active-accent` | `#3b5bdb` | `#4c6ef5` | Active nav left accent bar |

**Semantic badge tokens** (each is a `-bg` + `-fg` pair):

- Ticket status: `--badge-ticket-new-*`, `--badge-ticket-assigned-*`, `--badge-ticket-inprogress-*`, `--badge-ticket-delayed-*`, `--badge-ticket-pending-*`, `--badge-ticket-resolved-*`, `--badge-ticket-closed-*`
- Priority: `--badge-priority-low-*`, `--badge-priority-medium-*`, `--badge-priority-high-*`, `--badge-priority-critical-*`
- SLA status: `--badge-sla-ontrack-*`, `--badge-sla-atrisk-*`, `--badge-sla-breached-*`
- Content lifecycle: `--badge-status-draft-*`, `--badge-status-active-*`, `--badge-status-archived-*`
- Asset status: `--badge-asset-available-*`, `--badge-asset-assigned-*`, `--badge-asset-repair-*`, `--badge-asset-retired-*`
- Employee status: `--badge-employee-active-*`, `--badge-employee-inactive-*`, `--badge-employee-onleave-*`, `--badge-employee-terminated-*`

### Typography

```
--font-sans   ui-sans-serif, system-ui, "Segoe UI", Roboto, ...
--font-mono   ui-monospace, "SFMono-Regular", "Consolas", ...

--text-xs    0.75rem  / --leading-xs   1rem      (12 / 16)
--text-sm    0.875rem / --leading-sm   1.25rem   (14 / 20)
--text-base  1rem     / --leading-base 1.5rem    (16 / 24)
--text-lg    1.125rem / --leading-lg   1.75rem   (18 / 28)
--text-xl    1.25rem  / --leading-xl   1.75rem   (20 / 28)
--text-2xl   1.5rem   / --leading-2xl  2rem      (24 / 32)
--text-3xl   1.875rem / --leading-3xl  2.25rem   (30 / 36)
--text-4xl   2.25rem  / --leading-4xl  2.5rem    (36 / 40)

--font-weight-normal    400
--font-weight-medium    500
--font-weight-semibold  600
--font-weight-bold      700
```

### Spacing

4px base scale: `--space-1` 4px, `--space-2` 8px, `--space-3` 12px, `--space-4` 16px,
`--space-5` 20px, `--space-6` 24px, `--space-8` 32px, `--space-10` 40px,
`--space-12` 48px, `--space-16` 64px.

### Radius / Shadow

```
--radius-sm   0.25rem (4px)
--radius-md   0.375rem (6px)
--radius-lg   0.5rem (8px)
--radius-xl   0.75rem (12px)
--radius-full 9999px

--shadow-sm   0 1px 2px rgb(0 0 0 / .05)
--shadow-md   0 4px 6px -1px rgb(0 0 0 / .10), 0 2px 4px -2px rgb(0 0 0 / .10)
--shadow-lg   0 10px 15px -3px rgb(0 0 0 / .12), 0 4px 6px -4px rgb(0 0 0 / .10)
```

Plus z-index scale (`--z-base`, `--z-dropdown`, `--z-sticky`, `--z-overlay`,
`--z-modal`, `--z-toast`) used by overlay/modal/toast components.

---

## Component Inventory

Shared domain types referenced below (defined once in `lib/types.ts`, not re-spec'd):

```ts
type TicketStatus = "new" | "assigned" | "in_progress" | "delayed" | "pending" | "resolved" | "closed";
type Priority = "low" | "medium" | "high" | "critical";
type SlaState = "on_track" | "at_risk" | "breached";
type ContentStatus = "draft" | "active" | "archived";
type AssetStatus = "available" | "assigned" | "in_repair" | "retired";
type EmployeeStatus = "active" | "inactive" | "on_leave" | "terminated";
type Role = 1 | 2 | 3 | 4 | 5; // Employee, Supervisor, Director, IT Staff, IT Admin
```

### UI primitives (components/ui)

#### Button
- Atomic level: atom
- Props:
```ts
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "link";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  asChild?: boolean; // render as child element (e.g. next/link) preserving styles
  children: React.ReactNode;
}
```
- Variants: primary, secondary, ghost, danger, link
- States: default, hover, focus, disabled, loading
- Tokens used: `--color-primary`, `--color-primary-hover`, `--color-primary-fg`, `--color-surface-raised`, `--color-border`, `--color-error`, `--color-text`, `--color-focus-ring`, `--radius-md`, `--text-sm`, `--font-weight-medium`, `--space-2`..`--space-4`
- Accessibility: native `<button>`; `aria-busy` when loading; disabled also set during loading; visible focus ring via `--color-focus-ring`; keyboard Enter/Space native.
- Notes: `loading` shows inline spinner and disables interaction. `link` variant is for inline navigation styled as text.

#### Badge
- Atomic level: atom
- Props:
```ts
interface BadgeProps {
  kind: "ticket" | "priority" | "sla" | "content" | "asset" | "employee" | "neutral";
  value: string; // domain value, e.g. "in_progress"
  label?: string; // override display text; defaults to humanised value
  size?: "sm" | "md";
}
```
- Variants: by `kind` × `value` (all status/priority/SLA/content/asset/employee variants), plus `neutral`
- States: default (static, non-interactive)
- Tokens used: the matching `--badge-*-bg` / `--badge-*-fg` pair, `--radius-full`, `--text-xs`, `--font-weight-medium`, `--space-1`, `--space-2`
- Accessibility: `role` not required (decorative text); when used as the only status indicator the value text must be present (no color-only meaning).
- Notes: Single component drives SlaBadge, KbStatusBadge, GovernanceStatusBadge (those are thin wrappers — see their entries).

#### Card / CardHeader / CardBody
- Atomic level: molecule
- Props:
```ts
interface CardProps { children: React.ReactNode; className?: string; padded?: boolean; }
interface CardHeaderProps { title?: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; children?: React.ReactNode; }
interface CardBodyProps { children: React.ReactNode; className?: string; }
```
- Variants: padded (default) / flush (`padded={false}` for tables flush to edge)
- States: default
- Tokens used: `--color-surface-raised`, `--color-border`, `--radius-lg`, `--shadow-sm`, `--space-4`..`--space-6`, `--color-text`, `--color-text-muted`
- Accessibility: `CardHeader` title renders as `<h2>`/`<h3>` (configurable via context level); region landmarks left to the page.
- Notes: CardHeader `actions` slot is right-aligned (buttons/filters).

#### StatCard
- Atomic level: molecule
- Props:
```ts
interface StatCardProps {
  label: string;
  value: string | number;
  accent?: "primary" | "success" | "warning" | "error" | "info" | "neutral";
  icon?: React.ReactNode;
  delta?: { value: string; direction: "up" | "down" | "flat" };
  href?: string; // optional drill-through link
  loading?: boolean;
}
```
- Variants: by `accent`; with/without delta; with/without icon
- States: default, hover (when `href`), loading (skeleton)
- Tokens used: `--color-surface-raised`, `--color-border`, `--radius-lg`, `--text-3xl` (value), `--text-xs` (label), `--color-text-muted`, accent maps to `--color-primary|success|warning|error|info`, `--shadow-sm`
- Accessibility: when `href`, wraps in link with accessible name = `${label}: ${value}`; loading shows `aria-busy`.
- Notes: Used by DashboardKpis, AssetKpis, SlaKpis, EmployeeKpis.

#### Table / TableHead / TableRow / TableCell
- Atomic level: molecule
- Props:
```ts
interface TableProps { children: React.ReactNode; dense?: boolean; className?: string; }
interface TableHeadProps { children: React.ReactNode; }
interface TableRowProps { children: React.ReactNode; href?: string; selected?: boolean; }
interface TableCellProps { children: React.ReactNode; align?: "left" | "right" | "center"; as?: "td" | "th"; width?: string; }
```
- Variants: default / dense; clickable rows (`href`)
- States: row hover, row selected; cell default
- Tokens used: `--color-surface-raised`, `--color-border` (separators), `--color-text`, `--color-text-muted` (head), `--text-sm`, `--text-xs` (head uppercase), `--space-2`..`--space-4`, hover uses `--color-surface-elevated`
- Accessibility: semantic `<table>`/`<thead>`/`<tbody>`; header cells `<th scope="col">`; clickable rows are keyboard-focusable and navigate on Enter; no alternating row colors (separator lines only, matching existing system).
- Notes: `dense` reduces vertical padding for compact tables (the default IGEMS look).

#### Modal
- Atomic level: organism
- Props:
```ts
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: "sm" | "md" | "lg";
  footer?: React.ReactNode;
  children: React.ReactNode;
  closeOnOverlayClick?: boolean; // default true
}
```
- Variants: sm / md / lg
- States: open, closed (animated), focus-trapped
- Tokens used: `--color-surface-elevated`, `--color-border`, `--radius-xl`, `--shadow-lg`, `--z-modal`, `--z-overlay` (backdrop), `--space-4`..`--space-6`, `--color-text`
- Accessibility: `role="dialog"` `aria-modal="true"`, `aria-labelledby` (title), `aria-describedby` (description); focus trap; Escape closes; focus returns to trigger on close; body scroll locked.
- Notes: Backbone for AssignAssetModal, SlaTargetsModal, ConfirmDialog.

#### FormField
- Atomic level: molecule
- Props:
```ts
interface FormFieldProps {
  name: string;
  label: string;
  type: "text" | "email" | "number" | "textarea" | "select" | "fk-select";
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  hint?: string;
  options?: { value: string; label: string }[];      // select
  fkSource?: string;                                   // fk-select: lookup endpoint/table key
  rows?: number;                                       // textarea
  min?: number; max?: number; step?: number;           // number
}
```
- Variants: text, email, number, textarea, select, fk-select
- States: default, focus, disabled, error
- Tokens used: `--color-surface-raised`, `--color-border`, `--color-border-strong`, `--color-text`, `--color-text-muted`, `--color-error`, `--color-error-fg`, `--color-focus-ring`, `--radius-md`, `--text-sm`, `--space-2`, `--space-3`
- Accessibility: `<label htmlFor>`; `aria-invalid` + `aria-describedby` linking error/hint; required marked with `aria-required` and visual asterisk.
- Notes: `fk-select` is a select populated from a lookup table (server-provided options or async); reuses select rendering.

#### Alert
- Atomic level: molecule
- Props:
```ts
interface AlertProps {
  variant: "info" | "success" | "warning" | "error";
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}
```
- Variants: info, success, warning, error
- States: default, dismissed
- Tokens used: `--color-info-bg/-fg`, `--color-success-bg/-fg`, `--color-warning-bg/-fg`, `--color-error-bg/-fg`, `--radius-md`, `--space-3`, `--space-4`, `--text-sm`
- Accessibility: `role="status"` (info/success) or `role="alert"` (warning/error); dismiss button has `aria-label="Dismiss"`.

#### Tabs
- Atomic level: molecule
- Props:
```ts
interface TabsProps {
  tabs: { id: string; label: string; badge?: string | number }[];
  active: string;
  onChange: (id: string) => void;
  children: React.ReactNode; // active panel content
}
```
- Variants: underline (default)
- States: tab default, active, hover, focus, disabled
- Tokens used: `--color-primary` (active underline), `--color-border`, `--color-text`, `--color-text-muted`, `--text-sm`, `--font-weight-medium`, `--color-focus-ring`
- Accessibility: `role="tablist"`/`tab`/`tabpanel`; `aria-selected`; arrow-key navigation; `aria-controls`/`aria-labelledby` wiring.

#### ProgressBar
- Atomic level: atom
- Props:
```ts
interface ProgressBarProps {
  value: number; // completed
  max?: number;  // default 100
  showLabel?: boolean;
  size?: "sm" | "md";
  accent?: "primary" | "success";
}
```
- Variants: by accent; with/without label
- States: default
- Tokens used: `--color-primary`, `--color-success`, `--color-border` (track), `--radius-full`, `--text-xs`, `--color-text-muted`
- Accessibility: `role="progressbar"`, `aria-valuenow/min/max`, `aria-label`.
- Notes: Used by OnboardingProgress and GovernanceProfileCard counters.

#### Avatar
- Atomic level: atom
- Props:
```ts
interface AvatarProps { name: string; size?: "sm" | "md" | "lg"; }
```
- Variants: sm / md / lg
- States: default
- Tokens used: `--color-surface-elevated`, `--color-text`, `--radius-full`, `--text-xs`/`--text-sm`, `--font-weight-semibold`
- Accessibility: derived initials with `aria-label={name}`; decorative when adjacent to visible name (`aria-hidden`).
- Notes: Initials only (no image source in current scope).

#### EmptyState
- Atomic level: molecule
- Props:
```ts
interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode; // usually a Button
}
```
- Variants: with/without action
- States: default
- Tokens used: `--color-text`, `--color-text-muted`, `--color-surface-raised`, `--space-6`, `--space-8`, `--text-base`, `--text-sm`
- Accessibility: heading for title; action focusable.

### Layout (components/layout)

#### AppShell
- Atomic level: template
- Props:
```ts
interface AppShellProps { user: SessionUser; children: React.ReactNode; }
```
- Variants: default
- States: default
- Tokens used: `--color-surface` (main), `--color-sidebar-bg`, layout via `--space-*`
- Accessibility: declares `<header>`, `<nav>`, `<main id="main">`; skip-to-content link targets `#main`.
- Notes: Composes Sidebar + Header + main content slot; client wrapper for sidebar collapse state.

#### Sidebar
- Atomic level: organism
- Props:
```ts
interface SidebarProps { role: Role; collapsed: boolean; onToggle: () => void; currentPath: string; }
```
- Variants: expanded / collapsed
- States: default; section labels static
- Tokens used: `--color-sidebar-bg`, `--color-sidebar-fg`, `--color-sidebar-muted`, `--color-sidebar-active-bg/-fg/-accent`, `--text-xs` (section labels uppercase), `--space-*`, `--z-sticky`
- Accessibility: `<nav aria-label="Primary">`; sections grouped with `aria-label`; collapse toggle has `aria-expanded`.
- Notes: Role-aware sections (Main / HR & IT / Reports / IT Admin) filtered by `role`. Renders NavItems. Always dark navy in both themes.

#### NavItem
- Atomic level: molecule
- Props:
```ts
interface NavItemProps { href: string; label: string; icon: React.ReactNode; active: boolean; collapsed: boolean; badge?: number; }
```
- Variants: active / inactive; collapsed (icon-only)
- States: default, hover, active, focus
- Tokens used: `--color-sidebar-fg`, `--color-sidebar-active-bg/-fg/-accent`, `--radius-md`, `--text-sm`, `--space-2`, `--space-3`
- Accessibility: `aria-current="page"` when active; collapsed shows tooltip via `title`/`aria-label`.

#### Header
- Atomic level: organism
- Props:
```ts
interface HeaderProps { user: SessionUser; greeting: string; date: string; onToggleSidebar: () => void; }
```
- Variants: default
- States: default
- Tokens used: `--color-surface-raised`, `--color-border`, `--color-text`, `--color-text-muted`, `--space-4`, `--space-6`, `--z-sticky`
- Accessibility: `<header role="banner">`; mobile sidebar toggle has `aria-label`.
- Notes: Hosts greeting + date (left), NotificationBell + UserMenu (right).

#### UserMenu
- Atomic level: molecule
- Props:
```ts
interface UserMenuProps { user: SessionUser; }
```
- Variants: default
- States: closed, open, focus
- Tokens used: `--color-surface-elevated`, `--color-border`, `--radius-md`, `--shadow-md`, `--z-dropdown`, `--color-text`
- Accessibility: menu button `aria-haspopup="menu"` `aria-expanded`; `role="menu"`/`menuitem`; Escape closes; arrow navigation.
- Notes: Reuses Avatar. Contains theme toggle and Sign out.

#### NotificationBell + NotificationPanel
- Atomic level: organism
- Props:
```ts
interface NotificationBellProps { unreadCount: number; }
interface NotificationPanelProps {
  notifications: NotificationItem[];
  onDismiss: (id: string) => void;
  onMarkAllRead: () => void;
}
interface NotificationItem { id: string; title: string; body?: string; href?: string; createdAt: string; read: boolean; }
```
- Variants: bell with/without unread dot; panel empty / populated
- States: bell default/focus; panel open/closed; item read/unread
- Tokens used: `--color-surface-elevated`, `--color-border`, `--color-primary` (unread dot), `--shadow-md`, `--radius-lg`, `--z-dropdown`, `--color-text`, `--color-text-muted`
- Accessibility: bell `aria-label="Notifications, N unread"` `aria-expanded`; panel `role="dialog"`/list; dismiss buttons `aria-label`; Escape closes.
- Notes: Panel reuses EmptyState when no notifications and RelativeTime for timestamps.

### Shared (components/shared)

#### FilterBar
- Atomic level: molecule
- Props:
```ts
interface FilterBarProps {
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (v: string) => void;
  filters: { name: string; label: string; options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }[];
  actions?: React.ReactNode;
}
```
- Variants: with/without search; with/without actions slot
- States: default, focus
- Tokens used: `--color-surface-raised`, `--color-border`, `--radius-md`, `--text-sm`, `--space-2`, `--space-3`
- Accessibility: search input labelled; each dropdown labelled; debounced search announced via `aria-live` count (page-level).
- Notes: Client component; drives URL search params. Reuses FormField select for each filter. Base for TicketFilters, KbFilters, AssetFilters, EmployeeFilters, SlaFilters.

#### Pagination
- Atomic level: molecule
- Props:
```ts
interface PaginationProps { page: number; pageSize: number; total: number; onPageChange: (page: number) => void; }
```
- Variants: default
- States: prev/next disabled at bounds
- Tokens used: `--color-surface-raised`, `--color-border`, `--color-primary` (current), `--color-text-muted`, `--radius-md`, `--text-sm`
- Accessibility: `<nav aria-label="Pagination">`; current page `aria-current="page"`; disabled controls `aria-disabled`.

#### ExportButton
- Atomic level: molecule
- Props:
```ts
interface ExportButtonProps { onExport: (format: "csv" | "xlsx") => void | Promise<void>; disabled?: boolean; }
```
- Variants: single-format / dropdown of formats
- States: default, loading, disabled
- Tokens used: inherits Button tokens
- Accessibility: reuses Button; dropdown follows menu a11y pattern.
- Notes: Reuses Button (+ menu when multiple formats).

#### DualListSelector
- Atomic level: organism
- Props:
```ts
interface DualListSelectorProps {
  available: { id: string; label: string }[];
  selected: { id: string; label: string }[];
  onChange: (selectedIds: string[]) => void;
  availableLabel?: string;
  selectedLabel?: string;
  searchable?: boolean;
}
```
- Variants: searchable / static
- States: default, item focus/selected, empty side
- Tokens used: `--color-surface-raised`, `--color-border`, `--radius-md`, `--color-primary` (move buttons), `--space-2`..`--space-4`, `--text-sm`
- Accessibility: two `role="listbox"` panels with `aria-multiselectable`; move buttons labelled; keyboard add/remove.
- Notes: Used for each Governance child set (AD groups, software, equipment, shared folders, distribution lists). Reuses EmptyState per panel.

#### DateRangePicker
- Atomic level: molecule
- Props:
```ts
interface DateRangePickerProps {
  value: { from: string; to: string };
  onChange: (range: { from: string; to: string }) => void;
  quickSelects?: ("7d" | "30d" | "90d" | "ytd")[]; // default all four
}
```
- Variants: with quick-select chips
- States: default, focus, active quick-select
- Tokens used: `--color-surface-raised`, `--color-border`, `--color-primary` (active chip), `--radius-md`, `--text-sm`, `--space-2`
- Accessibility: two date inputs labelled From/To; quick-select chips are toggle buttons with `aria-pressed`.

#### ConfirmDialog
- Atomic level: organism
- Props:
```ts
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}
```
- Variants: default / destructive
- States: open, confirming (loading)
- Tokens used: inherits Modal + Button tokens; destructive uses `--color-error`
- Accessibility: reuses Modal dialog semantics; confirm button autofocus is avoided for destructive (cancel focused).
- Notes: Reuses Modal and Button.

#### MarkdownRenderer
- Atomic level: molecule
- Props:
```ts
interface MarkdownRendererProps { content: string; }
```
- Variants: default
- States: default
- Tokens used: `--color-text`, `--color-text-muted`, `--color-primary` (links), `--color-surface-elevated` (code blocks), `--font-mono`, `--radius-md`, `--text-base`, heading scale `--text-lg`..`--text-2xl`
- Accessibility: rendered semantic HTML headings/lists/links; external links `rel="noreferrer"`.
- Notes: Sanitised server-side; used by KbArticleView.

#### RelativeTime
- Atomic level: atom
- Props:
```ts
interface RelativeTimeProps { value: string; }
```
- Variants: default
- States: default
- Tokens used: `--color-text-muted`, `--text-xs`
- Accessibility: `<time dateTime={value}>` with absolute time in `title`.

### Dashboard (components/dashboard)

#### DashboardKpis
- Atomic level: organism
- Props:
```ts
interface DashboardKpisProps {
  stats: { openTickets: number; resolvedClosed: number; pending: number; kbArticles: number; onboardingTasks: number };
}
```
- Variants: default
- States: default, loading
- Tokens used: inherits StatCard tokens; grid via `--space-4`
- Accessibility: list of stat cards; each card accessible name from label+value.
- Notes: Reuses StatCard; counts are role-scoped server-side.

#### RecentTicketsTable
- Atomic level: organism
- Props:
```ts
interface RecentTicketsTableProps { tickets: TicketRowData[]; }
interface TicketRowData { id: string; number: string; subject: string; status: TicketStatus; priority: Priority; sla: SlaState; assignee?: string; updatedAt: string; }
```
- Variants: default
- States: default, empty
- Tokens used: inherits Table, Badge tokens
- Accessibility: reuses Table; rows link to ticket detail.
- Notes: Reuses Table, TicketRow, Badge, SlaBadge, EmptyState.

#### DashboardNotifications
- Atomic level: organism
- Props:
```ts
interface DashboardNotificationsProps { notifications: NotificationItem[]; onDismiss: (id: string) => void; }
```
- Variants: default
- States: populated, empty
- Tokens used: inherits Card, RelativeTime tokens
- Accessibility: list semantics; dismiss labelled.
- Notes: Reuses Card and NotificationItem rendering; EmptyState when none.

#### NewTicketCta
- Atomic level: molecule
- Props:
```ts
interface NewTicketCtaProps {}
```
- Variants: default
- States: default
- Tokens used: inherits Button + Card tokens
- Accessibility: link to `/tickets/new`.
- Notes: Reuses Button (asChild link).

### Tickets (components/tickets)

#### TicketFilters
- Atomic level: molecule
- Props:
```ts
interface TicketFiltersProps {
  search: string; status: string; priority: string; assignee: string;
  assignees: { value: string; label: string }[];
  onChange: (next: Partial<{ search: string; status: string; priority: string; assignee: string }>) => void;
}
```
- Variants: default
- States: default
- Tokens used: inherits FilterBar tokens
- Notes: Reuses FilterBar.

#### TicketTable
- Atomic level: organism
- Props:
```ts
interface TicketTableProps { tickets: TicketRowData[]; sort?: { key: string; dir: "asc" | "desc" }; onSort?: (key: string) => void; }
```
- Variants: default, sortable headers
- States: default, empty, sorted column
- Tokens used: inherits Table tokens; sort indicator uses `--color-text-muted`
- Accessibility: reuses Table; sortable `<th>` has `aria-sort`.
- Notes: Reuses Table, TicketRow, EmptyState.

#### TicketRow
- Atomic level: molecule
- Props:
```ts
interface TicketRowProps { ticket: TicketRowData; }
```
- Variants: default
- States: hover, focus
- Tokens used: inherits TableRow, Badge tokens
- Accessibility: clickable row linking to detail.
- Notes: Reuses TableRow/TableCell, Badge, SlaBadge, RelativeTime.

#### TicketForm (new)
- Atomic level: organism
- Props:
```ts
interface TicketFormProps {
  categories: { value: string; label: string }[];
  priorities: { value: Priority; label: string }[];
  defaultValues?: Partial<{ subject: string; description: string; categoryId: string; priority: Priority }>;
  action: (formData: FormData) => Promise<void>; // server action
}
```
- Variants: default
- States: default, submitting, field errors
- Tokens used: inherits FormField, Button, Card, Alert tokens
- Accessibility: form labelled; error summary via Alert at top.
- Notes: Reuses FormField (text/textarea/fk-select), Button, Alert. Submits via server action.

#### TicketDetail
- Atomic level: organism
- Props:
```ts
interface TicketDetailProps { ticket: TicketFull; canManage: boolean; }
interface TicketFull extends TicketRowData { description: string; categoryName: string; requester: string; createdAt: string; slaTargetAt?: string; }
```
- Variants: default; manage controls shown when `canManage`
- States: default
- Tokens used: inherits Card, Badge, Tabs tokens
- Accessibility: header `<h1>` with ticket number; meta as description list.
- Notes: Reuses Card, Badge, SlaBadge, TicketStatusControl, TicketAssignControl, RelativeTime.

#### TicketCommentList
- Atomic level: organism
- Props:
```ts
interface TicketCommentListProps { comments: { id: string; author: string; body: string; createdAt: string }[]; }
```
- Variants: default
- States: populated, empty
- Tokens used: `--color-surface-raised`, `--color-border`, `--space-3`, `--text-sm`
- Accessibility: list; each comment author + RelativeTime.
- Notes: Reuses Avatar, RelativeTime, EmptyState.

#### TicketCommentForm
- Atomic level: molecule
- Props:
```ts
interface TicketCommentFormProps { ticketId: string; action: (formData: FormData) => Promise<void>; }
```
- Variants: default
- States: default, submitting
- Tokens used: inherits FormField (textarea), Button
- Accessibility: labelled textarea; submit disabled when empty.
- Notes: Reuses FormField, Button. Optimistic append.

#### TicketStatusControl
- Atomic level: molecule
- Props:
```ts
interface TicketStatusControlProps { value: TicketStatus; ticketId: string; onChange: (next: TicketStatus) => Promise<void>; disabled?: boolean; }
```
- Variants: default
- States: default, changing, disabled
- Tokens used: inherits FormField (select) / Badge tokens
- Accessibility: select labelled "Status".
- Notes: Reuses FormField select; "delayed" pauses SLA (business rule handled server-side).

#### TicketAssignControl
- Atomic level: molecule
- Props:
```ts
interface TicketAssignControlProps { value?: string; ticketId: string; technicians: { value: string; label: string }[]; onChange: (next: string) => Promise<void>; disabled?: boolean; }
```
- Variants: default
- States: default, changing, disabled
- Tokens used: inherits FormField (fk-select)
- Accessibility: labelled "Assignee".
- Notes: Reuses FormField fk-select.

#### SlaBadge
- Atomic level: atom
- Props:
```ts
interface SlaBadgeProps { state: SlaState; }
```
- Variants: on_track (On Track), at_risk (At Risk), breached (Breached)
- States: default
- Tokens used: `--badge-sla-*` pairs
- Notes: Thin wrapper over Badge (`kind="sla"`).

### Knowledge Base (components/kb)

#### KbFilters
- Atomic level: molecule
- Props:
```ts
interface KbFiltersProps {
  search: string; category: string; status: string; visibility: string;
  categories: { value: string; label: string }[];
  onChange: (next: Partial<{ search: string; category: string; status: string; visibility: string }>) => void;
}
```
- States: default
- Tokens used: inherits FilterBar
- Notes: Reuses FilterBar.

#### KbTable
- Atomic level: organism
- Props:
```ts
interface KbTableProps { articles: { id: string; title: string; category: string; status: ContentStatus; visibility: string; updatedAt: string }[]; }
```
- States: default, empty
- Tokens used: inherits Table, Badge
- Notes: Reuses Table, KbStatusBadge, RelativeTime, EmptyState.

#### KbArticleForm
- Atomic level: organism
- Props:
```ts
interface KbArticleFormProps {
  categories: { value: string; label: string }[];
  visibilityOptions: { value: string; label: string }[];
  defaultValues?: Partial<{ title: string; body: string; categoryId: string; visibility: string; status: ContentStatus; tags: string[]; keywords: string[] }>;
  action: (formData: FormData) => Promise<void>;
}
```
- Variants: create / edit (driven by defaultValues)
- States: default, submitting, errors
- Tokens used: inherits FormField, Button, Card, Alert
- Accessibility: labelled fields; markdown body textarea with hint.
- Notes: Reuses FormField, Button, Alert, TagInput, KeywordInput.

#### KbArticleView
- Atomic level: organism
- Props:
```ts
interface KbArticleViewProps {
  article: { title: string; body: string; category: string; status: ContentStatus; tags: string[]; sources?: { label: string; url: string }[]; updatedAt: string };
}
```
- States: default
- Tokens used: inherits Card, Badge, MarkdownRenderer
- Accessibility: `<h1>` title; sources as link list.
- Notes: Reuses MarkdownRenderer, KbStatusBadge, RelativeTime.

#### KbStatusBadge
- Atomic level: atom
- Props:
```ts
interface KbStatusBadgeProps { status: ContentStatus; }
```
- Variants: draft, active, archived
- Tokens used: `--badge-status-*`
- Notes: Thin wrapper over Badge (`kind="content"`).

#### TagInput / KeywordInput
- Atomic level: molecule
- Props:
```ts
interface TagInputProps { value: string[]; onChange: (tags: string[]) => void; placeholder?: string; suggestions?: string[]; }
// KeywordInput shares the identical interface (semantic alias)
type KeywordInputProps = TagInputProps;
```
- Variants: with/without suggestions
- States: default, focus, chip removable
- Tokens used: `--color-surface-elevated`, `--color-border`, `--color-primary`, `--radius-full` (chips), `--text-xs`, `--space-1`, `--space-2`
- Accessibility: input labelled; chips have remove buttons `aria-label="Remove {tag}"`; Enter adds, Backspace removes last.
- Notes: KeywordInput is the same component aliased; spec'd once.

### Onboarding / Offboarding (components/onboarding, components/offboarding)

#### OnboardingTable
- Atomic level: organism
- Props:
```ts
interface OnboardingTableProps { instances: { id: string; employee: string; checklist: string; progress: number; startedAt: string }[]; }
```
- States: default, empty
- Tokens used: inherits Table, ProgressBar
- Notes: Reuses Table, OnboardingProgress, EmptyState.

#### OnboardingProgress
- Atomic level: molecule
- Props:
```ts
interface OnboardingProgressProps { completed: number; total: number; }
```
- Variants: default
- States: default
- Tokens used: inherits ProgressBar
- Notes: Reuses ProgressBar; label "{completed}/{total}".

#### StartOnboardingForm
- Atomic level: organism
- Props:
```ts
interface StartOnboardingFormProps {
  employees: { value: string; label: string }[];
  checklists: { value: string; label: string }[];
  action: (formData: FormData) => Promise<void>;
}
```
- States: default, submitting, errors
- Tokens used: inherits FormField, Button, Card, Alert
- Notes: Reuses FormField (fk-select), Button, Alert.

#### OnboardingDetail
- Atomic level: organism
- Props:
```ts
interface OnboardingDetailProps { instance: { id: string; employee: string; checklist: string; startedAt: string; tasks: OnboardingTaskData[] }; canEdit: boolean; }
interface OnboardingTaskData { id: string; label: string; done: boolean; completedAt?: string }
```
- States: default
- Tokens used: inherits Card, ProgressBar
- Notes: Reuses Card, OnboardingProgress, OnboardingTaskList.

#### OnboardingTaskList
- Atomic level: organism
- Props:
```ts
interface OnboardingTaskListProps { tasks: OnboardingTaskData[]; onToggle: (taskId: string, done: boolean) => Promise<void>; disabled?: boolean; }
```
- States: default, empty
- Tokens used: inherits Card; uses OnboardingTaskItem
- Notes: Reuses OnboardingTaskItem, EmptyState.

#### OnboardingTaskItem
- Atomic level: molecule
- Props:
```ts
interface OnboardingTaskItemProps { task: OnboardingTaskData; onToggle: (done: boolean) => Promise<void>; disabled?: boolean; }
```
- Variants: done / not done
- States: default, toggling, disabled
- Tokens used: `--color-success` (done check), `--color-border`, `--color-text`, `--color-text-muted`, `--radius-sm`, `--space-2`
- Accessibility: checkbox with associated label; `aria-busy` while toggling; RelativeTime when completed.
- Notes: Reuses RelativeTime.

#### Offboarding mirror set
- OffboardingTable, OffboardingProgress, StartOffboardingForm, OffboardingDetail, OffboardingTaskList, OffboardingTaskItem mirror the Onboarding components with identical props **plus** a departure date.
- StartOffboardingForm adds `departureDate` field; OffboardingDetail surfaces `departureDate`.
- DepartureDateField:
```ts
interface DepartureDateFieldProps { value?: string; onChange?: (v: string) => void; required?: boolean; error?: string; }
```
- Atomic level: molecule; reuses FormField (type date variant of text input). All other behaviour identical to Onboarding equivalents — not re-spec'd.

### Assets (components/assets)

#### AssetKpis
- Atomic level: organism
- Props:
```ts
interface AssetKpisProps { stats: { available: number; assigned: number; inRepair: number; retired: number }; }
```
- States: default, loading
- Tokens used: inherits StatCard
- Notes: Reuses StatCard.

#### AssetFilters
- Atomic level: molecule
- Props:
```ts
interface AssetFiltersProps {
  search: string; status: string; type: string; assignee: string;
  types: { value: string; label: string }[]; assignees: { value: string; label: string }[];
  onChange: (next: Partial<{ search: string; status: string; type: string; assignee: string }>) => void;
}
```
- Notes: Reuses FilterBar.

#### AssetTable
- Atomic level: organism
- Props:
```ts
interface AssetTableProps { assets: { id: string; tag: string; name: string; type: string; status: AssetStatus; assignee?: string; remote: boolean }[]; }
```
- States: default, empty
- Tokens used: inherits Table, Badge
- Notes: Reuses Table, Badge (kind asset), EmptyState.

#### AssetForm
- Atomic level: organism
- Props:
```ts
interface AssetFormProps {
  types: { value: string; label: string }[];
  statuses: { value: AssetStatus; label: string }[];
  defaultValues?: Partial<{ tag: string; name: string; typeId: string; status: AssetStatus; remote: boolean; notes: string }>;
  action: (formData: FormData) => Promise<void>;
}
```
- Variants: create / edit
- States: default, submitting, errors
- Tokens used: inherits FormField, Button, Card, Alert
- Notes: Reuses FormField (incl. remote-deployment checkbox), Button, Alert.

#### AssetDetail
- Atomic level: organism
- Props:
```ts
interface AssetDetailProps { asset: { id: string; tag: string; name: string; type: string; status: AssetStatus; remote: boolean; notes?: string; assignee?: string }; canManage: boolean; }
```
- States: default
- Tokens used: inherits Card, Badge
- Notes: Reuses Card, Badge, AssetStatusControl, AssetAssignmentHistory, AssignAssetModal.

#### AssetAssignmentHistory
- Atomic level: organism
- Props:
```ts
interface AssetAssignmentHistoryProps { history: { id: string; employee: string; assignedAt: string; returnedAt?: string }[]; }
```
- States: default, empty
- Tokens used: inherits Table
- Notes: Reuses Table, RelativeTime, EmptyState.

#### AssignAssetModal
- Atomic level: organism
- Props:
```ts
interface AssignAssetModalProps {
  open: boolean; assetId: string;
  employees: { value: string; label: string }[];
  onClose: () => void; onAssign: (employeeId: string) => Promise<void>;
}
```
- States: open, submitting
- Tokens used: inherits Modal, FormField, Button
- Notes: Reuses Modal, FormField (fk-select), Button.

#### AssetStatusControl
- Atomic level: molecule
- Props:
```ts
interface AssetStatusControlProps { value: AssetStatus; assetId: string; onChange: (next: AssetStatus) => Promise<void>; disabled?: boolean; }
```
- States: default, changing, disabled
- Tokens used: inherits FormField (select)
- Notes: Reuses FormField select.

### SLA (components/sla)

#### SlaFilters
- Atomic level: organism
- Props:
```ts
interface SlaFiltersProps {
  range: { from: string; to: string };
  priority: string; scope: string; department: string; technician: string;
  departments: { value: string; label: string }[]; technicians: { value: string; label: string }[];
  onChange: (next: Partial<{ range: { from: string; to: string }; priority: string; scope: string; department: string; technician: string }>) => void;
}
```
- States: default
- Tokens used: inherits FilterBar, DateRangePicker
- Notes: Reuses DateRangePicker (with 7d/30d/90d/YTD) + FilterBar selects.

#### SlaKpis
- Atomic level: organism
- Props:
```ts
interface SlaKpisProps { stats: { responseCompliance: number; resolutionCompliance: number; atRisk: number; breached: number }; }
```
- States: default, loading
- Tokens used: inherits StatCard
- Notes: Reuses StatCard; compliance shown as percentages.

#### OpenSlaIssuesTable
- Atomic level: organism
- Props:
```ts
interface OpenSlaIssuesTableProps { issues: { id: string; number: string; subject: string; priority: Priority; sla: SlaState; dueAt: string; technician?: string }[]; }
```
- States: default, empty
- Tokens used: inherits Table, Badge
- Notes: Reuses Table, SlaBadge, Badge, EmptyState.

#### SlaTargetsModal / SlaConfigForm
- Atomic level: organism
- Props:
```ts
interface SlaTargetsModalProps { open: boolean; targets: SlaTarget[]; onClose: () => void; action: (formData: FormData) => Promise<void>; }
interface SlaConfigFormProps { targets: SlaTarget[]; action: (formData: FormData) => Promise<void>; }
interface SlaTarget { priority: Priority; responseMinutes: number; resolutionMinutes: number; }
```
- Variants: modal vs full-page form (same form body)
- States: default, submitting, errors
- Tokens used: inherits Modal, FormField (number), Button, Card, Alert
- Notes: SlaTargetsModal reuses Modal + SlaConfigForm. SlaConfigForm reuses FormField (number), Button, Alert.

### Governance (components/governance)

#### GovernanceProfileCard
- Atomic level: molecule
- Props:
```ts
interface GovernanceProfileCardProps {
  profile: { id: string; name: string; status: ContentStatus; counters: { adGroups: number; software: number; equipment: number; sharedFolders: number; distributionLists: number } };
}
```
- States: default, hover (links to detail)
- Tokens used: inherits Card, Badge; counters use `--color-text`, `--color-text-muted`
- Notes: Reuses Card, GovernanceStatusBadge.

#### GovernanceGrid
- Atomic level: organism
- Props:
```ts
interface GovernanceGridProps { profiles: GovernanceProfileCardProps["profile"][]; }
```
- States: default, empty
- Tokens used: grid via `--space-4`
- Notes: Reuses GovernanceProfileCard, EmptyState.

#### GovernanceProfileForm
- Atomic level: organism
- Props:
```ts
interface GovernanceProfileFormProps {
  defaultValues?: { name?: string; status?: ContentStatus; adGroups?: string[]; software?: string[]; equipment?: string[]; sharedFolders?: SharedFolderAccess[]; distributionLists?: string[] };
  sources: { adGroups: Option[]; software: Option[]; equipment: Option[]; sharedFolders: Option[]; distributionLists: Option[] };
  action: (formData: FormData) => Promise<void>;
}
interface Option { id: string; label: string }
interface SharedFolderAccess { folderId: string; access: "read" | "write" }
```
- Variants: create / edit
- States: default, submitting, errors
- Tokens used: inherits FormField, DualListSelector, Button, Card, Alert, Tabs
- Notes: Reuses FormField (name/status), one DualListSelector per child set, SharedFolderAccessSelector, Button, Alert.

#### SharedFolderAccessSelector
- Atomic level: organism (flagged: implied by PLAN's "SharedFolderAccessSelector" mention in GovernanceProfileForm)
- Props:
```ts
interface SharedFolderAccessSelectorProps {
  folders: Option[];
  value: SharedFolderAccess[];
  onChange: (next: SharedFolderAccess[]) => void;
}
```
- Variants: default
- States: default, row access toggle
- Tokens used: inherits DualListSelector, FormField (select for read/write)
- Notes: Extends DualListSelector by adding a per-selected-folder access dropdown. Named in PLAN under GovernanceProfileForm; spec'd here as a child of that form (no new scope).

#### GovernanceProfileView
- Atomic level: organism
- Props:
```ts
interface GovernanceProfileViewProps {
  profile: { name: string; status: ContentStatus; adGroups: string[]; software: string[]; equipment: string[]; sharedFolders: SharedFolderAccess[]; distributionLists: string[] };
}
```
- States: default
- Tokens used: inherits Card, Badge, Tabs
- Notes: Reuses Card, GovernanceStatusBadge, Tabs (one panel per child set).

#### GovernanceStatusBadge
- Atomic level: atom
- Props:
```ts
interface GovernanceStatusBadgeProps { status: ContentStatus; }
```
- Variants: draft, active, archived
- Tokens used: `--badge-status-*`
- Notes: Thin wrapper over Badge (`kind="content"`).

### Admin (components/admin)

#### EmployeeKpis
- Atomic level: organism
- Props:
```ts
interface EmployeeKpisProps { stats: { active: number; inactive: number; onLeave: number; terminated: number }; }
```
- States: default, loading
- Tokens used: inherits StatCard
- Notes: Reuses StatCard.

#### EmployeeFilters
- Atomic level: molecule
- Props:
```ts
interface EmployeeFiltersProps {
  search: string; status: string; department: string; role: string;
  departments: { value: string; label: string }[]; roles: { value: string; label: string }[];
  onChange: (next: Partial<{ search: string; status: string; department: string; role: string }>) => void;
}
```
- Notes: Reuses FilterBar.

#### EmployeeTable
- Atomic level: organism
- Props:
```ts
interface EmployeeTableProps { employees: { id: string; name: string; email: string; department: string; status: EmployeeStatus; roles: string[] }[]; }
```
- States: default, empty
- Tokens used: inherits Table, Badge, Avatar
- Notes: Reuses Table, Badge (kind employee), Avatar, EmptyState.

#### EmployeeForm
- Atomic level: organism
- Props:
```ts
interface EmployeeFormProps {
  departments: { value: string; label: string }[];
  statuses: { value: EmployeeStatus; label: string }[];
  defaultValues?: Partial<{ firstName: string; lastName: string; email: string; departmentId: string; status: EmployeeStatus }>;
  action: (formData: FormData) => Promise<void>;
}
```
- Variants: create / edit
- States: default, submitting, errors
- Tokens used: inherits FormField, Button, Card, Alert
- Notes: Reuses FormField (text/email/fk-select), Button, Alert.

#### EmployeeRolesEditor
- Atomic level: molecule
- Props:
```ts
interface EmployeeRolesEditorProps { value: Role[]; onChange: (roles: Role[]) => void; disabled?: boolean; }
```
- Variants: default
- States: default, disabled
- Tokens used: `--color-primary`, `--color-border`, `--radius-sm`, `--text-sm`
- Accessibility: checkbox group with group label "Roles"; each role checkbox labelled.
- Notes: Five fixed roles (Employee..IT Admin).

#### EmployeeStatusControl
- Atomic level: molecule
- Props:
```ts
interface EmployeeStatusControlProps { value: EmployeeStatus; employeeId: string; onChange: (next: EmployeeStatus) => Promise<void>; disabled?: boolean; }
```
- States: default, changing, disabled
- Tokens used: inherits FormField (select)
- Notes: Reuses FormField select.

#### LookupTablePicker
- Atomic level: molecule
- Props:
```ts
interface LookupTablePickerProps { tables: { key: string; label: string }[]; active: string; onSelect: (key: string) => void; }
```
- Variants: default
- States: default, active item
- Tokens used: `--color-surface-raised`, `--color-border`, `--color-sidebar-active-bg`, `--radius-md`, `--text-sm`
- Accessibility: list/navigation; active item `aria-current`.
- Notes: Registry-driven; lists all reference tables.

#### LookupTableEditor
- Atomic level: organism
- Props:
```ts
interface LookupTableEditorProps {
  tableKey: string;
  columns: { key: string; label: string; type: "text" | "number" | "boolean" }[];
  rows: Record<string, unknown>[];
  createAction: (formData: FormData) => Promise<void>;
  updateAction: (id: string, formData: FormData) => Promise<void>;
  deleteAction: (id: string) => Promise<void>;
}
```
- Variants: default
- States: default, editing row, creating, deleting, empty
- Tokens used: inherits Table, FormField, Button, ConfirmDialog, Modal, EmptyState
- Accessibility: editable table; row actions labelled; delete confirmed via ConfirmDialog.
- Notes: Reuses Table, FormField, Button, Modal, ConfirmDialog, EmptyState. Generic CRUD over any reference table.

### Auth (components/auth)

#### LoginCard
- Atomic level: organism
- Props:
```ts
interface LoginCardProps { devBypassEnabled: boolean; devUsers?: { id: string; label: string }[]; }
```
- States: default, signing-in
- Tokens used: inherits Card, Button; centered on `--color-surface`
- Accessibility: `<main>` with `<h1>` app name; form region.
- Notes: Reuses Card, EntraSignInButton, DevUserPicker (when devBypassEnabled).

#### EntraSignInButton
- Atomic level: molecule
- Props:
```ts
interface EntraSignInButtonProps { callbackUrl?: string; }
```
- States: default, loading
- Tokens used: inherits Button (primary, fullWidth)
- Notes: Reuses Button; triggers NextAuth Entra ID provider.

#### DevUserPicker
- Atomic level: molecule
- Props:
```ts
interface DevUserPickerProps { users: { id: string; label: string }[]; onSelect: (id: string) => Promise<void>; }
```
- Variants: default
- States: default, signing-in
- Tokens used: inherits FormField (select), Button
- Accessibility: labelled select + sign-in button.
- Notes: Dev-only bypass; reuses FormField select + Button. Rendered only when `devBypassEnabled`.

---

## Page Layouts

All authenticated routes use **AppShell** (Sidebar + Header + main). `/login` is the
only route outside AppShell. Loading states: list/table pages render skeleton rows
inside the Card; detail pages render skeleton blocks; KPI rows render StatCard
skeletons. All data is fetched in React Server Components unless noted; mutations use
server actions.

### /login
- Layout: standalone (no AppShell)
- Components used: LoginCard, EntraSignInButton, DevUserPicker
- Data requirements: server reads `AUTH_DEV_BYPASS` flag + dev user list (dev only)
- Loading state: button spinner during sign-in

### /dashboard
- Layout: AppShell
- Components used: DashboardKpis (StatCard), RecentTicketsTable, DashboardNotifications, NewTicketCta
- Data requirements: RSC — role-scoped counts, recent tickets, notifications for current user
- Loading state: StatCard skeletons + table skeleton rows

### /tickets
- Layout: AppShell
- Components used: TicketFilters, TicketTable, Pagination, ExportButton, NewTicketCta, EmptyState
- Data requirements: RSC — tickets filtered/paginated by URL search params; assignee options
- Loading state: table skeleton rows

### /tickets/new
- Layout: AppShell
- Components used: TicketForm, Card, Alert
- Data requirements: RSC — categories + priorities lookups; submit via server action
- Loading state: form submit spinner

### /tickets/[id]
- Layout: AppShell
- Components used: TicketDetail, TicketStatusControl, TicketAssignControl, SlaBadge, TicketCommentList, TicketCommentForm
- Data requirements: RSC — ticket by id, comments, technician list, `canManage` from role
- Loading state: detail skeleton + comment skeletons

### /kb
- Layout: AppShell
- Components used: KbFilters, KbTable, Pagination, EmptyState, Button (New article)
- Data requirements: RSC — articles by filters/visibility/role; categories
- Loading state: table skeleton rows

### /kb/new
- Layout: AppShell
- Components used: KbArticleForm, TagInput, KeywordInput, Card, Alert
- Data requirements: RSC — categories + visibility options; server action create
- Loading state: form submit spinner

### /kb/[id]
- Layout: AppShell
- Components used: KbArticleView, MarkdownRenderer, KbStatusBadge, Button (Edit when permitted)
- Data requirements: RSC — article by id with visibility check
- Loading state: article skeleton

### /kb/[id]/edit
- Layout: AppShell
- Components used: KbArticleForm (edit mode), TagInput, KeywordInput, Alert
- Data requirements: RSC — article current values + lookups; server action update
- Loading state: form submit spinner

### /onboarding
- Layout: AppShell
- Components used: OnboardingTable, OnboardingProgress, Pagination, Button (Start), EmptyState
- Data requirements: RSC — onboarding instances with progress
- Loading state: table skeleton rows

### /onboarding/start
- Layout: AppShell
- Components used: StartOnboardingForm, Card, Alert
- Data requirements: RSC — employees + checklist templates; server action
- Loading state: form submit spinner

### /onboarding/[id]
- Layout: AppShell
- Components used: OnboardingDetail, OnboardingProgress, OnboardingTaskList, OnboardingTaskItem
- Data requirements: RSC — instance + tasks; toggle via server action
- Loading state: detail + task list skeleton

### /offboarding
- Layout: AppShell
- Components used: OffboardingTable, OffboardingProgress, Pagination, Button (Start), EmptyState
- Data requirements: RSC — offboarding instances with progress + departure date
- Loading state: table skeleton rows

### /offboarding/start
- Layout: AppShell
- Components used: StartOffboardingForm (+ DepartureDateField), Card, Alert
- Data requirements: RSC — employees + checklist templates; server action
- Loading state: form submit spinner

### /offboarding/[id]
- Layout: AppShell
- Components used: OffboardingDetail (+ departure date), OffboardingProgress, OffboardingTaskList
- Data requirements: RSC — instance + tasks + departure date
- Loading state: detail + task list skeleton

### /assets
- Layout: AppShell
- Components used: AssetKpis, AssetFilters, AssetTable, Pagination, ExportButton, Button (New), EmptyState
- Data requirements: RSC — asset counts + filtered/paginated list; type/assignee options
- Loading state: StatCard + table skeletons

### /assets/new
- Layout: AppShell
- Components used: AssetForm, Card, Alert
- Data requirements: RSC — type + status lookups; server action create
- Loading state: form submit spinner

### /assets/[id]
- Layout: AppShell
- Components used: AssetDetail, AssetStatusControl, AssetAssignmentHistory, AssignAssetModal
- Data requirements: RSC — asset + assignment history; employee options for assign; `canManage`
- Loading state: detail + history skeleton

### /sla
- Layout: AppShell
- Components used: SlaFilters (DateRangePicker), SlaKpis, OpenSlaIssuesTable, ExportButton, Button (Configure → /sla/config)
- Data requirements: RSC — SLA analytics for range/filters; department + technician options
- Loading state: StatCard + table skeletons

### /sla/config
- Layout: AppShell
- Components used: SlaConfigForm, Card, Alert
- Data requirements: RSC — per-priority targets; server action update
- Loading state: form submit spinner

### /governance
- Layout: AppShell
- Components used: GovernanceGrid, GovernanceProfileCard, GovernanceStatusBadge, Button (New), EmptyState
- Data requirements: RSC — profiles with child-set counters
- Loading state: card grid skeletons

### /governance/new
- Layout: AppShell
- Components used: GovernanceProfileForm, DualListSelector, SharedFolderAccessSelector, Alert
- Data requirements: RSC — source option sets (AD groups, software, equipment, folders, lists); server action
- Loading state: form submit spinner

### /governance/[id]
- Layout: AppShell
- Components used: GovernanceProfileView, GovernanceStatusBadge, Tabs, Button (Edit when permitted)
- Data requirements: RSC — profile with resolved child sets
- Loading state: detail skeleton

### /governance/[id]/edit
- Layout: AppShell
- Components used: GovernanceProfileForm (edit mode), DualListSelector, SharedFolderAccessSelector, Alert
- Data requirements: RSC — profile current child sets + source option sets; server action update
- Loading state: form submit spinner

### /admin
- Layout: AppShell
- Components used: EmployeeKpis, EmployeeFilters, EmployeeTable, Pagination, Button (New employee), EmptyState
- Data requirements: RSC — employee counts + filtered/paginated list; department/role options. IT Admin role gate.
- Loading state: StatCard + table skeletons

### /admin/employees/new
- Layout: AppShell
- Components used: EmployeeForm, EmployeeRolesEditor, Card, Alert
- Data requirements: RSC — department + status lookups; server action create
- Loading state: form submit spinner

### /admin/employees/[id]
- Layout: AppShell
- Components used: EmployeeForm (edit), EmployeeRolesEditor, EmployeeStatusControl, Alert
- Data requirements: RSC — employee + roles; server actions update/roles/status
- Loading state: form skeleton

### /admin/lookups
- Layout: AppShell
- Components used: LookupTablePicker, LookupTableEditor, Table, FormField, ConfirmDialog, EmptyState
- Data requirements: RSC — registry of lookup tables; selected table rows + column metadata; CRUD server actions. IT Admin role gate.
- Loading state: editor table skeleton

---

## State Management

- **Server state:** All entity data (tickets, articles, assets, employees, governance
  profiles, lookups, SLA analytics, dashboard counts) is fetched in React Server
  Components. Lists read filter/sort/page from URL search params (the canonical state
  for list views). Mutations go through Server Actions which call Drizzle and then
  `revalidatePath`/`revalidateTag` to refresh affected RSC trees.
- **Client state:** `useState` for ephemeral UI — modal open/close, dropdown/menu
  open, sidebar collapsed, tab selection, form field local values, TagInput chips,
  DualListSelector selection. `useReducer` only for the more complex
  GovernanceProfileForm (multiple child sets + access map) and LookupTableEditor row
  editing. React Context for theme (light/dark toggle) and session user passed from
  AppShell. No global client store (Redux/Zustand) — out of scope.
- **Forms:** Validation with Zod schemas shared between client (inline field errors)
  and server actions (authoritative). Forms submit via Server Actions; pending state
  via `useFormStatus`. Optimistic updates (`useOptimistic`) for low-risk toggles:
  ticket comment append, onboarding/offboarding task toggle, notification dismiss.
  Heavier mutations (status/assignment changes, profile saves) show pending spinners
  and rely on revalidation rather than optimism.

---

## Responsive Behavior

- **Breakpoints (Tailwind defaults):** sm 640, md 768, lg 1024, xl 1280.
- **Sidebar:** full (expanded) at lg+; collapsible to icon-only at md; off-canvas
  drawer (overlay + backdrop, toggled from Header) below md.
- **Header:** greeting/date hide below sm; notification bell + user menu always
  visible; hamburger toggle appears below lg.
- **KPI rows:** 4–5 columns at lg, 2 columns at sm/md, 1 column on smallest.
- **Tables:** horizontal scroll within Card at md and below; the densest tables
  (TicketTable, AssetTable, EmployeeTable) collapse to stacked card rows (label/value
  pairs) below sm to stay readable.
- **Forms:** two-column field layouts collapse to single column below md.
- **DualListSelector:** side-by-side panels stack vertically below md.
- **GovernanceGrid:** 3 columns lg, 2 md, 1 below.
- **Modals:** full-width with side margins on mobile; capped width at sm+.

---

## Data Flow

```
MariaDB (igems01)
  -> Drizzle ORM (schema + queries in lib/db)
    -> Server Component (RSC) reads data with role scoping  ── read path
        -> Client Component receives serialisable props (interactivity only)
            -> User interacts
  -> Server Action (mutation) validates with Zod, writes via Drizzle,
       enforces business rules (TKT numbering, SLA pause on "delayed",
       content lifecycle transitions, role authorization)
    -> revalidatePath / revalidateTag
      -> affected RSC re-renders with fresh data  ── write path
```

Read path: DB → Drizzle → RSC → (props) → Client component → user. Write path: user →
Client component → Server Action → Zod validate → Drizzle → DB → revalidate → RSC
re-render. NextAuth session (Entra ID or dev bypass) gates every route and scopes
queries by role at the RSC/Server-Action boundary.
