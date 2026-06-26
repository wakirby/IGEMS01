import { requireRole } from "@/lib/auth/session";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { DataImportExport } from "@/components/admin/DataImportExport";
import type { EntityConfig } from "@/components/admin/DataImportExport";

const ENTITIES: EntityConfig[] = [
  {
    key: "employees",
    label: "Employees",
    description: "Bulk add employees from HR spreadsheet",
    exportHref: "/api/employees/export",
  },
  {
    key: "departments",
    label: "Departments",
    description: "Reference department list",
    exportHref: undefined,
  },
  {
    key: "job-titles",
    label: "Job Titles",
    description: "Reference job title list",
    exportHref: undefined,
  },
  {
    key: "locations",
    label: "Locations",
    description: "Office locations and sites",
    exportHref: undefined,
  },
  {
    key: "assets",
    label: "Assets",
    description: "IT asset inventory",
    exportHref: "/api/assets/export",
  },
  {
    key: "equipment-catalog",
    label: "Equipment Catalog",
    description: "Asset type catalog",
    exportHref: undefined,
  },
  {
    key: "software-catalog",
    label: "Software Catalog",
    description: "Software title catalog",
    exportHref: undefined,
  },
  {
    key: "ticket-categories",
    label: "Ticket Categories",
    description: "Helpdesk ticket categories",
    exportHref: undefined,
  },
  {
    key: "kb-categories",
    label: "KB Categories",
    description: "Knowledge base categories",
    exportHref: undefined,
  },
  {
    key: "onboarding-tasks",
    label: "Onboarding Tasks",
    description: "Checklist task templates",
    exportHref: undefined,
  },
];

export default async function DataManagementPage() {
  await requireRole(ROLE_IT_ADMIN);

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div>
        <h1
          className="font-[var(--font-weight-bold)] text-[var(--color-text)]"
          style={{ fontSize: "var(--text-2xl)" }}
        >
          Data Management
        </h1>
        <p
          className="mt-[var(--space-2)] text-[var(--color-text-muted)]"
          style={{ fontSize: "var(--text-sm)" }}
        >
          Download CSV templates, import bulk data, or export existing records.
          Starred fields (<span className="font-[var(--font-weight-semibold)]">*</span>) are required in each template.
        </p>
      </div>

      <DataImportExport entities={ENTITIES} />
    </div>
  );
}
