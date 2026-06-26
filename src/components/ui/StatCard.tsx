import React from "react";
import Link from "next/link";
import { clsx } from "clsx";

export interface StatCardProps {
  label: string;
  value: string | number;
  accent?: "primary" | "success" | "warning" | "error" | "info" | "neutral";
  icon?: React.ReactNode;
  delta?: { value: string; direction: "up" | "down" | "flat" };
  href?: string;
  loading?: boolean;
}

const accentColor: Record<
  NonNullable<StatCardProps["accent"]>,
  string
> = {
  primary: "var(--color-primary)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  error: "var(--color-error)",
  info: "var(--color-info)",
  neutral: "var(--color-text-muted)",
};

export function StatCard({
  label,
  value,
  accent = "primary",
  icon,
  delta,
  href,
  loading = false,
}: StatCardProps) {
  const color = accentColor[accent];

  const content = (
    <div
      className={clsx(
        "bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] p-[var(--space-4)]",
        href && "hover:shadow-[var(--shadow-md)] transition-shadow"
      )}
      aria-busy={loading}
    >
      <div className="flex items-start justify-between gap-[var(--space-2)]">
        <div className="min-w-0 flex-1">
          <p
            className="text-[var(--text-xs)] font-[var(--font-weight-medium)] uppercase tracking-wide text-[var(--color-text-muted)]"
          >
            {label}
          </p>
          {loading ? (
            <div className="mt-[var(--space-2)] h-8 w-16 bg-[var(--color-border)] rounded animate-pulse" />
          ) : (
            <p
              className="mt-[var(--space-1)] text-[var(--text-3xl)] font-[var(--font-weight-bold)] leading-none"
              style={{ color }}
            >
              {value}
            </p>
          )}
          {delta && !loading && (
            <p className="mt-[var(--space-1)] text-[var(--text-xs)] text-[var(--color-text-muted)]">
              {delta.direction === "up" && (
                <span className="text-[var(--color-success)]">↑</span>
              )}
              {delta.direction === "down" && (
                <span className="text-[var(--color-error)]">↓</span>
              )}{" "}
              {delta.value}
            </p>
          )}
        </div>
        {icon && (
          <div
            className="shrink-0 p-[var(--space-2)] rounded-[var(--radius-md)]"
            style={{ backgroundColor: color + "1a", color }}
            aria-hidden="true"
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={`${label}: ${value}`}
        className="block focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] focus-visible:rounded-[var(--radius-lg)]"
      >
        {content}
      </Link>
    );
  }

  return content;
}
