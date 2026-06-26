import React from "react";
import { Badge } from "@/components/ui/Badge";
import type { ContentStatus } from "@/lib/types";

export interface GovernanceStatusBadgeProps {
  status: ContentStatus;
}

export function GovernanceStatusBadge({ status }: GovernanceStatusBadgeProps) {
  return <Badge kind="content" value={status} />;
}
