"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import type { AssetStatus } from "@/lib/types";

export interface AssetFormProps {
  types: { value: string; label: string }[];
  statuses: { value: AssetStatus; label: string }[];
  defaultValues?: Partial<{
    tag: string;
    name: string;
    typeId: string;
    status: AssetStatus;
    remote: boolean;
    notes: string;
  }>;
  action: (formData: FormData) => Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" loading={pending} disabled={pending}>Save Asset</Button>;
}

export function AssetForm({ types, statuses, defaultValues, action }: AssetFormProps) {
  return (
    <Card padded={false}>
      <CardHeader title={defaultValues?.tag ? "Edit Asset" : "New Asset"} />
      <CardBody>
        <form action={action} className="flex flex-col gap-[var(--space-4)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <FormField name="assetTag" label="Asset Tag" type="text" defaultValue={defaultValues?.tag} required />
            <FormField name="equipmentCatalogId" label="Equipment Type" type="select" options={types} required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <FormField name="status" label="Status" type="select" defaultValue={defaultValues?.status ?? "Available"}
              options={statuses.map((s) => ({ value: s.value, label: s.label }))} />
            <FormField name="isRemote" label="Remote deployment" type="checkbox" checked={defaultValues?.remote ?? false} />
          </div>
          <FormField name="notes" label="Notes" type="textarea" defaultValue={defaultValues?.notes} rows={3} />
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
