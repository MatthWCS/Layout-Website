import type { Request, Response, NextFunction } from "express"
import { ContactService } from "../services/contact.service.js"
import { contactSchema } from "../schemas/contact.schema.js"

export class ContactController {

    static async send(req: Request, res: Response, next: NextFunction) {
        try {
            const data = contactSchema.parse(req.body)
            await ContactService.sendContactEmail(data)
            res.status(200).json({ message: "Message envoyé avec succès" })
        } catch (err) { next(err) }
    }

}