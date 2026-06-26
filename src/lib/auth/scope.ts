import { SQL, and, eq, or } from "drizzle-orm";
import { tickets } from "@/lib/db/schema";
import type { SessionUser } from "@/lib/types";
import {
  ROLE_SUPERVISOR,
  ROLE_DIRECTOR,
  ROLE_IT_STAFF,
} from "@/lib/constants";

/**
 * Return a Drizzle WHERE fragment that scopes ticket queries by role:
 *  - Employee (1):      own tickets only
 *  - Supervisor (2):    own + same department
 *  - Director (3):      entire department
 *  - IT Staff (4+):     all tickets
 */
export function ticketScope(user: SessionUser): SQL | undefined {
  if (user.maxRoleId >= ROLE_IT_STAFF) {
    // All tickets — no WHERE restriction needed
    return undefined;
  }

  if (user.maxRoleId >= ROLE_DIRECTOR) {
    // Department-wide
    if (!user.departmentId) return eq(tickets.submitterId, user.id);
    return eq(tickets.departmentId, user.departmentId);
  }

  if (user.maxRoleId >= ROLE_SUPERVISOR) {
    // Own + department
    const conditions: SQL[] = [eq(tickets.submitterId, user.id)];
    if (user.departmentId) {
      conditions.push(eq(tickets.departmentId, user.departmentId));
    }
    return or(...conditions);
  }

  // Employee: own only
  return eq(tickets.submitterId, user.id);
}

/**
 * Convenience helpers for role checks in Server Components / Actions.
 */
export const isEmployee = (u: SessionUser) => u.maxRoleId >= 1;
export const isSupervisor = (u: SessionUser) => u.maxRoleId >= ROLE_SUPERVISOR;
export const isDirector = (u: SessionUser) => u.maxRoleId >= ROLE_DIRECTOR;
export const isItStaff = (u: SessionUser) => u.maxRoleId >= ROLE_IT_STAFF;
export const isItAdmin = (u: SessionUser) => u.maxRoleId >= 5;
