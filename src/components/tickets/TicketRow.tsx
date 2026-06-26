import React from "react";
import { TableRow, TableCell } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { SlaBadge } from "@/components/ui/SlaBadge";
import { RelativeTime } from "@/components/shared/RelativeTime";
import type { TicketRowData } from "@/lib/types";

export interface TicketRowProps {
  ticket: TicketRowData;
}

export function TicketRow({ ticket }: TicketRowProps) {
  return (
    <TableRow href={`/tickets/${ticket.id}`}>
      <TableCell>
        <span className="font-mono text-[var(--text-xs)] text-[var(--color-primary)] font-[var(--font-weight-medium)]">
          {ticket.number}
        </span>
      </TableCell>
      <TableCell>
        <span className="line-clamp-1 max-w-xs">{ticket.subject}</span>
      </TableCell>
      <TableCell>
        <Badge kind="ticket" value={ticket.status} />
      </TableCell>
      <TableCell>
        <Badge kind="priority" value={ticket.priority} />
      </TableCell>
      <TableCell>
        <SlaBadge state={ticket.sla} />
      </TableCell>
      <TableCell>
        <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
          {ticket.assignee ?? "—"}
        </span>
      </TableCell>
      <TableCell>
        <RelativeTime value={ticket.updatedAt} />
      </TableCell>
    </TableRow>
  );
}
