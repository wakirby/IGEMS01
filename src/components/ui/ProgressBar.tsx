import React from "react";
import { clsx } from "clsx";

export interface ProgressBarProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  size?: "sm" | "md";
  accent?: "primary" | "success";
}

const accentColor = {
  primary: "var(--color-primary)",
  success: "var(--color-success)",
};

export function ProgressBar({
  value,
  max = 100,
  showLabel = false,
  size = "md",
  accent = "primary",
}: ProgressBarProps) {
  const pct = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100));
  const color = accentColor[accent];

  return (
    <div className="flex items-center gap-[var(--space-2)]">
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`${pct}%`}
        className={clsx(
          "flex-1 rounded-[var(--radius-full)] bg-[var(--color-border)] overflow-hidden",
          size === "sm" ? "h-1.5" : "h-2"
        )}
      >
        <div
          className="h-full rounded-[var(--radius-full)] transition-all"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-[var(--text-xs)] text-[var(--color-text-muted)] tabular-nums w-8 text-right">
          {pct}%
        </span>
      )}
    </div>
  );
}
