import { z } from "zod"

export const passwordSchema = z.string()
    .min(8, "Minimum 8 caractères")
    .max(72, "Maximum 72 caractères")
    .regex(/[A-Z]/, "Au moins une majuscule")
    .regex(/[0-9]/, "Au moins un chiffre")
    .regex(/[^a-zA-Z0-9]/, "Au moins un caractère spécial")