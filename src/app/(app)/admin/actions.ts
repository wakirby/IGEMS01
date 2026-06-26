"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { employees, userRoleAssignments } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { auditLog } from "@/lib/audit";

export async function createEmployee(formData: FormData): Promise<void> {
  const user = await requireRole(ROLE_IT_ADMIN);

  const firstName = (formData.get("firstName") as string)?.trim();
  const lastName = (formData.get("lastName") as string)?.trim();
  const email = (formData.get("email") as string)?.trim() || undefined;
  const departmentId = formData.get("departmentId") ? Number(formData.get("departmentId")) : undefined;
  const status = (formData.get("status") as string) ?? "Active";

  if (!firstName || !lastName) return;

  const displayName = `${firstName} ${lastName}`;

  const [result] = await db.insert(employees).values({
    firstName,
    lastName,
    displayName,
    email: email ?? "",
    departmentId,
    status: status as "Active" | "Inactive" | "On Leave" | "Terminated",
  });

  const empId = (result as { insertId: number }).insertId;

  // Default role: Employee (1)
  await db.insert(userRoleAssignments).values({
    employeeId: empId,
    roleId: 1,
    assignedAt: new Date(),
  });

  await auditLog({ performedById: user.id, tableName: "employees", recordId: empId, action: "CREATE" });
  redirect(`/admin/employees/${empId}`);
}

export async function setEmployeeRoles(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await requireRole(ROLE_IT_ADMIN);

  const employeeId = Number(formData.get("employeeId"));
  const roleIds = formData.getAll("roleIds").map(Number).filter(Boolean);

  if (!employeeId) return { ok: false, error: "Missing employee ID" };

  await db.delete(userRoleAssignments).where(eq(userRoleAssignments.employeeId, employeeId));

  if (roleIds.length > 0) {
    await db.insert(userRoleAssignments).values(
      roleIds.map((r) => ({ employeeId, roleId: r, assignedAt: new Date() }))
    );
  }

  revalidatePath(`/admin/employees/${employeeId}`);
  return { ok: true };
}

export async function setEmployeeStatus(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await requireRole(ROLE_IT_ADMIN);

  const employeeId = Number(formData.get("employeeId"));
  const status = formData.get("status") as string;

  if (!employeeId || !status) return { ok: false, error: "Invalid input" };

  await db.update(employees).set({
    status: status as "Active" | "Inactive" | "On Leave" | "Terminated",
  }).where(eq(employees.id, employeeId));

  revalidatePath(`/admin/employees/${employeeId}`);
  return { ok: true };
}

export async function upsertLookupValue(_formData: FormData): Promise<{ ok: boolean; error?: string }> {
  // Lookup values for IGEMS are managed via seeded tables (ticketCategories, ticketPriorities, etc.)
  // This action is a placeholder; actual mutation would target the specific table
  return { ok: true };
}
