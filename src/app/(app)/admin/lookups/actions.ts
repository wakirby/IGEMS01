"use server";

import { revalidatePath } from "next/cache";
import { escape } from "mysql2";
import { sql } from "drizzle-orm";
import { requireRole } from "@/lib/auth/session";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { auditLog } from "@/lib/audit";
import { db } from "@/lib/db";
import { getLookupConfig, type LookupColumn } from "./lookup-registry";

function quoteIdentifier(identifier: string) {
  return `\`${identifier}\``;
}

function normalizeValue(column: LookupColumn, value: FormDataEntryValue | null) {
  const raw = String(value ?? "").trim();

  if (column.required && !raw) {
    throw new Error(`${column.label} is required.`);
  }

  if (column.type === "boolean") {
    if (!raw && column.key === "is_active") return 1;
    return raw === "1" ? 1 : 0;
  }

  if (column.type === "number") {
    return raw ? Number(raw) : null;
  }

  return raw || null;
}

async function getExistingRow(tableName: string, id: number) {
  const rows = await db.execute(
    sql.raw(`SELECT * FROM ${quoteIdentifier(tableName)} WHERE id = ${escape(id)} LIMIT 1`)
  );
  return (rows as unknown as Record<string, unknown>[])[0] ?? null;
}

export async function createLookupRow(tableKey: string, formData: FormData) {
  const user = await requireRole(ROLE_IT_ADMIN);
  const config = getLookupConfig(tableKey);
  const values = config.columns.map((column) => normalizeValue(column, formData.get(column.key)));

  const columnList = config.columns.map((column) => quoteIdentifier(column.key)).join(", ");
  const valueList = values.map((value) => escape(value)).join(", ");

  const result = await db.execute(
    sql.raw(`INSERT INTO ${quoteIdentifier(config.tableName)} (${columnList}) VALUES (${valueList})`)
  );
  const insertId = Number((result as unknown as { insertId?: number }).insertId ?? 0);

  await auditLog({
    performedById: user.id,
    tableName: config.tableName,
    recordId: insertId,
    action: "CREATE",
    newValues: Object.fromEntries(config.columns.map((column, index) => [column.key, values[index]])),
  });

  revalidatePath("/admin/lookups");
}

export async function updateLookupRow(tableKey: string, id: string, formData: FormData) {
  const user = await requireRole(ROLE_IT_ADMIN);
  const config = getLookupConfig(tableKey);
  const rowId = Number(id);
  if (!rowId) throw new Error("Invalid lookup row id.");

  const oldValues = await getExistingRow(config.tableName, rowId);
  const values = config.columns.map((column) => normalizeValue(column, formData.get(column.key)));
  const assignments = config.columns
    .map((column, index) => `${quoteIdentifier(column.key)} = ${escape(values[index])}`)
    .join(", ");

  await db.execute(
    sql.raw(`UPDATE ${quoteIdentifier(config.tableName)} SET ${assignments} WHERE id = ${escape(rowId)}`)
  );

  await auditLog({
    performedById: user.id,
    tableName: config.tableName,
    recordId: rowId,
    action: "UPDATE",
    oldValues,
    newValues: Object.fromEntries(config.columns.map((column, index) => [column.key, values[index]])),
  });

  revalidatePath("/admin/lookups");
}

export async function deleteLookupRow(tableKey: string, id: string) {
  const user = await requireRole(ROLE_IT_ADMIN);
  const config = getLookupConfig(tableKey);
  const rowId = Number(id);
  if (!rowId) throw new Error("Invalid lookup row id.");

  const oldValues = await getExistingRow(config.tableName, rowId);

  await db.execute(
    sql.raw(`UPDATE ${quoteIdentifier(config.tableName)} SET is_active = 0 WHERE id = ${escape(rowId)}`)
  );

  await auditLog({
    performedById: user.id,
    tableName: config.tableName,
    recordId: rowId,
    action: "DELETE",
    oldValues,
    newValues: { is_active: 0 },
  });

  revalidatePath("/admin/lookups");
}
