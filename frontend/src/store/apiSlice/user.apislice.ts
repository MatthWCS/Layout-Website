import { baseApiSlice } from "./base.apislice"
import type { User } from "../slice/auth.slice"

interface PaginatedUsers {
    data: User[]
    pagination: {
        page: number
        limit: number
        total: number
        pages: number
    }
}

interface CreateUserPayload {
    email: string
    password: string
    username: string
    firstName?: string
    lastName?: string
    role: "SUPERADMIN" | "ADMIN" | "MODERATOR" | "USER"
    isActive: boolean
}

export const usersApiSlice = baseApiSlice.injectEndpoints({
    endpoints: (builder) => ({

        getUsers: builder.query<PaginatedUsers, { page?: number; limit?: number }>({
            query: ({ page = 1, limit = 10 } = {}) => `/user?page=${page}&limit=${limit}`,
            providesTags: (result) =>
                result
                    ? [
                        ...result.data.map((user) => ({ type: "User" as const, id: user.id })),
                        { type: "User" as const, id: "LIST" },
                    ]
                    : [{ type: "User" as const, id: "LIST" }],
        }),

        getUserById: builder.query<User, string>({
            query: (id) => `/user/${id}`,
            transformResponse: (response: { data: User }) => response.data,
            providesTags: (_, __, id) => [{ type: "User" as const, id }],
        }),

        createUser: builder.mutation<User, CreateUserPayload>({
            query: (body) => ({ url: "/user", method: "POST", body }),
            invalidatesTags: [{ type: "User" as const, id: "LIST" }],
        }),

        updateUser: builder.mutation<User, Partial<User> & { id: string }>({
            query: ({ id, ...body }) => ({ url: `/user/${id}`, method: "PATCH", body }),
            invalidatesTags: (_, __, { id }) => [
                { type: "User" as const, id },
                { type: "User" as const, id: "LIST" },
            ],
        }),

        activateUser: builder.mutation<void, string>({
            query: (id) => ({ url: `/user/${id}/activate`, method: "PATCH" }),
            invalidatesTags: (_, __, id) => [
                { type: "User" as const, id },
                { type: "User" as const, id: "LIST" },
            ],
        }),

        disactivateUser: builder.mutation<void, string>({
            query: (id) => ({ url: `/user/${id}/disactivate`, method: "PATCH" }),
            invalidatesTags: (_, __, id) => [
                { type: "User" as const, id },
                { type: "User" as const, id: "LIST" },
            ],
        }),

        adminUpdateUser: builder.mutation<User, { id: string; username: string }>({
            query: ({ id, username }) => ({ url: `/user/${id}/username`, method: "PATCH", body: { username } }),
            invalidatesTags: (_, __, { id }) => [
                { type: "User" as const, id },
                { type: "User" as const, id: "LIST" },
            ],
        }),

        adminUpdateUserPwd: builder.mutation<void, { id: string; newPassword: string }>({
            query: ({ id, newPassword }) => ({ url: `/user/${id}/password`, method: "PATCH", body: { newPassword } }),
            invalidatesTags: (_, __, { id }) => [{ type: "User" as const, id }],
        }),

        adminUpdateRole: builder.mutation<User, { id: string; role: "ADMIN" | "MODERATOR" | "USER" }>({
            query: ({ id, role }) => ({ url: `/user/${id}/role`, method: "PATCH", body: { role } }),
            invalidatesTags: (_, __, { id }) => [
                { type: "User" as const, id },
                { type: "User" as const, id: "LIST" },
            ],
        }),

        deleteUser: builder.mutation<void, string>({
            query: (id) => ({ url: `/user/${id}`, method: "DELETE" }),
            invalidatesTags: (_, __, id) => [
                { type: "User" as const, id },
                { type: "User" as const, id: "LIST" },
            ],
        }),
    }),
})

export const {
    useGetUsersQuery,
    useGetUserByIdQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useActivateUserMutation,
    useDisactivateUserMutation,
    useAdminUpdateUserMutation,
    useAdminUpdateUserPwdMutation,
    useAdminUpdateRoleMutation,
    useDeleteUserMutation,
} = usersApiSlice