import React from "react";
import { OnboardingTaskItem } from "./OnboardingTaskItem";
import { EmptyState } from "@/components/ui/EmptyState";
import type { OnboardingTaskData } from "@/lib/types";

export interface OnboardingTaskListProps {
  tasks: OnboardingTaskData[];
  onToggle: (taskId: string, done: boolean) => Promise<void>;
  disabled?: boolean;
}

export function OnboardingTaskList({ tasks, onToggle, disabled }: OnboardingTaskListProps) {
  if (tasks.length === 0) {
    return <EmptyState title="No tasks" />;
  }

  return (
    <ul className="list-none">
      {tasks.map((task) => (
        <OnboardingTaskItem
          key={task.id}
          task={task}
          onToggle={(done) => onToggle(task.id, done)}
          disabled={disabled}
        />
      ))}
    </ul>
  );
}
