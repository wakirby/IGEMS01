"use client";

import React from "react";
import { clsx } from "clsx";

export interface LookupTablePickerProps {
  tables: { key: string; label: string }[];
  active: string;
  onSelect: (key: string) => void;
}

export function LookupTablePicker({ tables, active, onSelect }: LookupTablePickerProps) {
  return (
    <nav aria-label="Lookup tables">
      <ul className="flex flex-col gap-[var(--space-1)]">
        {tables.map((t) => (
          <li key={t.key}>
            <button
              type="button"
              onClick={() => onSelect(t.key)}
              aria-current={t.key === active ? "true" : undefined}
              className={clsx(
                "w-full text-left px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-sm)] rounded-[var(--radius-md)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]",
                t.key === active
                  ? "bg-[var(--color-sidebar-active-bg)] text-[var(--color-text)] font-[var(--font-weight-medium)]"
                  : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)]"
              )}
            >
              {t.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
