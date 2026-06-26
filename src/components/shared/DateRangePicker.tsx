"use client";

import React from "react";
import { clsx } from "clsx";

export interface DateRangePickerProps {
  value: { from: string; to: string };
  onChange: (range: { from: string; to: string }) => void;
  quickSelects?: ("7d" | "30d" | "90d" | "ytd")[];
}

const QUICK_LABELS: Record<string, string> = {
  "7d": "7 days",
  "30d": "30 days",
  "90d": "90 days",
  ytd: "YTD",
};

function getQuickRange(key: string): { from: string; to: string } {
  const now = new Date();
  const to = now.toISOString().slice(0, 10);
  if (key === "7d") {
    const from = new Date(now.getTime() - 6 * 86400000).toISOString().slice(0, 10);
    return { from, to };
  }
  if (key === "30d") {
    const from = new Date(now.getTime() - 29 * 86400000).toISOString().slice(0, 10);
    return { from, to };
  }
  if (key === "90d") {
    const from = new Date(now.getTime() - 89 * 86400000).toISOString().slice(0, 10);
    return { from, to };
  }
  if (key === "ytd") {
    const from = `${now.getFullYear()}-01-01`;
    return { from, to };
  }
  return { from: to, to };
}

const inputBase = clsx(
  "h-9 px-[var(--space-3)] text-[var(--text-sm)] rounded-[var(--radius-md)]",
  "bg-[var(--color-surface-raised)] text-[var(--color-text)]",
  "border border-[var(--color-border)]",
  "focus:outline-none focus:border-[var(--color-primary)]"
);

export function DateRangePicker({
  value,
  onChange,
  quickSelects = ["7d", "30d", "90d", "ytd"],
}: DateRangePickerProps) {
  const isQuickActive = (key: string) => {
    const qr = getQuickRange(key);
    return qr.from === value.from && qr.to === value.to;
  };

  return (
    <div className="flex flex-wrap items-center gap-[var(--space-2)]">
      {quickSelects.map((qs) => (
        <button
          key={qs}
          type="button"
          aria-pressed={isQuickActive(qs)}
          onClick={() => onChange(getQuickRange(qs))}
          className={clsx(
            "h-9 px-[var(--space-3)] text-[var(--text-sm)] rounded-[var(--radius-md)] border transition-colors",
            isQuickActive(qs)
              ? "bg-[var(--color-primary)] text-[var(--color-primary-fg)] border-[var(--color-primary)]"
              : "bg-[var(--color-surface-raised)] text-[var(--color-text)] border-[var(--color-border)] hover:bg-[var(--color-surface-elevated)]"
          )}
        >
          {QUICK_LABELS[qs]}
        </button>
      ))}
      <label className="sr-only" htmlFor="date-from">From</label>
      <input
        id="date-from"
        type="date"
        value={value.from}
        onChange={(e) => onChange({ ...value, from: e.target.value })}
        aria-label="From date"
        className={inputBase}
      />
      <span className="text-[var(--color-text-muted)] text-[var(--text-sm)]">to</span>
      <label className="sr-only" htmlFor="date-to">To</label>
      <input
        id="date-to"
        type="date"
        value={value.to}
        onChange={(e) => onChange({ ...value, to: e.target.value })}
        aria-label="To date"
        className={inputBase}
      />
    </div>
  );
}
