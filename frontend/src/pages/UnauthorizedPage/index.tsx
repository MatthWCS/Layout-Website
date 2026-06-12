import { useNavigate } from "react-router-dom"
import { EmptyState } from "@ui"
import { PageWrapper } from "@layout"

export const UnauthorizedPage = () => {
    const navigate = useNavigate()

    return (
        <PageWrapper className="flex justify-center items-center min-h-screen">
            <EmptyState
                icon="🔒"
                title="Accès refusé"
                message="Vous n'avez pas les droits nécessaires pour accéder à cette page."
                buttonText="Retour à l'accueil"
                onButtonClick={() => navigate("/")}
            />
        </PageWrapper>
    )
}