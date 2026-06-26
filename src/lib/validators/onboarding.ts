import { z } from "zod";

export const startOnboardingSchema = z.object({
  employeeId: z.coerce.number().int().positive(),
  checklistId: z.coerce.number().int().positive(),
});

export const toggleOnboardingTaskSchema = z.object({
  instanceTaskId: z.coerce.number().int().positive(),
  isCompleted: z.boolean(),
});

export const startOffboardingSchema = z.object({
  employeeId: z.coerce.number().int().positive(),
  checklistId: z.coerce.number().int().positive(),
  departureDate: z.string().optional(),
});

export const toggleOffboardingTaskSchema = z.object({
  instanceTaskId: z.coerce.number().int().positive(),
  isCompleted: z.boolean(),
});

export type StartOnboardingInput = z.infer<typeof startOnboardingSchema>;
export type ToggleOnboardingTaskInput = z.infer<typeof toggleOnboardingTaskSchema>;
export type StartOffboardingInput = z.infer<typeof startOffboardingSchema>;
export type ToggleOffboardingTaskInput = z.infer<typeof toggleOffboardingTaskSchema>;
