import { Request, Response, NextFunction } from "express"
import type { Role } from "../../generated/prisma/enums.js"

// Vérifie que l'utilisateur a le rôle requis
export const requireRole = (...roles: Role[]) => (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
        return res.status(401).json({ message: "Not allowed" })
    }

    if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Access denied" })
    }

    return next()
}

export const requireSuperAdmin = requireRole("SUPERADMIN" as Role)
export const requireAdmin = requireRole("SUPERADMIN" as Role, "ADMIN" as Role)
export const requireModerator = requireRole("SUPERADMIN" as Role, "ADMIN" as Role, "MODERATOR" as Role)