import { Request, Response, NextFunction } from "express"
import { Prisma } from "../../generated/prisma/client.js"
import { AppError } from "../services/app.error.js"
import { ZodError } from "zod"

export function errorHandler(
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
) {
    // ── Erreurs de validation Zod ─────────────────────────────────────
    if (err instanceof ZodError) {
        const firstIssue = err.issues[0]
        return res.status(400).json({
            message: firstIssue?.message || "Données invalides",
            code: "VALIDATION_ERROR",
            details: err.issues.map(e => ({
                field: e.path.join("."),
                message: e.message,
            })),
        })
    }

    // ── Erreurs métier typées (lancées par les services) ──────────────
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message, code: err.code })
    }

    // ── Erreurs Prisma connues ────────────────────────────────────────
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        switch (err.code) {
            case "P2002": return res.status(409).json({ error: "Valeur déjà utilisée", code: err.code })
            case "P2025": return res.status(404).json({ error: "Ressource introuvable", code: err.code })
            case "P2003": return res.status(400).json({ error: "Référence invalide", code: err.code })
            default: return res.status(400).json({ error: err.message, code: err.code })
        }
    }

    // ── Erreur générique ──────────────────────────────────────────────
    res.status(500).json({
        error: "Erreur interne du serveur",
        ...(process.env.NODE_ENV === "development" && { details: err.message }),
    })
}