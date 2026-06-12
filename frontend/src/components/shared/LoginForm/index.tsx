import { useLoginMutation } from "@apiSlice"
import { Form } from "@shared"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { getErrorMessage, getSuccessMessage } from "@utils"

export const LoginForm = () => {
    const [login, { isLoading }] = useLoginMutation()
    const navigate = useNavigate()

    const handleSubmit = async (values: Record<string, string | boolean | number>) => {
        try {
            const result = await login({
                email: values.email as string,
                password: values.password as string,
            }).unwrap()
            toast.success(getSuccessMessage(result, "Connexion réussie !"))
            navigate(result.user.role === "USER" ? "/" : "/dashboard")
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur lors de la connexion"))
        }
    }

    return (
        <Form
            submitText={isLoading ? "Connexion..." : "Se connecter"}
            onSubmit={handleSubmit}
            fields={[
                { name: "email", label: "Email", type: "email" },
                { name: "password", label: "Mot de passe", type: "password" },
            ]}
        />
    )
}