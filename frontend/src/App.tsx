import { Routes, Route } from "react-router-dom"
import { Toaster } from "@ui"
import { ProtectedRoute } from "./components/shared/ProtectedRoute"

// Pages publiques
import { HomePage, UnauthorizedPage, NotFoundPage, ChatPage, ContactPage } from "@pages"

// Pages protégées
import { DashboardPage, ProfilePage, UsersPage } from "@pages"

import './App.css'

function App() {

    return (
        <>
            <Toaster />
            <Routes>
                {/* Routes publiques */}
                <Route path="/" element={<HomePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/unauthorized" element={<UnauthorizedPage />} />

                {/* Routes protégées admin/moderator */}
                <Route element={<ProtectedRoute allowedRoles={["SUPERADMIN", "ADMIN", "MODERATOR"]} />}>
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/dashboard/users" element={<UsersPage />} />
                </Route>


                <Route element={<ProtectedRoute />}>
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/chat" element={<ChatPage />} />
                </Route>

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>

        </>
    )
}

export default App
