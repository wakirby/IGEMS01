import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { toCsv, csvResponse } from "@/lib/csv";
import { ROLE_IT_ADMIN } from "@/lib/constants";

import { TEMPLATE_HEADERS as empHeaders, TEMPLATE_EXAMPLE_ROW as empExample } from "@/lib/import/entities/employees";
import { TEMPLATE_HEADERS as deptHeaders, TEMPLATE_EXAMPLE_ROW as deptExample } from "@/lib/import/entities/departments";
import { TEMPLATE_HEADERS as jtHeaders, TEMPLATE_EXAMPLE_ROW as jtExample } from "@/lib/import/entities/job-titles";
import { TEMPLATE_HEADERS as locHeaders, TEMPLATE_EXAMPLE_ROW as locExample } from "@/lib/import/entities/locations";
import { TEMPLATE_HEADERS as assetHeaders, TEMPLATE_EXAMPLE_ROW as assetExample } from "@/lib/import/entities/assets";
import { TEMPLATE_HEADERS as equipHeaders, TEMPLATE_EXAMPLE_ROW as equipExample } from "@/lib/import/entities/equipment-catalog";
import { TEMPLATE_HEADERS as swHeaders, TEMPLATE_EXAMPLE_ROW as swExample } from "@/lib/import/entities/software-catalog";
import { TEMPLATE_HEADERS as tcHeaders, TEMPLATE_EXAMPLE_ROW as tcExample } from "@/lib/import/entities/ticket-categories";
import { TEMPLATE_HEADERS as kbHeaders, TEMPLATE_EXAMPLE_ROW as kbExample } from "@/lib/import/entities/kb-categories";
import { TEMPLATE_HEADERS as otHeaders, TEMPLATE_EXAMPLE_ROW as otExample } from "@/lib/import/entities/onboarding-tasks";

interface EntityTemplateDef {
  headers: string[];
  example: string[];
  filename: string;
}

const ENTITY_MAP: Record<string, EntityTemplateDef> = {
  employees: { headers: empHeaders, example: empExample, filename: "employees-template.csv" },
  departments: { headers: deptHeaders, example: deptExample, filename: "departments-template.csv" },
  "job-titles": { headers: jtHeaders, example: jtExample, filename: "job-titles-template.csv" },
  locations: { headers: locHeaders, example: locExample, filename: "locations-template.csv" },
  assets: { headers: assetHeaders, example: assetExample, filename: "assets-template.csv" },
  "equipment-catalog": { headers: equipHeaders, example: equipExample, filename: "equipment-catalog-template.csv" },
  "software-catalog": { headers: swHeaders, example: swExample, filename: "software-catalog-template.csv" },
  "ticket-categories": { headers: tcHeaders, example: tcExample, filename: "ticket-categories-template.csv" },
  "kb-categories": { headers: kbHeaders, example: kbExample, filename: "kb-categories-template.csv" },
  "onboarding-tasks": { headers: otHeaders, example: otExample, filename: "onboarding-tasks-template.csv" },
};

export async function GET(
  _req: NextRequest,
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
  const def = ENTITY_MAP[entity];

  if (!def) {
    return NextResponse.json({ error: "Unknown entity" }, { status: 404 });
  }

  const csv = toCsv(def.headers, [def.example]);
  return csvResponse(def.filename, csv);
}
