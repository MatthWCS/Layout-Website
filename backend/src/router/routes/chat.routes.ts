import { Router } from "express"
import { authMiddleware } from "../../middlewares/auth.middleware.js"
import { ChatController } from "../../controllers/chat.controller.js"

export const chatRoutes = Router()

chatRoutes.use(authMiddleware)

chatRoutes.get("/global", ChatController.getGlobalMessages)
chatRoutes.get("/conversations", ChatController.getConversations)
chatRoutes.get("/conversations/:id/messages", ChatController.getConversationMessages)