"use client";

import React from "react";
import { clsx } from "clsx";

export interface FilterBarProps {
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (v: string) => void;
  filters: {
    name: string;
    label: string;
    options: { value: string; label: string }[];
    value: string;
    onChange: (v: string) => void;
  }[];
  actions?: React.ReactNode;
}

const inputBase = clsx(
  "h-9 px-[var(--space-3)] text-[var(--text-sm)] rounded-[var(--radius-md)]",
  "bg-[var(--color-surface-raised)] text-[var(--color-text)]",
  "border border-[var(--color-border)]",
  "focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20",
  "placeholder:text-[var(--color-text-muted)]"
);

export function FilterBar({
  searchPlaceholder = "Search…",
  searchValue,
  onSearchChange,
  filters,
  actions,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-[var(--space-2)]">
      <input
        type="search"
        aria-label="Search"
        placeholder={searchPlaceholder}
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        className={clsx(inputBase, "min-w-48 flex-1 sm:flex-none")}
      />

      {filters.map((f) => (
        <div key={f.name} className="flex flex-col gap-0.5">
          <label htmlFor={`filter-${f.name}`} className="sr-only">
            {f.label}
          </label>
          <select
            id={`filter-${f.name}`}
            value={f.value}
            onChange={(e) => f.onChange(e.target.value)}
            className={inputBase}
          >
            <option value="">{f.label}</option>
            {f.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      ))}

      {actions && (
        <div className="ml-auto flex items-center gap-[var(--space-2)]">{actions}</div>
      )}
    </div>
  );
}
