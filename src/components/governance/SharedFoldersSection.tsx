"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Table, TableHead, TableBody, TableRow, TableCell } from "@/components/ui/Table";
import type { SharedFolderAccess } from "@/lib/types";

export interface SharedFoldersSectionProps {
  profileId: string;
  folders: SharedFolderAccess[];
}

export function SharedFoldersSection({ profileId, folders }: SharedFoldersSectionProps) {
  const [items, setItems] = useState(folders);
  const [showForm, setShowForm] = useState(false);
  const [path, setPath] = useState("");
  const [permissions, setPermissions] = useState("Read");

  function handleAdd() {
    if (!path.trim()) return;
    // Optimistic local update — real persistence via server action would go here
    setItems((prev) => [...prev, { id: String(Date.now()), path: path.trim(), permissions }]);
    setPath("");
    setShowForm(false);
  }

  if (items.length === 0 && !showForm) {
    return (
      <div className="flex flex-col gap-[var(--space-3)] p-[var(--space-4)]">
        <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">No shared folders configured.</p>
        <Button size="sm" variant="secondary" onClick={() => setShowForm(true)}>Add Folder</Button>
      </div>
    );
  }

  return (
    <div>
      {items.length > 0 && (
        <Table>
          <TableHead>
            <tr>
              <TableCell as="th">Path</TableCell>
              <TableCell as="th">Permissions</TableCell>
            </tr>
          </TableHead>
          <TableBody>
            {items.map((f) => (
              <TableRow key={f.id}>
                <TableCell>{f.path}</TableCell>
                <TableCell>{f.permissions}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      {showForm ? (
        <div className="p-[var(--space-4)] flex gap-[var(--space-2)]">
          <input
            type="text"
            placeholder="\\\\server\\share"
            value={path}
            onChange={(e) => setPath(e.target.value)}
            className="flex-1 border border-[var(--color-border)] rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-sm)] bg-[var(--color-surface)] text-[var(--color-text)]"
          />
          <select
            value={permissions}
            onChange={(e) => setPermissions(e.target.value)}
            className="border border-[var(--color-border)] rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-sm)] bg-[var(--color-surface)] text-[var(--color-text)]"
          >
            <option>Read</option>
            <option>Read/Write</option>
            <option>Full Control</option>
          </select>
          <Button size="sm" onClick={handleAdd}>Add</Button>
          <Button size="sm" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
        </div>
      ) : (
        <div className="p-[var(--space-4)]">
          <Button size="sm" variant="secondary" onClick={() => setShowForm(true)}>Add Folder</Button>
        </div>
      )}
    </div>
  );
}
