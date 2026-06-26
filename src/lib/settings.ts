import { db } from "@/lib/db";
import { companySettings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export interface CompanySettings {
  company_name: string;
  company_tagline: string;
  company_support_email: string;
  company_support_phone: string;
  company_website: string;
  company_address: string;
  company_timezone: string;
  setup_completed: string; // "1" | "0"
}

export type SettingKey = keyof CompanySettings;

const DEFAULTS: CompanySettings = {
  company_name: "IGEMS",
  company_tagline: "IT Governance & Employee Management",
  company_support_email: "",
  company_support_phone: "",
  company_website: "",
  company_address: "",
  company_timezone: "UTC",
  setup_completed: "0",
};

export async function getAllSettings(): Promise<CompanySettings> {
  const rows = await db
    .select({ key: companySettings.settingKey, value: companySettings.settingValue })
    .from(companySettings);

  const result = { ...DEFAULTS };
  for (const row of rows) {
    const key = row.key as SettingKey;
    if (key in result) {
      result[key] = row.value ?? DEFAULTS[key];
    }
  }
  return result;
}

export async function getSetting(key: SettingKey): Promise<string> {
  const row = await db
    .select({ value: companySettings.settingValue })
    .from(companySettings)
    .where(eq(companySettings.settingKey, key))
    .limit(1);
  return row[0]?.value ?? DEFAULTS[key];
}

export async function upsertSettings(
  entries: Partial<CompanySettings>,
  updatedBy?: number
): Promise<void> {
  for (const [key, value] of Object.entries(entries)) {
    await db
      .insert(companySettings)
      .values({ settingKey: key, settingValue: value ?? null, updatedBy })
      .onDuplicateKeyUpdate({ set: { settingValue: value ?? null, updatedBy } });
  }
}
