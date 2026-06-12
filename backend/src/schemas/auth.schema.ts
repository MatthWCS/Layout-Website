import { z } from "zod"
import { passwordSchema } from "./shared.schema.js"

export const loginSchema = z.object({
    email: z.email("Format d'e-mail invalide"),
    password: z.string().min(1, "Mot de passe requis"),
})

export const refreshSchema = z.object({
    refreshToken: z.string().min(1, "Refresh token requis"),
})

export const registerSchema = z.object({
    email: z.email("Format d'e-mail invalide"),
    password: passwordSchema,
    username: z.string().min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères"),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
})

export const updateMeSchema = z.object({
    username: z.string().min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères").optional(),
    firstName: z.string().min(2).max(20).optional(),
    lastName: z.string().min(2).max(20).optional(),
})

export const updateMePwdSchema = z.object({
    currentPassword: z.string().min(1, "Mot de passe actuel requis"),
    newPassword: passwordSchema,
})

export type LoginInput = z.infer<typeof loginSchema>
export type RefreshInput = z.infer<typeof refreshSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type UpdateMeInput = z.infer<typeof updateMeSchema>
export type UpdateMePwdInput = z.infer<typeof updateMePwdSchema>