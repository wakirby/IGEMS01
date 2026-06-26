import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employees, userRoleAssignments, userRoles, departments } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { EmployeeDetail } from "@/components/admin/EmployeeDetail";
import { EmployeeRoleSelector } from "@/components/admin/EmployeeRoleSelector";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { ROLE_IT_ADMIN } from "@/lib/constants";

export default async function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(ROLE_IT_ADMIN);
  const { id } = await params;

  const [emp] = await db
    .select({
      id: employees.id,
      displayName: employees.displayName,
      email: employees.email,
      status: employees.status,
      departmentName: departments.name,
    })
    .from(employees)
    .leftJoin(departments, eq(departments.id, employees.departmentId))
    .where(eq(employees.id, Number(id)))
    .limit(1);

  if (!emp) notFound();

  const empRoles = await db
    .select({ roleId: userRoleAssignments.roleId, roleName: userRoles.name })
    .from(userRoleAssignments)
    .leftJoin(userRoles, eq(userRoles.id, userRoleAssignments.roleId))
    .where(eq(userRoleAssignments.employeeId, Number(id)));

  const allRoles = await db.select({ id: userRoles.id, name: userRoles.name }).from(userRoles).where(eq(userRoles.isActive, 1));

  return (
    <div className="max-w-2xl flex flex-col gap-[var(--space-6)]">
      <EmployeeDetail
        employee={{
          id: String(emp.id),
          name: emp.displayName,
          email: emp.email ?? "—",
          jobTitle: "—",
          department: emp.departmentName ?? "—",
          status: emp.status ?? "Active",
          roles: empRoles.map((r) => r.roleName ?? "").filter(Boolean),
        }}
      />
      <Card>
        <CardHeader title="Role Management" />
        <CardBody>
          <EmployeeRoleSelector
            employeeId={id}
            currentRoleIds={empRoles.map((r) => r.roleId ?? 0).filter(Boolean)}
            allRoles={allRoles.map((r) => ({ value: r.id, label: r.name }))}
          />
        </CardBody>
      </Card>
    </div>
  );
}
