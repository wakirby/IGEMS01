"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export interface DevUserPickerProps {
  users: { id: string; label: string }[];
  onSelect?: (id: string) => Promise<void>;
}

export function DevUserPicker({ users }: DevUserPickerProps) {
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!selectedId) return;
    setLoading(true);
    await signIn("dev-credentials", {
      employeeId: selectedId,
      callbackUrl: "/dashboard",
    });
  };

  return (
    <div className="flex flex-col gap-[var(--space-3)]">
      <FormField
        name="devEmployee"
        label="Sign in as (Dev)"
        type="fk-select"
        value={selectedId}
        onChange={setSelectedId}
        options={users.map((u) => ({ value: u.id, label: u.label }))}
      />
      <Button
        fullWidth
        variant="secondary"
        loading={loading}
        disabled={!selectedId || loading}
        onClick={handleSignIn}
      >
        Sign in (Dev bypass)
      </Button>
    </div>
  );
}
