import { getSessionUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { kbArticles, kbCategories } from "@/lib/db/schema";
import { eq, and, like, or } from "drizzle-orm";
import { KbTable } from "@/components/kb/KbTable";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { isItStaff } from "@/lib/auth/scope";
import type { ContentStatus } from "@/lib/types";

export default async function KbPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; category?: string }>;
}) {
  const user = await getSessionUser();
  const params = await searchParams;

  const conditions = [];
  if (params.status) conditions.push(eq(kbArticles.status, params.status as "draft" | "active" | "archive"));
  else conditions.push(eq(kbArticles.status, "active"));
  if (params.category) conditions.push(eq(kbArticles.categoryId, Number(params.category)));

  const rows = await db
    .select({
      id: kbArticles.id,
      title: kbArticles.title,
      status: kbArticles.status,
      visibility: kbArticles.visibility,
      updatedAt: kbArticles.updatedAt,
      categoryId: kbArticles.categoryId,
    })
    .from(kbArticles)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .limit(50);

  const categoryIds = Array.from(new Set(rows.map((r) => r.categoryId).filter(Boolean) as number[]));
  const catMap: Record<number, string> = {};
  if (categoryIds.length > 0) {
    const cats = await db.select({ id: kbCategories.id, name: kbCategories.name }).from(kbCategories);
    cats.forEach((c) => { catMap[c.id] = c.name; });
  }

  const articles = rows.map((r) => ({
    id: String(r.id),
    title: r.title,
    category: catMap[r.categoryId ?? 0] ?? "—",
    status: r.status as ContentStatus,
    visibility: r.visibility ?? "All Staff",
    updatedAt: (r.updatedAt as Date).toISOString(),
  }));

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">Knowledge Base</h1>
        {isItStaff(user) && (
          <Link href="/kb/new" tabIndex={-1}>
            <Button>New Article</Button>
          </Link>
        )}
      </div>
      <Card padded={false}>
        <CardHeader title="Articles" />
        <CardBody className="p-0">
          <KbTable articles={articles} />
        </CardBody>
      </Card>
    </div>
  );
}
