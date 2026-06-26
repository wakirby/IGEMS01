import { db } from "./db";
import { auditLogs } from "./db/schema";

type AuditAction = "CREATE" | "UPDATE" | "DELETE";

interface AuditParams {
  performedById: number | null;
  tableName: string;
  recordId: number;
  action: AuditAction;
  oldValues?: Record<string, unknown> | null;
  newValues?: Record<string, unknown> | null;
  ipAddress?: string | null;
}

/**
 * Write a single audit log row.
 * Failures are swallowed — audit logging must never break the main mutation path.
 */
export async function auditLog(params: AuditParams): Promise<void> {
  try {
    await db.insert(auditLogs).values({
      performedById: params.performedById ?? undefined,
      tableName: params.tableName,
      recordId: params.recordId,
      action: params.action,
      oldValues: params.oldValues ?? null,
      newValues: params.newValues ?? null,
      ipAddress: params.ipAddress ?? null,
    });
  } catch (err) {
    // Intentionally silent — audit failures must not interrupt mutations
    console.error("[audit] failed to write audit log", err);
  }
}
