import { useSelector } from "react-redux"
import { useLogoutMutation } from "@apiSlice"
import type { RootState } from "../store"

export const useAuth = () => {
    const { user, accessToken, isAuthenticated } = useSelector((state: RootState) => state.auth)
    const [logout] = useLogoutMutation()

    const isSuperAdmin = user?.role === "SUPERADMIN"
    const isAdmin = user?.role === "ADMIN" || user?.role === "SUPERADMIN"
    const isModerator = user?.role === "MODERATOR" || user?.role === "ADMIN" || user?.role === "SUPERADMIN"

    const handleLogout = async () => {
        const result = await logout().unwrap()
        return result
    }

    return {
        user,
        accessToken,
        isAuthenticated,
        isSuperAdmin,
        isAdmin,
        isModerator,
        handleLogout,
    }
}