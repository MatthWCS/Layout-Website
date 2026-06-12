import { Role } from "../../generated/prisma/enums.js"
import { prisma } from "../lib/prisma.js"

const userSelect = {
    id: true,
    email: true,
    username: true,
    firstName: true,
    lastName: true,
    role: true,
    isActive: true,
    createdAt: true,
    updatedAt: true,
} as const

export type UserResult = Awaited<
    ReturnType<typeof UserModel.findById>
>

export type UserListResult = Awaited<
    ReturnType<typeof UserModel.findAll>
>

export class UserModel {

    static async findAll() {
        return await prisma.user.findMany({
            select: userSelect,
        })
    }

    static async findById(id: number) {
        return await prisma.user.findUnique({
            where: { id },
            select: userSelect,
        })
    }

    static async findByEmail(email: string) {
        return await prisma.user.findUnique({
            where: { email },
        })
    }

    static async findByUsername(username: string) {
        return await prisma.user.findUnique({
            where: { username },
        })
    }

    static async create(data: {
        email: string,
        password: string
        username: string,
        firstName?: string,
        lastName?: string,
        isActive?: boolean,
        role?: Role
    }) {
        return await prisma.user.create({ data, select: userSelect })
    }

    static async update(id: number, data: {
        password?: string,
        username?: string,
        firstName?: string,
        lastName?: string,
        role?: Role,
    }) {
        return await prisma.user.update({ where: { id }, data, select: userSelect })
    }

    static async disactivate(id: number) {
        return await prisma.user.update({
            where: { id },
            data: { isActive: false }
        })
    }

    static async reactivate(id: number) {
        return await prisma.user.update({
            where: { id },
            data: { isActive: true }
        })
    }

    static async remove(id: number) {
        return await prisma.user.delete({ where: { id } })
    }

}
