import { Button } from "@ui"

interface HeroProps {
    title: string
    subtitle?: string
    image?: string
    buttonText?: string
    onButtonClick?: () => void
    centered?: boolean
}

export const Hero = ({ title, subtitle, image, buttonText, onButtonClick, centered = true }: HeroProps) => {
    return (
        <div
            className="hero min-h-64"
            style={image ? { backgroundImage: `url(${image})` } : undefined}
        >
            {image && <div className="hero-overlay bg-opacity-60" />}
            <div className={`hero-content ${centered ? "text-center" : ""}`}>
                <div className="max-w-md">
                    <h1 className="text-5xl font-bold">{title}</h1>
                    {subtitle && (
                        <p className="py-6 text-base-content/70">{subtitle}</p>
                    )}
                    {buttonText && onButtonClick && (
                        <Button text={buttonText} onClick={onButtonClick} />
                    )}
                </div>
            </div>
        </div>
    )
}

// Utilisations

// Simple
{/* <Hero title="Bienvenue" subtitle="Une description courte" /> */ }

// Avec image et bouton
{/* <Hero
  title="Bienvenue"
  subtitle="Une description courte"
  image="/hero.jpg"
  buttonText="Commencer"
  onButtonClick={() => navigate("/register")}
/> */}

// Aligné à gauche
{/* <Hero title="Mon article" centered={false} /> */ }