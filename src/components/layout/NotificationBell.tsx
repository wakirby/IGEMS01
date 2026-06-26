"use client";

import React, { useState } from "react";
import { NotificationPanel } from "./NotificationPanel";
import type { NotificationItem } from "@/lib/types";

export interface NotificationBellProps {
  unreadCount: number;
  notifications: NotificationItem[];
}

export function NotificationBell({
  unreadCount,
  notifications: initialNotifications,
}: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(initialNotifications);

  const handleDismiss = async (id: string) => {
    await fetch(`/api/notifications/${id}/read`, { method: "POST" });
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllRead = async () => {
    await Promise.all(
      items
        .filter((n) => !n.read)
        .map((n) => fetch(`/api/notifications/${n.id}/read`, { method: "POST" }))
    );
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Notifications, ${unread} unread`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] rounded-[var(--radius-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {unread > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--color-primary)]"
          />
        )}
      </button>

      {open && (
        <NotificationPanel
          notifications={items}
          onDismiss={handleDismiss}
          onMarkAllRead={handleMarkAllRead}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
