import { requireRole } from "@/lib/auth/session";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { db } from "@/lib/db";
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function POST(req: Request) {
  await requireRole(ROLE_IT_ADMIN);

  const body = await req.json() as { mode: "init-missing" | "reset-fresh" };

  if (body.mode === "reset-fresh") {
    // Drop all IGEMS tables then recreate. This is destructive — caller must confirm.
    const dbName = process.env.DB_NAME ?? "igems01";
    try {
      await db.execute(sql`SET FOREIGN_KEY_CHECKS = 0`);
      const raw = await db.execute(sql`
        SELECT TABLE_NAME AS name
        FROM information_schema.TABLES
        WHERE TABLE_SCHEMA = ${dbName}
      `);
      const tables = raw as unknown as { name: string }[];
      for (const t of tables) {
        await db.execute(sql.raw(`DROP TABLE IF EXISTS \`${t.name}\``));
      }
      await db.execute(sql`SET FOREIGN_KEY_CHECKS = 1`);
    } catch (err) {
      return NextResponse.json({ ok: false, error: `Drop failed: ${String(err)}` }, { status: 500 });
    }
  }

  // Run drizzle-kit push to create all tables defined in schema.ts
  try {
    const { stdout, stderr } = await execAsync("npx drizzle-kit push --force", {
      cwd: process.cwd(),
      timeout: 90_000,
      env: { ...process.env, FORCE_COLOR: "0" },
    });
    return NextResponse.json({ ok: true, output: (stdout + "\n" + stderr).trim() });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
