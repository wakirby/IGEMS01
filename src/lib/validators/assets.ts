import { z } from "zod";

export const createAssetSchema = z.object({
  assetTag: z.string().min(1).max(50),
  equipmentCatalogId: z.coerce.number().int().positive(),
  serialNumber: z.string().max(100).optional(),
  make: z.string().max(100).optional(),
  model: z.string().max(100).optional(),
  locationId: z.coerce.number().int().positive().optional(),
  isRemote: z.boolean().default(false),
  status: z
    .enum(["Available", "Assigned", "In Repair", "Retired"])
    .default("Available"),
  purchaseDate: z.string().optional(),
  warrantyExpires: z.string().optional(),
  notes: z.string().optional(),
});

export const updateAssetSchema = createAssetSchema.extend({
  id: z.coerce.number().int().positive(),
});

export const assignAssetSchema = z.object({
  assetId: z.coerce.number().int().positive(),
  employeeId: z.coerce.number().int().positive(),
  isRemoteDeployment: z.boolean().default(false),
  remoteLocationNotes: z.string().max(255).optional(),
  notes: z.string().optional(),
});

export const returnAssetSchema = z.object({
  assignmentId: z.coerce.number().int().positive(),
});

export const changeAssetStatusSchema = z.object({
  assetId: z.coerce.number().int().positive(),
  status: z.enum(["Available", "Assigned", "In Repair", "Retired"]),
});

export type CreateAssetInput = z.infer<typeof createAssetSchema>;
export type UpdateAssetInput = z.infer<typeof updateAssetSchema>;
export type AssignAssetInput = z.infer<typeof assignAssetSchema>;
export type ReturnAssetInput = z.infer<typeof returnAssetSchema>;
export type ChangeAssetStatusInput = z.infer<typeof changeAssetStatusSchema>;
