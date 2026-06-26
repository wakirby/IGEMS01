"use client";

import React, { useState } from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { DualListSelector } from "@/components/shared/DualListSelector";
import type { ContentStatus, SharedFolderAccess } from "@/lib/types";

export interface Option { id: string; label: string }

export interface GovernanceProfileFormProps {
  defaultValues?: {
    name?: string;
    status?: ContentStatus;
    adGroups?: string[];
    software?: string[];
    equipment?: string[];
    sharedFolders?: SharedFolderAccess[];
    distributionLists?: string[];
  };
  sources: {
    adGroups: Option[];
    software: Option[];
    equipment: Option[];
    sharedFolders: Option[];
    distributionLists: Option[];
  };
  action: (formData: FormData) => Promise<void>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" loading={pending} disabled={pending}>Save Profile</Button>;
}

export function GovernanceProfileForm({ defaultValues, sources, action }: GovernanceProfileFormProps) {
  const [adGroups, setAdGroups] = useState<string[]>(defaultValues?.adGroups ?? []);
  const [software, setSoftware] = useState<string[]>(defaultValues?.software ?? []);
  const [equipment, setEquipment] = useState<string[]>(defaultValues?.equipment ?? []);
  const [distributionLists, setDistributionLists] = useState<string[]>(defaultValues?.distributionLists ?? []);

  const handleAction = async (formData: FormData) => {
    adGroups.forEach((id) => formData.append("adGroupIds", id));
    software.forEach((id) => formData.append("softwareIds", id));
    equipment.forEach((id) => formData.append("equipmentIds", id));
    distributionLists.forEach((id) => formData.append("distributionListIds", id));
    await action(formData);
  };

  const mapToItems = (ids: string[], source: Option[]) =>
    ids.map((id) => source.find((s) => s.id === id) ?? { id, label: id });

  return (
    <Card padded={false}>
      <CardHeader title={defaultValues?.name ? "Edit Profile" : "New Governance Profile"} />
      <CardBody>
        <form action={handleAction} className="flex flex-col gap-[var(--space-6)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <FormField name="profileName" label="Profile Name" type="text" defaultValue={defaultValues?.name} required />
            <FormField name="status" label="Status" type="select" defaultValue={defaultValues?.status ?? "draft"}
              options={[
                { value: "draft", label: "Draft" },
                { value: "active", label: "Active" },
                { value: "archive", label: "Archived" },
              ]}
            />
          </div>

          <div>
            <label className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)] mb-[var(--space-2)] block">
              AD Security Groups
            </label>
            <DualListSelector
              available={sources.adGroups}
              selected={mapToItems(adGroups, sources.adGroups)}
              onChange={setAdGroups}
              availableLabel="Available groups"
              selectedLabel="Assigned groups"
            />
          </div>

          <div>
            <label className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)] mb-[var(--space-2)] block">
              Software
            </label>
            <DualListSelector
              available={sources.software}
              selected={mapToItems(software, sources.software)}
              onChange={setSoftware}
            />
          </div>

          <div>
            <label className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)] mb-[var(--space-2)] block">
              Equipment
            </label>
            <DualListSelector
              available={sources.equipment}
              selected={mapToItems(equipment, sources.equipment)}
              onChange={setEquipment}
            />
          </div>

          <div>
            <label className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)] mb-[var(--space-2)] block">
              Distribution Lists
            </label>
            <DualListSelector
              available={sources.distributionLists}
              selected={mapToItems(distributionLists, sources.distributionLists)}
              onChange={setDistributionLists}
            />
          </div>

          <div className="flex justify-end"><SubmitButton /></div>
        </form>
      </CardBody>
    </Card>
  );
}
