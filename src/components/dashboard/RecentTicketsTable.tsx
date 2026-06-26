import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { SlaBadge } from "@/components/ui/SlaBadge";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { EmptyState } from "@/components/ui/EmptyState";
import type { TicketRowData } from "@/lib/types";

export interface RecentTicketsTableProps {
  tickets: TicketRowData[];
}

export function RecentTicketsTable({ tickets }: RecentTicketsTableProps) {
  if (tickets.length === 0) {
    return <EmptyState title="No recent tickets" description="No tickets have been submitted recently." />;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Ticket #</TableCell>
          <TableCell as="th">Subject</TableCell>
          <TableCell as="th">Status</TableCell>
          <TableCell as="th">Priority</TableCell>
          <TableCell as="th">SLA</TableCell>
          <TableCell as="th">Updated</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {tickets.map((t) => (
          <TableRow key={t.id} href={`/tickets/${t.id}`}>
            <TableCell>
              <span className="font-[var(--font-weight-medium)] text-[var(--color-primary)] font-mono text-[var(--text-xs)]">
                {t.number}
              </span>
            </TableCell>
            <TableCell>
              <span className="line-clamp-1">{t.subject}</span>
            </TableCell>
            <TableCell>
              <Badge kind="ticket" value={t.status} />
            </TableCell>
            <TableCell>
              <Badge kind="priority" value={t.priority} />
            </TableCell>
            <TableCell>
              <SlaBadge state={t.sla} />
            </TableCell>
            <TableCell>
              <RelativeTime value={t.updatedAt} />
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
