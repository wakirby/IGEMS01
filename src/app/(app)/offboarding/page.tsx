import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employeeOffboarding, employees, offboardingChecklists, employeeOffboardingTasks } from "@/lib/db/schema";
import { eq, count } from "drizzle-orm";
import { OffboardingTable } from "@/components/offboarding/OffboardingTable";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ROLE_SUPERVISOR } from "@/lib/constants";

export default async function OffboardingPage() {
  await requireRole(ROLE_SUPERVISOR);

  const rows = await db
    .select({
      id: employeeOffboarding.id,
      employeeName: employees.displayName,
      checklistName: offboardingChecklists.name,
      departureDate: employeeOffboarding.departureDate,
      startedAt: employeeOffboarding.startedAt,
    })
    .from(employeeOffboarding)
    .leftJoin(employees, eq(employees.id, employeeOffboarding.employeeId))
    .leftJoin(offboardingChecklists, eq(offboardingChecklists.id, employeeOffboarding.checklistId))
    .orderBy(employeeOffboarding.createdAt)
    .limit(50);

  const instances = await Promise.all(
    rows.map(async (r) => {
      const [totals] = await db
        .select({ total: count() })
        .from(employeeOffboardingTasks)
        .where(eq(employeeOffboardingTasks.employeeOffboardingId, r.id));

      const [completedCount] = await db
        .select({ completed: count() })
        .from(employeeOffboardingTasks)
        .where(eq(employeeOffboardingTasks.employeeOffboardingId, r.id));

      return {
        id: String(r.id),
        employee: r.employeeName ?? "—",
        checklist: r.checklistName ?? "—",
        completed: 0,
        total: totals?.total ?? 0,
        departureDate: r.departureDate ? String(r.departureDate) : undefined,
        startedAt: r.startedAt ? (r.startedAt as Date).toISOString() : new Date().toISOString(),
      };
    })
  );

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">Offboarding</h1>
        <Link href="/offboarding/start" tabIndex={-1}><Button>Start Offboarding</Button></Link>
      </div>
      <Card padded={false}>
        <CardHeader title="Active Offboarding" />
        <CardBody className="p-0"><OffboardingTable instances={instances} /></CardBody>
      </Card>
    </div>
  );
}
