import { Layout, PageWrapper } from "@layout"
import { Badge } from "@ui"
import { Card, LoginForm, RegisterForm } from "@shared"
import { useAuth } from "@hooks"
import { footerLegalLinks, footerNavLinks, sidebarLinks } from "@constants"

const stats = [
    { title: "Utilisateurs", content: "1 204 utilisateurs enregistrés." },
    { title: "Sessions actives", content: "87 sessions en cours." },
    { title: "Erreurs", content: "2 erreurs détectées aujourd'hui." },
]

export const DashboardPage = () => {
    const { user } = useAuth()

    return (
        <Layout
            headerProps={{
                logo: "MonApp",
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
            sidebarProps={{
                links: sidebarLinks,
                user: {
                    name: user?.email ?? "Utilisateur",
                    role: user?.role ?? "—",
                    initials: user?.email?.slice(0, 2).toUpperCase() ?? "??",
                },
            }}
        >
            <PageWrapper>
                <div className="flex items-center gap-4 mb-8">
                    <h1 className="text-2xl font-bold">Dashboard</h1>
                    {user?.role && <Badge text={user.role} variant="primary" />}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <Card key={index} title={stat.title} content={stat.content} />
                    ))}
                </div>
            </PageWrapper>
        </Layout>
    )
}