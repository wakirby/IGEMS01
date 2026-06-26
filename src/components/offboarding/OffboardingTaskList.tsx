import React from "react";
import { OffboardingTaskItem } from "./OffboardingTaskItem";
import { EmptyState } from "@/components/ui/EmptyState";
import type { OnboardingTaskData } from "@/lib/types";

export interface OffboardingTaskListProps {
  tasks: OnboardingTaskData[];
  onToggle: (taskId: string, done: boolean) => Promise<void>;
  disabled?: boolean;
}

export function OffboardingTaskList({ tasks, onToggle, disabled }: OffboardingTaskListProps) {
  if (tasks.length === 0) return <EmptyState title="No tasks" />;
  return (
    <ul className="list-none">
      {tasks.map((task) => (
        <OffboardingTaskItem key={task.id} task={task} onToggle={(done) => onToggle(task.id, done)} disabled={disabled} />
      ))}
    </ul>
  );
}
