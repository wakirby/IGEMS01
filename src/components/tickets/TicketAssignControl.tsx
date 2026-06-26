"use client";

import React, { useState } from "react";
import { FormField } from "@/components/ui/FormField";

export interface TicketAssignControlProps {
  value?: string;
  ticketId: string;
  technicians: { value: string; label: string }[];
  onChange: (next: string) => Promise<void>;
  disabled?: boolean;
}

export function TicketAssignControl({
  value,
  technicians,
  onChange,
  disabled,
}: TicketAssignControlProps) {
  const [busy, setBusy] = useState(false);

  const handleChange = async (next: string) => {
    if (!next) return;
    setBusy(true);
    try {
      await onChange(next);
    } finally {
      setBusy(false);
    }
  };

  return (
    <FormField
      name="assignee"
      label="Assignee"
      type="fk-select"
      value={value ?? ""}
      onChange={handleChange}
      options={technicians}
      disabled={disabled || busy}
    />
  );
}
