import React from "react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { GovernanceStatusBadge } from "./GovernanceStatusBadge";
import type { ContentStatus, SharedFolderAccess } from "@/lib/types";

export interface GovernanceProfileViewProps {
  profile: {
    name: string;
    status: ContentStatus;
    adGroups: string[];
    software: string[];
    equipment: string[];
    sharedFolders: SharedFolderAccess[];
    distributionLists: string[];
  };
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-[var(--text-sm)] font-[var(--font-weight-semibold)] text-[var(--color-text)] mb-[var(--space-2)]">
        {title} ({items.length})
      </h3>
      {items.length === 0 ? (
        <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">None</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item} className="text-[var(--text-sm)] text-[var(--color-text)]">{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function GovernanceProfileView({ profile }: GovernanceProfileViewProps) {
  return (
    <Card padded={false}>
      <CardHeader
        title={profile.name}
        actions={<GovernanceStatusBadge status={profile.status} />}
      />
      <CardBody>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--space-6)]">
          <ListSection title="AD Security Groups" items={profile.adGroups} />
          <ListSection title="Software" items={profile.software} />
          <ListSection title="Equipment" items={profile.equipment} />
          <ListSection
            title="Shared Folders"
            items={profile.sharedFolders.map((f) => `${f.path} (${f.permissions})`)}
          />
          <ListSection title="Distribution Lists" items={profile.distributionLists} />
        </div>
      </CardBody>
    </Card>
  );
}
