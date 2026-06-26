import { z } from "zod";
import { db } from "@/lib/db";
import { jobTitles } from "@/lib/db/schema";
import type { ImportResult, RowResult } from "../types";

export const TEMPLATE_HEADERS = ["title*"];

export const TEMPLATE_EXAMPLE_ROW = ["Senior IT Administrator"];

const RowSchema = z.object({
  title: z.string().min(1, "title is required"),
});

export async function importRows(
  rows: string[][],
  headers: string[]
): Promise<ImportResult> {
  const normalizedHeaders = headers.map((h) => h.replace(/\*$/, "").trim());

  const results: RowResult[] = [];
  const validRows: { rowIndex: number; title: string }[] = [];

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

    validRows.push({ rowIndex: rowNum, title: parsed.data.title });
    results.push({ row: rowNum, status: "ok", data: obj });
  }

  let imported = 0;
  if (validRows.length > 0) {
    await db
      .insert(jobTitles)
      .ignore()
      .values(validRows.map((r) => ({ title: r.title })));
    imported = validRows.length;
  }

  const errorCount = results.filter((r) => r.status === "error").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return {
    entity: "job-titles",
    total: rows.length,
    imported,
    skipped,
    errors: errorCount,
    rows: results,
  };
}
