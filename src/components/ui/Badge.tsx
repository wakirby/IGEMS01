import React from "react";
import { clsx } from "clsx";
import { humanise } from "@/lib/format";

export interface BadgeProps {
  kind:
    | "ticket"
    | "priority"
    | "sla"
    | "content"
    | "asset"
    | "employee"
    | "neutral";
  value: string;
  label?: string;
  size?: "sm" | "md";
}

/**
 * Map (kind, value) to a CSS token pair.
 * Token names match tokens.css badge definitions exactly.
 */
function getBadgeTokens(kind: BadgeProps["kind"], value: string): { bg: string; fg: string } {
  const v = value.toLowerCase().replace(/[\s-]/g, "");

  if (kind === "ticket") {
    const map: Record<string, string> = {
      new: "new",
      assigned: "assigned",
      inprogress: "inprogress",
      in_progress: "inprogress",
      delayed: "delayed",
      pending: "pending",
      resolved: "resolved",
      closed: "closed",
    };
    const key = map[v] ?? "new";
    return {
      bg: `var(--badge-ticket-${key}-bg)`,
      fg: `var(--badge-ticket-${key}-fg)`,
    };
  }

  if (kind === "priority") {
    const map: Record<string, string> = {
      low: "low",
      medium: "medium",
      high: "high",
      critical: "critical",
    };
    const key = map[v] ?? "medium";
    return {
      bg: `var(--badge-priority-${key}-bg)`,
      fg: `var(--badge-priority-${key}-fg)`,
    };
  }

  if (kind === "sla") {
    const map: Record<string, string> = {
      ontrack: "ontrack",
      on_track: "ontrack",
      atrisk: "atrisk",
      at_risk: "atrisk",
      breached: "breached",
    };
    const key = map[v] ?? "ontrack";
    return {
      bg: `var(--badge-sla-${key}-bg)`,
      fg: `var(--badge-sla-${key}-fg)`,
    };
  }

  if (kind === "content") {
    const map: Record<string, string> = {
      draft: "draft",
      active: "active",
      archive: "archived",
      archived: "archived",
    };
    const key = map[v] ?? "draft";
    return {
      bg: `var(--badge-status-${key}-bg)`,
      fg: `var(--badge-status-${key}-fg)`,
    };
  }

  if (kind === "asset") {
    const map: Record<string, string> = {
      available: "available",
      assigned: "assigned",
      inrepair: "repair",
      in_repair: "repair",
      retired: "retired",
    };
    const key = map[v] ?? "available";
    return {
      bg: `var(--badge-asset-${key}-bg)`,
      fg: `var(--badge-asset-${key}-fg)`,
    };
  }

  if (kind === "employee") {
    const map: Record<string, string> = {
      active: "active",
      inactive: "inactive",
      onleave: "onleave",
      on_leave: "onleave",
      terminated: "terminated",
    };
    const key = map[v] ?? "active";
    return {
      bg: `var(--badge-employee-${key}-bg)`,
      fg: `var(--badge-employee-${key}-fg)`,
    };
  }

  // neutral fallback
  return {
    bg: "var(--color-surface-elevated)",
    fg: "var(--color-text-muted)",
  };
}

export function Badge({ kind, value, label, size = "md" }: BadgeProps) {
  const { bg, fg } = getBadgeTokens(kind, value);
  const displayText = label ?? humanise(value);

  return (
    <span
      style={{ backgroundColor: bg, color: fg }}
      className={clsx(
        "inline-flex items-center rounded-[var(--radius-full)] font-[var(--font-weight-medium)] whitespace-nowrap",
        size === "sm"
          ? "px-[var(--space-1)] py-0 text-[0.65rem]"
          : "px-[var(--space-2)] py-[var(--space-1)] text-[var(--text-xs)]"
      )}
    >
      {displayText}
    </span>
  );
}
