import { useUpdateMeMutation } from "@apiSlice"
import { Form } from "@shared"
import { toast } from "react-toastify"
import { useAuth } from "@hooks"
import { getErrorMessage, getSuccessMessage } from "@utils"

export const UpdateProfilForm = () => {
    const { user } = useAuth()
    const [updateMe, { isLoading }] = useUpdateMeMutation()

    const handleSubmit = async (values: Record<string, string | boolean | number>) => {
        try {
            const result = await updateMe({
                username: values.username as string,
                firstName: (values.firstName as string) || undefined,
                lastName: (values.lastName as string) || undefined,
            }).unwrap()
            toast.success(getSuccessMessage(result, "Profil mis à jour !"))
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur lors de la mise à jour"))
        }
    }

    return (
        <Form
            title="Informations du profil"
            submitText={isLoading ? "Mise à jour..." : "Mettre à jour"}
            onSubmit={handleSubmit}
            fields={[
                { name: "username", label: "Nom d'utilisateur", type: "text" },
                { name: "firstName", label: "Prénom", type: "text" },
                { name: "lastName", label: "Nom", type: "text" },
            ]}
            initialValues={{
                username: user?.username ?? "",
                firstName: user?.firstName ?? "",
                lastName: user?.lastName ?? "",
            }}
        />
    )
}