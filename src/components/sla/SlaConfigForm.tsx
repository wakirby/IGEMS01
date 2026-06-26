"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export interface SlaTarget {
  priorityId: number;
  priority: string;
  responseHours: number;
  resolutionHours: number;
}

export interface SlaConfigFormProps {
  targets: SlaTarget[];
  action: (formData: FormData) => Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" loading={pending} disabled={pending}>Save SLA Targets</Button>;
}

export function SlaConfigForm({ targets, action }: SlaConfigFormProps) {
  return (
    <form action={action} className="flex flex-col gap-[var(--space-6)]">
      {targets.map((t) => (
        <div key={t.priorityId} className="border border-[var(--color-border)] rounded-[var(--radius-md)] p-[var(--space-4)]">
          <h3 className="text-[var(--text-sm)] font-[var(--font-weight-semibold)] text-[var(--color-text)] mb-[var(--space-3)]">
            {t.priority}
          </h3>
          <input type="hidden" name={`priorityId_${t.priorityId}`} value={t.priorityId} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <FormField
              name={`responseHours_${t.priorityId}`}
              label="Response Target (hours)"
              type="number"
              defaultValue={t.responseHours}
              min={0.25}
              step={0.25}
              required
            />
            <FormField
              name={`resolutionHours_${t.priorityId}`}
              label="Resolution Target (hours)"
              type="number"
              defaultValue={t.resolutionHours}
              min={0.5}
              step={0.5}
              required
            />
          </div>
        </div>
      ))}
      <div className="flex justify-end"><SubmitButton /></div>
    </form>
  );
}
