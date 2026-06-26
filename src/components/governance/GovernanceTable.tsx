import { Table, TableHead, TableBody, TableRow, TableCell } from "@/components/ui/Table";
import { KbStatusBadge } from "@/components/ui/KbStatusBadge";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { ContentStatus } from "@/lib/types";

export interface GovernanceTableItem {
  id: string;
  name: string;
  status: ContentStatus;
  updatedAt: string;
}

export interface GovernanceTableProps {
  profiles: GovernanceTableItem[];
}

export function GovernanceTable({ profiles }: GovernanceTableProps) {
  if (profiles.length === 0) {
    return (
      <p className="p-[var(--space-4)] text-[var(--text-sm)] text-[var(--color-text-muted)]">No governance profiles found.</p>
    );
  }

  return (
    <Table>
      <TableHead>
        <tr>
          <TableCell as="th">Name</TableCell>
          <TableCell as="th">Status</TableCell>
          <TableCell as="th">Updated</TableCell>
        </tr>
      </TableHead>
      <TableBody>
        {profiles.map((p) => (
          <TableRow key={p.id} href={`/governance/${p.id}`}>
            <TableCell>
              <Link href={`/governance/${p.id}`} className="text-[var(--color-primary)] hover:underline">
                {p.name}
              </Link>
            </TableCell>
            <TableCell><KbStatusBadge status={p.status} /></TableCell>
            <TableCell>{formatDate(new Date(p.updatedAt))}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
