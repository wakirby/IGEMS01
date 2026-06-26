import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import type { AssetStatus } from "@/lib/types";

export interface AssetTableProps {
  assets: {
    id: string;
    tag: string;
    name: string;
    type: string;
    status: AssetStatus;
    assignee?: string;
    remote: boolean;
  }[];
}

export function AssetTable({ assets }: AssetTableProps) {
  if (assets.length === 0) {
    return <EmptyState title="No assets found" description="Try adjusting your search or filters." />;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Asset Tag</TableCell>
          <TableCell as="th">Name / Type</TableCell>
          <TableCell as="th">Status</TableCell>
          <TableCell as="th">Assigned To</TableCell>
          <TableCell as="th">Remote</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {assets.map((a) => (
          <TableRow key={a.id} href={`/assets/${a.id}`}>
            <TableCell>
              <span className="font-mono text-[var(--text-xs)] text-[var(--color-primary)] font-[var(--font-weight-medium)]">
                {a.tag}
              </span>
            </TableCell>
            <TableCell>
              <div>
                <p className="font-[var(--font-weight-medium)] text-[var(--color-text)]">{a.name}</p>
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{a.type}</p>
              </div>
            </TableCell>
            <TableCell>
              <Badge kind="asset" value={a.status} />
            </TableCell>
            <TableCell>
              <span className="text-[var(--color-text-muted)]">{a.assignee ?? "—"}</span>
            </TableCell>
            <TableCell>
              {a.remote ? (
                <span className="text-[var(--text-xs)] text-[var(--color-info)]">Remote</span>
              ) : (
                <span className="text-[var(--color-text-muted)]">—</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
