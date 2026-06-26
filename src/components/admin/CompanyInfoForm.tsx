"use client";

import React, { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import type { CompanySettings } from "@/lib/settings";

export interface CompanyInfoFormProps {
  values: CompanySettings;
  action: (
    prev: { ok: boolean; error?: string } | null,
    formData: FormData
  ) => Promise<{ ok: boolean; error?: string }>;
}

const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Phoenix",
  "America/Anchorage",
  "Pacific/Honolulu",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Pacific/Auckland",
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" loading={pending} disabled={pending}>
      Save Company Settings
    </Button>
  );
}

export function CompanyInfoForm({ values, action }: CompanyInfoFormProps) {
  const [state, formAction] = useActionState(action, null);

  return (
    <form action={formAction} className="flex flex-col gap-[var(--space-6)]">
      {state?.error && (
        <Alert variant="error" title="Save failed">{state.error}</Alert>
      )}
      {state?.ok && (
        <Alert variant="success">Settings saved successfully.</Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
        <FormField
          name="company_name"
          label="Company / System Name"
          type="text"
          defaultValue={values.company_name}
          placeholder="IGEMS"
          required
          hint="Shown in the sidebar and browser title"
        />
        <FormField
          name="company_tagline"
          label="Tagline / Subtitle"
          type="text"
          defaultValue={values.company_tagline}
          placeholder="IT Governance & Employee Management"
          hint="Shown on the login page below the company name"
        />
        <FormField
          name="company_support_email"
          label="Support Email"
          type="email"
          defaultValue={values.company_support_email}
          placeholder="it-support@company.com"
          hint="Used as the reply-to address in notification emails"
        />
        <FormField
          name="company_support_phone"
          label="Support Phone"
          type="text"
          defaultValue={values.company_support_phone}
          placeholder="+1 (555) 000-0000"
        />
        <FormField
          name="company_website"
          label="Company Website"
          type="text"
          defaultValue={values.company_website}
          placeholder="https://company.com"
        />
        <FormField
          name="company_timezone"
          label="Default Timezone"
          type="select"
          defaultValue={values.company_timezone}
          options={TIMEZONES.map((tz) => ({ value: tz, label: tz }))}
          hint="Used for SLA deadline display and report date ranges"
        />
      </div>
      <FormField
        name="company_address"
        label="Company Address"
        type="textarea"
        defaultValue={values.company_address}
        placeholder="123 Main St, City, State, ZIP"
        rows={3}
      />
      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
