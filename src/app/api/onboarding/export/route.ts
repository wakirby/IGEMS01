import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { employeeOnboarding, employees, onboardingChecklists } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { toCsv, csvResponse } from "@/lib/csv";
import { formatDateTime } from "@/lib/format";

import { ROLE_SUPERVISOR } from "@/lib/constants";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.maxRoleId < ROLE_SUPERVISOR)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const rows = await db
    .select({
      empName: employees.displayName,
      checklistName: onboardingChecklists.name,
      status: employeeOnboarding.status,
      startedAt: employeeOnboarding.startedAt,
    })
    .from(employeeOnboarding)
    .leftJoin(employees, eq(employees.id, employeeOnboarding.employeeId))
    .leftJoin(onboardingChecklists, eq(onboardingChecklists.id, employeeOnboarding.checklistId))
    .limit(2000);

  const headers = ["Employee", "Checklist", "Status", "Started At"];
  const data = rows.map((r) => [r.empName ?? "", r.checklistName ?? "", r.status ?? "", r.startedAt ? formatDateTime(r.startedAt as Date) : ""]);
  return csvResponse("onboarding-export.csv", toCsv(headers, data));
}
