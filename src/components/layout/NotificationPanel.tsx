"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { RelativeTime } from "@/components/shared/RelativeTime";
import type { NotificationItem } from "@/lib/types";

export interface NotificationPanelProps {
  notifications: NotificationItem[];
  onDismiss: (id: string) => void;
  onMarkAllRead: () => void;
  onClose: () => void;
}

export function NotificationPanel({
  notifications,
  onDismiss,
  onMarkAllRead,
  onClose,
}: NotificationPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Notifications"
      style={{ zIndex: "var(--z-dropdown)" }}
      className="absolute right-0 mt-1 w-80 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] overflow-hidden"
    >
      <div className="flex items-center justify-between px-[var(--space-4)] py-[var(--space-3)] border-b border-[var(--color-border)]">
        <h2 className="text-[var(--text-sm)] font-[var(--font-weight-semibold)] text-[var(--color-text)]">
          Notifications
        </h2>
        <button
          type="button"
          onClick={onMarkAllRead}
          className="text-[var(--text-xs)] text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] rounded"
        >
          Mark all read
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <EmptyState title="No notifications" description="You are all caught up." />
        ) : (
          <ul>
            {notifications.map((n) => (
              <li
                key={n.id}
                className={`flex gap-[var(--space-3)] px-[var(--space-4)] py-[var(--space-3)] border-b border-[var(--color-border)] last:border-0 ${!n.read ? "bg-[var(--color-surface-raised)]" : ""}`}
              >
                {!n.read && (
                  <span
                    className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                )}
                <div className="flex-1 min-w-0">
                  {n.href ? (
                    <Link
                      href={n.href}
                      onClick={onClose}
                      className="text-[var(--text-sm)] text-[var(--color-text)] hover:underline line-clamp-2"
                    >
                      {n.title}
                    </Link>
                  ) : (
                    <p className="text-[var(--text-sm)] text-[var(--color-text)] line-clamp-2">
                      {n.title}
                    </p>
                  )}
                  <RelativeTime value={n.createdAt} />
                </div>
                {!n.read && (
                  <button
                    type="button"
                    aria-label="Mark as read"
                    onClick={() => onDismiss(n.id)}
                    className="shrink-0 text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] rounded"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
