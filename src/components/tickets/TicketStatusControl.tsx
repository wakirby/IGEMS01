"use client";

import React, { useState } from "react";
import { FormField } from "@/components/ui/FormField";
import type { TicketStatus } from "@/lib/types";

export interface TicketStatusControlProps {
  value: TicketStatus;
  ticketId: string;
  onChange: (next: TicketStatus) => Promise<void>;
  disabled?: boolean;
}

const STATUS_OPTIONS: { value: TicketStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "assigned", label: "Assigned" },
  { value: "in_progress", label: "In Progress" },
  { value: "delayed", label: "Delayed" },
  { value: "pending", label: "Pending" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

export function TicketStatusControl({
  value,
  onChange,
  disabled,
}: TicketStatusControlProps) {
  const [busy, setBusy] = useState(false);

  const handleChange = async (next: string) => {
    setBusy(true);
    try {
      await onChange(next as TicketStatus);
    } finally {
      setBusy(false);
    }
  };

  return (
    <FormField
      name="status"
      label="Status"
      type="select"
      value={value}
      onChange={handleChange}
      options={STATUS_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
      disabled={disabled || busy}
    />
  );
}
