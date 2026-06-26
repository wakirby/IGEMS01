"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Table, TableHead, TableBody, TableRow, TableCell } from "@/components/ui/Table";

export interface SlaPolicy {
  id: string;
  priority: string;
  responseHours: number;
  resolutionHours: number;
}

export interface SlaConfigTableProps {
  policies: SlaPolicy[];
  action: (formData: FormData) => Promise<{ ok: boolean; error?: string }>;
}

export function SlaConfigTable({ policies, action }: SlaConfigTableProps) {
  const [editing, setEditing] = useState<string | null>(null);
  const [response, setResponse] = useState<Record<string, number>>({});
  const [resolution, setResolution] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSave(id: string) {
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.set("policyId", id);
    formData.set("responseHours", String(response[id] ?? policies.find((p) => p.id === id)?.responseHours ?? 4));
    formData.set("resolutionHours", String(resolution[id] ?? policies.find((p) => p.id === id)?.resolutionHours ?? 24));
    const result = await action(formData);
    setLoading(false);
    if (result.ok) {
      setEditing(null);
    } else {
      setError(result.error ?? "Update failed");
    }
  }

  return (
    <div>
      {error && (
        <div className="m-[var(--space-4)]">
          <Alert variant="error" title="Error">{error}</Alert>
        </div>
      )}
      <Table>
        <TableHead>
          <tr>
            <TableCell as="th">Priority</TableCell>
            <TableCell as="th">Response (hrs)</TableCell>
            <TableCell as="th">Resolution (hrs)</TableCell>
            <TableCell as="th">Actions</TableCell>
          </tr>
        </TableHead>
        <TableBody>
          {policies.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.priority}</TableCell>
              <TableCell>
                {editing === p.id ? (
                  <input
                    type="number"
                    min="0.25"
                    step="0.25"
                    defaultValue={p.responseHours}
                    onChange={(e) => setResponse((prev) => ({ ...prev, [p.id]: Number(e.target.value) }))}
                    className="w-20 border border-[var(--color-border)] rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-sm)] bg-[var(--color-surface)] text-[var(--color-text)]"
                  />
                ) : (
                  p.responseHours
                )}
              </TableCell>
              <TableCell>
                {editing === p.id ? (
                  <input
                    type="number"
                    min="1"
                    step="0.25"
                    defaultValue={p.resolutionHours}
                    onChange={(e) => setResolution((prev) => ({ ...prev, [p.id]: Number(e.target.value) }))}
                    className="w-20 border border-[var(--color-border)] rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-sm)] bg-[var(--color-surface)] text-[var(--color-text)]"
                  />
                ) : (
                  p.resolutionHours
                )}
              </TableCell>
              <TableCell>
                {editing === p.id ? (
                  <div className="flex gap-[var(--space-1)]">
                    <Button size="sm" loading={loading} onClick={() => handleSave(p.id)}>Save</Button>
                    <Button size="sm" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
                  </div>
                ) : (
                  <Button size="sm" variant="secondary" onClick={() => setEditing(p.id)}>Edit</Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
