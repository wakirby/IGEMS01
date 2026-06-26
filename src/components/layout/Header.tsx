"use client";

import React from "react";
import { UserMenu } from "./UserMenu";
import { NotificationBell } from "./NotificationBell";
import type { SessionUser, NotificationItem } from "@/lib/types";

export interface HeaderProps {
  user: SessionUser;
  greeting: string;
  date: string;
  onToggleSidebar: () => void;
  notifications: NotificationItem[];
  unreadCount: number;
  onThemeToggle?: () => void;
}

export function Header({
  user,
  greeting,
  date,
  onToggleSidebar,
  notifications,
  unreadCount,
  onThemeToggle,
}: HeaderProps) {
  return (
    <header
      role="banner"
      style={{ zIndex: "var(--z-sticky)" }}
      className="flex items-center h-16 px-[var(--space-4)] gap-[var(--space-4)] bg-[var(--color-surface-raised)] border-b border-[var(--color-border)] shrink-0"
    >
      {/* Mobile sidebar toggle */}
      <button
        type="button"
        aria-label="Toggle sidebar"
        onClick={onToggleSidebar}
        className="lg:hidden p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] rounded-[var(--radius-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]"
      >
        <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Greeting */}
      <div className="hidden sm:flex flex-col min-w-0">
        <p className="text-[var(--text-base)] font-[var(--font-weight-semibold)] text-[var(--color-text)] truncate">
          {greeting}
        </p>
        <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{date}</p>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-[var(--space-2)]">
        <NotificationBell unreadCount={unreadCount} notifications={notifications} />
        <UserMenu user={user} onThemeToggle={onThemeToggle} />
      </div>
    </header>
  );
}
