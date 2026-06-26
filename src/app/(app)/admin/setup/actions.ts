"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser, requireRole } from "@/lib/auth/session";
import { upsertSettings } from "@/lib/settings";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { z } from "zod";

const companyInfoSchema = z.object({
  company_name: z.string().min(1, "Company name is required").max(100),
  company_tagline: z.string().max(200).optional().default(""),
  company_support_email: z.union([z.literal(""), z.string().email("Invalid email")]),
  company_support_phone: z.string().max(50).optional().default(""),
  company_website: z.string().max(255).optional().default(""),
  company_address: z.string().max(500).optional().default(""),
  company_timezone: z.string().max(100).optional().default("UTC"),
});

export async function saveCompanyInfo(
  _prev: { ok: boolean; error?: string } | null,
  formData: FormData
): Promise<{ ok: boolean; error?: string }> {
  const user = await requireRole(ROLE_IT_ADMIN);

  const parsed = companyInfoSchema.safeParse({
    company_name: formData.get("company_name"),
    company_tagline: formData.get("company_tagline") ?? "",
    company_support_email: formData.get("company_support_email") ?? "",
    company_support_phone: formData.get("company_support_phone") ?? "",
    company_website: formData.get("company_website") ?? "",
    company_address: formData.get("company_address") ?? "",
    company_timezone: formData.get("company_timezone") ?? "UTC",
  });

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  await upsertSettings({ ...parsed.data, setup_completed: "1" }, user.id);

  revalidatePath("/admin/setup");
  revalidatePath("/dashboard");
  return { ok: true };
}
