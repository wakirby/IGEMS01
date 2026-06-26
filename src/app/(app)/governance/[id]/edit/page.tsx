import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { governanceProfiles } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { updateGovernanceProfile } from "../../actions";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { Card, CardBody } from "@/components/ui/Card";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export default async function EditGovernancePage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(ROLE_IT_ADMIN);
  const { id } = await params;

  const [profile] = await db
    .select({ id: governanceProfiles.id, profileName: governanceProfiles.profileName, notes: governanceProfiles.notes, status: governanceProfiles.status })
    .from(governanceProfiles)
    .where(eq(governanceProfiles.id, Number(id)))
    .limit(1);

  if (!profile) notFound();

  async function submitUpdate(formData: FormData) {
    "use server";
    formData.set("id", id);
    await updateGovernanceProfile(formData);
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">
        Edit Profile
      </h1>
      <Card>
        <CardBody>
          <form action={submitUpdate} className="flex flex-col gap-[var(--space-4)]">
            <FormField label="Profile Name" name="name" type="text" defaultValue={profile.profileName} required />
            <FormField
              label="Status"
              name="status"
              type="select"
              defaultValue={profile.status ?? "draft"}
              options={[
                { value: "draft", label: "Draft" },
                { value: "active", label: "Active" },
                { value: "archive", label: "Archived" },
              ]}
            />
            <FormField label="Notes" name="description" type="textarea" defaultValue={profile.notes ?? ""} />
            <div className="flex justify-end">
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
