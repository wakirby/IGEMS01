"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { slaPolicies } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { updateSlaTargetsSchema } from "@/lib/validators/sla";

export async function updateSlaTargets(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  await requireRole(ROLE_IT_ADMIN);

  const policyId = Number(formData.get("policyId"));
  if (!policyId) return { ok: false, error: "Missing policy ID" };

  const parsed = updateSlaTargetsSchema.safeParse({
    responseHours: formData.get("responseHours"),
    resolutionHours: formData.get("resolutionHours"),
  });

  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid" };

  if (parsed.data.resolutionHours <= parsed.data.responseHours + 1) {
    return { ok: false, error: "Resolution target must exceed response target by at least 1 hour" };
  }

  await db.update(slaPolicies).set({
    responseHours: String(parsed.data.responseHours),
    resolutionHours: String(parsed.data.resolutionHours),
  }).where(eq(slaPolicies.id, policyId));

  revalidatePath("/sla");
  revalidatePath("/sla/config");
  return { ok: true };
}
