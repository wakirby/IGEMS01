import { auth } from "@/auth";
import { redirect } from "next/navigation";
import type { SessionUser, RoleId } from "@/lib/types";

/**
 * Get the current session user from a Server Component or Server Action.
 * Redirects to /login if no valid session exists.
 */
export async function getSessionUser(): Promise<SessionUser> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session.user;
}

/**
 * Require a minimum role level.
 * Redirects to dashboard (403-equivalent) if the user's maxRoleId is below minRoleId.
 */
export async function requireRole(minRoleId: RoleId): Promise<SessionUser> {
  const user = await getSessionUser();
  if (user.maxRoleId < minRoleId) {
    redirect("/dashboard?error=forbidden");
  }
  return user;
}
