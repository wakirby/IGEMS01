import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { assets, equipmentCatalog } from "@/lib/db/schema";
import { eq, isNotNull } from "drizzle-orm";
import { AssetTable } from "@/components/assets/AssetTable";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ROLE_IT_STAFF } from "@/lib/constants";
import type { AssetStatus } from "@/lib/types";

export default async function AssetsPage() {
  await requireRole(ROLE_IT_STAFF);

  const rows = await db
    .select({
      id: assets.id,
      assetTag: assets.assetTag,
      make: assets.make,
      model: assets.model,
      status: assets.status,
      typeName: equipmentCatalog.name,
    })
    .from(assets)
    .leftJoin(equipmentCatalog, eq(equipmentCatalog.id, assets.equipmentCatalogId))
    .limit(100);

  const assetList = rows.map((r) => ({
    id: String(r.id),
    tag: r.assetTag,
    name: [r.make, r.model].filter(Boolean).join(" ") || r.assetTag,
    type: r.typeName ?? "—",
    status: r.status as AssetStatus,
    remote: false,
    assignee: undefined as string | undefined,
  }));

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">Assets</h1>
        <Link href="/assets/new" tabIndex={-1}><Button>New Asset</Button></Link>
      </div>
      <Card padded={false}>
        <CardHeader title="Asset Inventory" />
        <CardBody className="p-0"><AssetTable assets={assetList} /></CardBody>
      </Card>
    </div>
  );
}
