"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";

export interface StartOffboardingFormProps {
  employees: { value: string; label: string }[];
  checklists: { value: string; label: string }[];
  action: (formData: FormData) => Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" loading={pending} disabled={pending}>Start Offboarding</Button>;
}

export function StartOffboardingForm({ employees, checklists, action }: StartOffboardingFormProps) {
  return (
    <Card padded={false}>
      <CardHeader title="Start Offboarding" />
      <CardBody>
        <form action={action} className="flex flex-col gap-[var(--space-4)]">
          <FormField name="employeeId" label="Employee" type="fk-select" options={employees} required />
          <FormField name="checklistId" label="Checklist" type="fk-select" options={checklists} required />
          <FormField name="departureDate" label="Departure Date" type="date" />
          <div className="flex justify-end"><SubmitButton /></div>
        </form>
      </CardBody>
    </Card>
  );
}
