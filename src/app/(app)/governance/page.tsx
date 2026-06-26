import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { governanceProfiles } from "@/lib/db/schema";
import { GovernanceTable } from "@/components/governance/GovernanceTable";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import type { ContentStatus } from "@/lib/types";

export default async function GovernancePage() {
  await requireRole(ROLE_IT_ADMIN);

  const rows = await db
    .select({
      id: governanceProfiles.id,
      profileName: governanceProfiles.profileName,
      status: governanceProfiles.status,
      updatedAt: governanceProfiles.updatedAt,
    })
    .from(governanceProfiles)
    .limit(50);

  const profiles = rows.map((r) => ({
    id: String(r.id),
    name: r.profileName,
    status: r.status as ContentStatus,
    updatedAt: (r.updatedAt as Date).toISOString(),
  }));

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">Governance Profiles</h1>
        <Link href="/governance/new" tabIndex={-1}><Button>New Profile</Button></Link>
      </div>
      <Card padded={false}>
        <CardHeader title="All Profiles" />
        <CardBody className="p-0"><GovernanceTable profiles={profiles} /></CardBody>
      </Card>
    </div>
  );
}
