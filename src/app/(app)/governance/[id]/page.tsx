import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { governanceProfiles } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { GovernanceProfileDetail } from "@/components/governance/GovernanceProfileDetail";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import type { ContentStatus } from "@/lib/types";

export default async function GovernanceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(ROLE_IT_ADMIN);
  const { id } = await params;

  const [profile] = await db
    .select({
      id: governanceProfiles.id,
      profileName: governanceProfiles.profileName,
      notes: governanceProfiles.notes,
      status: governanceProfiles.status,
      updatedAt: governanceProfiles.updatedAt,
    })
    .from(governanceProfiles)
    .where(eq(governanceProfiles.id, Number(id)))
    .limit(1);

  if (!profile) notFound();

  return (
    <div className="max-w-3xl flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">
          {profile.profileName}
        </h1>
        <Link href={`/governance/${id}/edit`} tabIndex={-1}>
          <Button variant="secondary" size="sm">Edit</Button>
        </Link>
      </div>

      <GovernanceProfileDetail
        profile={{
          id: String(profile.id),
          name: profile.profileName,
          description: profile.notes ?? undefined,
          status: profile.status as ContentStatus,
          updatedAt: (profile.updatedAt as Date).toISOString(),
        }}
      />
    </div>
  );
}
