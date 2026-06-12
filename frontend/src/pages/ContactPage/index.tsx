import { Layout, PageWrapper } from "@layout"
import { Hero, LoginForm, RegisterForm, Form } from "@shared"
import { useSendContactMutation } from "@apiSlice"
import { navLinks, footerLegalLinks, footerNavLinks } from "@constants"
import { toast } from "react-toastify"
import { getErrorMessage, getSuccessMessage } from "@utils"

export const ContactPage = () => {
    const [sendContact, { isLoading }] = useSendContactMutation()

    const handleSubmit = async (values: Record<string, string | boolean | number>) => {
        try {
            const result = await sendContact({
                name: values.name as string,
                email: values.email as string,
                subject: values.subject as string,
                message: values.message as string,
            }).unwrap()
            toast.success(getSuccessMessage(result, "Message envoyé avec succès !"))
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur lors de l'envoi du message"))
        }
    }

    return (
        <Layout
            headerProps={{
                logo: "MonApp",
                links: navLinks,
                loginContent: <LoginForm />,
                registerContent: <RegisterForm />,
            }}
            footerProps={{
                logo: "MonApp",
                description: "Une application moderne et performante.",
                legalLinks: footerLegalLinks,
                navLinks: footerNavLinks,
                copyright: "© 2026 MonApp. Tous droits réservés.",
            }}
        >
            <Hero
                title="Contactez-nous"
                subtitle="Une question, une suggestion ? Nous sommes à votre écoute."
            />
            <PageWrapper>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">

                    {/* Infos statiques */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold">Nos coordonnées</h2>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">📍</span>
                                <div>
                                    <p className="font-semibold">Adresse</p>
                                    <p className="text-base-content/60">123 Rue de l'Application, 75000 Paris</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">📧</span>
                                <div>
                                    <p className="font-semibold">Email</p>
                                    <p className="text-base-content/60">contact@monapp.fr</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">📞</span>
                                <div>
                                    <p className="font-semibold">Téléphone</p>
                                    <p className="text-base-content/60">+33 1 23 45 67 89</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">🕒</span>
                                <div>
                                    <p className="font-semibold">Horaires</p>
                                    <p className="text-base-content/60">Lundi – Vendredi : 8h30 – 12h / 13h30 - 17h</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Formulaire */}
                    <Form
                        title="Envoyer un message"
                        submitText={isLoading ? "Envoi en cours..." : "Envoyer"}
                        resetOnSubmit
                        onSubmit={handleSubmit}
                        fields={[
                            { name: "name", label: "Nom complet", type: "text" },
                            { name: "email", label: "Email", type: "email" },
                            { name: "subject", label: "Sujet", type: "text" },
                            { name: "message", label: "Message", type: "textarea" },
                        ]}
                    />

                </div>
            </PageWrapper>
        </Layout>
    )
}