import React from "react";
import { StatCard } from "@/components/ui/StatCard";

export interface DashboardKpisProps {
  stats: {
    openTickets: number;
    resolvedClosed: number;
    pending: number;
    kbArticles: number;
    onboardingTasks: number;
  };
}

export function DashboardKpis({ stats }: DashboardKpisProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[var(--space-4)]">
      <StatCard
        label="Open Tickets"
        value={stats.openTickets}
        accent="primary"
        href="/tickets?status=open"
      />
      <StatCard
        label="Resolved / Closed"
        value={stats.resolvedClosed}
        accent="success"
        href="/tickets?status=resolved"
      />
      <StatCard
        label="Pending"
        value={stats.pending}
        accent="warning"
        href="/tickets?status=pending"
      />
      <StatCard
        label="KB Articles"
        value={stats.kbArticles}
        accent="info"
        href="/kb"
      />
      <StatCard
        label="Onboarding Tasks"
        value={stats.onboardingTasks}
        accent="neutral"
        href="/onboarding"
      />
    </div>
  );
}
