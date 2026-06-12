import type { Request, Response, NextFunction } from "express"
import { ChatService } from "../services/chat.service.js"

type IdParam = { id: string }

export class ChatController {

    static async getGlobalMessages(req: Request, res: Response, next: NextFunction) {
        try {
            const messages = await ChatService.getGlobalMessages()
            res.json({ data: messages })
        } catch (err) { next(err) }
    }

    static async getConversations(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = parseInt(req.user!.id, 10)
            const conversations = await ChatService.getConversations(userId)
            res.json({ data: conversations })
        } catch (err) { next(err) }
    }

    static async getConversationMessages(req: Request<IdParam>, res: Response, next: NextFunction) {
        try {
            const userId = parseInt(req.user!.id, 10)
            const conversationId = parseInt(req.params.id)
            if (isNaN(conversationId)) return res.status(400).json({ error: "ID invalide" })
            const messages = await ChatService.getConversationMessages(userId, conversationId)
            res.json({ data: messages })
        } catch (err) { next(err) }
    }

}