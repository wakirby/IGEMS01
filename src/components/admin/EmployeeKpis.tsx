import React from "react";
import { StatCard } from "@/components/ui/StatCard";

export interface EmployeeKpisProps {
  stats: { active: number; inactive: number; onLeave: number; terminated: number };
}

export function EmployeeKpis({ stats }: EmployeeKpisProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--space-4)]">
      <StatCard label="Active" value={stats.active} accent="success" />
      <StatCard label="Inactive" value={stats.inactive} accent="neutral" />
      <StatCard label="On Leave" value={stats.onLeave} accent="warning" />
      <StatCard label="Terminated" value={stats.terminated} accent="error" />
    </div>
  );
}
