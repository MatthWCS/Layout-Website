import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { env } from "../config/env.js"
import type { AppJwtPayload } from "../types/Express.js"

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Token missing" })
    }

    const token = authHeader.split(" ")[1]

    try {
        const decoded = jwt.verify(token, env.jwt.accessSecret) as AppJwtPayload

        // Vérification structurelle minimale du payload
        if (!decoded.id || !decoded.email || !decoded.role) {
            return res.status(401).json({ message: "Invalid Token payload" })
        }

        req.user = decoded
        return next()
    } catch (err) {
        if (err instanceof Error && err.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired", expired: true })
        }
        return res.status(401).json({ message: "Token invalid" })
    }
}

export const optionalAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization

    if (authHeader?.startsWith("Bearer ")) {
        const token = authHeader.split(" ")[1]
        try {
            const decoded = jwt.verify(token, env.jwt.accessSecret) as AppJwtPayload

            if (!decoded.id || !decoded.email || !decoded.role) {
                req.user = null
            } else {
                req.user = decoded
            }
        } catch {
            req.user = null
        }
    } else {
        req.user = null
    }
    next()
}