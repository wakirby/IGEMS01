import { Card, CardBody } from "@/components/ui/Card";
import { KbStatusBadge } from "@/components/ui/KbStatusBadge";
import { formatDate } from "@/lib/format";
import type { ContentStatus } from "@/lib/types";

export interface GovernanceProfileDetailProps {
  profile: {
    id: string;
    name: string;
    description?: string;
    status: ContentStatus;
    updatedAt: string;
  };
}

export function GovernanceProfileDetail({ profile }: GovernanceProfileDetailProps) {
  return (
    <Card>
      <CardBody>
        <div className="flex flex-col gap-[var(--space-3)]">
          <div className="flex items-center gap-[var(--space-3)]">
            <KbStatusBadge status={profile.status} />
            <span className="text-[var(--text-sm)] text-[var(--color-text-muted)]">
              Last updated {formatDate(new Date(profile.updatedAt))}
            </span>
          </div>
          {profile.description && (
            <p className="text-[var(--text-sm)] text-[var(--color-text)]">{profile.description}</p>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
