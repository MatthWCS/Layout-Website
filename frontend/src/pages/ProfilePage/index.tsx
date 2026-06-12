import { Layout, PageWrapper } from "@layout"
import { UpdateProfilForm, UpdatePasswordForm, LoginForm, RegisterForm } from "@shared"
import { useAuth } from "@hooks"
import { Avatar } from "@ui"
import { navLinks, footerLegalLinks, footerNavLinks } from "@constants"

export const ProfilePage = () => {
    const { user } = useAuth()

    const initials = user?.username?.slice(0, 2).toUpperCase() ?? "??"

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
            <PageWrapper>
                <div className="flex flex-col gap-8">
                    {/* En-tête profil */}
                    <div className="flex items-center gap-4">
                        <Avatar initials={initials} size="lg" />
                        <div>
                            <h1 className="text-2xl font-bold">{user?.username}</h1>
                            <p className="text-base-content/60">{user?.email}</p>
                        </div>
                    </div>

                    {/* Formulaires */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <UpdateProfilForm />
                        <UpdatePasswordForm />
                    </div>
                </div>
            </PageWrapper>
        </Layout>
    )
}