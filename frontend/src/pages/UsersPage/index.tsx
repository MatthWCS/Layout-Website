import { useState } from "react"
import { Layout, PageWrapper } from "@layout"
import { Table, Badge, Spinner, Modal, Button } from "@ui"
import { Form } from "@shared"
import { LoginForm, RegisterForm } from "@shared"
import { useAuth } from "@hooks"
import {
    useGetUsersQuery,
    useActivateUserMutation,
    useDisactivateUserMutation,
    useAdminUpdateUserMutation,
    useAdminUpdateUserPwdMutation,
    useAdminUpdateRoleMutation,
    useDeleteUserMutation,
    useCreateUserMutation,
} from "@apiSlice"
import { toast } from "react-toastify"
import { navLinks, footerLegalLinks, footerNavLinks, sidebarLinks } from "@constants"
import type { User } from "@slice"
import { getErrorMessage, getSuccessMessage } from "@utils"
import { useNavigate } from "react-router-dom"
import { useSocket } from "@context"

export const UsersPage = () => {
    const { user: me, isAdmin, isSuperAdmin } = useAuth()
    const [page, setPage] = useState(1)
    const [selectedUser, setSelectedUser] = useState<User | null>(null)
    const [modalType, setModalType] = useState<"username" | "password" | "role" | "create" | "message" | null>(null)

    const { data, isLoading } = useGetUsersQuery({ page, limit: 10 })

    const [createUser] = useCreateUserMutation()
    const [activateUser] = useActivateUserMutation()
    const [disactivateUser] = useDisactivateUserMutation()
    const [adminUpdateUser] = useAdminUpdateUserMutation()
    const [adminUpdateUserPwd] = useAdminUpdateUserPwdMutation()
    const [adminUpdateRole] = useAdminUpdateRoleMutation()
    const [deleteUser] = useDeleteUserMutation()

    const navigate = useNavigate()
    const { socket } = useSocket()

    const handleCreateUser = async (values: Record<string, string | boolean | number>) => {
        try {
            const result = await createUser({
                email: values.email as string,
                password: values.password as string,
                username: values.username as string,
                firstName: values.firstName as string || undefined,
                lastName: values.lastName as string || undefined,
                role: values.role as "SUPERADMIN" | "ADMIN" | "MODERATOR" | "USER",
                isActive: values.isActive as boolean,
            }).unwrap()
            toast.success(getSuccessMessage(result, "Utilisateur créé"))
            setModalType(null)
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur lors de la création"))
        }
    }

    const handleActivate = async (user: User) => {
        try {
            const result = await activateUser(user.id).unwrap()
            toast.success(getSuccessMessage(result, "Compte activé"))
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur"))
        }
    }

    const handleDisactivate = async (user: User) => {
        try {
            const result = await disactivateUser(user.id).unwrap()
            toast.success(getSuccessMessage(result, "Compte désactivé"))
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur"))
        }
    }

    const handleDelete = async (user: User) => {
        try {
            const result = await deleteUser(user.id).unwrap()
            toast.success(getSuccessMessage(result, "Compte supprimé"))
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur"))
        }
    }

    const handleUpdateUsername = async (values: Record<string, string | boolean | number>) => {
        console.log("values", values)
        if (!selectedUser) return
        try {
            const result = await adminUpdateUser({ id: selectedUser.id, username: values.username as string }).unwrap()
            toast.success(getSuccessMessage(result, "Nom d'utilisateur mis à jour"))
            setModalType(null)
            setSelectedUser(null)
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur"))
        }
    }

    const handleUpdatePassword = async (values: Record<string, string | boolean | number>) => {
        if (!selectedUser) return
        try {
            const result = await adminUpdateUserPwd({ id: selectedUser.id, newPassword: values.newPassword as string }).unwrap()
            toast.success(getSuccessMessage(result, "Mot de passe mis à jour"))
            setModalType(null)
            setSelectedUser(null)
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur"))
        }
    }

    const handleUpdateRole = async (values: Record<string, string | boolean | number>) => {
        if (!selectedUser) return
        try {
            const result = await adminUpdateRole({
                id: selectedUser.id,
                role: values.role as "ADMIN" | "MODERATOR" | "USER"
            }).unwrap()
            toast.success(getSuccessMessage(result, "Rôle mis à jour"))
            setModalType(null)
            setSelectedUser(null)
        } catch (err: unknown) {
            toast.error(getErrorMessage(err, "Erreur"))
        }
    }

    const columns = [
        { key: "username", label: "Nom d'utilisateur", sortable: true },
        { key: "email", label: "Email", sortable: false },
        {
            key: "role", label: "Rôle", sortable: true,
            render: (row: User) => <Badge text={row.role} variant={row.role === "ADMIN" ? "error" : row.role === "MODERATOR" ? "warning" : "success"} />
        },
        {
            key: "isActive", label: "Actif", sortable: true,
            render: (row: User) => <Badge text={row.isActive ? "Actif" : "Inactif"} variant={row.isActive ? "success" : "error"} />
        },
        { key: "createdAt", label: "Créé le", sortable: true, render: (row: User) => new Date(row.createdAt).toLocaleDateString("fr-FR") },
    ]

    const canActOn = (row: User) => {
        if (row.id === me?.id) return false
        if (row.role === "SUPERADMIN") return false
        if (row.role === "ADMIN") return isSuperAdmin
        if (row.role === "MODERATOR") return isAdmin || isSuperAdmin
        return true // USER
    }

    const actions = [
        {
            label: "Message",
            variant: "btn-primary btn-xs",
            hidden: (row: User) => row.id === me?.id,
            onClick: (row: User) => { setSelectedUser(row); setModalType("message") },
        },
        {
            label: "Activer",
            variant: "btn-success btn-xs",
            hidden: (row: User) => !canActOn(row) || row.isActive,
            onClick: handleActivate,
        },
        {
            label: "Désactiver",
            variant: "btn-warning btn-xs",
            hidden: (row: User) => !canActOn(row) || !row.isActive,
            onClick: handleDisactivate,
        },
        {
            label: "Username",
            variant: "btn-info btn-xs",
            hidden: (row: User) => !canActOn(row),
            onClick: (row: User) => { setSelectedUser(row); setModalType("username") },
        },
        {
            label: "Password",
            variant: "btn-info btn-xs",
            hidden: (row: User) => !canActOn(row),
            onClick: (row: User) => { setSelectedUser(row); setModalType("password") },
        },
        {
            label: "Rôle",
            variant: "btn-secondary btn-xs",
            hidden: (row: User) => !canActOn(row),
            onClick: (row: User) => { setSelectedUser(row); setModalType("role") },
        },
        {
            label: "Supprimer",
            variant: "btn-error btn-xs",
            hidden: (row: User) => !canActOn(row) || !isAdmin,
            onClick: handleDelete,
        },
    ]

    return (
        <Layout
            headerProps={{
                logo: "MonApp",
                links: navLinks,
                loginContent: <LoginForm />,
                registerContent: <RegisterForm />,
            }}
            footerProps={{
                logo: "MonApp",
                description: "Une application moderne et performante.",
                legalLinks: footerLegalLinks,
                navLinks: footerNavLinks,
                copyright: "© 2026 MonApp. Tous droits réservés.",
            }}
            sidebarProps={{
                links: sidebarLinks,
                user: {
                    name: me?.email ?? "Utilisateur",
                    role: me?.role ?? "—",
                    initials: me?.email?.slice(0, 2).toUpperCase() ?? "??",
                },
            }}
        >
            <PageWrapper maxWidth="full">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold mb-8">Gestion des utilisateurs</h1>
                    {isAdmin && (
                        <Button
                            text="Ajouter un utilisateur"
                            variant="btn-primary"
                            onClick={() => setModalType("create")}
                        />
                    )}
                </div>

                {isLoading ? (
                    <div className="flex justify-center py-10">
                        <Spinner />
                    </div>
                ) : (
                    <Table
                        data={data?.data ?? []}
                        columns={columns}
                        actions={actions}
                        pagination={data?.pagination ? {
                            ...data.pagination,
                            onPageChange: setPage,
                        } : undefined}
                    />
                )}

                {/* Modal User */}
                <Modal
                    isOpen={modalType === "create"}
                    onClose={() => setModalType(null)}
                >
                    <Form
                        title="Créer un utilisateur"
                        submitText="Créer"
                        resetOnSubmit
                        onSubmit={handleCreateUser}
                        fields={[
                            { name: "email", label: "Email", type: "email" },
                            { name: "password", label: "Mot de passe", type: "password" },
                            { name: "username", label: "Nom d'utilisateur", type: "text" },
                            { name: "firstName", label: "Prénom", type: "text" },
                            { name: "lastName", label: "Nom", type: "text" },
                            {
                                name: "role",
                                label: "Rôle",
                                type: "select",
                                options: [
                                    ...(isSuperAdmin ? [{ value: "SUPERADMIN", label: "Super Administrateur" }] : []),
                                    { value: "ADMIN", label: "Administrateur" },
                                    { value: "MODERATOR", label: "Modérateur" },
                                    { value: "USER", label: "Utilisateur" },
                                ]
                            },
                            { name: "isActive", label: "Compte actif", type: "checkbox", legend: "Statut du compte" },
                        ]}
                        initialValues={{ role: "USER", isActive: false }}
                    />
                </Modal>

                {/* Modal username */}
                <Modal
                    isOpen={modalType === "username" && selectedUser !== null}
                    onClose={() => { setModalType(null); setSelectedUser(null) }}
                >
                    <Form
                        title={`Modifier le username de ${selectedUser?.username}`}
                        submitText="Mettre à jour"
                        onSubmit={handleUpdateUsername}
                        fields={[
                            { name: "username", label: "Nouveau nom d'utilisateur", type: "text" }
                        ]}
                        initialValues={{ username: selectedUser?.username ?? "" }}
                    />
                </Modal>

                {/* Modal password */}
                <Modal
                    isOpen={modalType === "password" && selectedUser !== null}
                    onClose={() => { setModalType(null); setSelectedUser(null) }}
                >
                    <Form
                        title={`Modifier le mot de passe de ${selectedUser?.username}`}
                        submitText="Mettre à jour"
                        onSubmit={handleUpdatePassword}
                        fields={[
                            { name: "newPassword", label: "Nouveau mot de passe", type: "password" },
                            { name: "confirmPassword", label: "Confirmer le mot de passe", type: "password" },
                        ]}
                    />
                </Modal>

                {/* Modal rôle */}
                <Modal
                    isOpen={modalType === "role" && selectedUser !== null}
                    onClose={() => { setModalType(null); setSelectedUser(null) }}
                >
                    <Form
                        title={`Modifier le rôle de ${selectedUser?.username}`}
                        submitText="Mettre à jour"
                        onSubmit={handleUpdateRole}
                        fields={[
                            {
                                name: "role",
                                label: "Rôle",
                                type: "select",
                                options: [
                                    ...(isSuperAdmin ? [{ value: "SUPERADMIN", label: "Super Administrateur" }] : []),
                                    ...(isAdmin || isSuperAdmin ? [{ value: "ADMIN", label: "Administrateur" }] : []),
                                    { value: "MODERATOR", label: "Modérateur" },
                                    { value: "USER", label: "Utilisateur" },
                                ]
                            }
                        ]}
                        initialValues={{ role: selectedUser?.role ?? "USER" }}
                    />
                </Modal>

                {/* Modal message privé */}
                <Modal
                    isOpen={modalType === "message" && selectedUser !== null}
                    onClose={() => { setModalType(null); setSelectedUser(null) }}
                >
                    <div className="flex flex-col items-center gap-4 p-4">
                        <p className="text-lg font-semibold">
                            Envoyer un message à {selectedUser?.username}
                        </p>
                        <p className="text-base-content/60 text-sm text-center">
                            Démarrer une conversation privée avec {selectedUser?.username} ?
                        </p>
                        <Button
                            text="Envoyer un message privé"
                            variant="btn-primary"
                            onClick={() => {
                                if (!socket || !selectedUser) return
                                socket.emit("conversation:create", parseInt(selectedUser.id, 10))
                                socket.once("conversation:created", (conversation: { id: number }) => {
                                    setModalType(null)
                                    setSelectedUser(null)
                                    navigate(`/chat?conversationId=${conversation.id}`)
                                })
                            }}
                        />
                    </div>
                </Modal>

            </PageWrapper>
        </Layout>
    )
}