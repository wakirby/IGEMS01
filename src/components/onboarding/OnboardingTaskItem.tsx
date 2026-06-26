"use client";

import React, { useState } from "react";
import { RelativeTime } from "@/components/shared/RelativeTime";
import type { OnboardingTaskData } from "@/lib/types";

export interface OnboardingTaskItemProps {
  task: OnboardingTaskData;
  onToggle: (done: boolean) => Promise<void>;
  disabled?: boolean;
}

export function OnboardingTaskItem({ task, onToggle, disabled }: OnboardingTaskItemProps) {
  const [busy, setBusy] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setBusy(true);
    try {
      await onToggle(e.target.checked);
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className="flex items-start gap-[var(--space-3)] py-[var(--space-2)] border-b border-[var(--color-border)] last:border-0">
      <input
        type="checkbox"
        checked={task.done}
        onChange={handleChange}
        disabled={disabled || busy}
        aria-busy={busy}
        id={`task-${task.id}`}
        className="mt-0.5 h-4 w-4 rounded border-[var(--color-border-strong)] text-[var(--color-primary)] focus:ring-[var(--color-primary)] cursor-pointer disabled:cursor-not-allowed"
      />
      <label htmlFor={`task-${task.id}`} className="flex-1 cursor-pointer">
        <span className={`text-[var(--text-sm)] ${task.done ? "line-through text-[var(--color-text-muted)]" : "text-[var(--color-text)]"}`}>
          {task.label}
        </span>
        {task.done && task.completedAt && (
          <span className="ml-[var(--space-2)]">
            <RelativeTime value={task.completedAt} />
          </span>
        )}
      </label>
    </li>
  );
}
