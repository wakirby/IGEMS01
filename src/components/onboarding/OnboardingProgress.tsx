import React from "react";
import { ProgressBar } from "@/components/ui/ProgressBar";

export interface OnboardingProgressProps {
  completed: number;
  total: number;
}

export function OnboardingProgress({ completed, total }: OnboardingProgressProps) {
  return (
    <div className="flex flex-col gap-[var(--space-1)]">
      <div className="flex justify-between text-[var(--text-xs)] text-[var(--color-text-muted)]">
        <span>Progress</span>
        <span>{completed}/{total}</span>
      </div>
      <ProgressBar value={completed} max={total} accent={completed === total ? "success" : "primary"} />
    </div>
  );
}
