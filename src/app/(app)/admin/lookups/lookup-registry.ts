export type LookupColumnType = "text" | "number" | "boolean";

export interface LookupColumn {
  key: string;
  label: string;
  type: LookupColumnType;
  required?: boolean;
}

export interface LookupConfig {
  key: string;
  tableName: string;
  title: string;
  displayColumn: string;
  columns: LookupColumn[];
}

const activeColumn: LookupColumn = {
  key: "is_active",
  label: "Active",
  type: "boolean",
};

export const LOOKUP_CONFIGS = [
  {
    key: "ticket_categories",
    tableName: "ticket_categories",
    title: "Ticket Categories",
    displayColumn: "name",
    columns: [{ key: "name", label: "Name", type: "text", required: true }, activeColumn],
  },
  {
    key: "ticket_priorities",
    tableName: "ticket_priorities",
    title: "Ticket Priorities",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "sort_order", label: "Sort", type: "number" },
      activeColumn,
    ],
  },
  {
    key: "ticket_statuses",
    tableName: "ticket_statuses",
    title: "Ticket Statuses",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "sort_order", label: "Sort", type: "number" },
      activeColumn,
    ],
  },
  {
    key: "user_roles",
    tableName: "user_roles",
    title: "User Roles",
    displayColumn: "name",
    columns: [{ key: "name", label: "Name", type: "text", required: true }, activeColumn],
  },
  {
    key: "departments",
    tableName: "departments",
    title: "Departments",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "code", label: "Code", type: "text", required: true },
      activeColumn,
    ],
  },
  {
    key: "job_titles",
    tableName: "job_titles",
    title: "Job Titles",
    displayColumn: "title",
    columns: [{ key: "title", label: "Title", type: "text", required: true }, activeColumn],
  },
  {
    key: "locations",
    tableName: "locations",
    title: "Locations",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "address", label: "Address", type: "text" },
      activeColumn,
    ],
  },
  {
    key: "equipment_catalog",
    tableName: "equipment_catalog",
    title: "Equipment Catalog",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "category", label: "Category", type: "text" },
      activeColumn,
    ],
  },
  {
    key: "software_catalog",
    tableName: "software_catalog",
    title: "Software Catalog",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "vendor", label: "Vendor", type: "text" },
      { key: "version", label: "Version", type: "text" },
      activeColumn,
    ],
  },
  {
    key: "consumables_catalog",
    tableName: "consumables_catalog",
    title: "Consumables Catalog",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "category", label: "Category", type: "text" },
      { key: "unit", label: "Unit", type: "text" },
      { key: "reorder_threshold", label: "Reorder Threshold", type: "number" },
      activeColumn,
    ],
  },
  {
    key: "kb_categories",
    tableName: "kb_categories",
    title: "KB Categories",
    displayColumn: "name",
    columns: [{ key: "name", label: "Name", type: "text", required: true }, activeColumn],
  },
  {
    key: "kb_tags",
    tableName: "kb_tags",
    title: "KB Tags",
    displayColumn: "name",
    columns: [{ key: "name", label: "Name", type: "text", required: true }, activeColumn],
  },
  {
    key: "onboarding_task_types",
    tableName: "onboarding_task_types",
    title: "Onboarding Task Types",
    displayColumn: "name",
    columns: [{ key: "name", label: "Name", type: "text", required: true }, activeColumn],
  },
  {
    key: "share_access_levels",
    tableName: "share_access_levels",
    title: "Share Access Levels",
    displayColumn: "name",
    columns: [
      { key: "code", label: "Code", type: "text", required: true },
      { key: "name", label: "Name", type: "text", required: true },
      activeColumn,
    ],
  },
  {
    key: "ad_security_groups",
    tableName: "ad_security_groups",
    title: "AD Security Groups",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "description", label: "Description", type: "text" },
      activeColumn,
    ],
  },
  {
    key: "ad_distribution_lists",
    tableName: "ad_distribution_lists",
    title: "AD Distribution Lists",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "email", label: "Email", type: "text" },
      { key: "description", label: "Description", type: "text" },
      activeColumn,
    ],
  },
  {
    key: "ad_dynamic_distribution_lists",
    tableName: "ad_dynamic_distribution_lists",
    title: "AD Dynamic Distribution Lists",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "email", label: "Email", type: "text" },
      { key: "filter_rule", label: "Filter Rule", type: "text" },
      { key: "description", label: "Description", type: "text" },
      activeColumn,
    ],
  },
  {
    key: "shared_folders",
    tableName: "shared_folders",
    title: "Shared Folders",
    displayColumn: "name",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "unc_path", label: "UNC Path", type: "text" },
      { key: "description", label: "Description", type: "text" },
      activeColumn,
    ],
  },
] as const satisfies readonly LookupConfig[];

export type LookupTableKey = (typeof LOOKUP_CONFIGS)[number]["key"];

export function getLookupConfig(tableKey: string): LookupConfig {
  const config = LOOKUP_CONFIGS.find((item) => item.key === tableKey);
  if (!config) throw new Error(`Unknown lookup table: ${tableKey}`);
  return config;
}
