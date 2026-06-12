import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Role } from "../../../../backend/generated/prisma/enums"

export interface User {
    id: string
    email: string
    role: Role
    username: string
    firstName: string | null
    lastName: string | null
    isActive: boolean
    createdAt: string
}

export interface AuthResponse {
    user: User
    accessToken: string
    message?: string
}

export interface MeResponse {
    user: User
}

interface AuthState {
    user: User | null
    accessToken: string | null
    isAuthenticated: boolean
    message: string | null
}

const initialState: AuthState = {
    user: null,
    accessToken: null,
    isAuthenticated: false,
    message: null,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (state, action: PayloadAction<AuthResponse>) => {
            state.user = action.payload.user
            state.accessToken = action.payload.accessToken
            state.isAuthenticated = true
            state.message = action.payload.message ?? null
        },
        clearCredentials: (state) => {
            state.user = null
            state.accessToken = null
            state.isAuthenticated = false
            state.message = null
        },
    },
})

export const { setCredentials, clearCredentials } = authSlice.actions
export default authSlice.reducer