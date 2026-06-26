import React from "react";
import { StatCard } from "@/components/ui/StatCard";

export interface AssetKpisProps {
  stats: {
    available: number;
    assigned: number;
    inRepair: number;
    retired: number;
  };
}

export function AssetKpis({ stats }: AssetKpisProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--space-4)]">
      <StatCard label="Available" value={stats.available} accent="success" href="/assets?status=Available" />
      <StatCard label="Assigned" value={stats.assigned} accent="info" href="/assets?status=Assigned" />
      <StatCard label="In Repair" value={stats.inRepair} accent="warning" href="/assets?status=In+Repair" />
      <StatCard label="Retired" value={stats.retired} accent="neutral" href="/assets?status=Retired" />
    </div>
  );
}
