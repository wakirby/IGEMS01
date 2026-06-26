import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { KbStatusBadge } from "@/components/ui/KbStatusBadge";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { EmptyState } from "@/components/ui/EmptyState";
import type { ContentStatus } from "@/lib/types";

export interface KbTableProps {
  articles: {
    id: string;
    title: string;
    category: string;
    status: ContentStatus;
    visibility: string;
    updatedAt: string;
  }[];
}

export function KbTable({ articles }: KbTableProps) {
  if (articles.length === 0) {
    return <EmptyState title="No articles found" description="Try adjusting your search or filters." />;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Title</TableCell>
          <TableCell as="th">Category</TableCell>
          <TableCell as="th">Visibility</TableCell>
          <TableCell as="th">Status</TableCell>
          <TableCell as="th">Updated</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {articles.map((a) => (
          <TableRow key={a.id} href={`/kb/${a.id}`}>
            <TableCell>
              <span className="font-[var(--font-weight-medium)] text-[var(--color-text)]">
                {a.title}
              </span>
            </TableCell>
            <TableCell>
              <span className="text-[var(--color-text-muted)]">{a.category}</span>
            </TableCell>
            <TableCell>
              <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                {a.visibility}
              </span>
            </TableCell>
            <TableCell>
              <KbStatusBadge status={a.status} />
            </TableCell>
            <TableCell>
              <RelativeTime value={a.updatedAt} />
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
