import { getSessionUser } from "@/lib/auth/session";
import { ticketScope } from "@/lib/auth/scope";
import { db } from "@/lib/db";
import {
  tickets,
  ticketStatuses,
  kbArticles,
  employeeOnboardingTasks,
  notifications,
} from "@/lib/db/schema";
import { eq, and, inArray, count, desc } from "drizzle-orm";
import { DashboardKpis } from "@/components/dashboard/DashboardKpis";
import { RecentTicketsTable } from "@/components/dashboard/RecentTicketsTable";
import { NewTicketCta } from "@/components/dashboard/NewTicketCta";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { computeSla, worstSlaState } from "@/lib/sla";
import type { TicketRowData, TicketStatus, Priority } from "@/lib/types";
import { sql } from "drizzle-orm";

export default async function DashboardPage() {
  const user = await getSessionUser();
  const scope = ticketScope(user);

  // Count open / resolved-closed / pending tickets
  const [openCount] = await db
    .select({ count: count() })
    .from(tickets)
    .where(scope ? and(scope, inArray(tickets.statusId, [1, 2, 3, 7])) : inArray(tickets.statusId, [1, 2, 3, 7]));

  const [resolvedCount] = await db
    .select({ count: count() })
    .from(tickets)
    .where(scope ? and(scope, inArray(tickets.statusId, [5, 6])) : inArray(tickets.statusId, [5, 6]));

  const [pendingCount] = await db
    .select({ count: count() })
    .from(tickets)
    .where(scope ? and(scope, eq(tickets.statusId, 4)) : eq(tickets.statusId, 4));

  const [kbCount] = await db
    .select({ count: count() })
    .from(kbArticles)
    .where(eq(kbArticles.status, "active"));

  const [onbCount] = await db
    .select({ count: count() })
    .from(employeeOnboardingTasks)
    .where(eq(employeeOnboardingTasks.isCompleted, 0));

  // Recent tickets (last 10 scoped by role)
  const recentRows = await db
    .select({
      id: tickets.id,
      ticketNumber: tickets.ticketNumber,
      subject: tickets.subject,
      statusId: tickets.statusId,
      priorityId: tickets.priorityId,
      assignedToId: tickets.assignedToId,
      updatedAt: tickets.updatedAt,
      createdAt: tickets.createdAt,
      firstResponseAt: tickets.firstResponseAt,
      slaPauseMinutes: tickets.slaPauseMinutes,
      delayedAt: tickets.delayedAt,
      resolvedAt: tickets.resolvedAt,
    })
    .from(tickets)
    .where(scope ?? undefined)
    .orderBy(desc(tickets.updatedAt))
    .limit(10);

  const statusNameMap: Record<number, TicketStatus> = {
    1: "new", 2: "assigned", 3: "in_progress", 4: "pending",
    5: "resolved", 6: "closed", 7: "delayed",
  };
  const priorityMap: Record<number, Priority> = { 1: "low", 2: "medium", 3: "high", 4: "critical" };

  const recentTickets: TicketRowData[] = recentRows.map((r) => {
    const slaResult = computeSla({
      createdAt: r.createdAt as Date,
      slaPauseMinutes: r.slaPauseMinutes ?? 0,
      delayedAt: r.delayedAt as Date | null,
      responseHours: 4,
      resolutionHours: 24,
      firstResponseAt: r.firstResponseAt as Date | null,
      resolvedAt: r.resolvedAt as Date | null,
    });
    return {
      id: String(r.id),
      number: r.ticketNumber,
      subject: r.subject,
      status: statusNameMap[r.statusId ?? 1] ?? "new",
      priority: priorityMap[r.priorityId ?? 2] ?? "medium",
      sla: worstSlaState(slaResult.responseState, slaResult.resolutionState),
      updatedAt: (r.updatedAt as Date).toISOString(),
    };
  });

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">
          Dashboard
        </h1>
        <NewTicketCta />
      </div>

      <DashboardKpis
        stats={{
          openTickets: openCount?.count ?? 0,
          resolvedClosed: resolvedCount?.count ?? 0,
          pending: pendingCount?.count ?? 0,
          kbArticles: kbCount?.count ?? 0,
          onboardingTasks: onbCount?.count ?? 0,
        }}
      />

      <Card padded={false}>
        <CardHeader title="Recent Tickets" />
        <CardBody className="p-0">
          <RecentTicketsTable tickets={recentTickets} />
        </CardBody>
      </Card>
    </div>
  );
}
