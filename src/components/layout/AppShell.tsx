"use client";

import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import type { SessionUser, NotificationItem } from "@/lib/types";

export interface AppShellProps {
  user: SessionUser;
  notifications: NotificationItem[];
  unreadCount: number;
  children: React.ReactNode;
}

export function AppShell({ user, notifications, unreadCount, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const now = new Date();
  const greeting = getGreeting(user.displayName, now);
  const dateStr = now.toLocaleDateString("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return "light";
  });

  const handleThemeToggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.classList.toggle("light", next === "light");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-surface)]">
      {/* Skip to main content link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--color-primary)] focus:text-white focus:rounded"
      >
        Skip to main content
      </a>

      {/* Sidebar — always visible on lg+, drawer below lg */}
      <div className="hidden lg:flex shrink-0">
        <Sidebar
          role={user.maxRoleId}
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
        />
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="absolute inset-0 bg-black/50"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 flex-shrink-0">
            <Sidebar
              role={user.maxRoleId}
              collapsed={false}
              onToggle={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header
          user={user}
          greeting={greeting}
          date={dateStr}
          onToggleSidebar={() => setMobileOpen((o) => !o)}
          notifications={notifications}
          unreadCount={unreadCount}
          onThemeToggle={handleThemeToggle}
        />
        <main id="main" className="flex-1 overflow-y-auto p-[var(--space-6)]">
          {children}
        </main>
      </div>
    </div>
  );
}

function getGreeting(name: string, now: Date): string {
  const hour = now.getHours();
  const firstName = name.split(" ")[0] ?? name;
  if (hour < 12) return `Good morning, ${firstName}`;
  if (hour < 17) return `Good afternoon, ${firstName}`;
  return `Good evening, ${firstName}`;
}
