import { Table, TableHead, TableBody, TableRow, TableCell } from "@/components/ui/Table";
import { SlaBadge } from "@/components/ui/SlaBadge";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import type { SlaState, TicketStatus, Priority } from "@/lib/types";

export interface SlaBreachItem {
  id: string;
  number: string;
  subject: string;
  status: TicketStatus;
  priority: Priority;
  sla: SlaState;
  responsePercent: number;
  resolutionPercent: number;
}

export interface SlaBreachTableProps {
  tickets: SlaBreachItem[];
}

export function SlaBreachTable({ tickets }: SlaBreachTableProps) {
  if (tickets.length === 0) {
    return (
      <p className="p-[var(--space-4)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
        No SLA issues at this time.
      </p>
    );
  }

  return (
    <Table>
      <TableHead>
        <tr>
          <TableCell as="th">Number</TableCell>
          <TableCell as="th">Subject</TableCell>
          <TableCell as="th">Priority</TableCell>
          <TableCell as="th">SLA</TableCell>
          <TableCell as="th">Response %</TableCell>
          <TableCell as="th">Resolution %</TableCell>
        </tr>
      </TableHead>
      <TableBody>
        {tickets.map((t) => (
          <TableRow key={t.id} href={`/tickets/${t.id}`}>
            <TableCell>
              <Link href={`/tickets/${t.id}`} className="font-[var(--font-weight-medium)] text-[var(--color-primary)]">
                {t.number}
              </Link>
            </TableCell>
            <TableCell>{t.subject}</TableCell>
            <TableCell><Badge kind="priority" value={t.priority} /></TableCell>
            <TableCell><SlaBadge state={t.sla} /></TableCell>
            <TableCell>{Math.round(t.responsePercent)}%</TableCell>
            <TableCell>{Math.round(t.resolutionPercent)}%</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
