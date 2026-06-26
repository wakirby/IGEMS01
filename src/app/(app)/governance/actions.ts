"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { governanceProfiles } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { auditLog } from "@/lib/audit";

export async function createGovernanceProfile(formData: FormData): Promise<void> {
  const user = await requireRole(ROLE_IT_ADMIN);

  const profileName = (formData.get("name") as string)?.trim();
  const status = (formData.get("status") as string) ?? "draft";
  const notes = (formData.get("description") as string)?.trim() || undefined;

  if (!profileName) return;

  const [result] = await db.insert(governanceProfiles).values({
    profileName,
    status: status as "draft" | "active" | "archive",
    notes,
    createdBy: user.id,
  });

  const profileId = (result as { insertId: number }).insertId;
  await auditLog({ performedById: user.id, tableName: "governance_profiles", recordId: profileId, action: "CREATE" });
  redirect(`/governance/${profileId}`);
}

export async function updateGovernanceProfile(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await requireRole(ROLE_IT_ADMIN);
  const id = Number(formData.get("id"));
  if (!id) return { ok: false, error: "Missing profile ID" };

  const profileName = (formData.get("name") as string)?.trim();
  const status = (formData.get("status") as string) ?? "draft";
  const notes = (formData.get("description") as string)?.trim() || undefined;

  if (!profileName) return { ok: false, error: "Name required" };

  await db.update(governanceProfiles).set({
    profileName,
    status: status as "draft" | "active" | "archive",
    notes,
    updatedAt: new Date(),
  }).where(eq(governanceProfiles.id, id));

  revalidatePath(`/governance/${id}`);
  return { ok: true };
}
