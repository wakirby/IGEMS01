"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Table, TableHead, TableBody, TableRow, TableCell } from "@/components/ui/Table";
import { upsertLookupValue } from "@/app/(app)/admin/actions";

export interface LookupTableProps {
  tableName: string;
  values: { id: number; value: string; sortOrder: number | null; isActive: number | null }[];
}

export function LookupTable({ tableName, values }: LookupTableProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAdd() {
    if (!newName.trim()) return;
    setLoading(true);
    const fd = new FormData();
    fd.set("tableName", tableName);
    fd.set("name", newName.trim());
    await upsertLookupValue(fd);
    setLoading(false);
    setNewName("");
    setShowAdd(false);
  }

  return (
    <div>
      <Table>
        <TableHead>
          <tr>
            <TableCell as="th">Value</TableCell>
            <TableCell as="th">Sort</TableCell>
            <TableCell as="th">Active</TableCell>
          </tr>
        </TableHead>
        <TableBody>
          {values.map((v) => (
            <TableRow key={v.id}>
              <TableCell>{v.value}</TableCell>
              <TableCell>{v.sortOrder ?? 0}</TableCell>
              <TableCell>{v.isActive ? "Yes" : "No"}</TableCell>
            </TableRow>
          ))}
          {values.length === 0 && (
            <tr>
              <td colSpan={3} className="p-[var(--space-4)] text-[var(--text-sm)] text-[var(--color-text-muted)] text-center">
                No values yet.
              </td>
            </tr>
          )}
        </TableBody>
      </Table>
      <div className="p-[var(--space-3)] border-t border-[var(--color-border)]">
        {showAdd ? (
          <div className="flex gap-[var(--space-2)]">
            <input
              type="text"
              placeholder="New value..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="flex-1 border border-[var(--color-border)] rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-sm)] bg-[var(--color-surface)] text-[var(--color-text)]"
            />
            <Button size="sm" loading={loading} onClick={handleAdd}>Add</Button>
            <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          </div>
        ) : (
          <Button size="sm" variant="secondary" onClick={() => setShowAdd(true)}>Add Value</Button>
        )}
      </div>
    </div>
  );
}
