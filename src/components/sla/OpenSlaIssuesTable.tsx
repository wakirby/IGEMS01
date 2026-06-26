import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { SlaBadge } from "@/components/ui/SlaBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { RelativeTime } from "@/components/shared/RelativeTime";
import type { Priority, SlaState } from "@/lib/types";

export interface OpenSlaIssuesTableProps {
  issues: {
    id: string;
    number: string;
    subject: string;
    priority: Priority;
    sla: SlaState;
    dueAt: string;
    technician?: string;
  }[];
}

export function OpenSlaIssuesTable({ issues }: OpenSlaIssuesTableProps) {
  if (issues.length === 0) {
    return <EmptyState title="No SLA issues" description="All tickets are on track." />;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Ticket #</TableCell>
          <TableCell as="th">Subject</TableCell>
          <TableCell as="th">Priority</TableCell>
          <TableCell as="th">SLA</TableCell>
          <TableCell as="th">Due</TableCell>
          <TableCell as="th">Technician</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {issues.map((i) => (
          <TableRow key={i.id} href={`/tickets/${i.id}`}>
            <TableCell>
              <span className="font-mono text-[var(--text-xs)] text-[var(--color-primary)] font-[var(--font-weight-medium)]">
                {i.number}
              </span>
            </TableCell>
            <TableCell><span className="line-clamp-1">{i.subject}</span></TableCell>
            <TableCell><Badge kind="priority" value={i.priority} /></TableCell>
            <TableCell><SlaBadge state={i.sla} /></TableCell>
            <TableCell><RelativeTime value={i.dueAt} /></TableCell>
            <TableCell><span className="text-[var(--color-text-muted)]">{i.technician ?? "—"}</span></TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
