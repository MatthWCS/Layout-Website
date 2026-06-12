import jwt, { type SignOptions } from "jsonwebtoken"
import type { StringValue } from "ms"
import bcrypt from "bcrypt"
import { env } from "../config/env.js"
import { UserModel } from "../models/user.model.js"
import { UnauthorizedError, NotFoundError, ConflictError } from "./app.error.js"
import { UpdateMeInput, UpdateMePwdInput, type LoginInput, type RegisterInput } from "../schemas/auth.schema.js"
import { Role } from "../../generated/prisma/enums.js"

// SignOptions

const accessOptions: SignOptions = {
    algorithm: env.jwt.algo as jwt.Algorithm,
    expiresIn: env.jwt.accessExpires as StringValue,
}

const refreshOptions: SignOptions = {
    algorithm: env.jwt.algo as jwt.Algorithm,
    expiresIn: env.jwt.refreshExpires as StringValue,
}

// Type du payload JWT

type JwtPayload = {
    id: string
    email: string
    role: Role
    username: string
    firstName: string | null
    lastName: string | null
}

// Type guard pour jwt.verify

function isJwtPayload(decoded: unknown): decoded is { id: string } {
    return (
        typeof decoded === "object" &&
        decoded !== null &&
        "id" in decoded &&
        typeof (decoded as Record<string, unknown>).id === "string"
    )
}

// Helper qui construit le payload JWT sérialisé

type UserWithRoles = {
    id: number
    email: string
    role: Role
    username: string
    firstName: string | null
    lastName: string | null
}

function buildPayload(user: UserWithRoles): JwtPayload {
    return {
        id: user.id.toString(),
        email: user.email,
        role: user.role,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName
    }
}

export class AuthService {

    static async register({ email, password, username, firstName, lastName }: RegisterInput) {
        const existing = await UserModel.findByEmail(email)
        if (existing) throw new ConflictError("Cet email est déjà utilisé")

        const hashedPassword = await bcrypt.hash(password, 10)
        return await UserModel.create({ email, password: hashedPassword, username, firstName, lastName })

    }

    static async login({ email, password }: LoginInput) {
        // On vérifie que l'utilisateur existe en base
        const user = await UserModel.findByEmail(email)
        if (!user) throw new UnauthorizedError("Email ou mot de passe incorrect")

        // On vérifie le mot de passe
        const valid = await bcrypt.compare(password, user.password)
        if (!valid) throw new UnauthorizedError("Email ou mot de passe incorrect")

        // Vérification du compte actif (isActive)
        if (!user.isActive) throw new UnauthorizedError("Ce compte a été désactivé")

        // On construit le payload
        const payload = buildPayload(user)

        // On génère les tokens
        const accessToken = jwt.sign(
            payload as object,
            env.jwt.accessSecret,
            accessOptions
        )

        const refreshToken = jwt.sign(
            { id: payload.id } as object,
            env.jwt.refreshSecret,
            refreshOptions
        )

        return { accessToken, refreshToken, user: payload }
    }

    static async refresh(refreshToken: string) {
        // On vérifiee et décode le refresh token
        let decoded: unknown
        try {
            decoded = jwt.verify(refreshToken, env.jwt.refreshSecret)
        } catch {
            throw new UnauthorizedError("Refresh token invalide ou expiré")
        }

        if (!isJwtPayload(decoded)) {
            throw new UnauthorizedError("Refresh token malformé")
        }

        // On recharge l'utilisateur depuis la BDD
        const user = await UserModel.findById(Number(decoded.id))
        if (!user) throw new NotFoundError("Utilisateur introuvable")

        // const fullUser = await UserModel.findByEmail(user.email)
        // if (!fullUser) throw new NotFoundError("Utilisateur introuvable")

        // On reconstruit le payload
        const payload = buildPayload(user)

        const accessToken = jwt.sign(
            payload as object,
            env.jwt.accessSecret,
            accessOptions
        )

        return { accessToken, user: payload }
    }

    static async updateMe(id: number, data: UpdateMeInput) {
        // Vérifie que l'utilisateur existe
        const user = await UserModel.findById(id)
        if (!user) throw new NotFoundError("Utilisateur introuvable")

        // Vérifie que le username n'est pas déjà utilisé par quelqu'un d'autre
        if (data.username) {
            const existing = await UserModel.findByUsername(data.username)
            if (existing && existing.id !== id) {
                throw new ConflictError("Ce nom d'utilisateur est déjà utilisé")
            }
        }

        return UserModel.update(id, data)
    }

    static async updateMePwd(id: number, { currentPassword, newPassword }: UpdateMePwdInput) {
        // Récupère l'utilisateur avec le password (findByEmail retourne tout)
        const user = await UserModel.findById(id)
        if (!user) throw new NotFoundError("Utilisateur introuvable")

        const fullUser = await UserModel.findByEmail(user.email)
        if (!fullUser) throw new NotFoundError("Utilisateur introuvable")

        // Vérifie l'ancien mot de passe
        const valid = await bcrypt.compare(currentPassword, fullUser.password)
        if (!valid) throw new UnauthorizedError("Mot de passe actuel incorrect")

        // Hash et mise à jour
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        return UserModel.update(id, { password: hashedPassword })
    }

    static logout() {
        return true
    }

}