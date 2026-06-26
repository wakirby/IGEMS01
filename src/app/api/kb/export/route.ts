import { getSessionUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { kbArticles, kbCategories } from "@/lib/db/schema";
import { eq, inArray } from "drizzle-orm";
import { toCsv, csvResponse } from "@/lib/csv";
import { formatDateTime } from "@/lib/format";
import { isItStaff, isSupervisor } from "@/lib/auth/scope";

type KbVisibility = "All Staff" | "Supervisors+" | "IT Only";

function visibleTo(user: Awaited<ReturnType<typeof getSessionUser>>): KbVisibility[] {
  if (isItStaff(user)) return ["All Staff", "Supervisors+", "IT Only"];
  if (isSupervisor(user)) return ["All Staff", "Supervisors+"];
  return ["All Staff"];
}

export async function GET() {
  const user = await getSessionUser();

  const rows = await db
    .select({
      title: kbArticles.title,
      status: kbArticles.status,
      visibility: kbArticles.visibility,
      categoryName: kbCategories.name,
      updatedAt: kbArticles.updatedAt,
    })
    .from(kbArticles)
    .leftJoin(kbCategories, eq(kbCategories.id, kbArticles.categoryId))
    .where(inArray(kbArticles.visibility, visibleTo(user)))
    .limit(2000);

  const headers = ["Title", "Status", "Visibility", "Category", "Updated At"];
  const data = rows.map((r) => [r.title, r.status, r.visibility ?? "", r.categoryName ?? "", formatDateTime(r.updatedAt as Date)]);
  return csvResponse("kb-export.csv", toCsv(headers, data));
}
