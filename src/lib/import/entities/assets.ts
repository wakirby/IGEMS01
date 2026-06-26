import { z } from "zod";
import { db } from "@/lib/db";
import { assets, equipmentCatalog, locations } from "@/lib/db/schema";
import type { ImportResult, RowResult } from "../types";

export const TEMPLATE_HEADERS = [
  "asset_tag*",
  "equipment_type*",
  "make",
  "model",
  "serial_number",
  "location_name",
  "status",
  "purchase_date (YYYY-MM-DD)",
  "warranty_expires (YYYY-MM-DD)",
  "notes",
];

export const TEMPLATE_EXAMPLE_ROW = [
  "ASSET-001",
  "Laptop",
  "Dell",
  "Latitude 5520",
  "SN123456",
  "Head Office",
  "Available",
  "2024-01-15",
  "2027-01-15",
  "Standard issue laptop",
];

const ASSET_STATUSES = ["Available", "Assigned", "In Repair", "Retired"] as const;

const RowSchema = z.object({
  asset_tag: z.string().min(1, "asset_tag is required"),
  equipment_type: z.string().min(1, "equipment_type is required"),
  make: z.string().optional(),
  model: z.string().optional(),
  serial_number: z.string().optional(),
  location_name: z.string().optional(),
  status: z.enum(ASSET_STATUSES).optional().default("Available"),
  purchase_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "purchase_date must be YYYY-MM-DD")
    .optional()
    .or(z.literal("")),
  warranty_expires: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "warranty_expires must be YYYY-MM-DD")
    .optional()
    .or(z.literal("")),
  notes: z.string().optional(),
});

export async function importRows(
  rows: string[][],
  headers: string[]
): Promise<ImportResult> {
  const normalizedHeaders = headers.map((h) =>
    h.replace(/\s*\(.*\)/, "").replace(/\*$/, "").trim()
  );

  // Pre-load lookup tables
  const [allEquip, allLocs] = await Promise.all([
    db
      .select({ id: equipmentCatalog.id, name: equipmentCatalog.name })
      .from(equipmentCatalog),
    db
      .select({ id: locations.id, name: locations.name })
      .from(locations),
  ]);

  const equipByName = new Map(
    allEquip.map((e) => [e.name.toLowerCase(), e.id])
  );
  const locByName = new Map(allLocs.map((l) => [l.name.toLowerCase(), l.id]));

  const results: RowResult[] = [];
  const validRows: {
    rowIndex: number;
    data: {
      assetTag: string;
      equipmentCatalogId: number;
      make: string | null;
      model: string | null;
      serialNumber: string | null;
      locationId: number | null;
      status: (typeof ASSET_STATUSES)[number];
      purchaseDate: string | null;
      warrantyExpires: string | null;
      notes: string | null;
    };
  }[] = [];

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 1;
    const row = rows[i];

    const obj: Record<string, string> = {};
    normalizedHeaders.forEach((h, idx) => {
      obj[h] = (row[idx] ?? "").trim();
    });

    if (!obj["status"]) obj["status"] = "Available";

    const parsed = RowSchema.safeParse(obj);
    if (!parsed.success) {
      results.push({
        row: rowNum,
        status: "error",
        errors: parsed.error.errors.map((e) => e.message),
      });
      continue;
    }

    const d = parsed.data;
    const rowErrors: string[] = [];

    // Resolve equipment type
    const equipId = equipByName.get(d.equipment_type.toLowerCase());
    if (equipId === undefined) {
      rowErrors.push(
        `equipment_type "${d.equipment_type}" not found in catalog`
      );
    }

    // Resolve location (optional)
    let locationId: number | null = null;
    if (d.location_name) {
      const locId = locByName.get(d.location_name.toLowerCase());
      if (locId === undefined) {
        rowErrors.push(`location_name "${d.location_name}" not found`);
      } else {
        locationId = locId;
      }
    }

    if (rowErrors.length > 0) {
      results.push({ row: rowNum, status: "error", errors: rowErrors });
      continue;
    }

    validRows.push({
      rowIndex: rowNum,
      data: {
        assetTag: d.asset_tag,
        // equipId is guaranteed non-undefined here
        equipmentCatalogId: equipId as number,
        make: d.make || null,
        model: d.model || null,
        serialNumber: d.serial_number || null,
        locationId,
        status: d.status,
        purchaseDate: d.purchase_date || null,
        warrantyExpires: d.warranty_expires || null,
        notes: d.notes || null,
      },
    });
    results.push({ row: rowNum, status: "ok", data: obj });
  }

  let imported = 0;
  if (validRows.length > 0) {
    await db.insert(assets).ignore().values(
      validRows.map((r) => ({
        assetTag: r.data.assetTag,
        equipmentCatalogId: r.data.equipmentCatalogId,
        make: r.data.make,
        model: r.data.model,
        serialNumber: r.data.serialNumber,
        locationId: r.data.locationId,
        status: r.data.status,
        purchaseDate: r.data.purchaseDate ? new Date(r.data.purchaseDate) : null,
        warrantyExpires: r.data.warrantyExpires ? new Date(r.data.warrantyExpires) : null,
        notes: r.data.notes,
      }))
    );
    imported = validRows.length;
  }

  const errorCount = results.filter((r) => r.status === "error").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return {
    entity: "assets",
    total: rows.length,
    imported,
    skipped,
    errors: errorCount,
    rows: results,
  };
}
