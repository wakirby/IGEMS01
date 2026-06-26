"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { DualListSelector } from "@/components/shared/DualListSelector";
import { setEmployeeRoles } from "@/app/(app)/admin/actions";

export interface RoleOption {
  value: number;
  label: string;
}

export interface EmployeeRoleSelectorProps {
  employeeId: string;
  currentRoleIds: number[];
  allRoles: RoleOption[];
}

export function EmployeeRoleSelector({ employeeId, currentRoleIds, allRoles }: EmployeeRoleSelectorProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(currentRoleIds.map(String));
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    setLoading(true);
    setError(null);
    setSuccess(false);
    const formData = new FormData();
    formData.set("employeeId", employeeId);
    selectedIds.forEach((id) => formData.append("roleIds", id));
    const result = await setEmployeeRoles(formData);
    setLoading(false);
    if (result.ok) {
      setSuccess(true);
    } else {
      setError(result.error ?? "Failed to update roles");
    }
  }

  const allItems = allRoles.map((r) => ({ id: String(r.value), label: r.label }));
  const selectedItems = allItems.filter((item) => selectedIds.includes(item.id));

  return (
    <div className="flex flex-col gap-[var(--space-4)]">
      {error && <Alert kind="error" title="Error" message={error} />}
      {success && <Alert kind="success" title="Saved" message="Roles updated successfully." />}
      <DualListSelector
        available={allItems}
        selected={selectedItems}
        onChange={setSelectedIds}
        availableLabel="Available Roles"
        selectedLabel="Assigned Roles"
      />
      <div className="flex justify-end">
        <Button loading={loading} onClick={handleSave}>Save Roles</Button>
      </div>
    </div>
  );
}
