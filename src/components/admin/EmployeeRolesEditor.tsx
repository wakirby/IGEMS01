"use client";

import React from "react";
import type { RoleId } from "@/lib/types";

export interface EmployeeRolesEditorProps {
  value: RoleId[];
  onChange: (roles: RoleId[]) => void;
  disabled?: boolean;
}

const ROLES: { id: RoleId; label: string }[] = [
  { id: 1, label: "Employee" },
  { id: 2, label: "Supervisor" },
  { id: 3, label: "Director" },
  { id: 4, label: "IT Staff" },
  { id: 5, label: "IT Admin" },
];

export function EmployeeRolesEditor({ value, onChange, disabled }: EmployeeRolesEditorProps) {
  const toggle = (id: RoleId) => {
    if (value.includes(id)) {
      onChange(value.filter((r) => r !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <fieldset className="flex flex-col gap-[var(--space-2)]" disabled={disabled}>
      <legend className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)] mb-[var(--space-2)]">
        Roles
      </legend>
      {ROLES.map((role) => (
        <label key={role.id} className="flex items-center gap-[var(--space-2)] cursor-pointer">
          <input
            type="checkbox"
            checked={value.includes(role.id)}
            onChange={() => toggle(role.id)}
            disabled={disabled}
            className="h-4 w-4 rounded border-[var(--color-border-strong)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]"
          />
          <span className="text-[var(--text-sm)] text-[var(--color-text)]">{role.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
