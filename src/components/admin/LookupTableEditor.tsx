"use client";

import React, { useState } from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";

export interface LookupTableEditorProps {
  tableKey: string;
  columns: { key: string; label: string; type: "text" | "number" | "boolean"; required?: boolean }[];
  rows: Record<string, unknown>[];
  createAction: (formData: FormData) => Promise<void>;
  updateAction: (id: string, formData: FormData) => Promise<void>;
  deleteAction: (id: string) => Promise<void>;
}

export function LookupTableEditor({
  tableKey,
  columns,
  rows,
  createAction,
  updateAction,
  deleteAction,
}: LookupTableEditorProps) {
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<Record<string, unknown> | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleCreate = async (formData: FormData) => {
    await createAction(formData);
    setCreateOpen(false);
  };

  const handleUpdate = async (formData: FormData) => {
    if (!editRow) return;
    await updateAction(String(editRow.id), formData);
    setEditRow(null);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteAction(deleteId);
    setDeleteId(null);
  };

  const FormBody = ({ row }: { row?: Record<string, unknown> }) => (
    <div className="flex flex-col gap-[var(--space-4)]">
      {columns.map((col) => (
        <FormField
          key={col.key}
          name={col.key}
          label={col.label}
          type={col.type === "boolean" ? "select" : col.type === "number" ? "number" : "text"}
          required={col.required}
          defaultValue={row ? String(row[col.key] ?? "") : ""}
          options={col.type === "boolean" ? [{ value: "1", label: "Yes" }, { value: "0", label: "No" }] : undefined}
        />
      ))}
    </div>
  );

  return (
    <div>
      <div className="flex justify-end mb-[var(--space-3)]">
        <Button size="sm" onClick={() => setCreateOpen(true)}>Add Row</Button>
      </div>

      {rows.length === 0 ? (
        <EmptyState title="No data" description="Add the first row." />
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((c) => <TableCell key={c.key} as="th">{c.label}</TableCell>)}
              <TableCell as="th">Actions</TableCell>
            </TableRow>
          </TableHead>
          <tbody>
            {rows.map((row) => (
              <TableRow key={String(row.id)}>
                {columns.map((c) => (
                  <TableCell key={c.key}>
                    {c.type === "boolean" ? (Number(row[c.key]) === 1 ? "Yes" : "No") : String(row[c.key] ?? "")}
                  </TableCell>
                ))}
                <TableCell>
                  <div className="flex gap-[var(--space-2)]">
                    <Button variant="ghost" size="sm" onClick={() => setEditRow(row)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => setDeleteId(String(row.id))}>Deactivate</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Add Row" size="sm"
        footer={<><Button variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
          <Button type="submit" form={`create-${tableKey}`}>Save</Button></>}>
        <form id={`create-${tableKey}`} action={handleCreate}><FormBody /></form>
      </Modal>

      <Modal open={!!editRow} onClose={() => setEditRow(null)} title="Edit Row" size="sm"
        footer={<><Button variant="secondary" onClick={() => setEditRow(null)}>Cancel</Button>
          <Button type="submit" form={`edit-${tableKey}`}>Save</Button></>}>
        <form id={`edit-${tableKey}`} action={handleUpdate}><FormBody row={editRow ?? undefined} /></form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        title="Deactivate row"
        message="Are you sure you want to deactivate this row? Existing records that reference it will be preserved."
        destructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
