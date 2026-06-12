import { baseApiSlice } from "./base.apislice"

export interface MessageSender {
    id: number
    username: string
    firstName: string | null
    lastName: string | null
}

export interface Message {
    id: number
    content: string
    senderId: number
    conversationId: number | null
    createdAt: string
    sender: MessageSender
}

export interface ConversationParticipant {
    userId: number
    conversationId: number
    user: MessageSender
}

export interface Conversation {
    id: number
    createdAt: string
    updatedAt: string
    participants: ConversationParticipant[]
    messages: Message[]
}

export const chatApiSlice = baseApiSlice.injectEndpoints({
    endpoints: (builder) => ({

        getGlobalMessages: builder.query<Message[], void>({
            query: () => "/chat/global",
            transformResponse: (response: { data: Message[] }) => response.data,
            providesTags: [{ type: "Chat" as const, id: "GLOBAL" }],
        }),

        getConversations: builder.query<Conversation[], void>({
            query: () => "/chat/conversations",
            transformResponse: (response: { data: Conversation[] }) => response.data,
            providesTags: [{ type: "Chat" as const, id: "LIST" }],
        }),

        getConversationMessages: builder.query<Message[], number>({
            query: (id) => `/chat/conversations/${id}/messages`,
            transformResponse: (response: { data: Message[] }) => response.data,
            providesTags: (_, __, id) => [{ type: "Chat" as const, id }],
        }),

    }),
})

export const {
    useGetGlobalMessagesQuery,
    useGetConversationsQuery,
    useGetConversationMessagesQuery,
} = chatApiSlice