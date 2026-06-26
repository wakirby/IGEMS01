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
    name: formData.get("name"),
    assetTypeId: formData.get("assetTypeId"),
    manufacturer: formData.get("manufacturer") || undefined,
    model: formData.get("model") || undefined,
    serialNumber: formData.get("serialNumber") || undefined,
    purchasedAt: formData.get("purchasedAt") || undefined,
    warrantyExpiresAt: formData.get("warrantyExpiresAt") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) return;

  const [result] = await db.insert(assets).values({
    assetTag: parsed.data.assetTag,
    name: parsed.data.name,
    assetTypeId: parsed.data.assetTypeId,
    manufacturer: parsed.data.manufacturer,
    model: parsed.data.model,
    serialNumber: parsed.data.serialNumber,
    purchasedAt: parsed.data.purchasedAt ? new Date(parsed.data.purchasedAt) : undefined,
    warrantyExpiresAt: parsed.data.warrantyExpiresAt ? new Date(parsed.data.warrantyExpiresAt) : undefined,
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
    assignedAt: formData.get("assignedAt") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  await db.insert(assetAssignments).values({
    assetId: parsed.data.assetId,
    employeeId: parsed.data.employeeId,
    assignedDate: parsed.data.assignedAt ? String(parsed.data.assignedAt) : new Date().toISOString().slice(0, 10),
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
    assetId: formData.get("assetId"),
    returnedAt: formData.get("returnedAt") || undefined,
    condition: formData.get("condition") || undefined,
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  await db.update(assetAssignments).set({
    returnedDate: parsed.data.returnedAt ? String(parsed.data.returnedAt) : new Date().toISOString().slice(0, 10),
    notes: parsed.data.condition ?? undefined,
  }).where(eq(assetAssignments.id, parsed.data.assignmentId));

  await db.update(assets).set({ status: "Available" }).where(eq(assets.id, parsed.data.assetId));

  revalidatePath(`/assets/${parsed.data.assetId}`);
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
