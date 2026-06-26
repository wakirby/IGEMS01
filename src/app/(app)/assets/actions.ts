"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { assets, assetAssignments } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { ROLE_IT_STAFF } from "@/lib/constants";
import { createAssetSchema, assignAssetSchema, returnAssetSchema, changeAssetStatusSchema } from "@/lib/validators/assets";
import { auditLog } from "@/lib/audit";

export async function createAsset(formData: FormData): Promise<void> {
  const user = await requireRole(ROLE_IT_STAFF);

  const parsed = createAssetSchema.safeParse({
    assetTag: formData.get("assetTag"),
    equipmentCatalogId: formData.get("equipmentCatalogId"),
    make: formData.get("make") || undefined,
    model: formData.get("model") || undefined,
    serialNumber: formData.get("serialNumber") || undefined,
    locationId: formData.get("locationId") || undefined,
    isRemote: formData.get("isRemote") === "true",
    purchaseDate: formData.get("purchaseDate") || undefined,
    warrantyExpires: formData.get("warrantyExpires") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) return;

  const [result] = await db.insert(assets).values({
    assetTag: parsed.data.assetTag,
    equipmentCatalogId: parsed.data.equipmentCatalogId,
    make: parsed.data.make,
    model: parsed.data.model,
    serialNumber: parsed.data.serialNumber,
    locationId: parsed.data.locationId,
    isRemote: parsed.data.isRemote ? 1 : 0,
    purchaseDate: parsed.data.purchaseDate ? new Date(parsed.data.purchaseDate) : undefined,
    warrantyExpires: parsed.data.warrantyExpires ? new Date(parsed.data.warrantyExpires) : undefined,
    notes: parsed.data.notes,
    status: "Available",
  });

  const assetId = (result as { insertId: number }).insertId;
  await auditLog({ performedById: user.id, tableName: "assets", recordId: assetId, action: "CREATE" });
  redirect(`/assets/${assetId}`);
}

export async function assignAsset(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await requireRole(ROLE_IT_STAFF);

  const parsed = assignAssetSchema.safeParse({
    assetId: formData.get("assetId"),
    employeeId: formData.get("employeeId"),
    isRemoteDeployment: formData.get("isRemoteDeployment") === "true",
    remoteLocationNotes: formData.get("remoteLocationNotes") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  await db.insert(assetAssignments).values({
    assetId: parsed.data.assetId,
    employeeId: parsed.data.employeeId,
    assignedBy: user.id,
    assignedDate: new Date(),
    isRemoteDeployment: parsed.data.isRemoteDeployment ? 1 : 0,
    remoteLocationNotes: parsed.data.remoteLocationNotes,
    notes: parsed.data.notes,
  });

  await db.update(assets).set({ status: "Assigned" }).where(eq(assets.id, parsed.data.assetId));

  revalidatePath(`/assets/${parsed.data.assetId}`);
  return { ok: true };
}

export async function returnAsset(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await requireRole(ROLE_IT_STAFF);

  const parsed = returnAssetSchema.safeParse({
    assignmentId: formData.get("assignmentId"),
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  const [assignment] = await db
    .select({ assetId: assetAssignments.assetId })
    .from(assetAssignments)
    .where(eq(assetAssignments.id, parsed.data.assignmentId))
    .limit(1);

  if (!assignment) return { ok: false, error: "Assignment not found" };

  await db.update(assetAssignments).set({
    returnedDate: new Date(),
  }).where(eq(assetAssignments.id, parsed.data.assignmentId));

  await db.update(assets).set({ status: "Available" }).where(eq(assets.id, assignment.assetId));

  revalidatePath(`/assets/${assignment.assetId}`);
  return { ok: true };
}

export async function changeAssetStatus(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await requireRole(ROLE_IT_STAFF);

  const parsed = changeAssetStatusSchema.safeParse({
    assetId: formData.get("assetId"),
    status: formData.get("status"),
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  await db.update(assets).set({ status: parsed.data.status }).where(eq(assets.id, parsed.data.assetId));

  revalidatePath(`/assets/${parsed.data.assetId}`);
  return { ok: true };
}
