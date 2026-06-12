import { Navigate, Outlet } from "react-router-dom"
import { useEffect, useState } from "react"
import { useRefreshMutation } from "@apiSlice"
import { useAuth } from "@hooks"
import { Spinner } from "@ui"

type Role = "SUPERADMIN" | "ADMIN" | "MODERATOR" | "USER"

interface ProtectedRouteProps {
    allowedRoles?: Role[]
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
    const { isAuthenticated, user } = useAuth()
    const [refresh, { isLoading }] = useRefreshMutation()
    const [isInitializing, setIsInitializing] = useState(true)

    useEffect(() => {
        if (!isAuthenticated) {
            refresh().finally(() => setIsInitializing(false))
        } else {
            setIsInitializing(false)
        }
    }, [])

    if (isLoading || isInitializing) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner />
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />
    }

    if (allowedRoles && user?.role && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />
    }

    return <Outlet />
}