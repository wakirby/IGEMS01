import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employees, onboardingChecklists } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { StartOnboardingForm } from "@/components/onboarding/StartOnboardingForm";
import { startOnboarding } from "../actions";
import { ROLE_SUPERVISOR } from "@/lib/constants";

export default async function StartOnboardingPage() {
  await requireRole(ROLE_SUPERVISOR);

  const emps = await db.select({ id: employees.id, displayName: employees.displayName }).from(employees).where(eq(employees.status, "Active")).limit(100);
  const lists = await db.select({ id: onboardingChecklists.id, name: onboardingChecklists.name }).from(onboardingChecklists).where(eq(onboardingChecklists.isActive, 1));

  return (
    <div className="max-w-lg">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">Start Onboarding</h1>
      <StartOnboardingForm
        employees={emps.map((e) => ({ value: String(e.id), label: e.displayName }))}
        checklists={lists.map((l) => ({ value: String(l.id), label: l.name }))}
        action={startOnboarding}
      />
    </div>
  );
}
