import { Request, Response, NextFunction } from "express"
import { AuthService } from "../services/auth.service.js"
import { loginSchema, refreshSchema, registerSchema, updateMePwdSchema, updateMeSchema } from "../schemas/auth.schema.js"

// Cookie Options
const refreshCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
}


export class AuthController {

    static async register(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password, username, firstName, lastName } = registerSchema.parse(req.body)
            const result = await AuthService.register({ email, password, username, firstName, lastName })
            return res.status(201).json({ message: "Inscription réussi, votre compte est en attente d'activation", data: result })
        } catch (err) { return next(err) }
    }

    static async login(req: Request, res: Response, next: NextFunction) {

        try {
            // recuperation de l'email et du password dans le body de la requete
            const { email, password } = loginSchema.parse(req.body)
            if (!email || !password) {
                return res.status(400).json({ message: "Email et mot de passe requis" })
            }

            const { accessToken, refreshToken, user } = await AuthService.login({ email, password })

            // Refresh token en cookie httpOnly (non accessible en JS côté client)
            res.cookie("refreshToken", refreshToken, refreshCookieOptions)

            return res.status(200).json({ message: "Authentification réussie", accessToken, user })

        } catch (err) { return next(err) }
    }

    static async refresh(req: Request, res: Response, next: NextFunction) {

        try {
            const { refreshToken } = refreshSchema.parse({ refreshToken: req.cookies?.refreshToken })
            if (!refreshToken) {
                return res.status(401).json({ message: "Jeton d'actualisation manquant" })
            }
            const { accessToken, user } = await AuthService.refresh(refreshToken)
            return res.status(200).json({ accessToken, user })

        } catch (err) { return next(err) }

    }

    static async me(req: Request, res: Response, next: NextFunction) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: "Non authentifié" })
            }
            return res.status(200).json({ user: req.user })
        } catch (err) { return next(err) }
    }

    static async updateMe(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.user?.id)
            if (!id) return res.status(401).json({ message: "Non authentifié" })
            const data = updateMeSchema.parse(req.body)
            const user = await AuthService.updateMe(id, data)
            return res.status(200).json({ message: "Profil mis à jour", user })
        } catch (err) { return next(err) }
    }

    static async updateMePwd(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.user?.id)
            if (!id) return res.status(401).json({ message: "Non authentifié" })
            const data = updateMePwdSchema.parse(req.body)
            await AuthService.updateMePwd(id, data)
            return res.status(200).json({ message: "Mot de passe mis à jour" })
        } catch (err) { return next(err) }
    }

    static async logout(_req: Request, res: Response, next: NextFunction) {
        try {
            res.clearCookie("refreshToken", refreshCookieOptions)
            return res.status(200).json({ message: "Déconnexion réussie" });
        } catch (err) { return next(err) }
    }

}