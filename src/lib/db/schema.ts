import {
  mysqlTable,
  int,
  varchar,
  text,
  tinyint,
  datetime,
  date,
  timestamp,
  decimal,
  smallint,
  json,
  mysqlEnum,
  index,
  uniqueIndex,
  primaryKey,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

// ---------------------------------------------------------------------------
// Reference / Lookup tables
// ---------------------------------------------------------------------------

export const departments = mysqlTable(
  "departments",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    code: varchar("code", { length: 20 }).notNull(),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("departments_code_unique").on(t.code)]
);

export const jobTitles = mysqlTable(
  "job_titles",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    title: varchar("title", { length: 150 }).notNull(),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("job_titles_title_unique").on(t.title)]
);

export const locations = mysqlTable("locations", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  address: varchar("address", { length: 255 }),
  locationType: mysqlEnum("location_type", [
    "Office",
    "Remote Site",
    "Warehouse",
    "Retired Storage",
  ]).default("Office"),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const userRoles = mysqlTable(
  "user_roles",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("user_roles_name_unique").on(t.name)]
);

export const ticketCategories = mysqlTable("ticket_categories", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const ticketPriorities = mysqlTable("ticket_priorities", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 50 }).notNull(),
  sortOrder: tinyint("sort_order").default(0).notNull(),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const ticketStatuses = mysqlTable("ticket_statuses", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 50 }).notNull(),
  sortOrder: tinyint("sort_order").default(0).notNull(),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const kbCategories = mysqlTable("kb_categories", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const kbTags = mysqlTable(
  "kb_tags",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("kb_tags_name_unique").on(t.name)]
);

export const onboardingTaskTypes = mysqlTable("onboarding_task_types", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const shareAccessLevels = mysqlTable(
  "share_access_levels",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    code: varchar("code", { length: 10 }).notNull(),
    name: varchar("name", { length: 50 }).notNull(),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("share_access_levels_code_unique").on(t.code)]
);

export const equipmentCatalog = mysqlTable(
  "equipment_catalog",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    category: varchar("category", { length: 100 }),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("equipment_catalog_name_unique").on(t.name)]
);

export const softwareCatalog = mysqlTable(
  "software_catalog",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 150 }).notNull(),
    vendor: varchar("vendor", { length: 100 }),
    licenseType: mysqlEnum("license_type", [
      "Per User",
      "Shared",
      "Site License",
      "Open Source",
      "Free",
    ]).default("Per User"),
    version: varchar("version", { length: 50 }),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("software_catalog_name_unique").on(t.name)]
);

export const consumablesCatalog = mysqlTable(
  "consumables_catalog",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    category: varchar("category", { length: 100 }),
    unit: varchar("unit", { length: 50 }).default("Each"),
    reorderThreshold: int("reorder_threshold").default(5),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("consumables_catalog_name_unique").on(t.name)]
);

export const adSecurityGroups = mysqlTable(
  "ad_security_groups",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 150 }).notNull(),
    description: varchar("description", { length: 255 }),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("ad_security_groups_name_unique").on(t.name)]
);

export const adDistributionLists = mysqlTable(
  "ad_distribution_lists",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 150 }).notNull(),
    email: varchar("email", { length: 255 }),
    description: varchar("description", { length: 255 }),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("ad_distribution_lists_name_unique").on(t.name)]
);

export const adDynamicDistributionLists = mysqlTable(
  "ad_dynamic_distribution_lists",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 150 }).notNull(),
    email: varchar("email", { length: 255 }),
    filterRule: text("filter_rule"),
    description: varchar("description", { length: 255 }),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("ad_dynamic_distribution_lists_name_unique").on(t.name)]
);

export const sharedFolders = mysqlTable(
  "shared_folders",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 150 }).notNull(),
    uncPath: varchar("unc_path", { length: 255 }),
    description: varchar("description", { length: 255 }),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [uniqueIndex("shared_folders_name_unique").on(t.name)]
);

// ---------------------------------------------------------------------------
// Core entity tables
// ---------------------------------------------------------------------------

export const employees = mysqlTable(
  "employees",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    entraObjectId: varchar("entra_object_id", { length: 100 }),
    upn: varchar("upn", { length: 255 }),
    employeeNumber: varchar("employee_number", { length: 50 }),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }).notNull(),
    displayName: varchar("display_name", { length: 200 }).notNull(),
    email: varchar("email", { length: 255 }),
    phone: varchar("phone", { length: 50 }),
    departmentId: int("department_id", { unsigned: true }),
    jobTitleId: int("job_title_id", { unsigned: true }),
    locationId: int("location_id", { unsigned: true }),
    managerId: int("manager_id", { unsigned: true }),
    hireDate: date("hire_date"),
    status: mysqlEnum("status", [
      "Active",
      "Inactive",
      "On Leave",
      "Terminated",
    ]).default("Active"),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: datetime("updated_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (t) => [
    uniqueIndex("employees_entra_object_id_unique").on(t.entraObjectId),
    uniqueIndex("employees_upn_unique").on(t.upn),
    index("employees_department_id_idx").on(t.departmentId),
    index("employees_status_idx").on(t.status),
    index("employees_job_title_id_idx").on(t.jobTitleId),
    index("employees_location_id_idx").on(t.locationId),
    index("employees_manager_id_idx").on(t.managerId),
  ]
);

export const userRoleAssignments = mysqlTable(
  "user_role_assignments",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    employeeId: int("employee_id", { unsigned: true }).notNull(),
    roleId: int("role_id", { unsigned: true }).notNull(),
    departmentId: int("department_id", { unsigned: true }),
    assignedBy: int("assigned_by", { unsigned: true }),
    assignedAt: datetime("assigned_at").notNull(),
  },
  (t) => [
    uniqueIndex("ura_employee_role_dept_unique").on(
      t.employeeId,
      t.roleId,
      t.departmentId
    ),
  ]
);

export const rolePermissions = mysqlTable(
  "role_permissions",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    roleId: int("role_id", { unsigned: true }).notNull(),
    module: varchar("module", { length: 100 }).notNull(),
    canCreate: tinyint("can_create").default(0),
    canRead: tinyint("can_read").default(0),
    canUpdate: tinyint("can_update").default(0),
    canClose: tinyint("can_close").default(0),
    canDelete: tinyint("can_delete").default(0),
    scope: mysqlEnum("scope", ["Own", "Department", "All"]).default("Own"),
  },
  (t) => [
    uniqueIndex("role_permissions_role_module_unique").on(t.roleId, t.module),
  ]
);

export const employeeJobHistory = mysqlTable("employee_job_history", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  employeeId: int("employee_id", { unsigned: true }).notNull(),
  jobTitleId: int("job_title_id", { unsigned: true }),
  departmentId: int("department_id", { unsigned: true }),
  effectiveDate: date("effective_date").notNull(),
  changedBy: int("changed_by", { unsigned: true }),
  notes: varchar("notes", { length: 255 }),
});

// ---------------------------------------------------------------------------
// Ticket tables
// ---------------------------------------------------------------------------

export const ticketAssignments = mysqlTable(
  "ticket_assignments",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    employeeId: int("employee_id", { unsigned: true }).notNull(),
    isActive: tinyint("is_active").default(1).notNull(),
  },
  (t) => [
    uniqueIndex("ticket_assignments_employee_unique").on(t.employeeId),
  ]
);

export const tickets = mysqlTable(
  "tickets",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    ticketNumber: varchar("ticket_number", { length: 20 }).notNull(),
    subject: varchar("subject", { length: 255 }).notNull(),
    description: text("description").notNull(),
    submitterId: int("submitter_id", { unsigned: true }),
    departmentId: int("department_id", { unsigned: true }),
    categoryId: int("category_id", { unsigned: true }),
    priorityId: int("priority_id", { unsigned: true }),
    statusId: int("status_id", { unsigned: true }),
    assignedToId: int("assigned_to_id", { unsigned: true }),
    resolvedAt: datetime("resolved_at"),
    closedAt: datetime("closed_at"),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: datetime("updated_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    // SLA columns (migrations 008 / 010)
    firstResponseAt: datetime("first_response_at"),
    slaResponseBreached: tinyint("sla_response_breached").default(0),
    slaResolutionBreached: tinyint("sla_resolution_breached").default(0),
    slaPauseMinutes: int("sla_pause_minutes", { unsigned: true }).default(0),
    delayedAt: datetime("delayed_at"),
  },
  (t) => [
    uniqueIndex("tickets_number_unique").on(t.ticketNumber),
    index("tickets_submitter_idx").on(t.submitterId),
    index("tickets_department_idx").on(t.departmentId),
    index("tickets_status_idx").on(t.statusId),
    index("tickets_assigned_idx").on(t.assignedToId),
    index("tickets_category_idx").on(t.categoryId),
    index("tickets_priority_idx").on(t.priorityId),
    // Composite indexes for common filtered queries
    index("tickets_status_priority_idx").on(t.statusId, t.priorityId),
    index("tickets_dept_status_idx").on(t.departmentId, t.statusId),
    index("tickets_assigned_status_idx").on(t.assignedToId, t.statusId),
  ]
);

export const ticketComments = mysqlTable(
  "ticket_comments",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    ticketId: int("ticket_id", { unsigned: true }).notNull(),
    authorId: int("author_id", { unsigned: true }),
    body: text("body").notNull(),
    isInternal: tinyint("is_internal").default(0).notNull(),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (t) => [index("ticket_comments_ticket_id_idx").on(t.ticketId)]
);

export const slaPolicies = mysqlTable("sla_policies", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  priorityId: int("priority_id", { unsigned: true }).notNull(),
  responseHours: decimal("response_hours", { precision: 5, scale: 2 }).default(
    "4.00"
  ),
  resolutionHours: decimal("resolution_hours", {
    precision: 5,
    scale: 2,
  }).default("24.00"),
  isActive: tinyint("is_active").default(1).notNull(),
  updatedBy: int("updated_by", { unsigned: true }),
  updatedAt: timestamp("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const ticketSequences = mysqlTable("ticket_sequences", {
  year: smallint("year", { unsigned: true }).primaryKey(),
  lastSeq: int("last_seq", { unsigned: true }).default(0).notNull(),
});

// ---------------------------------------------------------------------------
// Notification tables
// ---------------------------------------------------------------------------

export const notifications = mysqlTable(
  "notifications",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    employeeId: int("employee_id", { unsigned: true }).notNull(),
    ticketId: int("ticket_id", { unsigned: true }),
    message: text("message").notNull(),
    isRead: tinyint("is_read").default(0).notNull(),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (t) => [
    index("notifications_employee_id_idx").on(t.employeeId),
    index("notifications_employee_read_created_idx").on(
      t.employeeId,
      t.isRead,
      t.createdAt
    ),
  ]
);

export const widgetNotifications = mysqlTable(
  "widget_notifications",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    ticketId: int("ticket_id", { unsigned: true }),
    message: varchar("message", { length: 500 }).notNull(),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (t) => [index("widget_notifications_created_at_idx").on(t.createdAt)]
);

export const widgetNotificationReads = mysqlTable(
  "widget_notification_reads",
  {
    notificationId: int("notification_id", { unsigned: true }).notNull(),
    employeeId: int("employee_id", { unsigned: true }).notNull(),
    readAt: datetime("read_at").notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.notificationId, t.employeeId] }),
  ]
);

export const auditLogs = mysqlTable(
  "audit_logs",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    performedById: int("performed_by_id", { unsigned: true }),
    tableName: varchar("table_name", { length: 100 }).notNull(),
    recordId: int("record_id", { unsigned: true }).notNull(),
    action: mysqlEnum("action", ["CREATE", "UPDATE", "DELETE"]).notNull(),
    oldValues: json("old_values"),
    newValues: json("new_values"),
    ipAddress: varchar("ip_address", { length: 45 }),
    performedAt: datetime("performed_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (t) => [
    index("audit_logs_table_record_idx").on(t.tableName, t.recordId),
    index("audit_logs_performed_by_idx").on(t.performedById),
  ]
);

// ---------------------------------------------------------------------------
// Knowledge Base tables
// ---------------------------------------------------------------------------

export const kbArticles = mysqlTable(
  "kb_articles",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    body: text("body").notNull(),
    categoryId: int("category_id", { unsigned: true }),
    authorId: int("author_id", { unsigned: true }),
    authorType: mysqlEnum("author_type", ["Human", "AI"]).default("Human"),
    visibility: mysqlEnum("visibility", [
      "All Staff",
      "Supervisors+",
      "IT Only",
    ]).default("All Staff"),
    status: mysqlEnum("status", ["draft", "active", "archive"]).default(
      "draft"
    ),
    publishedAt: datetime("published_at"),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: datetime("updated_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (t) => [
    index("kb_articles_category_id_idx").on(t.categoryId),
    index("kb_articles_status_idx").on(t.status),
    index("kb_articles_author_id_idx").on(t.authorId),
    // FULLTEXT index is added via raw SQL migration — Drizzle does not generate it
  ]
);

export const kbKeywords = mysqlTable(
  "kb_keywords",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    articleId: int("article_id", { unsigned: true }).notNull(),
    keyword: varchar("keyword", { length: 100 }).notNull(),
  },
  (t) => [
    uniqueIndex("kb_keywords_article_keyword_unique").on(
      t.articleId,
      t.keyword
    ),
    index("kb_keywords_keyword_idx").on(t.keyword),
  ]
);

export const kbArticleTags = mysqlTable(
  "kb_article_tags",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    articleId: int("article_id", { unsigned: true }).notNull(),
    tagId: int("tag_id", { unsigned: true }).notNull(),
  },
  (t) => [
    uniqueIndex("kb_article_tags_article_tag_unique").on(
      t.articleId,
      t.tagId
    ),
  ]
);

export const kbArticleSources = mysqlTable("kb_article_sources", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  articleId: int("article_id", { unsigned: true }).notNull(),
  url: text("url").notNull(),
  title: varchar("title", { length: 255 }),
  retrievedAt: datetime("retrieved_at"),
});

// ---------------------------------------------------------------------------
// Onboarding tables
// ---------------------------------------------------------------------------

export const onboardingChecklists = mysqlTable("onboarding_checklists", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  description: text("description"),
  isActive: tinyint("is_active").default(1).notNull(),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const onboardingTasks = mysqlTable("onboarding_tasks", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  checklistId: int("checklist_id", { unsigned: true }).notNull(),
  taskTypeId: int("task_type_id", { unsigned: true }),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  sortOrder: int("sort_order").default(0).notNull(),
  isRequired: tinyint("is_required").default(1).notNull(),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const employeeOnboarding = mysqlTable("employee_onboarding", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  employeeId: int("employee_id", { unsigned: true }).notNull(),
  checklistId: int("checklist_id", { unsigned: true }),
  startedAt: datetime("started_at"),
  completedAt: datetime("completed_at"),
  status: mysqlEnum("status", [
    "Pending",
    "In Progress",
    "Completed",
    "On Hold",
  ]).default("Pending"),
  notes: text("notes"),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const employeeOnboardingTasks = mysqlTable(
  "employee_onboarding_tasks",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    employeeOnboardingId: int("employee_onboarding_id", { unsigned: true }).notNull(),
    taskId: int("task_id", { unsigned: true }).notNull(),
    isCompleted: tinyint("is_completed").default(0).notNull(),
    completedById: int("completed_by_id", { unsigned: true }),
    completedAt: datetime("completed_at"),
    notes: text("notes"),
  },
  (t) => [
    uniqueIndex("eot_onboarding_task_unique").on(
      t.employeeOnboardingId,
      t.taskId
    ),
  ]
);

// ---------------------------------------------------------------------------
// Offboarding tables
// ---------------------------------------------------------------------------

export const offboardingChecklists = mysqlTable("offboarding_checklists", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  description: text("description"),
  isActive: tinyint("is_active").default(1).notNull(),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const offboardingTasks = mysqlTable("offboarding_tasks", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  checklistId: int("checklist_id", { unsigned: true }).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  sortOrder: int("sort_order").default(0).notNull(),
  isRequired: tinyint("is_required").default(1).notNull(),
  isActive: tinyint("is_active").default(1).notNull(),
});

export const employeeOffboarding = mysqlTable("employee_offboarding", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  employeeId: int("employee_id", { unsigned: true }).notNull(),
  checklistId: int("checklist_id", { unsigned: true }),
  departureDate: date("departure_date"),
  startedAt: datetime("started_at"),
  completedAt: datetime("completed_at"),
  status: mysqlEnum("status", [
    "Pending",
    "In Progress",
    "Completed",
    "On Hold",
  ]).default("Pending"),
  notes: text("notes"),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const employeeOffboardingTasks = mysqlTable(
  "employee_offboarding_tasks",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    employeeOffboardingId: int("employee_offboarding_id", { unsigned: true }).notNull(),
    taskId: int("task_id", { unsigned: true }).notNull(),
    isCompleted: tinyint("is_completed").default(0).notNull(),
    completedById: int("completed_by_id", { unsigned: true }),
    completedAt: datetime("completed_at"),
    notes: text("notes"),
  },
  (t) => [
    uniqueIndex("eofft_offboarding_task_unique").on(
      t.employeeOffboardingId,
      t.taskId
    ),
  ]
);

// ---------------------------------------------------------------------------
// Asset tables
// ---------------------------------------------------------------------------

export const assets = mysqlTable(
  "assets",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    assetTag: varchar("asset_tag", { length: 50 }).notNull(),
    equipmentCatalogId: int("equipment_catalog_id", { unsigned: true }).notNull(),
    serialNumber: varchar("serial_number", { length: 100 }),
    make: varchar("make", { length: 100 }),
    model: varchar("model", { length: 100 }),
    locationId: int("location_id", { unsigned: true }),
    isRemote: tinyint("is_remote").default(0).notNull(),
    status: mysqlEnum("status", [
      "Available",
      "Assigned",
      "In Repair",
      "Retired",
    ]).default("Available"),
    purchaseDate: date("purchase_date"),
    warrantyExpires: date("warranty_expires"),
    notes: text("notes"),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: datetime("updated_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (t) => [
    uniqueIndex("assets_asset_tag_unique").on(t.assetTag),
    index("assets_status_idx").on(t.status),
    index("assets_location_id_idx").on(t.locationId),
    index("assets_equipment_catalog_id_idx").on(t.equipmentCatalogId),
  ]
);

export const assetAssignments = mysqlTable(
  "asset_assignments",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    assetId: int("asset_id", { unsigned: true }).notNull(),
    employeeId: int("employee_id", { unsigned: true }).notNull(),
    assignedBy: int("assigned_by", { unsigned: true }),
    assignedDate: date("assigned_date").notNull(),
    returnedDate: date("returned_date"),
    isRemoteDeployment: tinyint("is_remote_deployment").default(0).notNull(),
    remoteLocationNotes: varchar("remote_location_notes", { length: 255 }),
    notes: text("notes"),
  },
  (t) => [
    index("asset_assignments_asset_id_idx").on(t.assetId),
    index("asset_assignments_employee_id_idx").on(t.employeeId),
  ]
);

export const consumablesInventory = mysqlTable(
  "consumables_inventory",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    consumableId: int("consumable_id", { unsigned: true }).notNull(),
    locationId: int("location_id", { unsigned: true }).notNull(),
    quantityTotal: int("quantity_total").default(0).notNull(),
    quantityOnHand: int("quantity_on_hand").default(0).notNull(),
    quantityInUse: int("quantity_in_use").default(0).notNull(),
    lastUpdated: datetime("last_updated").notNull(),
  },
  (t) => [
    uniqueIndex("consumables_inventory_consumable_location_unique").on(
      t.consumableId,
      t.locationId
    ),
  ]
);

export const consumablesIssued = mysqlTable("consumables_issued", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  consumableId: int("consumable_id", { unsigned: true }).notNull(),
  employeeId: int("employee_id", { unsigned: true }).notNull(),
  quantity: int("quantity").default(1).notNull(),
  issuedBy: int("issued_by", { unsigned: true }),
  issuedDate: date("issued_date").notNull(),
  notes: text("notes"),
});

// ---------------------------------------------------------------------------
// Governance tables
// ---------------------------------------------------------------------------

export const governanceProfiles = mysqlTable("governance_profiles", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  profileName: varchar("profile_name", { length: 150 }).notNull(),
  seatCount: int("seat_count", { unsigned: true }),
  costPerSeat: decimal("cost_per_seat", { precision: 10, scale: 2 }),
  jobTitleId: int("job_title_id", { unsigned: true }),
  departmentId: int("department_id", { unsigned: true }),
  defaultOnboardingChecklistId: int("default_onboarding_checklist_id", {
    unsigned: true,
  }),
  defaultOffboardingChecklistId: int("default_offboarding_checklist_id", {
    unsigned: true,
  }),
  vpnAccess: tinyint("vpn_access").default(0).notNull(),
  remoteAccess: tinyint("remote_access").default(0).notNull(),
  mfaRequired: tinyint("mfa_required").default(1).notNull(),
  notes: text("notes"),
  status: mysqlEnum("status", ["draft", "active", "archive"]).default("draft"),
  createdBy: int("created_by", { unsigned: true }),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: datetime("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const governanceAdGroups = mysqlTable(
  "governance_ad_groups",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    governanceProfileId: int("governance_profile_id", { unsigned: true }).notNull(),
    adSecurityGroupId: int("ad_security_group_id", { unsigned: true }).notNull(),
  },
  (t) => [
    uniqueIndex("gov_ad_groups_pair_unique").on(
      t.governanceProfileId,
      t.adSecurityGroupId
    ),
  ]
);

export const governanceDistLists = mysqlTable(
  "governance_dist_lists",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    governanceProfileId: int("governance_profile_id", { unsigned: true }).notNull(),
    distListId: int("dist_list_id", { unsigned: true }).notNull(),
  },
  (t) => [
    uniqueIndex("gov_dist_lists_pair_unique").on(
      t.governanceProfileId,
      t.distListId
    ),
  ]
);

export const governanceDynDistLists = mysqlTable(
  "governance_dyn_dist_lists",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    governanceProfileId: int("governance_profile_id", { unsigned: true }).notNull(),
    dynDistListId: int("dyn_dist_list_id", { unsigned: true }).notNull(),
  },
  (t) => [
    uniqueIndex("gov_dyn_dist_lists_pair_unique").on(
      t.governanceProfileId,
      t.dynDistListId
    ),
  ]
);

export const governanceEquipment = mysqlTable(
  "governance_equipment",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    governanceProfileId: int("governance_profile_id", { unsigned: true }).notNull(),
    equipmentCatalogId: int("equipment_catalog_id", { unsigned: true }).notNull(),
    quantity: int("quantity").default(1).notNull(),
    notes: varchar("notes", { length: 255 }),
  },
  (t) => [
    uniqueIndex("gov_equipment_pair_unique").on(
      t.governanceProfileId,
      t.equipmentCatalogId
    ),
  ]
);

export const governanceSoftware = mysqlTable(
  "governance_software",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    governanceProfileId: int("governance_profile_id", { unsigned: true }).notNull(),
    softwareCatalogId: int("software_catalog_id", { unsigned: true }).notNull(),
    notes: varchar("notes", { length: 255 }),
  },
  (t) => [
    uniqueIndex("gov_software_pair_unique").on(
      t.governanceProfileId,
      t.softwareCatalogId
    ),
  ]
);

export const governanceSharedFolders = mysqlTable(
  "governance_shared_folders",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    governanceProfileId: int("governance_profile_id", { unsigned: true }).notNull(),
    sharedFolderId: int("shared_folder_id", { unsigned: true }).notNull(),
    accessLevelId: int("access_level_id", { unsigned: true }).notNull(),
  },
  (t) => [
    uniqueIndex("gov_shared_folders_pair_unique").on(
      t.governanceProfileId,
      t.sharedFolderId
    ),
  ]
);

// ---------------------------------------------------------------------------
// Company settings
// ---------------------------------------------------------------------------

export const companySettings = mysqlTable(
  "company_settings",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    settingKey: varchar("setting_key", { length: 100 }).notNull(),
    settingValue: text("setting_value"),
    updatedBy: int("updated_by", { unsigned: true }),
    updatedAt: timestamp("updated_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .onUpdateNow()
      .notNull(),
  },
  (t) => [uniqueIndex("company_settings_key_unique").on(t.settingKey)]
);
