"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import type { EmployeeStatus } from "@/lib/types";

export interface EmployeeFormProps {
  departments: { value: string; label: string }[];
  statuses: { value: EmployeeStatus; label: string }[];
  defaultValues?: Partial<{
    firstName: string;
    lastName: string;
    email: string;
    departmentId: string;
    status: EmployeeStatus;
  }>;
  action: (formData: FormData) => Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" loading={pending} disabled={pending}>Save Employee</Button>;
}

export function EmployeeForm({ departments, statuses, defaultValues, action }: EmployeeFormProps) {
  return (
    <Card padded={false}>
      <CardHeader title={defaultValues?.firstName ? "Edit Employee" : "New Employee"} />
      <CardBody>
        <form action={action} className="flex flex-col gap-[var(--space-4)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <FormField name="firstName" label="First Name" type="text" defaultValue={defaultValues?.firstName} required />
            <FormField name="lastName" label="Last Name" type="text" required />
          </div>
          <FormField name="email" label="Email" type="email" defaultValue={defaultValues?.email} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <FormField name="departmentId" label="Department" type="fk-select" defaultValue={defaultValues?.departmentId} options={departments} />
            <FormField name="status" label="Status" type="select" defaultValue={defaultValues?.status ?? "Active"}
              options={statuses.map((s) => ({ value: s.value, label: s.label }))} />
          </div>
          <div className="flex justify-end"><SubmitButton /></div>
        </form>
      </CardBody>
    </Card>
  );
}
