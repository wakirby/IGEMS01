import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { slaPolicies, ticketPriorities } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { SlaConfigTable } from "@/components/sla/SlaConfigTable";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { updateSlaTargets } from "../actions";

export default async function SlaConfigPage() {
  await requireRole(ROLE_IT_ADMIN);

  const policies = await db
    .select({
      id: slaPolicies.id,
      priorityId: slaPolicies.priorityId,
      responseHours: slaPolicies.responseHours,
      resolutionHours: slaPolicies.resolutionHours,
      priorityName: ticketPriorities.name,
    })
    .from(slaPolicies)
    .leftJoin(ticketPriorities, eq(ticketPriorities.id, slaPolicies.priorityId));

  const policyItems = policies.map((p) => ({
    id: String(p.id),
    priority: p.priorityName ?? "—",
    responseHours: Number(p.responseHours),
    resolutionHours: Number(p.resolutionHours),
  }));

  return (
    <div className="max-w-2xl">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">SLA Configuration</h1>
      <Card padded={false}>
        <CardHeader title="SLA Targets by Priority" />
        <CardBody className="p-0">
          <SlaConfigTable policies={policyItems} action={updateSlaTargets} />
        </CardBody>
      </Card>
    </div>
  );
}
