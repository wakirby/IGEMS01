"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import {
  employeeOnboarding,
  employeeOnboardingTasks,
  onboardingTasks,
} from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { ROLE_SUPERVISOR } from "@/lib/constants";
import { startOnboardingSchema, toggleOnboardingTaskSchema } from "@/lib/validators/onboarding";

export async function startOnboarding(formData: FormData): Promise<void> {
  const user = await requireRole(ROLE_SUPERVISOR);

  const parsed = startOnboardingSchema.safeParse({
    employeeId: formData.get("employeeId"),
    checklistId: formData.get("checklistId"),
  });
  if (!parsed.success) return;

  const [result] = await db.insert(employeeOnboarding).values({
    employeeId: parsed.data.employeeId,
    checklistId: parsed.data.checklistId,
    status: "In Progress",
    startedAt: new Date(),
  });

  const instanceId = (result as { insertId: number }).insertId;

  // Clone checklist tasks
  const tasks = await db
    .select({ id: onboardingTasks.id })
    .from(onboardingTasks)
    .where(and(eq(onboardingTasks.checklistId, parsed.data.checklistId), eq(onboardingTasks.isActive, 1)));

  if (tasks.length > 0) {
    await db.insert(employeeOnboardingTasks).values(
      tasks.map((t) => ({ employeeOnboardingId: instanceId, taskId: t.id }))
    );
  }

  redirect(`/onboarding/${instanceId}`);
}

export async function toggleOnboardingTask(formData: FormData): Promise<{ ok: boolean }> {
  const user = await requireRole(ROLE_SUPERVISOR);

  const parsed = toggleOnboardingTaskSchema.safeParse({
    instanceTaskId: formData.get("instanceTaskId"),
    isCompleted: formData.get("isCompleted") === "true",
  });
  if (!parsed.success) return { ok: false };

  await db.update(employeeOnboardingTasks).set({
    isCompleted: parsed.data.isCompleted ? 1 : 0,
    completedById: parsed.data.isCompleted ? user.id : undefined,
    completedAt: parsed.data.isCompleted ? new Date() : undefined,
  }).where(eq(employeeOnboardingTasks.id, parsed.data.instanceTaskId));

  return { ok: true };
}
