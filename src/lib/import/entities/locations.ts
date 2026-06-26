import { z } from "zod";
import { db } from "@/lib/db";
import { locations } from "@/lib/db/schema";
import type { ImportResult, RowResult } from "../types";

export const TEMPLATE_HEADERS = ["name*", "location_type", "address"];

export const TEMPLATE_EXAMPLE_ROW = [
  "Head Office",
  "Office",
  "123 Main St, City, State 12345",
];

const LOCATION_TYPES = ["Office", "Remote Site", "Warehouse", "Retired Storage"] as const;

const RowSchema = z.object({
  name: z.string().min(1, "name is required"),
  location_type: z.enum(LOCATION_TYPES).optional().default("Office"),
  address: z.string().optional(),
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
    locationType: (typeof LOCATION_TYPES)[number];
    address: string | null;
  }[] = [];

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 1;
    const row = rows[i];

    const obj: Record<string, string> = {};
    normalizedHeaders.forEach((h, idx) => {
      obj[h] = (row[idx] ?? "").trim();
    });

    // Default empty location_type to "Office"
    if (!obj["location_type"]) {
      obj["location_type"] = "Office";
    }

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
      locationType: parsed.data.location_type,
      address: parsed.data.address || null,
    });
    results.push({ row: rowNum, status: "ok", data: obj });
  }

  let imported = 0;
  if (validRows.length > 0) {
    await db.insert(locations).ignore().values(
      validRows.map((r) => ({
        name: r.name,
        locationType: r.locationType,
        address: r.address,
      }))
    );
    imported = validRows.length;
  }

  const errorCount = results.filter((r) => r.status === "error").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return {
    entity: "locations",
    total: rows.length,
    imported,
    skipped,
    errors: errorCount,
    rows: results,
  };
}
