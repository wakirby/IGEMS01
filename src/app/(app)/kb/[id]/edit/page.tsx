import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { kbArticles, kbCategories, kbKeywords } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { KbArticleForm } from "@/components/kb/KbArticleForm";
import { updateArticle } from "../../actions";
import { ROLE_IT_STAFF } from "@/lib/constants";
import type { ContentStatus } from "@/lib/types";

export default async function EditKbArticlePage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(ROLE_IT_STAFF);
  const { id } = await params;

  const [article] = await db.select().from(kbArticles).where(eq(kbArticles.id, Number(id))).limit(1);
  if (!article) notFound();

  const categories = await db.select({ id: kbCategories.id, name: kbCategories.name }).from(kbCategories).where(eq(kbCategories.isActive, 1));
  const keywords = await db.select({ keyword: kbKeywords.keyword }).from(kbKeywords).where(eq(kbKeywords.articleId, Number(id)));

  const action = updateArticle.bind(null);

  return (
    <div className="max-w-3xl">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">Edit Article</h1>
      <form>
        <input type="hidden" name="id" value={id} />
      </form>
      <KbArticleForm
        categories={categories.map((c) => ({ value: String(c.id), label: c.name }))}
        visibilityOptions={[
          { value: "All Staff", label: "All Staff" },
          { value: "Supervisors+", label: "Supervisors+" },
          { value: "IT Only", label: "IT Only" },
        ]}
        defaultValues={{
          title: article.title,
          body: article.body,
          categoryId: String(article.categoryId ?? ""),
          visibility: article.visibility ?? "All Staff",
          status: article.status as ContentStatus,
          keywords: keywords.map((k) => k.keyword),
        }}
        action={action}
      />
    </div>
  );
}
