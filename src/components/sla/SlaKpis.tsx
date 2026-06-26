import React from "react";
import { StatCard } from "@/components/ui/StatCard";

export interface SlaKpisProps {
  stats: {
    responseCompliance: number;
    resolutionCompliance: number;
    atRisk: number;
    breached: number;
  };
}

export function SlaKpis({ stats }: SlaKpisProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--space-4)]">
      <StatCard label="Response SLA %" value={`${stats.responseCompliance}%`} accent="success" />
      <StatCard label="Resolution SLA %" value={`${stats.resolutionCompliance}%`} accent="info" />
      <StatCard label="At Risk" value={stats.atRisk} accent="warning" />
      <StatCard label="Breached" value={stats.breached} accent="error" />
    </div>
  );
}
