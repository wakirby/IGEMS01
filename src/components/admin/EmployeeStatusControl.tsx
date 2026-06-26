"use client";

import React, { useState } from "react";
import { FormField } from "@/components/ui/FormField";
import type { EmployeeStatus } from "@/lib/types";

export interface EmployeeStatusControlProps {
  value: EmployeeStatus;
  employeeId: string;
  onChange: (next: EmployeeStatus) => Promise<void>;
  disabled?: boolean;
}

const OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
  { value: "On Leave", label: "On Leave" },
  { value: "Terminated", label: "Terminated" },
];

export function EmployeeStatusControl({ value, onChange, disabled }: EmployeeStatusControlProps) {
  const [busy, setBusy] = useState(false);
  const handle = async (v: string) => {
    setBusy(true);
    try { await onChange(v as EmployeeStatus); } finally { setBusy(false); }
  };
  return <FormField name="empStatus" label="Status" type="select" value={value} onChange={handle} options={OPTIONS} disabled={disabled || busy} />;
}
