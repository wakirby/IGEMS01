import { z } from "zod";

export const updateSlaTargetsSchema = z.object({
  policies: z.array(
    z.object({
      priorityId: z.coerce.number().int().positive(),
      // Minimum 15 minutes (0.25h) for response
      responseHours: z.coerce.number().min(0.25),
      // Resolution must be at least response + 1h — enforced in the action
      resolutionHours: z.coerce.number().min(0.5),
    })
  ),
});

export type UpdateSlaTargetsInput = z.infer<typeof updateSlaTargetsSchema>;
