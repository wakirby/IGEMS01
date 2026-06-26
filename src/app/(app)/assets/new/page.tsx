import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { equipmentCatalog } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { AssetForm } from "@/components/assets/AssetForm";
import { createAsset } from "../actions";
import { ROLE_IT_STAFF } from "@/lib/constants";

export default async function NewAssetPage() {
  await requireRole(ROLE_IT_STAFF);

  const types = await db
    .select({ id: equipmentCatalog.id, name: equipmentCatalog.name })
    .from(equipmentCatalog)
    .where(eq(equipmentCatalog.isActive, 1));

  return (
    <div className="max-w-2xl">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">
        Register Asset
      </h1>
      <AssetForm
        types={types.map((t) => ({ value: String(t.id), label: t.name }))}
        statuses={[
          { value: "Available", label: "Available" },
          { value: "Assigned", label: "Assigned" },
          { value: "In Repair", label: "In Repair" },
          { value: "Retired", label: "Retired" },
        ]}
        action={createAsset}
      />
    </div>
  );
}
