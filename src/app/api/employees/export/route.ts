import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { employees, departments } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { toCsv, csvResponse } from "@/lib/csv";

import { ROLE_IT_ADMIN } from "@/lib/constants";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.maxRoleId < ROLE_IT_ADMIN)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const rows = await db
    .select({
      displayName: employees.displayName,
      email: employees.email,
      deptName: departments.name,
      status: employees.status,
    })
    .from(employees)
    .leftJoin(departments, eq(departments.id, employees.departmentId))
    .limit(5000);

  const headers = ["Name", "Email", "Department", "Status"];
  const data = rows.map((r) => [r.displayName, r.email ?? "", r.deptName ?? "", r.status ?? ""]);
  return csvResponse("employees-export.csv", toCsv(headers, data));
}
