interface PageWrapperProps {
    children: React.ReactNode
    maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full"
    padding?: string
    className?: string
}

const maxWidthMap = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    full: "max-w-full"
}

export const PageWrapper = ({ children, maxWidth = "2xl", padding = "p-6", className = "" }: PageWrapperProps) => {
    return (
        <div className={`mx-auto w-full ${maxWidthMap[maxWidth]} ${padding} ${className}`}>
            {children}
        </div>
    )
}

// Utilisation

// Par défaut
{/* <PageWrapper>
  <p>Contenu de la page</p>
</PageWrapper> */}

// Personnalisé
{/* <PageWrapper maxWidth="lg" padding="p-10" className="bg-base-200">
  <p>Contenu de la page</p>
</PageWrapper> */}