"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { isItStaff, ticketScope } from "@/lib/auth/scope";
import { db } from "@/lib/db";
import { tickets, ticketComments, ticketAssignments, employees } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { generateTicketNumber, computeStatusTransition } from "@/lib/tickets";
import { notify, widgetNotify } from "@/lib/notifications";
import { auditLog } from "@/lib/audit";
import { sendTicketCreatedEmail, sendTicketCommentEmail } from "@/lib/email";
import { createTicketSchema, addCommentSchema, changeStatusSchema, assignTicketSchema } from "@/lib/validators/tickets";
import { STATUS_DELAYED } from "@/lib/constants";

export async function createTicket(formData: FormData): Promise<void> {
  const user = await getSessionUser();

  const parsed = createTicketSchema.safeParse({
    subject: formData.get("subject"),
    description: formData.get("description"),
    categoryId: formData.get("categoryId"),
    priorityId: formData.get("priorityId"),
    departmentId: formData.get("departmentId") || undefined,
  });

  if (!parsed.success) return;

  const ticketNumber = await generateTicketNumber();

  const [result] = await db.insert(tickets).values({
    ticketNumber,
    subject: parsed.data.subject,
    description: parsed.data.description,
    submitterId: user.id,
    departmentId: parsed.data.departmentId ?? user.departmentId ?? undefined,
    categoryId: parsed.data.categoryId,
    priorityId: parsed.data.priorityId,
    statusId: 1, // New
  });

  const ticketId = (result as { insertId: number }).insertId;

  await auditLog({
    performedById: user.id,
    tableName: "tickets",
    recordId: ticketId,
    action: "CREATE",
    newValues: { ticketNumber, subject: parsed.data.subject },
  });

  await widgetNotify({
    ticketId,
    message: `New ticket submitted: ${ticketNumber} — ${parsed.data.subject}`,
  });

  // Notify all active IT assignable staff
  const assignable = await db
    .select({ empId: ticketAssignments.employeeId, email: employees.email })
    .from(ticketAssignments)
    .leftJoin(employees, eq(employees.id, ticketAssignments.employeeId))
    .where(eq(ticketAssignments.isActive, 1));

  await Promise.all(
    assignable.map(async (a) => {
      await notify({ employeeId: a.empId, ticketId, message: `New ticket: ${ticketNumber}` });
      if (a.email) {
        await sendTicketCreatedEmail({
          to: a.email,
          ticketNumber,
          subject: parsed.data.subject,
          submitter: user.displayName,
        });
      }
    })
  );

  redirect(`/tickets/${ticketId}`);
}

export async function addComment(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await getSessionUser();

  const parsed = addCommentSchema.safeParse({
    ticketId: formData.get("ticketId"),
    body: formData.get("body"),
    isInternal: formData.get("isInternal") === "true",
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  // Only IT staff may post internal comments.
  const isInternal = parsed.data.isInternal && isItStaff(user);

  // Scope: the user must be permitted to see this ticket before commenting.
  const scope = ticketScope(user);
  const idCondition = eq(tickets.id, parsed.data.ticketId);

  const [ticket] = await db
    .select({ submitterId: tickets.submitterId, firstResponseAt: tickets.firstResponseAt })
    .from(tickets)
    .where(scope ? and(idCondition, scope) : idCondition)
    .limit(1);

  if (!ticket) return { ok: false, error: "Ticket not found" };

  await db.insert(ticketComments).values({
    ticketId: parsed.data.ticketId,
    authorId: user.id,
    body: parsed.data.body,
    isInternal: isInternal ? 1 : 0,
  });

  // Stamp firstResponseAt if this is the first IT staff comment and the submitter is different
  if (
    !ticket.firstResponseAt &&
    isItStaff(user) &&
    ticket.submitterId !== user.id
  ) {
    await db
      .update(tickets)
      .set({ firstResponseAt: new Date() })
      .where(eq(tickets.id, parsed.data.ticketId));
  }

  // Notify the other party
  const notifyId =
    user.id === ticket.submitterId
      ? null // submitter commenting — notify assignee (handled via assignedToId lookup if needed)
      : ticket.submitterId;

  if (notifyId) {
    await notify({
      employeeId: notifyId,
      ticketId: parsed.data.ticketId,
      message: `${user.displayName} commented on your ticket`,
    });
  }

  revalidatePath(`/tickets/${parsed.data.ticketId}`);
  return { ok: true };
}

export async function changeStatus(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await getSessionUser();
  if (!isItStaff(user)) return { ok: false, error: "Forbidden" };

  const parsed = changeStatusSchema.safeParse({
    ticketId: formData.get("ticketId"),
    statusId: formData.get("statusId"),
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  const [current] = await db
    .select({
      statusId: tickets.statusId,
      delayedAt: tickets.delayedAt,
      slaPauseMinutes: tickets.slaPauseMinutes,
    })
    .from(tickets)
    .where(eq(tickets.id, parsed.data.ticketId))
    .limit(1);

  if (!current) return { ok: false, error: "Ticket not found" };

  const transition = computeStatusTransition(
    current.statusId ?? 1,
    parsed.data.statusId,
    current.delayedAt as Date | null,
    current.slaPauseMinutes ?? 0
  );

  await db.update(tickets).set({
    statusId: parsed.data.statusId,
    resolvedAt: transition.resolvedAt ?? undefined,
    closedAt: transition.closedAt ?? undefined,
    delayedAt: transition.delayedAt ?? undefined,
    slaPauseMinutes: (current.slaPauseMinutes ?? 0) + transition.slaPauseMinutesIncrement,
    updatedAt: new Date(),
  }).where(eq(tickets.id, parsed.data.ticketId));

  revalidatePath(`/tickets/${parsed.data.ticketId}`);
  return { ok: true };
}

export async function assignTicket(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const user = await getSessionUser();
  if (!isItStaff(user)) return { ok: false, error: "Forbidden" };

  const parsed = assignTicketSchema.safeParse({
    ticketId: formData.get("ticketId"),
    assignedToId: formData.get("assignedToId"),
  });

  if (!parsed.success) return { ok: false, error: "Invalid input" };

  await db.update(tickets).set({
    assignedToId: parsed.data.assignedToId,
    statusId: 2, // Assigned
    updatedAt: new Date(),
  }).where(eq(tickets.id, parsed.data.ticketId));

  revalidatePath(`/tickets/${parsed.data.ticketId}`);
  return { ok: true };
}
