import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employeeOnboarding, employees, onboardingChecklists, employeeOnboardingTasks } from "@/lib/db/schema";
import { eq, count } from "drizzle-orm";
import { OnboardingTable } from "@/components/onboarding/OnboardingTable";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ROLE_SUPERVISOR } from "@/lib/constants";

export default async function OnboardingPage() {
  await requireRole(ROLE_SUPERVISOR);

  const rows = await db
    .select({
      id: employeeOnboarding.id,
      employeeId: employeeOnboarding.employeeId,
      checklistId: employeeOnboarding.checklistId,
      startedAt: employeeOnboarding.startedAt,
      employeeName: employees.displayName,
      checklistName: onboardingChecklists.name,
    })
    .from(employeeOnboarding)
    .leftJoin(employees, eq(employees.id, employeeOnboarding.employeeId))
    .leftJoin(onboardingChecklists, eq(onboardingChecklists.id, employeeOnboarding.checklistId))
    .orderBy(employeeOnboarding.createdAt)
    .limit(50);

  const instances = await Promise.all(
    rows.map(async (r) => {
      const [totals] = await db
        .select({ total: count(), completed: count(employeeOnboardingTasks.isCompleted) })
        .from(employeeOnboardingTasks)
        .where(eq(employeeOnboardingTasks.employeeOnboardingId, r.id));

      return {
        id: String(r.id),
        employee: r.employeeName ?? "—",
        checklist: r.checklistName ?? "—",
        completed: 0,
        total: totals?.total ?? 0,
        startedAt: r.startedAt ? (r.startedAt as Date).toISOString() : new Date().toISOString(),
      };
    })
  );

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">Onboarding</h1>
        <Link href="/onboarding/start" tabIndex={-1}><Button>Start Onboarding</Button></Link>
      </div>
      <Card padded={false}>
        <CardHeader title="Active Onboarding" />
        <CardBody className="p-0"><OnboardingTable instances={instances} /></CardBody>
      </Card>
    </div>
  );
}
