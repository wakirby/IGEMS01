import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employeeOffboarding, employeeOffboardingTasks, employees, offboardingChecklists, offboardingTasks } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { OffboardingDetail } from "@/components/offboarding/OffboardingDetail";
import { OffboardingTaskList } from "@/components/offboarding/OffboardingTaskList";
import { toggleOffboardingTask } from "../actions";
import { ROLE_SUPERVISOR } from "@/lib/constants";
import type { OnboardingTaskData } from "@/lib/types";

export default async function OffboardingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(ROLE_SUPERVISOR);
  const { id } = await params;

  const [instance] = await db
    .select({
      id: employeeOffboarding.id,
      employeeName: employees.displayName,
      checklistName: offboardingChecklists.name,
      departureDate: employeeOffboarding.departureDate,
    })
    .from(employeeOffboarding)
    .leftJoin(employees, eq(employees.id, employeeOffboarding.employeeId))
    .leftJoin(offboardingChecklists, eq(offboardingChecklists.id, employeeOffboarding.checklistId))
    .where(eq(employeeOffboarding.id, Number(id)))
    .limit(1);

  if (!instance) notFound();

  const taskRows = await db
    .select({
      id: employeeOffboardingTasks.id,
      isCompleted: employeeOffboardingTasks.isCompleted,
      completedAt: employeeOffboardingTasks.completedAt,
      title: offboardingTasks.title,
    })
    .from(employeeOffboardingTasks)
    .leftJoin(offboardingTasks, eq(offboardingTasks.id, employeeOffboardingTasks.taskId))
    .where(eq(employeeOffboardingTasks.employeeOffboardingId, Number(id)));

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
    await toggleOffboardingTask(fd);
  }

  return (
    <div className="max-w-2xl">
      <OffboardingDetail
        instance={{
          id: String(instance.id),
          employee: instance.employeeName ?? "—",
          checklist: instance.checklistName ?? "—",
          startedAt: new Date().toISOString(),
          departureDate: instance.departureDate ? String(instance.departureDate) : undefined,
          tasks,
        }}
        canEdit={true}
        taskList={<OffboardingTaskList tasks={tasks} onToggle={handleToggle} />}
      />
    </div>
  );
}
