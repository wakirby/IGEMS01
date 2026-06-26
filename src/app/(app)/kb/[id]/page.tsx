import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { isItStaff } from "@/lib/auth/scope";
import { ROLE_SUPERVISOR, ROLE_IT_STAFF } from "@/lib/constants";
import { db } from "@/lib/db";
import { kbArticles, kbCategories, kbKeywords } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { KbArticleView } from "@/components/kb/KbArticleView";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { ContentStatus } from "@/lib/types";

export default async function KbArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getSessionUser();

  const [article] = await db
    .select({
      id: kbArticles.id,
      title: kbArticles.title,
      body: kbArticles.body,
      status: kbArticles.status,
      visibility: kbArticles.visibility,
      updatedAt: kbArticles.updatedAt,
      categoryId: kbArticles.categoryId,
    })
    .from(kbArticles)
    .where(eq(kbArticles.id, Number(id)))
    .limit(1);

  if (!article) notFound();

  // Enforce article visibility against the viewer's role.
  const minRoleForVisibility =
    article.visibility === "IT Only"
      ? ROLE_IT_STAFF
      : article.visibility === "Supervisors+"
        ? ROLE_SUPERVISOR
        : 1;
  if (user.maxRoleId < minRoleForVisibility) notFound();

  const [cat] = await db.select({ name: kbCategories.name }).from(kbCategories).where(eq(kbCategories.id, article.categoryId ?? 0)).limit(1);

  const keywords = await db.select({ keyword: kbKeywords.keyword }).from(kbKeywords).where(eq(kbKeywords.articleId, Number(id)));

  return (
    <div className="max-w-3xl flex flex-col gap-[var(--space-4)]">
      {isItStaff(user) && (
        <div className="flex justify-end">
          <Link href={`/kb/${id}/edit`} tabIndex={-1}>
            <Button variant="secondary" size="sm">Edit</Button>
          </Link>
        </div>
      )}
      <KbArticleView
        article={{
          title: article.title,
          body: article.body,
          category: cat?.name ?? "—",
          status: article.status as ContentStatus,
          tags: keywords.map((k) => k.keyword),
          updatedAt: (article.updatedAt as Date).toISOString(),
        }}
      />
    </div>
  );
}
