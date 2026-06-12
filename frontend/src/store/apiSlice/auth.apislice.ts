import { baseApiSlice } from "./base.apislice"
import { setCredentials, clearCredentials } from "../slice/auth.slice"
import type { AuthResponse, MeResponse } from "../slice/auth.slice"

export const authApi = baseApiSlice.injectEndpoints({
    endpoints: (builder) => ({

        register: builder.mutation<AuthResponse, { email: string; password: string; username: string; firstName?: string; lastName?: string }>({
            query: (body) => ({
                url: "/auth/register",
                method: "POST",
                body,
            }),
        }),

        login: builder.mutation<AuthResponse, { email: string; password: string }>({
            async queryFn({ email, password }, { dispatch }, _, baseQuery) {
                const result = await baseQuery({
                    url: "/auth/login",
                    method: "POST",
                    body: { email, password },
                })
                if (result.data) {
                    dispatch(setCredentials(result.data as AuthResponse))
                }
                return result.error
                    ? { error: result.error }
                    : { data: result.data as AuthResponse }
            },
        }),

        refresh: builder.mutation<AuthResponse, void>({
            async queryFn(_, { dispatch }, __, baseQuery) {
                const result = await baseQuery({
                    url: "/auth/refresh",
                    method: "POST",
                })
                if (result.data) {
                    dispatch(setCredentials(result.data as AuthResponse))
                }
                return result.error
                    ? { error: result.error }
                    : { data: result.data as AuthResponse }
            },
        }),

        getMe: builder.query<MeResponse, void>({
            query: () => "/auth/me",
        }),

        updateMe: builder.mutation<AuthResponse, { username?: string; firstName?: string; lastName?: string }>({
            async queryFn(data, { dispatch }, _, baseQuery) {
                const result = await baseQuery({
                    url: "/auth/me",
                    method: "PATCH",
                    body: data,
                })
                if (result.data) {
                    dispatch(setCredentials(result.data as AuthResponse))
                }
                return result.error
                    ? { error: result.error }
                    : { data: result.data as AuthResponse }
            },
        }),

        updateMePwd: builder.mutation<void, { currentPassword: string; newPassword: string }>({
            async queryFn(data, _, __, baseQuery) {
                const result = await baseQuery({
                    url: "/auth/me/password",
                    method: "PATCH",
                    body: data,
                })
                return result.error
                    ? { error: result.error }
                    : { data: undefined }
            },
        }),

        logout: builder.mutation<void, void>({
            async queryFn(_, { dispatch }, __, baseQuery) {
                const result = await baseQuery({
                    url: "/auth/logout",
                    method: "POST",
                })
                dispatch(clearCredentials())
                return result.error
                    ? { error: result.error }
                    : { data: undefined }
            },
        }),
    }),
})

export const {
    useRegisterMutation,
    useLoginMutation,
    useRefreshMutation,
    useGetMeQuery,
    useUpdateMeMutation,
    useUpdateMePwdMutation,
    useLogoutMutation,
} = authApi