import { z } from "zod";

export const createEmployeeSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  displayName: z.string().min(1).max(200),
  email: z.string().email().max(255).optional().or(z.literal("")),
  phone: z.string().max(50).optional(),
  departmentId: z.coerce.number().int().positive().optional(),
  jobTitleId: z.coerce.number().int().positive().optional(),
  locationId: z.coerce.number().int().positive().optional(),
  managerId: z.coerce.number().int().positive().optional(),
  hireDate: z.string().optional(),
  status: z.enum(["Active", "Inactive", "On Leave", "Terminated"]).default("Active"),
  employeeNumber: z.string().max(50).optional(),
});

export const updateEmployeeSchema = createEmployeeSchema.extend({
  id: z.coerce.number().int().positive(),
});

export const setEmployeeRolesSchema = z.object({
  employeeId: z.coerce.number().int().positive(),
  roles: z.array(
    z.object({
      roleId: z.coerce.number().int().min(1).max(5),
      departmentId: z.coerce.number().int().positive().optional(),
    })
  ),
});

export const setEmployeeStatusSchema = z.object({
  employeeId: z.coerce.number().int().positive(),
  status: z.enum(["Active", "Inactive", "On Leave", "Terminated"]),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
export type SetEmployeeRolesInput = z.infer<typeof setEmployeeRolesSchema>;
export type SetEmployeeStatusInput = z.infer<typeof setEmployeeStatusSchema>;
