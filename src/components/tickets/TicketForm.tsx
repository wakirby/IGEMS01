"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import type { Priority } from "@/lib/types";

export interface TicketFormProps {
  categories: { value: string; label: string }[];
  priorities: { value: Priority; label: string }[];
  defaultValues?: Partial<{
    subject: string;
    description: string;
    categoryId: string;
    priority: Priority;
  }>;
  action: (formData: FormData) => Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" loading={pending} disabled={pending}>
      Submit Ticket
    </Button>
  );
}

export function TicketForm({
  categories,
  priorities,
  defaultValues,
  action,
}: TicketFormProps) {
  return (
    <Card padded={false}>
      <CardHeader title="New Ticket" />
      <CardBody>
        <form action={action} className="flex flex-col gap-[var(--space-4)]">
          <FormField
            name="subject"
            label="Subject"
            type="text"
            defaultValue={defaultValues?.subject}
            placeholder="Brief description of the issue"
            required
          />
          <FormField
            name="description"
            label="Description"
            type="textarea"
            defaultValue={defaultValues?.description}
            placeholder="Provide as much detail as possible…"
            rows={6}
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <FormField
              name="categoryId"
              label="Category"
              type="select"
              defaultValue={defaultValues?.categoryId}
              options={categories}
            />
            <FormField
              name="priorityId"
              label="Priority"
              type="select"
              defaultValue={defaultValues?.priority}
              options={priorities.map((p) => ({
                value: p.value,
                label: p.label,
              }))}
            />
          </div>
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
