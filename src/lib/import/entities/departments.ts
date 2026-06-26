import { z } from "zod";
import { db } from "@/lib/db";
import { departments } from "@/lib/db/schema";
import type { ImportResult, RowResult } from "../types";

export const TEMPLATE_HEADERS = ["name*", "code*"];

export const TEMPLATE_EXAMPLE_ROW = ["Information Technology", "IT"];

const RowSchema = z.object({
  name: z.string().min(1, "name is required"),
  code: z.string().min(1, "code is required"),
});

export async function importRows(
  rows: string[][],
  headers: string[]
): Promise<ImportResult> {
  const normalizedHeaders = headers.map((h) => h.replace(/\*$/, "").trim());

  const results: RowResult[] = [];
  const validRows: { rowIndex: number; name: string; code: string }[] = [];

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 1;
    const row = rows[i];

    const obj: Record<string, string> = {};
    normalizedHeaders.forEach((h, idx) => {
      obj[h] = (row[idx] ?? "").trim();
    });

    const parsed = RowSchema.safeParse(obj);
    if (!parsed.success) {
      results.push({
        row: rowNum,
        status: "error",
        errors: parsed.error.errors.map((e) => e.message),
      });
      continue;
    }

    validRows.push({ rowIndex: rowNum, name: parsed.data.name, code: parsed.data.code });
    results.push({ row: rowNum, status: "ok", data: obj });
  }

  let imported = 0;
  if (validRows.length > 0) {
    // Upsert by code — update name on conflict
    for (const r of validRows) {
      await db
        .insert(departments)
        .values({ name: r.name, code: r.code })
        .onDuplicateKeyUpdate({ set: { name: r.name } });
    }
    imported = validRows.length;
  }

  const errorCount = results.filter((r) => r.status === "error").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return {
    entity: "departments",
    total: rows.length,
    imported,
    skipped,
    errors: errorCount,
    rows: results,
  };
}
