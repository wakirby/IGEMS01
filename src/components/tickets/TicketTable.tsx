import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { TicketRow } from "./TicketRow";
import { EmptyState } from "@/components/ui/EmptyState";
import type { TicketRowData } from "@/lib/types";

export interface TicketTableProps {
  tickets: TicketRowData[];
  sort?: { key: string; dir: "asc" | "desc" };
  onSort?: (key: string) => void;
}

export function TicketTable({ tickets, sort, onSort }: TicketTableProps) {
  if (tickets.length === 0) {
    return <EmptyState title="No tickets found" description="Try adjusting your search or filters." />;
  }

  const sortIndicator = (key: string) => {
    if (!onSort) return null;
    const isSorted = sort?.key === key;
    return (
      <span
        aria-hidden="true"
        className={`ml-1 text-[var(--color-text-muted)] ${isSorted ? "text-[var(--color-primary)]" : ""}`}
      >
        {isSorted ? (sort?.dir === "asc" ? "↑" : "↓") : "↕"}
      </span>
    );
  };

  const thProps = (key: string) =>
    onSort
      ? {
          "aria-sort": sort?.key === key ? (sort?.dir === "asc" ? ("ascending" as const) : ("descending" as const)) : ("none" as const),
          onClick: () => onSort(key),
          className: "cursor-pointer select-none",
        }
      : {};

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th" {...thProps("number")}>
            Ticket # {sortIndicator("number")}
          </TableCell>
          <TableCell as="th" {...thProps("subject")}>
            Subject {sortIndicator("subject")}
          </TableCell>
          <TableCell as="th" {...thProps("status")}>
            Status {sortIndicator("status")}
          </TableCell>
          <TableCell as="th" {...thProps("priority")}>
            Priority {sortIndicator("priority")}
          </TableCell>
          <TableCell as="th">SLA</TableCell>
          <TableCell as="th">Assignee</TableCell>
          <TableCell as="th" {...thProps("updatedAt")}>
            Updated {sortIndicator("updatedAt")}
          </TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {tickets.map((t) => (
          <TicketRow key={t.id} ticket={t} />
        ))}
      </tbody>
    </Table>
  );
}
