import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { parseCsv } from "@/lib/import/parser";
import { ROLE_IT_ADMIN } from "@/lib/constants";
import type { ImportResult } from "@/lib/import/types";

import { importRows as importEmployees } from "@/lib/import/entities/employees";
import { importRows as importDepartments } from "@/lib/import/entities/departments";
import { importRows as importJobTitles } from "@/lib/import/entities/job-titles";
import { importRows as importLocations } from "@/lib/import/entities/locations";
import { importRows as importAssets } from "@/lib/import/entities/assets";
import { importRows as importEquipmentCatalog } from "@/lib/import/entities/equipment-catalog";
import { importRows as importSoftwareCatalog } from "@/lib/import/entities/software-catalog";
import { importRows as importTicketCategories } from "@/lib/import/entities/ticket-categories";
import { importRows as importKbCategories } from "@/lib/import/entities/kb-categories";
import { importRows as importOnboardingTasks } from "@/lib/import/entities/onboarding-tasks";

const MAX_SIZE_BYTES = 2 * 1024 * 1024; // 2MB

type ImportHandler = (rows: string[][], headers: string[]) => Promise<ImportResult>;

const HANDLER_MAP: Record<string, ImportHandler> = {
  employees: importEmployees,
  departments: importDepartments,
  "job-titles": importJobTitles,
  locations: importLocations,
  assets: importAssets,
  "equipment-catalog": importEquipmentCatalog,
  "software-catalog": importSoftwareCatalog,
  "ticket-categories": importTicketCategories,
  "kb-categories": importKbCategories,
  "onboarding-tasks": importOnboardingTasks,
};

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ entity: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.maxRoleId < ROLE_IT_ADMIN) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { entity } = await params;
  const handler = HANDLER_MAP[entity];

  if (!handler) {
    return NextResponse.json({ error: "Unknown entity" }, { status: 404 });
  }

  // Check content length header first
  const contentLength = req.headers.get("content-length");
  if (contentLength && parseInt(contentLength, 10) > MAX_SIZE_BYTES) {
    return NextResponse.json(
      { error: "File too large. Maximum size is 2MB." },
      { status: 413 }
    );
  }

  let text: string;
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { error: "Missing file field in form data" },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 2MB." },
        { status: 413 }
      );
    }

    text = await file.text();
  } catch {
    return NextResponse.json(
      { error: "Failed to parse form data" },
      { status: 400 }
    );
  }

  const { headers, rows } = parseCsv(text);

  if (headers.length === 0) {
    return NextResponse.json(
      { error: "CSV file is empty or has no headers" },
      { status: 400 }
    );
  }

  const result = await handler(rows, headers);
  return NextResponse.json(result);
}
