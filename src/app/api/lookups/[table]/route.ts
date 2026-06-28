import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import {
  adDistributionLists,
  adDynamicDistributionLists,
  adSecurityGroups,
  consumablesCatalog,
  departments,
  equipmentCatalog,
  jobTitles,
  kbCategories,
  kbTags,
  locations,
  onboardingTaskTypes,
  shareAccessLevels,
  sharedFolders,
  softwareCatalog,
  ticketCategories,
  ticketPriorities,
  ticketStatuses,
  userRoles,
} from "@/lib/db/schema";
import { eq } from "drizzle-orm";

const KNOWN_TABLES = [
  "ticket_categories",
  "ticket_priorities",
  "ticket_statuses",
  "user_roles",
  "departments",
  "job_titles",
  "locations",
  "equipment_catalog",
  "software_catalog",
  "consumables_catalog",
  "kb_categories",
  "kb_tags",
  "onboarding_task_types",
  "share_access_levels",
  "ad_security_groups",
  "ad_distribution_lists",
  "ad_dynamic_distribution_lists",
  "shared_folders",
] as const;

type TableKey = typeof KNOWN_TABLES[number];

async function fetchLookup(table: TableKey) {
  switch (table) {
    case "ticket_categories": return db.select({ id: ticketCategories.id, value: ticketCategories.name }).from(ticketCategories).where(eq(ticketCategories.isActive, 1));
    case "ticket_priorities": return db.select({ id: ticketPriorities.id, value: ticketPriorities.name }).from(ticketPriorities).where(eq(ticketPriorities.isActive, 1));
    case "ticket_statuses": return db.select({ id: ticketStatuses.id, value: ticketStatuses.name }).from(ticketStatuses).where(eq(ticketStatuses.isActive, 1));
    case "user_roles": return db.select({ id: userRoles.id, value: userRoles.name }).from(userRoles).where(eq(userRoles.isActive, 1));
    case "departments": return db.select({ id: departments.id, value: departments.name }).from(departments).where(eq(departments.isActive, 1));
    case "job_titles": return db.select({ id: jobTitles.id, value: jobTitles.title }).from(jobTitles).where(eq(jobTitles.isActive, 1));
    case "locations": return db.select({ id: locations.id, value: locations.name }).from(locations).where(eq(locations.isActive, 1));
    case "equipment_catalog": return db.select({ id: equipmentCatalog.id, value: equipmentCatalog.name }).from(equipmentCatalog).where(eq(equipmentCatalog.isActive, 1));
    case "software_catalog": return db.select({ id: softwareCatalog.id, value: softwareCatalog.name }).from(softwareCatalog).where(eq(softwareCatalog.isActive, 1));
    case "consumables_catalog": return db.select({ id: consumablesCatalog.id, value: consumablesCatalog.name }).from(consumablesCatalog).where(eq(consumablesCatalog.isActive, 1));
    case "kb_categories": return db.select({ id: kbCategories.id, value: kbCategories.name }).from(kbCategories).where(eq(kbCategories.isActive, 1));
    case "kb_tags": return db.select({ id: kbTags.id, value: kbTags.name }).from(kbTags).where(eq(kbTags.isActive, 1));
    case "onboarding_task_types": return db.select({ id: onboardingTaskTypes.id, value: onboardingTaskTypes.name }).from(onboardingTaskTypes).where(eq(onboardingTaskTypes.isActive, 1));
    case "share_access_levels": return db.select({ id: shareAccessLevels.id, value: shareAccessLevels.name }).from(shareAccessLevels).where(eq(shareAccessLevels.isActive, 1));
    case "ad_security_groups": return db.select({ id: adSecurityGroups.id, value: adSecurityGroups.name }).from(adSecurityGroups).where(eq(adSecurityGroups.isActive, 1));
    case "ad_distribution_lists": return db.select({ id: adDistributionLists.id, value: adDistributionLists.name }).from(adDistributionLists).where(eq(adDistributionLists.isActive, 1));
    case "ad_dynamic_distribution_lists": return db.select({ id: adDynamicDistributionLists.id, value: adDynamicDistributionLists.name }).from(adDynamicDistributionLists).where(eq(adDynamicDistributionLists.isActive, 1));
    case "shared_folders": return db.select({ id: sharedFolders.id, value: sharedFolders.name }).from(sharedFolders).where(eq(sharedFolders.isActive, 1));
  }
}

export async function GET(_req: Request, { params }: { params: Promise<{ table: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { table } = await params;

  if (!(KNOWN_TABLES as readonly string[]).includes(table)) {
    return NextResponse.json({ error: "Unknown lookup table" }, { status: 404 });
  }

  const rows = await fetchLookup(table as TableKey);
  return NextResponse.json(rows);
}
