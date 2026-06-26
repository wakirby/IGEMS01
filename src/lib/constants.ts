// Role IDs (match user_roles seed data, ids 1–5)
export const ROLE_EMPLOYEE = 1 as const;
export const ROLE_SUPERVISOR = 2 as const;
export const ROLE_DIRECTOR = 3 as const;
export const ROLE_IT_STAFF = 4 as const;
export const ROLE_IT_ADMIN = 5 as const;

// Ticket status IDs (match ticket_statuses seed data)
export const STATUS_NEW = 1 as const;
export const STATUS_ASSIGNED = 2 as const;
export const STATUS_IN_PROGRESS = 3 as const;
export const STATUS_PENDING = 4 as const;
export const STATUS_RESOLVED = 5 as const;
export const STATUS_CLOSED = 6 as const;
export const STATUS_DELAYED = 7 as const;

// Ticket priority IDs (match ticket_priorities seed data)
export const PRIORITY_LOW = 1 as const;
export const PRIORITY_MEDIUM = 2 as const;
export const PRIORITY_HIGH = 3 as const;
export const PRIORITY_CRITICAL = 4 as const;

// SLA thresholds
export const SLA_AT_RISK_THRESHOLD = 0.75; // >=75% elapsed = At Risk

// Pagination default
export const DEFAULT_PAGE_SIZE = 25 as const;

// Lookup table registry — keys must match exactly what the API route validates
export const LOOKUP_TABLE_KEYS = [
  "departments",
  "job_titles",
  "locations",
  "ticket_categories",
  "ticket_priorities",
  "kb_categories",
  "kb_tags",
  "onboarding_task_types",
  "share_access_levels",
  "equipment_catalog",
  "software_catalog",
  "consumables_catalog",
  "ad_security_groups",
  "ad_distribution_lists",
  "ad_dynamic_distribution_lists",
  "shared_folders",
] as const;

export type LookupTableKey = (typeof LOOKUP_TABLE_KEYS)[number];
