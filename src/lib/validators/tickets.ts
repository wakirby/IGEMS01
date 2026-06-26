import { z } from "zod";

export const createTicketSchema = z.object({
  subject: z.string().min(3).max(255),
  description: z.string().min(10),
  categoryId: z.coerce.number().int().positive(),
  priorityId: z.coerce.number().int().positive(),
  departmentId: z.coerce.number().int().positive().optional(),
});

export const assignTicketSchema = z.object({
  ticketId: z.coerce.number().int().positive(),
  assignedToId: z.coerce.number().int().positive(),
});

export const changeStatusSchema = z.object({
  ticketId: z.coerce.number().int().positive(),
  statusId: z.coerce.number().int().min(1).max(7),
});

export const addCommentSchema = z.object({
  ticketId: z.coerce.number().int().positive(),
  body: z.string().min(1).max(10000),
  isInternal: z.boolean().default(false),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type AssignTicketInput = z.infer<typeof assignTicketSchema>;
export type ChangeStatusInput = z.infer<typeof changeStatusSchema>;
export type AddCommentInput = z.infer<typeof addCommentSchema>;
