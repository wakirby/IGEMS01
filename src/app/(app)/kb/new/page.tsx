import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { kbCategories } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { KbArticleForm } from "@/components/kb/KbArticleForm";
import { createArticle } from "../actions";
import { ROLE_IT_STAFF } from "@/lib/constants";

export default async function NewKbArticlePage() {
  await requireRole(ROLE_IT_STAFF);

  const categories = await db
    .select({ id: kbCategories.id, name: kbCategories.name })
    .from(kbCategories)
    .where(eq(kbCategories.isActive, 1));

  return (
    <div className="max-w-3xl">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">
        New KB Article
      </h1>
      <KbArticleForm
        categories={categories.map((c) => ({ value: String(c.id), label: c.name }))}
        visibilityOptions={[
          { value: "All Staff", label: "All Staff" },
          { value: "Supervisors+", label: "Supervisors+" },
          { value: "IT Only", label: "IT Only" },
        ]}
        action={createArticle}
      />
    </div>
  );
}
