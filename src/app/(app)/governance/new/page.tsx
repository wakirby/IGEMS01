import { requireRole } from "@/lib/auth/session";
import { createGovernanceProfile } from "../actions";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export default async function NewGovernancePage() {
  await requireRole(ROLE_IT_ADMIN);

  return (
    <div className="max-w-lg">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">
        New Governance Profile
      </h1>
      <Card>
        <CardBody>
          <form action={createGovernanceProfile} className="flex flex-col gap-[var(--space-4)]">
            <FormField label="Profile Name" name="name" type="text" required />
            <FormField
              label="Status"
              name="status"
              type="select"
              defaultValue="draft"
              options={[
                { value: "draft", label: "Draft" },
                { value: "active", label: "Active" },
                { value: "archive", label: "Archived" },
              ]}
            />
            <FormField label="Description" name="description" type="textarea" />
            <div className="flex justify-end">
              <Button type="submit">Create Profile</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
