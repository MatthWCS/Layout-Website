import { Router } from "express"
import { ContactController } from "../../controllers/contact.controller.js"

export const contactRoutes = Router()

contactRoutes.post("/", ContactController.send)