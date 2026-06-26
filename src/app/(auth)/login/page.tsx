import { LoginCard } from "@/components/auth/LoginCard";
import { db } from "@/lib/db";
import { employees, userRoleAssignments } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";

export default async function LoginPage() {
  const devMode = process.env.AUTH_DEV_MODE === "true";

  let devUsers: { id: string; label: string }[] = [];

  if (devMode) {
    const rows = await db
      .select({
        id: employees.id,
        displayName: employees.displayName,
        maxRoleId: sql<number>`MAX(${userRoleAssignments.roleId})`,
      })
      .from(employees)
      .leftJoin(userRoleAssignments, eq(userRoleAssignments.employeeId, employees.id))
      .where(eq(employees.status, "Active"))
      .groupBy(employees.id, employees.displayName)
      .limit(50);

    devUsers = rows.map((r) => ({
      id: String(r.id),
      label: `${r.displayName} (Role ${r.maxRoleId ?? 1})`,
    }));
  }

  return <LoginCard devBypassEnabled={devMode} devUsers={devUsers} />;
}
