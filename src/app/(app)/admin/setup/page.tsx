import { requireRole } from "@/lib/auth/session";
import { getAllSettings } from "@/lib/settings";
import { db } from "@/lib/db";
import { slaPolicies, ticketPriorities } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { CompanyInfoForm } from "@/components/admin/CompanyInfoForm";
import { SlaConfigTable } from "@/components/sla/SlaConfigTable";
import { DatabaseSetupCard } from "@/components/admin/DatabaseSetupCard";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import { saveCompanyInfo } from "./actions";
import { updateSlaTargets } from "../../sla/actions";
import type { CompanySettings } from "@/lib/settings";

export default async function SetupPage() {
  await requireRole(ROLE_IT_ADMIN);

  // Gracefully handle uninitialized DB — tables may not exist yet
  let settings: CompanySettings | null = null;
  let policyItems: { id: string; priority: string; responseHours: number; resolutionHours: number }[] = [];
  let dbReady = false;

  try {
    const [s, policies] = await Promise.all([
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
    settings = s;
    policyItems = policies.map((p) => ({
      id: String(p.id),
      priority: p.priorityName ?? "—",
      responseHours: Number(p.responseHours),
      resolutionHours: Number(p.resolutionHours),
    }));
    dbReady = true;
  } catch {
    // DB tables not yet initialized — show database setup section prominently
  }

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

      {/* Database Setup — shown always; prominent when DB not ready */}
      <section aria-labelledby="db-setup-heading">
        <Card>
          <CardHeader
            title={<span id="db-setup-heading">Database Setup</span>}
            description={
              dbReady
                ? "Database is connected and initialized."
                : "Initialize the database before using other sections. Choose a fresh install or connect to an existing database."
            }
          />
          <CardBody>
            <DatabaseSetupCard />
          </CardBody>
        </Card>
      </section>

      {/* Company Information — only shown when DB is ready */}
      {dbReady && settings && (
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
      )}

      {/* SLA Targets — only shown when DB is ready */}
      {dbReady && (
        <section aria-labelledby="sla-targets-heading">
          <Card padded={false}>
            <CardHeader
              title={<span id="sla-targets-heading">SLA Targets</span>}
              description="Response and resolution time targets per ticket priority. Tickets are classified as At Risk at 75% elapsed."
            />
            <CardBody className="p-0">
              {policyItems.length === 0 ? (
                <p className="p-[var(--space-6)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
                  No SLA policies found. Initialize the database and seed reference data first.
                </p>
              ) : (
                <SlaConfigTable policies={policyItems} action={updateSlaTargets} />
              )}
            </CardBody>
          </Card>
        </section>
      )}
    </div>
  );
}
