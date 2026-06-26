import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { employeeOffboarding, employees, offboardingChecklists } from "@/lib/db/schema";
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
      checklistName: offboardingChecklists.name,
      status: employeeOffboarding.status,
      plannedLastDay: employeeOffboarding.departureDate,
    })
    .from(employeeOffboarding)
    .leftJoin(employees, eq(employees.id, employeeOffboarding.employeeId))
    .leftJoin(offboardingChecklists, eq(offboardingChecklists.id, employeeOffboarding.checklistId))
    .limit(2000);

  const headers = ["Employee", "Checklist", "Status", "Planned Last Day"];
  const data = rows.map((r) => [r.empName ?? "", r.checklistName ?? "", r.status ?? "", r.plannedLastDay ? formatDateTime(r.plannedLastDay as Date) : ""]);
  return csvResponse("offboarding-export.csv", toCsv(headers, data));
}
