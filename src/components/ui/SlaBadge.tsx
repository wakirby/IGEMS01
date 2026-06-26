import React from "react";
import { Badge } from "./Badge";
import type { SlaState } from "@/lib/types";

export interface SlaBadgeProps {
  state: SlaState;
}

const labels: Record<SlaState, string> = {
  on_track: "On Track",
  at_risk: "At Risk",
  breached: "Breached",
};

export function SlaBadge({ state }: SlaBadgeProps) {
  return <Badge kind="sla" value={state} label={labels[state]} />;
}
