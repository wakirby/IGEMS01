"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export interface AssignAssetModalProps {
  open: boolean;
  assetId: string;
  employees: { value: string; label: string }[];
  onClose: () => void;
  onAssign: (employeeId: string) => Promise<void>;
}

export function AssignAssetModal({ open, employees, onClose, onAssign }: AssignAssetModalProps) {
  const [employeeId, setEmployeeId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAssign = async () => {
    if (!employeeId) return;
    setLoading(true);
    try {
      await onAssign(employeeId);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Assign Asset"
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button loading={loading} disabled={!employeeId || loading} onClick={handleAssign}>Assign</Button>
        </>
      }
    >
      <FormField
        name="employeeId"
        label="Assign to Employee"
        type="fk-select"
        value={employeeId}
        onChange={setEmployeeId}
        options={employees}
        required
      />
    </Modal>
  );
}
