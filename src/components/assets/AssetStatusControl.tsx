"use client";

import React, { useState } from "react";
import { FormField } from "@/components/ui/FormField";
import type { AssetStatus } from "@/lib/types";

export interface AssetStatusControlProps {
  value: AssetStatus;
  assetId: string;
  onChange: (next: AssetStatus) => Promise<void>;
  disabled?: boolean;
}

const OPTIONS = [
  { value: "Available", label: "Available" },
  { value: "Assigned", label: "Assigned" },
  { value: "In Repair", label: "In Repair" },
  { value: "Retired", label: "Retired" },
];

export function AssetStatusControl({ value, onChange, disabled }: AssetStatusControlProps) {
  const [busy, setBusy] = useState(false);
  const handle = async (v: string) => {
    setBusy(true);
    try { await onChange(v as AssetStatus); } finally { setBusy(false); }
  };
  return (
    <FormField name="assetStatus" label="Status" type="select" value={value}
      onChange={handle} options={OPTIONS} disabled={disabled || busy} />
  );
}
