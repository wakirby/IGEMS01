import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { assets, equipmentCatalog, assetAssignments, employees } from "@/lib/db/schema";
import { eq, desc, isNull } from "drizzle-orm";
import { AssetDetail } from "@/components/assets/AssetDetail";
import { AssetHistoryTable } from "@/components/assets/AssetHistoryTable";
import { AssetAssignModal } from "@/components/assets/AssetAssignModal";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { ROLE_IT_STAFF } from "@/lib/constants";
import type { AssetStatus } from "@/lib/types";

export default async function AssetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(ROLE_IT_STAFF);
  const { id } = await params;

  const [asset] = await db
    .select({
      id: assets.id,
      assetTag: assets.assetTag,
      make: assets.make,
      model: assets.model,
      serialNumber: assets.serialNumber,
      status: assets.status,
      notes: assets.notes,
      isRemote: assets.isRemote,
      typeName: equipmentCatalog.name,
    })
    .from(assets)
    .leftJoin(equipmentCatalog, eq(equipmentCatalog.id, assets.equipmentCatalogId))
    .where(eq(assets.id, Number(id)))
    .limit(1);

  if (!asset) notFound();

  // Find current assignee from active assignment (no returnedDate)
  const [currentAssignment] = await db
    .select({ assigneeName: employees.displayName })
    .from(assetAssignments)
    .leftJoin(employees, eq(employees.id, assetAssignments.employeeId))
    .where(eq(assetAssignments.assetId, Number(id)))
    .orderBy(desc(assetAssignments.assignedDate))
    .limit(1);

  const history = await db
    .select({
      id: assetAssignments.id,
      assigneeName: employees.displayName,
      assignedDate: assetAssignments.assignedDate,
      returnedDate: assetAssignments.returnedDate,
    })
    .from(assetAssignments)
    .leftJoin(employees, eq(employees.id, assetAssignments.employeeId))
    .where(eq(assetAssignments.assetId, Number(id)))
    .orderBy(desc(assetAssignments.assignedDate))
    .limit(20);

  const historyItems = history.map((h) => ({
    id: String(h.id),
    assignee: h.assigneeName ?? "—",
    assignedAt: h.assignedDate ? String(h.assignedDate) : "—",
    returnedAt: h.returnedDate ? String(h.returnedDate) : undefined,
  }));

  const allEmployees = await db
    .select({ id: employees.id, displayName: employees.displayName })
    .from(employees)
    .where(eq(employees.status, "Active"))
    .limit(200);

  const assetName = [asset.make, asset.model].filter(Boolean).join(" ") || asset.assetTag;

  return (
    <div className="flex flex-col gap-[var(--space-6)] max-w-3xl">
      <AssetDetail
        asset={{
          id: String(asset.id),
          tag: asset.assetTag,
          name: assetName,
          type: asset.typeName ?? "—",
          status: asset.status as AssetStatus,
          remote: asset.isRemote === 1,
          notes: asset.notes ?? undefined,
          assignee: currentAssignment?.assigneeName ?? undefined,
        }}
        canManage={true}
        assignModal={
          asset.status === "Available" ? (
            <AssetAssignModal
              assetId={String(asset.id)}
              employees={allEmployees.map((e) => ({ value: String(e.id), label: e.displayName }))}
            />
          ) : null
        }
      />
      <Card padded={false}>
        <CardHeader title="Assignment History" />
        <CardBody className="p-0">
          <AssetHistoryTable history={historyItems} />
        </CardBody>
      </Card>
    </div>
  );
}
