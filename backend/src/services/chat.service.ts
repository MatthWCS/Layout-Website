import { prisma } from "../lib/prisma.js"

const senderSelect = {
    select: { id: true, username: true, firstName: true, lastName: true },
}

export class ChatService {

    static async getGlobalMessages() {
        return prisma.message.findMany({
            where: { conversationId: null },
            orderBy: { createdAt: "asc" },
            take: 50,
            include: { sender: senderSelect },
        })
    }

    static async getConversations(userId: number) {
        return prisma.conversation.findMany({
            where: {
                participants: { some: { userId } },
            },
            include: {
                participants: {
                    include: { user: senderSelect },
                },
                messages: {
                    orderBy: { createdAt: "desc" },
                    take: 1,
                    include: { sender: senderSelect },
                },
            },
            orderBy: { updatedAt: "desc" },
        })
    }

    static async getConversationMessages(userId: number, conversationId: number) {
        const participant = await prisma.conversationParticipant.findUnique({
            where: {
                userId_conversationId: { userId, conversationId },
            },
        })

        if (!participant) {
            const err = Object.assign(new Error("Accès refusé à cette conversation"), { statusCode: 403 })
            throw err
        }

        return prisma.message.findMany({
            where: { conversationId },
            orderBy: { createdAt: "asc" },
            take: 50,
            include: { sender: senderSelect },
        })
    }

}