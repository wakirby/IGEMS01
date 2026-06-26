import React from "react";
import Link from "next/link";
import { Card, CardBody } from "@/components/ui/Card";
import { GovernanceStatusBadge } from "./GovernanceStatusBadge";
import type { ContentStatus } from "@/lib/types";

export interface GovernanceProfileCardProps {
  profile: {
    id: string;
    name: string;
    status: ContentStatus;
    counters: {
      adGroups: number;
      software: number;
      equipment: number;
      sharedFolders: number;
      distributionLists: number;
    };
  };
}

export function GovernanceProfileCard({ profile }: GovernanceProfileCardProps) {
  const c = profile.counters;
  const total = c.adGroups + c.software + c.equipment + c.sharedFolders + c.distributionLists;

  return (
    <Link href={`/governance/${profile.id}`} className="block focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] rounded-[var(--radius-lg)]">
      <Card className="hover:shadow-[var(--shadow-md)] transition-shadow h-full">
        <CardBody>
          <div className="flex items-start justify-between gap-[var(--space-2)] mb-[var(--space-3)]">
            <h3 className="text-[var(--text-base)] font-[var(--font-weight-semibold)] text-[var(--color-text)] line-clamp-2">
              {profile.name}
            </h3>
            <GovernanceStatusBadge status={profile.status} />
          </div>
          <div className="grid grid-cols-3 gap-[var(--space-2)] text-center">
            {[
              { label: "AD Groups", count: c.adGroups },
              { label: "Software", count: c.software },
              { label: "Equipment", count: c.equipment },
              { label: "Shared Folders", count: c.sharedFolders },
              { label: "Dist. Lists", count: c.distributionLists },
              { label: "Total", count: total },
            ].map((item) => (
              <div key={item.label} className="py-1">
                <p className="text-[var(--text-lg)] font-[var(--font-weight-bold)] text-[var(--color-text)]">
                  {item.count}
                </p>
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{item.label}</p>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}
