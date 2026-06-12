import { useRegisterMutation } from "@apiSlice"
import { Form } from "@shared"
import { getErrorMessage, getSuccessMessage } from "@utils"
import { toast } from "react-toastify"

export const RegisterForm = () => {
    const [register, { isLoading }] = useRegisterMutation()

    const handleSubmit = async (values: Record<string, string | boolean | number>) => {
        try {
            const result = await register({
                email: values.email as string,
                password: values.password as string,
                username: values.username as string,
                firstName: values.firstName as string,
                lastName: values.lastName as string,
            }).unwrap()
            toast.success(getSuccessMessage(result, "Inscription réussie !"))
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur lors de l'inscription"))
        }
    }

    return (
        <Form
            resetOnSubmit
            submitText={isLoading ? "Inscription..." : "S'inscrire"}
            onSubmit={handleSubmit}
            fields={[
                { name: "email", label: "Email", type: "email" },
                { name: "password", label: "Mot de passe", type: "password" },
                { name: "username", label: "Nom d'utilisateur", type: "text" },
                { name: "firstName", label: "Prénom", type: "text" },
                { name: "lastName", label: "Nom", type: "text" },
            ]}
        />
    )
}