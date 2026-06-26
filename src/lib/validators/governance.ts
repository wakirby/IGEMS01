import { z } from "zod";

export const createProfileSchema = z.object({
  profileName: z.string().min(1).max(150),
  seatCount: z.coerce.number().int().nonnegative().optional(),
  costPerSeat: z.coerce.number().nonnegative().optional(),
  jobTitleId: z.coerce.number().int().positive().optional(),
  departmentId: z.coerce.number().int().positive().optional(),
  defaultOnboardingChecklistId: z.coerce.number().int().positive().optional(),
  defaultOffboardingChecklistId: z.coerce.number().int().positive().optional(),
  vpnAccess: z.boolean().default(false),
  remoteAccess: z.boolean().default(false),
  mfaRequired: z.boolean().default(true),
  notes: z.string().optional(),
  status: z.enum(["draft", "active", "archive"]).default("draft"),
});

export const updateProfileSchema = createProfileSchema.extend({
  id: z.coerce.number().int().positive(),
});

export const setProfileStatusSchema = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(["draft", "active", "archive"]),
});

export const setIdsSchema = z.object({
  profileId: z.coerce.number().int().positive(),
  ids: z.array(z.coerce.number().int().positive()),
});

export const setSharedFoldersSchema = z.object({
  profileId: z.coerce.number().int().positive(),
  folders: z.array(
    z.object({
      sharedFolderId: z.coerce.number().int().positive(),
      accessLevelId: z.coerce.number().int().positive(),
    })
  ),
});

export type CreateProfileInput = z.infer<typeof createProfileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type SetProfileStatusInput = z.infer<typeof setProfileStatusSchema>;
export type SetIdsInput = z.infer<typeof setIdsSchema>;
export type SetSharedFoldersInput = z.infer<typeof setSharedFoldersSchema>;
