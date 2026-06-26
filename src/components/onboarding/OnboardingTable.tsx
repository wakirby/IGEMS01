import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { OnboardingProgress } from "./OnboardingProgress";
import { EmptyState } from "@/components/ui/EmptyState";
import { RelativeTime } from "@/components/shared/RelativeTime";

export interface OnboardingTableProps {
  instances: {
    id: string;
    employee: string;
    checklist: string;
    completed: number;
    total: number;
    startedAt: string;
  }[];
}

export function OnboardingTable({ instances }: OnboardingTableProps) {
  if (instances.length === 0) {
    return <EmptyState title="No onboarding instances" />;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Employee</TableCell>
          <TableCell as="th">Checklist</TableCell>
          <TableCell as="th">Progress</TableCell>
          <TableCell as="th">Started</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {instances.map((i) => (
          <TableRow key={i.id} href={`/onboarding/${i.id}`}>
            <TableCell><span className="font-[var(--font-weight-medium)]">{i.employee}</span></TableCell>
            <TableCell><span className="text-[var(--color-text-muted)]">{i.checklist}</span></TableCell>
            <TableCell width="200px">
              <OnboardingProgress completed={i.completed} total={i.total} />
            </TableCell>
            <TableCell><RelativeTime value={i.startedAt} /></TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
