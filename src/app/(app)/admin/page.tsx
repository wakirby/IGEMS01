import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employees, departments } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { EmployeeTable } from "@/components/admin/EmployeeTable";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ROLE_IT_ADMIN } from "@/lib/constants";

export default async function AdminPage() {
  await requireRole(ROLE_IT_ADMIN);

  const rows = await db
    .select({
      id: employees.id,
      displayName: employees.displayName,
      email: employees.email,
      status: employees.status,
      deptName: departments.name,
    })
    .from(employees)
    .leftJoin(departments, eq(departments.id, employees.departmentId))
    .limit(100);

  const employeeList = rows.map((e) => ({
    id: String(e.id),
    name: e.displayName,
    email: e.email ?? "—",
    department: e.deptName ?? "—",
    status: (e.status ?? "Active") as "Active" | "Inactive" | "On Leave" | "Terminated",
    roles: [] as string[],
  }));

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">Administration</h1>
        <div className="flex gap-[var(--space-2)]">
          <Link href="/admin/lookups" tabIndex={-1}><Button variant="secondary">Lookup Tables</Button></Link>
          <Link href="/admin/employees/new" tabIndex={-1}><Button>New Employee</Button></Link>
        </div>
      </div>
      <Card padded={false}>
        <CardHeader title="Employees" />
        <CardBody className="p-0"><EmployeeTable employees={employeeList} /></CardBody>
      </Card>
    </div>
  );
}
