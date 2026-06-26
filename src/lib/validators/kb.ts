import { z } from "zod";

export const createArticleSchema = z.object({
  title: z.string().min(3).max(255),
  body: z.string().min(10),
  categoryId: z.coerce.number().int().positive().optional(),
  visibility: z.enum(["All Staff", "Supervisors+", "IT Only"]),
  status: z.enum(["draft", "active", "archive"]).default("draft"),
  tagIds: z.array(z.coerce.number().int().positive()).default([]),
  keywords: z.array(z.string().min(1).max(100)).default([]),
});

export const updateArticleSchema = createArticleSchema.extend({
  id: z.coerce.number().int().positive(),
});

export const setArticleStatusSchema = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(["draft", "active", "archive"]),
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
export type SetArticleStatusInput = z.infer<typeof setArticleStatusSchema>;
