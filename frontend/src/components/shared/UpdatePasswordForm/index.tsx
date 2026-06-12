import { useUpdateMePwdMutation } from "@apiSlice"
import { Form } from "@shared"
import { getErrorMessage, getSuccessMessage } from "@utils"
import { toast } from "react-toastify"

export const UpdatePasswordForm = () => {
    const [updateMePwd, { isLoading }] = useUpdateMePwdMutation()

    const handleSubmit = async (values: Record<string, string | boolean | number>) => {
        if (values.newPassword !== values.confirmPassword) {
            toast.error("Les mots de passe ne correspondent pas")
            return
        }

        try {
            const result = await updateMePwd({
                currentPassword: values.currentPassword as string,
                newPassword: values.newPassword as string,
            }).unwrap()
            toast.success(getSuccessMessage(result, "Mot de passe mis à jour !"))
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur lors de la mise à jour"))
        }
    }

    return (
        <Form
            title="Changer le mot de passe"
            submitText={isLoading ? "Mise à jour..." : "Mettre à jour"}
            onSubmit={handleSubmit}
            fields={[
                { name: "currentPassword", label: "Mot de passe actuel", type: "password" },
                { name: "newPassword", label: "Nouveau mot de passe", type: "password" },
                { name: "confirmPassword", label: "Confirmer le mot de passe", type: "password" },
            ]}
        />
    )
}