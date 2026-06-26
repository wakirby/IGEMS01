"use client";

import React from "react";
import Link from "next/link";
import { clsx } from "clsx";

export interface NavItemProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  collapsed: boolean;
  badge?: number;
}

export function NavItem({ href, label, icon, active, collapsed, badge }: NavItemProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      title={collapsed ? label : undefined}
      aria-label={collapsed ? label : undefined}
      className={clsx(
        "flex items-center gap-[var(--space-3)] px-[var(--space-3)] py-[var(--space-2)] rounded-[var(--radius-md)] transition-colors text-[var(--text-sm)] font-[var(--font-weight-medium)] relative",
        "focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2",
        active
          ? "bg-[var(--color-sidebar-active-bg)] text-[var(--color-sidebar-active-fg)]"
          : "text-[var(--color-sidebar-fg)] hover:bg-[var(--color-sidebar-active-bg)]/60 hover:text-[var(--color-sidebar-active-fg)]"
      )}
    >
      {/* Active left accent bar */}
      {active && (
        <span
          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r-full"
          style={{ backgroundColor: "var(--color-sidebar-active-accent)" }}
          aria-hidden="true"
        />
      )}
      <span className="shrink-0 w-5 h-5 flex items-center justify-center" aria-hidden="true">
        {icon}
      </span>
      {!collapsed && <span className="truncate">{label}</span>}
      {!collapsed && badge != null && badge > 0 && (
        <span className="ml-auto inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-[var(--radius-full)] text-[0.65rem] font-[var(--font-weight-bold)] bg-[var(--color-primary)] text-[var(--color-primary-fg)]">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </Link>
  );
}
