import { z } from "zod";
import { db } from "@/lib/db";
import { softwareCatalog } from "@/lib/db/schema";
import type { ImportResult, RowResult } from "../types";

export const TEMPLATE_HEADERS = ["name*", "vendor", "license_type", "version"];

export const TEMPLATE_EXAMPLE_ROW = [
  "Microsoft Office 365",
  "Microsoft",
  "Per User",
  "365",
];

const LICENSE_TYPES = [
  "Per User",
  "Shared",
  "Site License",
  "Open Source",
  "Free",
] as const;

const RowSchema = z.object({
  name: z.string().min(1, "name is required"),
  vendor: z.string().optional(),
  license_type: z.enum(LICENSE_TYPES).optional().default("Per User"),
  version: z.string().optional(),
});

export async function importRows(
  rows: string[][],
  headers: string[]
): Promise<ImportResult> {
  const normalizedHeaders = headers.map((h) => h.replace(/\*$/, "").trim());

  const results: RowResult[] = [];
  const validRows: {
    rowIndex: number;
    name: string;
    vendor: string | null;
    licenseType: (typeof LICENSE_TYPES)[number];
    version: string | null;
  }[] = [];

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 1;
    const row = rows[i];

    const obj: Record<string, string> = {};
    normalizedHeaders.forEach((h, idx) => {
      obj[h] = (row[idx] ?? "").trim();
    });

    if (!obj["license_type"]) obj["license_type"] = "Per User";

    const parsed = RowSchema.safeParse(obj);
    if (!parsed.success) {
      results.push({
        row: rowNum,
        status: "error",
        errors: parsed.error.errors.map((e) => e.message),
      });
      continue;
    }

    validRows.push({
      rowIndex: rowNum,
      name: parsed.data.name,
      vendor: parsed.data.vendor || null,
      licenseType: parsed.data.license_type,
      version: parsed.data.version || null,
    });
    results.push({ row: rowNum, status: "ok", data: obj });
  }

  let imported = 0;
  if (validRows.length > 0) {
    await db.insert(softwareCatalog).ignore().values(
      validRows.map((r) => ({
        name: r.name,
        vendor: r.vendor,
        licenseType: r.licenseType,
        version: r.version,
      }))
    );
    imported = validRows.length;
  }

  const errorCount = results.filter((r) => r.status === "error").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return {
    entity: "software-catalog",
    total: rows.length,
    imported,
    skipped,
    errors: errorCount,
    rows: results,
  };
}
