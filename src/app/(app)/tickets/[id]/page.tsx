import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { isItStaff, ticketScope } from "@/lib/auth/scope";
import { db } from "@/lib/db";
import {
  tickets, ticketComments, ticketCategories, ticketPriorities,
  ticketStatuses, employees, ticketAssignments,
} from "@/lib/db/schema";
import { eq, inArray, and } from "drizzle-orm";
import { TicketDetail } from "@/components/tickets/TicketDetail";
import { TicketCommentList } from "@/components/tickets/TicketCommentList";
import { TicketCommentForm } from "@/components/tickets/TicketCommentForm";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { computeSla, worstSlaState } from "@/lib/sla";
import { addComment } from "../actions";
import type { TicketFull, TicketStatus, Priority } from "@/lib/types";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getSessionUser();
  const scope = ticketScope(user);
  const idCondition = eq(tickets.id, Number(id));

  const [t] = await db
    .select({
      id: tickets.id,
      ticketNumber: tickets.ticketNumber,
      subject: tickets.subject,
      description: tickets.description,
      submitterId: tickets.submitterId,
      statusId: tickets.statusId,
      priorityId: tickets.priorityId,
      categoryId: tickets.categoryId,
      assignedToId: tickets.assignedToId,
      createdAt: tickets.createdAt,
      updatedAt: tickets.updatedAt,
      firstResponseAt: tickets.firstResponseAt,
      slaPauseMinutes: tickets.slaPauseMinutes,
      delayedAt: tickets.delayedAt,
      resolvedAt: tickets.resolvedAt,
    })
    .from(tickets)
    .where(scope ? and(idCondition, scope) : idCondition)
    .limit(1);

  if (!t) notFound();

  const [category] = await db.select({ name: ticketCategories.name }).from(ticketCategories).where(eq(ticketCategories.id, t.categoryId ?? 0)).limit(1);
  const [submitter] = await db.select({ displayName: employees.displayName }).from(employees).where(eq(employees.id, t.submitterId ?? 0)).limit(1);

  const slaResult = computeSla({
    createdAt: t.createdAt as Date,
    slaPauseMinutes: t.slaPauseMinutes ?? 0,
    delayedAt: t.delayedAt as Date | null,
    responseHours: 4,
    resolutionHours: 24,
    firstResponseAt: t.firstResponseAt as Date | null,
    resolvedAt: t.resolvedAt as Date | null,
  });

  const statusMap: Record<number, TicketStatus> = {
    1: "new", 2: "assigned", 3: "in_progress", 4: "pending",
    5: "resolved", 6: "closed", 7: "delayed",
  };
  const priorityMap: Record<number, Priority> = { 1: "low", 2: "medium", 3: "high", 4: "critical" };

  const ticket: TicketFull = {
    id: String(t.id),
    number: t.ticketNumber,
    subject: t.subject,
    description: t.description,
    status: statusMap[t.statusId ?? 1] ?? "new",
    priority: priorityMap[t.priorityId ?? 2] ?? "medium",
    sla: worstSlaState(slaResult.responseState, slaResult.resolutionState),
    categoryName: category?.name ?? "—",
    requester: submitter?.displayName ?? "—",
    createdAt: (t.createdAt as Date).toISOString(),
    updatedAt: (t.updatedAt as Date).toISOString(),
    assignee: undefined,
  };

  const comments = await db
    .select({
      id: ticketComments.id,
      body: ticketComments.body,
      isInternal: ticketComments.isInternal,
      createdAt: ticketComments.createdAt,
      authorId: ticketComments.authorId,
    })
    .from(ticketComments)
    .where(eq(ticketComments.ticketId, Number(id)))
    .orderBy(ticketComments.createdAt);

  const authorIds = Array.from(
    new Set(comments.map((c) => c.authorId).filter(Boolean) as number[])
  );
  const authorMap: Record<number, string> = {};
  if (authorIds.length > 0) {
    const authorRows = await db
      .select({ id: employees.id, displayName: employees.displayName })
      .from(employees)
      .where(inArray(employees.id, authorIds));
    authorRows.forEach((a) => { authorMap[a.id] = a.displayName; });
  }

  const commentItems = comments.map((c) => ({
    id: String(c.id),
    author: authorMap[c.authorId ?? 0] ?? "Unknown",
    body: c.body,
    createdAt: (c.createdAt as Date).toISOString(),
    isInternal: c.isInternal === 1,
  }));

  const canManage = isItStaff(user);

  async function submitComment(formData: FormData): Promise<void> {
    "use server";
    await addComment(formData);
  }

  return (
    <div className="flex flex-col gap-[var(--space-6)] max-w-4xl">
      <TicketDetail ticket={ticket} canManage={canManage} />

      <Card padded={false}>
        <CardHeader title="Comments" />
        <CardBody>
          <TicketCommentList comments={commentItems} />
          <div className="mt-[var(--space-4)] pt-[var(--space-4)] border-t border-[var(--color-border)]">
            <TicketCommentForm
              ticketId={String(t.id)}
              action={submitComment}
              canPostInternal={canManage}
            />
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
