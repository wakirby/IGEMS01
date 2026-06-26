import { requireRole } from "@/lib/auth/session";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { db } from "@/lib/db";
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";

const EXPECTED_TABLES = [
  "employees", "departments", "job_titles", "locations",
  "tickets", "ticket_comments", "ticket_priorities", "ticket_statuses", "ticket_categories",
  "kb_articles", "kb_categories",
  "assets", "equipment_catalog", "software_catalog",
  "onboarding_checklists", "onboarding_tasks", "onboarding_records", "onboarding_record_tasks",
  "offboarding_records", "offboarding_record_tasks",
  "governance_profiles", "governance_profile_items",
  "sla_policies", "sla_pause_events",
  "user_roles", "audit_logs", "notifications", "company_settings",
];

export async function GET() {
  await requireRole(ROLE_IT_ADMIN);

  const dbName = process.env.DB_NAME ?? "igems01";

  try {
    const raw = await db.execute(sql`
      SELECT TABLE_NAME AS name, COALESCE(TABLE_ROWS, 0) AS rowCount
      FROM information_schema.TABLES
      WHERE TABLE_SCHEMA = ${dbName}
      ORDER BY TABLE_NAME
    `);
    const rows = raw as unknown as { name: string; rowCount: number }[];

    const existing = rows.map((r) => r.name);
    const missingTables = EXPECTED_TABLES.filter((t) => !existing.includes(t));

    return NextResponse.json({
      connected: true,
      dbName,
      tables: rows,
      expectedTables: EXPECTED_TABLES,
      missingTables,
    });
  } catch (err) {
    return NextResponse.json(
      { connected: false, dbName, error: String(err) },
      { status: 200 } // return 200 so client can read the body
    );
  }
}
