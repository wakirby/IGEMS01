import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { OffboardingProgress } from "./OffboardingProgress";
import { EmptyState } from "@/components/ui/EmptyState";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { formatDate } from "@/lib/format";

export interface OffboardingTableProps {
  instances: {
    id: string;
    employee: string;
    checklist: string;
    completed: number;
    total: number;
    departureDate?: string;
    startedAt: string;
  }[];
}

export function OffboardingTable({ instances }: OffboardingTableProps) {
  if (instances.length === 0) return <EmptyState title="No offboarding instances" />;

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Employee</TableCell>
          <TableCell as="th">Checklist</TableCell>
          <TableCell as="th">Progress</TableCell>
          <TableCell as="th">Departure Date</TableCell>
          <TableCell as="th">Started</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {instances.map((i) => (
          <TableRow key={i.id} href={`/offboarding/${i.id}`}>
            <TableCell><span className="font-[var(--font-weight-medium)]">{i.employee}</span></TableCell>
            <TableCell><span className="text-[var(--color-text-muted)]">{i.checklist}</span></TableCell>
            <TableCell width="200px"><OffboardingProgress completed={i.completed} total={i.total} /></TableCell>
            <TableCell>{i.departureDate ? formatDate(i.departureDate) : "—"}</TableCell>
            <TableCell><RelativeTime value={i.startedAt} /></TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
