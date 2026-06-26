import { Table, TableHead, TableBody, TableRow, TableCell } from "@/components/ui/Table";
import { formatDate } from "@/lib/format";

export interface AssetHistoryItem {
  id: string;
  assignee: string;
  assignedAt: string;
  returnedAt?: string;
}

export interface AssetHistoryTableProps {
  history: AssetHistoryItem[];
}

export function AssetHistoryTable({ history }: AssetHistoryTableProps) {
  if (history.length === 0) {
    return (
      <p className="p-[var(--space-4)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
        No assignment history.
      </p>
    );
  }

  return (
    <Table>
      <TableHead>
        <tr>
          <TableCell as="th">Assignee</TableCell>
          <TableCell as="th">Assigned</TableCell>
          <TableCell as="th">Returned</TableCell>
        </tr>
      </TableHead>
      <TableBody>
        {history.map((h) => (
          <TableRow key={h.id}>
            <TableCell>{h.assignee}</TableCell>
            <TableCell>{formatDate(new Date(h.assignedAt))}</TableCell>
            <TableCell>{h.returnedAt ? formatDate(new Date(h.returnedAt)) : "Current"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
