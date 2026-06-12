import { Request, Response, NextFunction } from "express"
import { UserService } from "../services/user.service.js"
import { adminUpdateRoleSchema, type CreateUserInput, type UpdateUserInput } from "../schemas/user.schema.js"
import { adminUpdateUserSchema, adminUpdateUserPwdSchema } from "../schemas/user.schema.js"

type IdParam = { id: string }

export class UserController {

    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const users = await UserService.findAll()
            res.json({ data: users })
        } catch (err) { next(err) }
    }

    static async getOne(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            const user = await UserService.findById(id)
            res.json({ data: user })
        } catch (err) { next(err) }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const newUser = await UserService.create(req.body as CreateUserInput)
            res.status(201).json({ data: newUser })
        } catch (err) { next(err) }
    }

    static async activate(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            await UserService.activate(id, req.user!.role)
            return res.status(200).json({ message: "Compte activé" })
        } catch (err) { next(err) }
    }

    static async disactivate(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            await UserService.disactivate(id, req.user!.role)
            return res.status(200).json({ message: "Compte désactivé" })
        } catch (err) { next(err) }
    }

    static async update(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            const updatedUser = await UserService.update(id, req.body as UpdateUserInput)
            return res.status(200).json({ data: updatedUser })
        } catch (err) { next(err) }
    }

    static async adminUpdateUser(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            console.log("body", req.body)
            const data = adminUpdateUserSchema.parse(req.body)
            console.log("data", data)
            const updatedUser = await UserService.adminUpdateUser(id, data, req.user!.role)
            return res.status(200).json({ message: "Utilisateur mis à jour", data: updatedUser })
        } catch (err) {
            console.log("err", err)
            return next(err)
        }
    }

    static async adminUpdateUserPwd(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            const data = adminUpdateUserPwdSchema.parse(req.body)
            await UserService.adminUpdateUserPwd(id, data, req.user!.role)
            return res.status(200).json({ message: "Mot de passe mis à jour" })
        } catch (err) { next(err) }
    }

    static async adminUpdateRole(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            const data = adminUpdateRoleSchema.parse(req.body)
            const user = await UserService.adminUpdateRole(id, data, req.user!.id, req.user!.role)
            return res.status(200).json({ message: "Rôle mis à jour", user })
        } catch (err) { return next(err) }
    }

    static async remove(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            if (isNaN(id)) return res.status(400).json({ error: "ID invalide" })
            await UserService.remove(id, req.user!.role)
            res.status(204).send()
        } catch (err) { next(err) }
    }

}