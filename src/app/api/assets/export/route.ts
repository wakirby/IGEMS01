import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { assets, equipmentCatalog } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { toCsv, csvResponse } from "@/lib/csv";

import { ROLE_IT_STAFF } from "@/lib/constants";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.maxRoleId < ROLE_IT_STAFF)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const rows = await db
    .select({
      assetTag: assets.assetTag,
      make: assets.make,
      model: assets.model,
      serialNumber: assets.serialNumber,
      status: assets.status,
      typeName: equipmentCatalog.name,
    })
    .from(assets)
    .leftJoin(equipmentCatalog, eq(equipmentCatalog.id, assets.equipmentCatalogId))
    .limit(5000);

  const headers = ["Asset Tag", "Make", "Model", "Serial #", "Status", "Type"];
  const data = rows.map((r) => [r.assetTag, r.make ?? "", r.model ?? "", r.serialNumber ?? "", r.status ?? "", r.typeName ?? ""]);
  return csvResponse("assets-export.csv", toCsv(headers, data));
}
