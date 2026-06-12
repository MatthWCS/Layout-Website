import { useState } from "react"
import { Link } from "react-router-dom"
import { Modal, Tabs, Button } from "@ui"
import { useAuth } from "@hooks"
import { toast } from "react-toastify"

interface NavLink {
    label: string
    path: string
}

interface HeaderProps {
    logo?: string
    links?: NavLink[]
    authLinks?: NavLink[]
    loginContent: React.ReactNode
    registerContent: React.ReactNode
}

export const Header = ({ logo, links, authLinks, loginContent, registerContent }: HeaderProps) => {
    const [menuOpen, setMenuOpen] = useState(false)
    const { isAuthenticated, handleLogout } = useAuth()

    const onLogout = async () => {
        await handleLogout()
        toast.success("Déconnexion réussie")
    }

    const authTabs = [
        { label: "Connexion", content: loginContent },
        { label: "Inscription", content: registerContent }
    ]

    const authBlock = isAuthenticated ? (
        <Button text="Déconnexion" onClick={onLogout} />
    ) : (
        <Modal openButtonText="Connexion / Inscription">
            <Tabs name="auth-tabs" tabs={authTabs} />
        </Modal>
    )

    const authBlockMobile = isAuthenticated ? (
        <>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>Mon profil</Link>
            <Button text="Déconnexion" onClick={onLogout} />
        </>
    ) : (
        <Modal openButtonText="Connexion / Inscription">
            <Tabs name="auth-tabs-mobile" tabs={authTabs} />
        </Modal>
    )

    return (
        <header className="navbar bg-base-100 shadow-md px-4">
            {/* Logo */}
            <div className="navbar-start">
                {logo && (
                    <Link to="/" className="text-xl font-bold">
                        {logo}
                    </Link>
                )}
            </div>

            {/* Nav desktop */}
            <nav className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal gap-2">
                    {links?.map((link, index) => (
                        <li key={index}>
                            <Link to={link.path}>{link.label}</Link>
                        </li>
                    ))}
                    {isAuthenticated && authLinks?.map((authLink, index) => (
                        <li key={`auth-${index}`}>
                            <Link to={authLink.path}>{authLink.label}</Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Auth + burger */}
            <div className="navbar-end gap-2">
                <div className="hidden lg:block">
                    {authBlock}
                </div>

                {/* Burger mobile */}
                <button
                    className="btn btn-ghost lg:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                    </svg>
                </button>
            </div>

            {/* Nav mobile */}
            {menuOpen && (
                <div className="absolute top-16 left-0 w-full bg-base-100 shadow-md lg:hidden z-50">
                    <ul className="menu menu-vertical p-4 gap-2">
                        {links?.map((link, index) => (
                            <li key={index}>
                                <Link to={link.path} onClick={() => setMenuOpen(false)}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>{authBlockMobile}</li>
                    </ul>
                </div>
            )}
        </header>
    )
}

// Utilisation

{/* <Header
  logo="MonApp"
  links={[
    { label: "Accueil", path: "/" },
    { label: "À propos", path: "/about" },
    { label: "Contact", path: "/contact" }
  ]}
  loginContent={<p>Formulaire login</p>}
  registerContent={<p>Formulaire register</p>}
/> */}