import { z } from "zod"
import { passwordSchema } from "./shared.schema.js"

// Schéma de création — tous les champs requis sauf name
export const createUserSchema = z.object({
    email: z.email("Email invalide"),
    password: passwordSchema,
    username: z.string().min(2, "Min 2 caractères").max(100),
    firstName: z.string().min(2).max(20).optional(),
    lastName: z.string().min(2).max(20).optional(),
    role: z.enum(["SUPERADMIN", "ADMIN", "MODERATOR", "USER"]).default("USER"),
    isActive: z.boolean().default(false)
})

// Schéma de modification — tous les champs optionnels (PATCH)
export const updateUserSchema = z.object({
    password: passwordSchema.optional(),
    username: z.string().min(2).max(100).optional(),
    firstName: z.string().min(2).max(20).optional(),
    lastName: z.string().min(2).max(20).optional(),
})

export const adminUpdateUserSchema = z.object({
    username: z.string().min(2).max(100).optional(),
})

export const adminUpdateUserPwdSchema = z.object({
    newPassword: passwordSchema,
})

export const adminUpdateRoleSchema = z.object({
    role: z.enum(["SUPERADMIN", "ADMIN", "MODERATOR", "USER"]),
})

// Types inférés automatiquement depuis les schémas
export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type AdminUpdateUserInput = z.infer<typeof adminUpdateUserSchema>
export type AdminUpdateUserPwdInput = z.infer<typeof adminUpdateUserPwdSchema>
export type AdminUpdateRoleInput = z.infer<typeof adminUpdateRoleSchema>