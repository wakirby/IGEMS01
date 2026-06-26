import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { departments } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { EmployeeForm } from "@/components/admin/EmployeeForm";
import { createEmployee } from "../../actions";
import { ROLE_IT_ADMIN } from "@/lib/constants";

export default async function NewEmployeePage() {
  await requireRole(ROLE_IT_ADMIN);

  const depts = await db.select({ id: departments.id, name: departments.name }).from(departments).where(eq(departments.isActive, 1));

  return (
    <div className="max-w-2xl">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">New Employee</h1>
      <EmployeeForm
        departments={depts.map((d) => ({ value: String(d.id), label: d.name }))}
        statuses={[
          { value: "Active", label: "Active" },
          { value: "Inactive", label: "Inactive" },
          { value: "On Leave", label: "On Leave" },
        ]}
        action={createEmployee}
      />
    </div>
  );
}
