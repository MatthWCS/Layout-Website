import bcrypt from "bcrypt"
import { UserModel } from "../models/user.model.js"
import { NotFoundError, ConflictError, ForbiddenError } from "./app.error.js"
import { type AdminUpdateRoleInput, type CreateUserInput, type UpdateUserInput, type AdminUpdateUserInput, type AdminUpdateUserPwdInput } from "../schemas/user.schema.js"
import { Role } from "../../generated/prisma/enums.js"

const SALT_ROUNDS = 10

export class UserService {

    static async findAll() {
        return UserModel.findAll()
    }

    static async findById(id: number) {
        const user = await UserModel.findById(id)
        if (!user) throw new NotFoundError("Utilisateur introuvable")
        return user
    }

    static async create(data: CreateUserInput) {
        // Règle métier : l'email doit être unique
        const existing = await UserModel.findByEmail(data.email)
        if (existing) throw new ConflictError("Cet email est déjà utilisé")

        const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS)

        return UserModel.create({
            ...data,
            password: hashedPassword,
        })
    }

    static async activate(id: number, requesterRole: Role) {
        const target = await UserService.findById(id)
        if (target.role === "SUPERADMIN") {
            throw new ForbiddenError("Impossible d'agir sur un compte super administrateur")
        }
        if (target.role === "ADMIN" && requesterRole !== "SUPERADMIN") {
            throw new ForbiddenError("Seul un super administrateur peut agir sur un compte administrateur")
        }
        if (requesterRole === "MODERATOR" && target.role === "MODERATOR") {
            throw new ForbiddenError("Un modérateur ne peut pas agir sur un autre modérateur")
        }
        return UserModel.reactivate(id)
    }

    static async disactivate(id: number, requesterRole: Role) {
        const target = await UserService.findById(id)
        if (target.role === "SUPERADMIN") {
            throw new ForbiddenError("Impossible d'agir sur un compte super administrateur")
        }
        if (target.role === "ADMIN" && requesterRole !== "SUPERADMIN") {
            throw new ForbiddenError("Seul un super administrateur peut agir sur un compte administrateur")
        }
        if (requesterRole === "MODERATOR" && target.role === "MODERATOR") {
            throw new ForbiddenError("Un modérateur ne peut pas agir sur un autre modérateur")
        }
        return UserModel.disactivate(id)
    }

    static async update(id: number, data: UpdateUserInput) {
        // Vérifier que l'utilisateur existe avant de modifier
        await UserService.findById(id)
        const payload = { ...data }
        if (payload.password) {
            payload.password = await bcrypt.hash(payload.password, SALT_ROUNDS)
        }
        return UserModel.update(id, payload)
    }

    static async adminUpdateUser(id: number, data: AdminUpdateUserInput, requesterRole: Role) {
        const target = await UserService.findById(id)
        if (target.role === "SUPERADMIN") {
            throw new ForbiddenError("Impossible de modifier un compte super administrateur")
        }
        if (target.role === "ADMIN" && requesterRole !== "SUPERADMIN") {
            throw new ForbiddenError("Seul un super administrateur peut modifier un compte administrateur")
        }
        if (requesterRole === "MODERATOR" && target.role === "MODERATOR") {
            throw new ForbiddenError("Un modérateur ne peut pas modifier un autre modérateur")
        }

        if (data.username) {
            const existing = await UserModel.findByUsername(data.username)
            if (existing && existing.id !== id) {
                throw new ConflictError("Ce nom d'utilisateur est déjà utilisé")
            }
        }

        return UserModel.update(id, data)
    }

    static async adminUpdateUserPwd(id: number, { newPassword }: AdminUpdateUserPwdInput, requesterRole: Role) {
        const target = await UserService.findById(id)
        if (target.role === "SUPERADMIN") {
            throw new ForbiddenError("Impossible de modifier un compte super administrateur")
        }
        if (target.role === "ADMIN" && requesterRole !== "SUPERADMIN") {
            throw new ForbiddenError("Seul un super administrateur peut modifier un compte administrateur")
        }
        if (requesterRole === "MODERATOR" && target.role === "MODERATOR") {
            throw new ForbiddenError("Un modérateur ne peut pas modifier un autre modérateur")
        }

        const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS)
        return UserModel.update(id, { password: hashedPassword })
    }

    static async adminUpdateRole(id: number, { role }: AdminUpdateRoleInput, requesterId: string, requesterRole: Role) {
        // Ne peut pas changer son propre rôle
        if (id === Number(requesterId)) {
            throw new ForbiddenError("Impossible de modifier son propre rôle")
        }

        // Un MODERATOR ne peut attribuer que MODERATOR et USER
        if (requesterRole === "MODERATOR" && role === "ADMIN") {
            throw new ForbiddenError("Un modérateur ne peut pas attribuer le rôle administrateur")
        }

        const target = await UserService.findById(id)

        if (target.role === "SUPERADMIN") {
            throw new ForbiddenError("Impossible de modifier le rôle d'un super administrateur")
        }

        // Seul un SUPERADMIN peut promouvoir/rétrograder un ADMIN
        if (target.role === "ADMIN" && requesterRole !== "SUPERADMIN") {
            throw new ForbiddenError("Seul un super administrateur peut modifier le rôle d'un administrateur")
        }

        // Seul un SUPERADMIN peut attribuer le rôle ADMIN
        if (role === "ADMIN" && requesterRole !== "SUPERADMIN") {
            throw new ForbiddenError("Seul un super administrateur peut attribuer le rôle administrateur")
        }

        return UserModel.update(id, { role })
    }

    static async remove(id: number, requesterRole: Role) {
        const target = await UserService.findById(id)
        if (target.role === "SUPERADMIN") {
            throw new ForbiddenError("Impossible de supprimer un compte super administrateur")
        }
        if (target.role === "ADMIN" && requesterRole !== "SUPERADMIN") {
            throw new ForbiddenError("Seul un super administrateur peut supprimer un compte administrateur")
        }
        if (requesterRole === "MODERATOR") {
            throw new ForbiddenError("Un modérateur ne peut pas supprimer un compte")
        }
        return UserModel.remove(id)
    }

}