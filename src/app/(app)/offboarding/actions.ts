"use server";

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employeeOffboarding, employeeOffboardingTasks, offboardingTasks } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { ROLE_SUPERVISOR } from "@/lib/constants";
import { startOffboardingSchema, toggleOffboardingTaskSchema } from "@/lib/validators/onboarding";

export async function startOffboarding(formData: FormData): Promise<void> {
  const user = await requireRole(ROLE_SUPERVISOR);

  const parsed = startOffboardingSchema.safeParse({
    employeeId: formData.get("employeeId"),
    checklistId: formData.get("checklistId"),
    departureDate: formData.get("departureDate") || undefined,
  });
  if (!parsed.success) return;

  const [result] = await db.insert(employeeOffboarding).values({
    employeeId: parsed.data.employeeId,
    checklistId: parsed.data.checklistId,
    departureDate: parsed.data.departureDate ? new Date(parsed.data.departureDate) : undefined,
    status: "In Progress",
    startedAt: new Date(),
  });

  const instanceId = (result as { insertId: number }).insertId;

  const tasks = await db
    .select({ id: offboardingTasks.id })
    .from(offboardingTasks)
    .where(and(eq(offboardingTasks.checklistId, parsed.data.checklistId), eq(offboardingTasks.isActive, 1)));

  if (tasks.length > 0) {
    await db.insert(employeeOffboardingTasks).values(
      tasks.map((t) => ({ employeeOffboardingId: instanceId, taskId: t.id }))
    );
  }

  redirect(`/offboarding/${instanceId}`);
}

export async function toggleOffboardingTask(formData: FormData): Promise<{ ok: boolean }> {
  const user = await requireRole(ROLE_SUPERVISOR);

  const parsed = toggleOffboardingTaskSchema.safeParse({
    instanceTaskId: formData.get("instanceTaskId"),
    isCompleted: formData.get("isCompleted") === "true",
  });
  if (!parsed.success) return { ok: false };

  await db.update(employeeOffboardingTasks).set({
    isCompleted: parsed.data.isCompleted ? 1 : 0,
    completedById: parsed.data.isCompleted ? user.id : undefined,
    completedAt: parsed.data.isCompleted ? new Date() : undefined,
  }).where(eq(employeeOffboardingTasks.id, parsed.data.instanceTaskId));

  return { ok: true };
}
