"use client";

import React from "react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { EmptyState } from "@/components/ui/EmptyState";
import type { NotificationItem } from "@/lib/types";

export interface DashboardNotificationsProps {
  notifications: NotificationItem[];
  onDismiss: (id: string) => void;
}

export function DashboardNotifications({
  notifications,
  onDismiss,
}: DashboardNotificationsProps) {
  return (
    <Card padded={false}>
      <CardHeader title="Notifications" />
      <CardBody className="p-0">
        {notifications.length === 0 ? (
          <EmptyState
            title="All caught up"
            description="You have no unread notifications."
          />
        ) : (
          <ul>
            {notifications.map((n) => (
              <li
                key={n.id}
                className={`flex gap-[var(--space-3)] px-[var(--space-4)] py-[var(--space-3)] border-b border-[var(--color-border)] last:border-0 ${!n.read ? "bg-[var(--color-surface)]" : ""}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[var(--text-sm)] text-[var(--color-text)] line-clamp-2">
                    {n.title}
                  </p>
                  <RelativeTime value={n.createdAt} />
                </div>
                {!n.read && (
                  <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={() => onDismiss(n.id)}
                    className="shrink-0 text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] rounded text-[var(--text-xs)]"
                  >
                    Dismiss
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}
