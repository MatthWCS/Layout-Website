import { useNavigate } from "react-router-dom"
import { EmptyState } from "@ui"
import { PageWrapper } from "@layout"

export const NotFoundPage = () => {
    const navigate = useNavigate()

    return (
        <PageWrapper className="flex justify-center items-center min-h-screen">
            <EmptyState
                icon="🔍"
                title="Page introuvable"
                message="La page que vous recherchez n'existe pas ou a été déplacée."
                buttonText="Retour à l'accueil"
                onButtonClick={() => navigate("/")}
            />
        </PageWrapper>
    )
}