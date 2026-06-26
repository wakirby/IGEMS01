"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { kbArticles, kbKeywords } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { ROLE_IT_STAFF } from "@/lib/constants";
import { createArticleSchema } from "@/lib/validators/kb";
import { auditLog } from "@/lib/audit";

export async function createArticle(formData: FormData): Promise<void> {
  const user = await requireRole(ROLE_IT_STAFF);

  const parsed = createArticleSchema.safeParse({
    title: formData.get("title"),
    body: formData.get("body"),
    categoryId: formData.get("categoryId") || undefined,
    visibility: formData.get("visibility") ?? "All Staff",
    status: formData.get("status") ?? "draft",
    tagIds: formData.getAll("tagIds").map(Number).filter(Boolean),
    keywords: formData.getAll("keywords").filter(Boolean).map(String),
  });

  if (!parsed.success) return;

  const [result] = await db.insert(kbArticles).values({
    title: parsed.data.title,
    body: parsed.data.body,
    categoryId: parsed.data.categoryId,
    authorId: user.id,
    visibility: parsed.data.visibility as "All Staff" | "Supervisors+" | "IT Only",
    status: parsed.data.status,
    publishedAt: parsed.data.status === "active" ? new Date() : undefined,
  });

  const articleId = (result as { insertId: number }).insertId;

  if (parsed.data.keywords.length > 0) {
    await db.insert(kbKeywords).values(
      parsed.data.keywords.map((k) => ({ articleId, keyword: k }))
    );
  }

  await auditLog({ performedById: user.id, tableName: "kb_articles", recordId: articleId, action: "CREATE" });
  redirect(`/kb/${articleId}`);
}

export async function updateArticle(formData: FormData): Promise<void> {
  const user = await requireRole(ROLE_IT_STAFF);
  const id = Number(formData.get("id"));
  if (!id) return;

  const parsed = createArticleSchema.safeParse({
    title: formData.get("title"),
    body: formData.get("body"),
    categoryId: formData.get("categoryId") || undefined,
    visibility: formData.get("visibility") ?? "All Staff",
    status: formData.get("status") ?? "draft",
    tagIds: formData.getAll("tagIds").map(Number).filter(Boolean),
    keywords: formData.getAll("keywords").filter(Boolean).map(String),
  });

  if (!parsed.success) return;

  await db.update(kbArticles).set({
    title: parsed.data.title,
    body: parsed.data.body,
    categoryId: parsed.data.categoryId,
    visibility: parsed.data.visibility as "All Staff" | "Supervisors+" | "IT Only",
    status: parsed.data.status,
    updatedAt: new Date(),
  }).where(eq(kbArticles.id, id));

  await db.delete(kbKeywords).where(eq(kbKeywords.articleId, id));
  if (parsed.data.keywords.length > 0) {
    await db.insert(kbKeywords).values(
      parsed.data.keywords.map((k) => ({ articleId: id, keyword: k }))
    );
  }

  revalidatePath(`/kb/${id}`);
  redirect(`/kb/${id}`);
}
