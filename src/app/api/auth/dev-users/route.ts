import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { employees, userRoleAssignments } from "@/lib/db/schema";
import { eq, max } from "drizzle-orm";

export async function GET() {
  if (process.env.AUTH_DEV_MODE !== "true" || process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const rows = await db
    .select({
      id: employees.id,
      displayName: employees.displayName,
      email: employees.email,
      maxRoleId: max(userRoleAssignments.roleId),
    })
    .from(employees)
    .leftJoin(userRoleAssignments, eq(userRoleAssignments.employeeId, employees.id))
    .groupBy(employees.id)
    .limit(20);

  return NextResponse.json(rows);
}
