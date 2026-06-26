import React from "react";
import { GovernanceProfileCard } from "./GovernanceProfileCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { GovernanceProfileCardProps } from "./GovernanceProfileCard";

export interface GovernanceGridProps {
  profiles: GovernanceProfileCardProps["profile"][];
}

export function GovernanceGrid({ profiles }: GovernanceGridProps) {
  if (profiles.length === 0) {
    return <EmptyState title="No governance profiles" description="Create your first profile to get started." />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--space-4)]">
      {profiles.map((p) => (
        <GovernanceProfileCard key={p.id} profile={p} />
      ))}
    </div>
  );
}
