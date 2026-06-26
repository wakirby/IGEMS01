import { requireRole } from "@/lib/auth/session";
import { getAllSettings } from "@/lib/settings";
import { db } from "@/lib/db";
import { slaPolicies, ticketPriorities } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { CompanyInfoForm } from "@/components/admin/CompanyInfoForm";
import { SlaConfigTable } from "@/components/sla/SlaConfigTable";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { saveCompanyInfo } from "./actions";
import { updateSlaTargets } from "../../sla/actions";

export default async function SetupPage() {
  await requireRole(ROLE_IT_ADMIN);

  const [settings, policies] = await Promise.all([
    getAllSettings(),
    db
      .select({
        id: slaPolicies.id,
        priorityId: slaPolicies.priorityId,
        responseHours: slaPolicies.responseHours,
        resolutionHours: slaPolicies.resolutionHours,
        priorityName: ticketPriorities.name,
      })
      .from(slaPolicies)
      .leftJoin(ticketPriorities, eq(ticketPriorities.id, slaPolicies.priorityId)),
  ]);

  const policyItems = policies.map((p) => ({
    id: String(p.id),
    priority: p.priorityName ?? "—",
    responseHours: Number(p.responseHours),
    resolutionHours: Number(p.resolutionHours),
  }));

  return (
    <div className="flex flex-col gap-[var(--space-8)] max-w-4xl">
      <div>
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">
          Company Setup
        </h1>
        <p className="mt-[var(--space-1)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
          Configure system-wide settings. Changes take effect immediately.
        </p>
      </div>

      {/* Company Information */}
      <section aria-labelledby="company-info-heading">
        <Card>
          <CardHeader
            title={<span id="company-info-heading">Company Information</span>}
            description="Branding and contact details shown throughout the system"
          />
          <CardBody>
            <CompanyInfoForm values={settings} action={saveCompanyInfo} />
          </CardBody>
        </Card>
      </section>

      {/* SLA Targets */}
      <section aria-labelledby="sla-targets-heading">
        <Card padded={false}>
          <CardHeader
            title={<span id="sla-targets-heading">SLA Targets</span>}
            description="Response and resolution time targets per ticket priority. Tickets are classified as At Risk at 75% elapsed."
          />
          <CardBody className="p-0">
            {policyItems.length === 0 ? (
              <p className="p-[var(--space-6)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
                No SLA policies found. Seed the database to configure targets.
              </p>
            ) : (
              <SlaConfigTable policies={policyItems} action={updateSlaTargets} />
            )}
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
