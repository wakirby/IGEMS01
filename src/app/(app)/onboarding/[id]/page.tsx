import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employeeOnboarding, employeeOnboardingTasks, employees, onboardingChecklists, onboardingTasks } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { OnboardingDetail } from "@/components/onboarding/OnboardingDetail";
import { OnboardingTaskList } from "@/components/onboarding/OnboardingTaskList";
import { toggleOnboardingTask } from "../actions";
import { ROLE_SUPERVISOR } from "@/lib/constants";
import type { OnboardingTaskData } from "@/lib/types";

export default async function OnboardingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(ROLE_SUPERVISOR);
  const { id } = await params;

  const [instance] = await db
    .select({
      id: employeeOnboarding.id,
      employeeName: employees.displayName,
      checklistName: onboardingChecklists.name,
      startedAt: employeeOnboarding.startedAt,
    })
    .from(employeeOnboarding)
    .leftJoin(employees, eq(employees.id, employeeOnboarding.employeeId))
    .leftJoin(onboardingChecklists, eq(onboardingChecklists.id, employeeOnboarding.checklistId))
    .where(eq(employeeOnboarding.id, Number(id)))
    .limit(1);

  if (!instance) notFound();

  const taskRows = await db
    .select({
      id: employeeOnboardingTasks.id,
      isCompleted: employeeOnboardingTasks.isCompleted,
      completedAt: employeeOnboardingTasks.completedAt,
      title: onboardingTasks.title,
    })
    .from(employeeOnboardingTasks)
    .leftJoin(onboardingTasks, eq(onboardingTasks.id, employeeOnboardingTasks.taskId))
    .where(eq(employeeOnboardingTasks.employeeOnboardingId, Number(id)));

  const tasks: OnboardingTaskData[] = taskRows.map((t) => ({
    id: String(t.id),
    label: t.title ?? "Task",
    done: t.isCompleted === 1,
    completedAt: t.completedAt ? (t.completedAt as Date).toISOString() : undefined,
  }));

  async function handleToggle(taskId: string, done: boolean): Promise<void> {
    "use server";
    const fd = new FormData();
    fd.set("instanceTaskId", taskId);
    fd.set("isCompleted", String(done));
    await toggleOnboardingTask(fd);
  }

  return (
    <div className="max-w-2xl">
      <OnboardingDetail
        instance={{
          id: String(instance.id),
          employee: instance.employeeName ?? "—",
          checklist: instance.checklistName ?? "—",
          startedAt: instance.startedAt ? (instance.startedAt as Date).toISOString() : new Date().toISOString(),
          tasks,
        }}
        canEdit={true}
        taskList={<OnboardingTaskList tasks={tasks} onToggle={handleToggle} />}
      />
    </div>
  );
}
