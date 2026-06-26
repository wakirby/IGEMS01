"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { FormField } from "@/components/ui/FormField";
import { assignAsset } from "@/app/(app)/assets/actions";
import type { SelectOption } from "@/lib/types";

export interface AssetAssignModalProps {
  assetId: string;
  employees: SelectOption[];
}

export function AssetAssignModal({ assetId, employees }: AssetAssignModalProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const data = new FormData(e.currentTarget);
    data.set("assetId", assetId);
    const result = await assignAsset(data);
    setLoading(false);
    if (result.ok) {
      setOpen(false);
    } else {
      setError(result.error ?? "Failed to assign asset");
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Assign Asset</Button>
      {open && (
        <Modal open={open} title="Assign Asset" onClose={() => setOpen(false)}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-[var(--space-4)]">
            {error && <p className="text-[var(--text-sm)] text-[var(--color-danger)]">{error}</p>}
            <FormField
              label="Employee"
              name="employeeId"
              type="select"
              options={employees}
              required
            />
            <div className="flex justify-end gap-[var(--space-2)]">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" loading={loading}>Assign</Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
