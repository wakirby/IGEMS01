import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { tickets, slaPolicies, ticketPriorities } from "@/lib/db/schema";
import { inArray, eq } from "drizzle-orm";
import { SlaBreachTable } from "@/components/sla/SlaBreachTable";
import { SlaStatusChart } from "@/components/sla/SlaStatusChart";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { computeSla, worstSlaState } from "@/lib/sla";
import { ROLE_IT_STAFF } from "@/lib/constants";
import type { SlaState, TicketStatus, Priority } from "@/lib/types";

export default async function SlaPage() {
  await requireRole(ROLE_IT_STAFF);

  // Load per-priority SLA targets from the database
  const policies = await db
    .select({
      priorityId: slaPolicies.priorityId,
      responseHours: slaPolicies.responseHours,
      resolutionHours: slaPolicies.resolutionHours,
    })
    .from(slaPolicies)
    .where(eq(slaPolicies.isActive, 1));

  // Build a map: priorityId → { responseHours, resolutionHours }
  const policyMap: Record<number, { responseHours: number; resolutionHours: number }> = {};
  for (const p of policies) {
    policyMap[p.priorityId ?? 0] = {
      responseHours: Number(p.responseHours),
      resolutionHours: Number(p.resolutionHours),
    };
  }
  const defaultPolicy = { responseHours: 4, resolutionHours: 24 };

  // Load open tickets to compute SLA state
  const openTickets = await db
    .select({
      id: tickets.id,
      ticketNumber: tickets.ticketNumber,
      subject: tickets.subject,
      statusId: tickets.statusId,
      priorityId: tickets.priorityId,
      createdAt: tickets.createdAt,
      slaPauseMinutes: tickets.slaPauseMinutes,
      delayedAt: tickets.delayedAt,
      firstResponseAt: tickets.firstResponseAt,
      resolvedAt: tickets.resolvedAt,
    })
    .from(tickets)
    .where(inArray(tickets.statusId, [1, 2, 3, 7]))
    .limit(500);

  const statusMap: Record<number, TicketStatus> = {
    1: "new", 2: "assigned", 3: "in_progress", 4: "pending",
    5: "resolved", 6: "closed", 7: "delayed",
  };
  const priorityMap: Record<number, Priority> = { 1: "low", 2: "medium", 3: "high", 4: "critical" };

  const computed = openTickets.map((t) => {
    const policy = policyMap[t.priorityId ?? 0] ?? defaultPolicy;
    const slaResult = computeSla({
      createdAt: t.createdAt as Date,
      slaPauseMinutes: t.slaPauseMinutes ?? 0,
      delayedAt: t.delayedAt as Date | null,
      responseHours: policy.responseHours,
      resolutionHours: policy.resolutionHours,
      firstResponseAt: t.firstResponseAt as Date | null,
      resolvedAt: t.resolvedAt as Date | null,
    });
    return {
      id: String(t.id),
      number: t.ticketNumber,
      subject: t.subject,
      status: statusMap[t.statusId ?? 1] ?? "new" as TicketStatus,
      priority: priorityMap[t.priorityId ?? 2] ?? "medium" as Priority,
      sla: worstSlaState(slaResult.responseState, slaResult.resolutionState) as SlaState,
      responsePercent: slaResult.responsePercent,
      resolutionPercent: slaResult.resolutionPercent,
    };
  });

  const breached = computed.filter((t) => t.sla === "breached");
  const atRisk = computed.filter((t) => t.sla === "at_risk");
  const onTrack = computed.filter((t) => t.sla === "on_track");

  const chartData = {
    breached: breached.length,
    at_risk: atRisk.length,
    on_track: onTrack.length,
  };

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">SLA Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-3">
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] p-[var(--space-4)] bg-[var(--color-surface)]">
          <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">Breached</p>
          <p className="text-[var(--text-3xl)] font-[var(--font-weight-bold)] text-[var(--color-danger)]">{breached.length}</p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] p-[var(--space-4)] bg-[var(--color-surface)]">
          <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">At Risk</p>
          <p className="text-[var(--text-3xl)] font-[var(--font-weight-bold)] text-[var(--color-warning)]">{atRisk.length}</p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] p-[var(--space-4)] bg-[var(--color-surface)]">
          <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">On Track</p>
          <p className="text-[var(--text-3xl)] font-[var(--font-weight-bold)] text-[var(--color-success)]">{onTrack.length}</p>
        </div>
      </div>

      <Card padded={false}>
        <CardHeader title="Breached & At-Risk Tickets" />
        <CardBody className="p-0">
          <SlaBreachTable tickets={[...breached, ...atRisk]} />
        </CardBody>
      </Card>
    </div>
  );
}
