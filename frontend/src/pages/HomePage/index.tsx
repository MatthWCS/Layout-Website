import { Layout, PageWrapper } from "@layout"
import { Hero, Card, RegisterForm, LoginForm } from "@shared"
import { navLinks, footerLegalLinks, footerNavLinks, authLinks } from "@constants"

const cards = [
    { title: "Fonctionnalité 1", content: "Description de la fonctionnalité 1." },
    { title: "Fonctionnalité 2", content: "Description de la fonctionnalité 2." },
    { title: "Fonctionnalité 3", content: "Description de la fonctionnalité 3." },
]

export const HomePage = () => {
    return (
        <Layout
            headerProps={{
                logo: "MonApp",
                links: navLinks,
                authLinks: authLinks,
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
                title="Bienvenue sur MonApp"
                subtitle="Une application moderne et performante."
                buttonText="Commencer"
                onButtonClick={() => { }}
            />
            <PageWrapper>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    {cards.map((card, index) => (
                        <Card key={index} title={card.title} content={card.content} />
                    ))}
                </div>
            </PageWrapper>
        </Layout>
    )
}