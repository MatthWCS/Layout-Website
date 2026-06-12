import { Link } from "react-router-dom"

interface FooterLink {
    label: string
    path: string
}

interface FooterProps {
    logo: string
    description: string
    legalLinks: FooterLink[]
    navLinks: FooterLink[]
    copyright: string
}

export const Footer = ({ logo, description, legalLinks, navLinks, copyright }: FooterProps) => {
    return (
        <footer className="footer footer-center bg-base-200 text-base-content p-10 gap-10">
            <div className="footer grid-flow-col gap-10 w-full">
                {/* Logo + description */}
                <div className="flex flex-col gap-2">
                    <Link to="/" className="text-xl font-bold">{logo}</Link>
                    <p className="text-base-content/60 max-w-xs">{description}</p>
                </div>

                {/* Infos légales */}
                <div>
                    <span className="footer-title">Infos Légal</span>
                    <ul className="flex flex-col gap-2">
                        {legalLinks.map((link, index) => (
                            <li key={index}>
                                <Link to={link.path} className="link link-hover">{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Liens */}
                <div>
                    <span className="footer-title">Navigation</span>
                    <ul className="flex flex-col gap-2">
                        {navLinks.map((link, index) => (
                            <li key={index}>
                                <Link to={link.path} className="link link-hover">{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-base-300 w-full pt-4 text-center text-base-content/60 text-sm">
                <p>{copyright}</p>
            </div>
        </footer>
    )
}

// Utilisation

{/* <Footer
  logo="MonApp"
  description="Une description courte de l'application."
  legalLinks={[
    { label: "Mentions légales", path: "/mentions-legales" },
    { label: "Politique de confidentialité", path: "/confidentialite" },
    { label: "CGU", path: "/cgu" }
  ]}
  navLinks={[
    { label: "Accueil", path: "/" },
    { label: "À propos", path: "/about" },
    { label: "Contact", path: "/contact" }
  ]}
  copyright="© 2026 MonApp. Tous droits réservés."
/> */}