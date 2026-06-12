import { z } from "zod"

export const contactSchema = z.object({
    name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    email: z.email("Email invalide"),
    subject: z.string().min(3, "Le sujet doit contenir au moins 3 caractères"),
    message: z.string().min(20, "Le message doit contenir au moins 20 caractères").max(2000, "Le message ne peut pas dépasser 2000 caractères"),
})

export type ContactInput = z.infer<typeof contactSchema>