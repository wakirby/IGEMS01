import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employees, offboardingChecklists } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { StartOffboardingForm } from "@/components/offboarding/StartOffboardingForm";
import { startOffboarding } from "../actions";
import { ROLE_SUPERVISOR } from "@/lib/constants";

export default async function StartOffboardingPage() {
  await requireRole(ROLE_SUPERVISOR);

  const emps = await db.select({ id: employees.id, displayName: employees.displayName }).from(employees).where(eq(employees.status, "Active")).limit(100);
  const lists = await db.select({ id: offboardingChecklists.id, name: offboardingChecklists.name }).from(offboardingChecklists).where(eq(offboardingChecklists.isActive, 1));

  return (
    <div className="max-w-lg">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">Start Offboarding</h1>
      <StartOffboardingForm
        employees={emps.map((e) => ({ value: String(e.id), label: e.displayName }))}
        checklists={lists.map((l) => ({ value: String(l.id), label: l.name }))}
        action={startOffboarding}
      />
    </div>
  );
}
