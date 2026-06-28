import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { sql } from "drizzle-orm";
import { getLookupConfig, LOOKUP_CONFIGS } from "@/app/(app)/admin/lookups/lookup-registry";

const KNOWN_TABLES = LOOKUP_CONFIGS.map((config) => config.key);

export async function GET(_req: Request, { params }: { params: Promise<{ table: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { table } = await params;

  if (!(KNOWN_TABLES as readonly string[]).includes(table)) {
    return NextResponse.json({ error: "Unknown lookup table" }, { status: 404 });
  }

  const config = getLookupConfig(table);
  const rows = await db.execute(
    sql.raw(
      `SELECT id, \`${config.displayColumn}\` AS value FROM \`${config.tableName}\` WHERE is_active = 1 ORDER BY \`${config.displayColumn}\` ASC`
    )
  );
  return NextResponse.json(rows);
}
