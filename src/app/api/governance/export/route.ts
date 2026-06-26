import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { governanceProfiles } from "@/lib/db/schema";
import { toCsv, csvResponse } from "@/lib/csv";
import { formatDateTime } from "@/lib/format";

import { ROLE_IT_ADMIN } from "@/lib/constants";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.maxRoleId < ROLE_IT_ADMIN)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const rows = await db
    .select({ profileName: governanceProfiles.profileName, status: governanceProfiles.status, updatedAt: governanceProfiles.updatedAt })
    .from(governanceProfiles)
    .limit(1000);

  const headers = ["Name", "Status", "Updated At"];
  const data = rows.map((r) => [r.profileName, r.status, formatDateTime(r.updatedAt as Date)]);
  return csvResponse("governance-export.csv", toCsv(headers, data));
}
