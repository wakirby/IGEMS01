import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { EmptyState } from "@/components/ui/EmptyState";

export interface AssetAssignmentHistoryProps {
  history: {
    id: string;
    employee: string;
    assignedAt: string;
    returnedAt?: string;
  }[];
}

export function AssetAssignmentHistory({ history }: AssetAssignmentHistoryProps) {
  if (history.length === 0) {
    return <EmptyState title="No assignment history" />;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Employee</TableCell>
          <TableCell as="th">Assigned</TableCell>
          <TableCell as="th">Returned</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {history.map((h) => (
          <TableRow key={h.id}>
            <TableCell>{h.employee}</TableCell>
            <TableCell><RelativeTime value={h.assignedAt} /></TableCell>
            <TableCell>
              {h.returnedAt ? <RelativeTime value={h.returnedAt} /> : <span className="text-[var(--color-success)] text-[var(--text-xs)]">Currently assigned</span>}
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
