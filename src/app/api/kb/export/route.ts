import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { kbArticles, kbCategories } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { toCsv, csvResponse } from "@/lib/csv";
import { formatDateTime } from "@/lib/format";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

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
    .limit(2000);

  const headers = ["Title", "Status", "Visibility", "Category", "Updated At"];
  const data = rows.map((r) => [r.title, r.status, r.visibility ?? "", r.categoryName ?? "", formatDateTime(r.updatedAt as Date)]);
  return csvResponse("kb-export.csv", toCsv(headers, data));
}
