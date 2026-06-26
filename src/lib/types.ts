// Shared domain types — consumed by components and service functions.

export type TicketStatus =
  | "new"
  | "assigned"
  | "in_progress"
  | "delayed"
  | "pending"
  | "resolved"
  | "closed";

export type Priority = "low" | "medium" | "high" | "critical";

export type SlaState = "on_track" | "at_risk" | "breached";

export type ContentStatus = "draft" | "active" | "archive";

export type AssetStatus = "Available" | "Assigned" | "In Repair" | "Retired";

export type EmployeeStatus = "Active" | "Inactive" | "On Leave" | "Terminated";

// Role id numeric literal type (1–5)
export type RoleId = 1 | 2 | 3 | 4 | 5;

// Session user — populated by NextAuth session callback
export interface SessionUser {
  id: number;
  displayName: string;
  email: string | null;
  departmentId: number | null;
  maxRoleId: RoleId;
}

// Notification item for UI rendering
export interface NotificationItem {
  id: string;
  title: string;
  body?: string;
  href?: string;
  createdAt: string;
  read: boolean;
}

// SLA policy per priority
export interface SlaPolicy {
  priorityId: number;
  priorityName: string;
  responseHours: number;
  resolutionHours: number;
}

// Ticket row for list views
export interface TicketRowData {
  id: string;
  number: string;
  subject: string;
  status: TicketStatus;
  priority: Priority;
  sla: SlaState;
  assignee?: string;
  updatedAt: string;
}

// Full ticket detail
export interface TicketFull extends TicketRowData {
  description: string;
  categoryName: string;
  requester: string;
  createdAt: string;
  slaTargetAt?: string;
  departmentId?: number;
}

// Onboarding/Offboarding task item
export interface OnboardingTaskData {
  id: string;
  label: string;
  done: boolean;
  completedAt?: string;
}

// Shared folder access pairing for governance profiles
export interface SharedFolderAccess {
  id: string;
  path: string;
  permissions: string;
}

// Generic option for select inputs
export interface SelectOption {
  value: string;
  label: string;
}
