import { Resend } from "resend"
import { env } from "../config/env.js"
import type { ContactInput } from "../schemas/contact.schema.js"

const resend = new Resend(env.resend.apiKey)

export class ContactService {

    static async sendContactEmail(data: ContactInput) {
        const { name, email, subject, message } = data

        await resend.emails.send({
            from: "Contact <onboarding@resend.dev>",
            to: env.resend.contactEmail,
            replyTo: email,
            subject: `[Contact] ${subject}`,
            html: `
                <h2>Nouveau message de contact</h2>
                <p><strong>Nom :</strong> ${name}</p>
                <p><strong>Email :</strong> ${email}</p>
                <p><strong>Sujet :</strong> ${subject}</p>
                <hr />
                <p><strong>Message :</strong></p>
                <p>${message.replace(/\n/g, "<br />")}</p>
            `,
        })
    }

}