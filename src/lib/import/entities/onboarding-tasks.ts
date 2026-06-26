import { z } from "zod";
import { db } from "@/lib/db";
import { onboardingChecklists, onboardingTasks } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import type { ImportResult, RowResult } from "../types";

export const TEMPLATE_HEADERS = [
  "checklist_name*",
  "task_title*",
  "description",
  "sort_order",
  "is_required (1/0)",
];

export const TEMPLATE_EXAMPLE_ROW = [
  "Standard IT Onboarding",
  "Create AD Account",
  "Set up user account in Active Directory",
  "1",
  "1",
];

const RowSchema = z.object({
  checklist_name: z.string().min(1, "checklist_name is required"),
  task_title: z.string().min(1, "task_title is required"),
  description: z.string().optional(),
  sort_order: z
    .string()
    .optional()
    .transform((v) => (v ? parseInt(v, 10) : 0)),
  is_required: z
    .string()
    .optional()
    .transform((v) => (v === "0" ? 0 : 1)),
});

export async function importRows(
  rows: string[][],
  headers: string[]
): Promise<ImportResult> {
  const normalizedHeaders = headers.map((h) =>
    h.replace(/\s*\(.*\)/, "").replace(/\*$/, "").trim()
  );

  // Cache for checklists created or found during this import
  const checklistCache = new Map<string, number>();

  // Pre-load existing checklists
  const existingChecklists = await db
    .select({ id: onboardingChecklists.id, name: onboardingChecklists.name })
    .from(onboardingChecklists);

  for (const c of existingChecklists) {
    checklistCache.set(c.name.toLowerCase(), c.id);
  }

  const results: RowResult[] = [];
  const validRows: {
    rowIndex: number;
    checklistId: number;
    title: string;
    description: string | null;
    sortOrder: number;
    isRequired: number;
  }[] = [];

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

    const d = parsed.data;

    // Look up or create checklist
    const checklistKey = d.checklist_name.toLowerCase();
    let checklistId = checklistCache.get(checklistKey);

    if (checklistId === undefined) {
      // Create the checklist
      const inserted = await db
        .insert(onboardingChecklists)
        .values({ name: d.checklist_name, isActive: 1 });
      checklistId = Number((inserted as unknown as { insertId: number }).insertId);
      checklistCache.set(checklistKey, checklistId);
    }

    validRows.push({
      rowIndex: rowNum,
      checklistId,
      title: d.task_title,
      description: d.description || null,
      sortOrder: d.sort_order,
      isRequired: d.is_required,
    });
    results.push({ row: rowNum, status: "ok", data: obj });
  }

  let imported = 0;
  if (validRows.length > 0) {
    await db.insert(onboardingTasks).values(
      validRows.map((r) => ({
        checklistId: r.checklistId,
        title: r.title,
        description: r.description,
        sortOrder: r.sortOrder,
        isRequired: r.isRequired,
        isActive: 1,
      }))
    );
    imported = validRows.length;
  }

  const errorCount = results.filter((r) => r.status === "error").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return {
    entity: "onboarding-tasks",
    total: rows.length,
    imported,
    skipped,
    errors: errorCount,
    rows: results,
  };
}
