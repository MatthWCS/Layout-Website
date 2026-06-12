import type { Server, Socket } from "socket.io"
import { prisma } from "../lib/prisma.js"

export const registerHandlers = (io: Server, socket: Socket): void => {
    const userId = parseInt(socket.user.id, 10)

    // ─── Chat global ────────────────────────────────────────────────────────

    socket.on("global:join", async () => {
        socket.join("global")

        const history = await prisma.message.findMany({
            where: { conversationId: null },
            orderBy: { createdAt: "asc" },
            take: 50,
            include: {
                sender: {
                    select: { id: true, username: true, firstName: true, lastName: true },
                },
            },
        })

        socket.emit("global:history", history)
    })

    socket.on("global:message", async (content: string) => {
        if (!content?.trim()) return

        const message = await prisma.message.create({
            data: {
                content: content.trim(),
                senderId: userId,
            },
            include: {
                sender: {
                    select: { id: true, username: true, firstName: true, lastName: true },
                },
            },
        })

        io.to("global").emit("global:message", message)
    })

    // ─── Conversations privées ───────────────────────────────────────────────

    socket.on("conversation:join", async (conversationId: number) => {
        const participant = await prisma.conversationParticipant.findUnique({
            where: {
                userId_conversationId: {
                    userId,
                    conversationId,
                },
            },
        })

        if (!participant) {
            socket.emit("error", { message: "Accès refusé à cette conversation" })
            return
        }

        socket.join(`conversation:${conversationId}`)

        const history = await prisma.message.findMany({
            where: { conversationId },
            orderBy: { createdAt: "asc" },
            take: 50,
            include: {
                sender: {
                    select: { id: true, username: true, firstName: true, lastName: true },
                },
            },
        })

        socket.emit("conversation:history", { conversationId, messages: history })
    })

    socket.on("conversation:message", async ({ conversationId, content }: { conversationId: number, content: string }) => {
        if (!content?.trim()) return

        const participant = await prisma.conversationParticipant.findUnique({
            where: {
                userId_conversationId: {
                    userId,
                    conversationId,
                },
            },
        })

        if (!participant) {
            socket.emit("error", { message: "Accès refusé à cette conversation" })
            return
        }

        const message = await prisma.message.create({
            data: {
                content: content.trim(),
                senderId: userId,
                conversationId,
            },
            include: {
                sender: {
                    select: { id: true, username: true, firstName: true, lastName: true },
                },
            },
        })

        io.to(`conversation:${conversationId}`).emit("conversation:message", message)
    })

    socket.on("conversation:create", async (targetUserId: number) => {
        const existing = await prisma.conversation.findFirst({
            where: {
                AND: [
                    { participants: { some: { userId } } },
                    { participants: { some: { userId: targetUserId } } },
                ],
            },
            include: { participants: true },
        })

        if (existing && existing.participants.length === 2) {
            socket.emit("conversation:created", existing)
            return
        }

        const conversation = await prisma.conversation.create({
            data: {
                participants: {
                    create: [
                        { userId },
                        { userId: targetUserId },
                    ],
                },
            },
            include: { participants: true },
        })

        socket.emit("conversation:created", conversation)
    })
}