import React from "react";
import { Badge } from "./Badge";
import type { ContentStatus } from "@/lib/types";

export interface KbStatusBadgeProps {
  status: ContentStatus;
}

export function KbStatusBadge({ status }: KbStatusBadgeProps) {
  return <Badge kind="content" value={status} />;
}
