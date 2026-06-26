import { z } from "zod";
import { db } from "@/lib/db";
import { employees, departments, jobTitles } from "@/lib/db/schema";
import type { ImportResult, RowResult } from "../types";

export const TEMPLATE_HEADERS = [
  "first_name*",
  "last_name*",
  "display_name",
  "email",
  "employee_number",
  "department_code",
  "job_title",
  "hire_date (YYYY-MM-DD)",
  "status",
];

export const TEMPLATE_EXAMPLE_ROW = [
  "Jane",
  "Smith",
  "Jane Smith",
  "jane.smith@example.com",
  "EMP001",
  "IT",
  "IT Administrator",
  "2024-01-15",
  "Active",
];

const RowSchema = z.object({
  first_name: z.string().min(1, "first_name is required"),
  last_name: z.string().min(1, "last_name is required"),
  display_name: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  employee_number: z.string().optional(),
  department_code: z.string().optional(),
  job_title: z.string().optional(),
  hire_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "hire_date must be YYYY-MM-DD")
    .optional()
    .or(z.literal("")),
  status: z
    .enum(["Active", "Inactive", "On Leave", "Terminated"])
    .optional()
    .default("Active"),
});

export async function importRows(
  rows: string[][],
  headers: string[]
): Promise<ImportResult> {
  // Normalize headers: strip asterisks and trim
  const normalizedHeaders = headers.map((h) =>
    h.replace(/\s*\(.*\)/, "").replace(/\*$/, "").trim()
  );

  // Pre-load lookup tables
  const [allDepts, allTitles] = await Promise.all([
    db
      .select({ id: departments.id, code: departments.code })
      .from(departments),
    db
      .select({ id: jobTitles.id, title: jobTitles.title })
      .from(jobTitles),
  ]);

  const deptByCode = new Map(
    allDepts.map((d) => [d.code.toLowerCase(), d.id])
  );
  const titleByName = new Map(
    allTitles.map((t) => [t.title.toLowerCase(), t.id])
  );

  const results: RowResult[] = [];
  const validRows: {
    rowIndex: number;
    data: {
      firstName: string;
      lastName: string;
      displayName: string;
      email: string | null;
      employeeNumber: string | null;
      departmentId: number | null;
      jobTitleId: number | null;
      hireDate: string | null;
      status: "Active" | "Inactive" | "On Leave" | "Terminated";
    };
  }[] = [];

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 1;
    const row = rows[i];

    // Map row to object using headers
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
    const rowErrors: string[] = [];

    // Resolve department
    let departmentId: number | null = null;
    if (d.department_code) {
      const deptId = deptByCode.get(d.department_code.toLowerCase());
      if (deptId === undefined) {
        rowErrors.push(
          `department_code "${d.department_code}" not found — skipping row`
        );
      } else {
        departmentId = deptId;
      }
    }

    // Resolve job title
    let jobTitleId: number | null = null;
    if (d.job_title) {
      const titleId = titleByName.get(d.job_title.toLowerCase());
      if (titleId === undefined) {
        rowErrors.push(
          `job_title "${d.job_title}" not found — skipping row`
        );
      } else {
        jobTitleId = titleId;
      }
    }

    if (rowErrors.length > 0) {
      results.push({ row: rowNum, status: "error", errors: rowErrors });
      continue;
    }

    const displayName =
      d.display_name && d.display_name.trim()
        ? d.display_name.trim()
        : `${d.first_name} ${d.last_name}`;

    validRows.push({
      rowIndex: rowNum,
      data: {
        firstName: d.first_name,
        lastName: d.last_name,
        displayName,
        email: d.email || null,
        employeeNumber: d.employee_number || null,
        departmentId,
        jobTitleId,
        hireDate: d.hire_date || null,
        status: d.status,
      },
    });

    results.push({ row: rowNum, status: "ok", data: obj });
  }

  // Batch insert valid rows
  let imported = 0;
  if (validRows.length > 0) {
    const insertData = validRows.map((r) => ({
      firstName: r.data.firstName,
      lastName: r.data.lastName,
      displayName: r.data.displayName,
      email: r.data.email,
      employeeNumber: r.data.employeeNumber,
      departmentId: r.data.departmentId,
      jobTitleId: r.data.jobTitleId,
      hireDate: r.data.hireDate ? new Date(r.data.hireDate) : null,
      status: r.data.status,
    }));

    await db.insert(employees).ignore().values(insertData);
    imported = validRows.length;
  }

  const errorCount = results.filter((r) => r.status === "error").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return {
    entity: "employees",
    total: rows.length,
    imported,
    skipped,
    errors: errorCount,
    rows: results,
  };
}
