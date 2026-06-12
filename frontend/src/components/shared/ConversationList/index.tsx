import { useGetConversationsQuery, type Conversation } from "@apiSlice"
import { useAuth } from "@hooks"
import { Spinner, EmptyState } from "@ui"

interface ConversationListProps {
    selectedId: number | null
    onSelect: (id: number) => void
}

export const ConversationList = ({ selectedId, onSelect }: ConversationListProps) => {
    const { user } = useAuth()
    const { data: conversations, isLoading } = useGetConversationsQuery()

    const getOtherParticipant = (conversation: Conversation) => {
        return conversation.participants.find(
            (p) => p.userId !== parseInt(user!.id, 10)
        )?.user
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Spinner type="spinner" size="md" />
            </div>
        )
    }

    if (!conversations?.length) {
        return (
            <EmptyState
                icon="✉️"
                title="Aucune conversation"
                message="Aucune conversation pour le moment."
            />
        )
    }

    return (
        <ul className="flex flex-col gap-1 p-2">
            {conversations.map((conversation) => {
                const other = getOtherParticipant(conversation)
                const lastMessage = conversation.messages[0] ?? null
                const isSelected = conversation.id === selectedId

                return (
                    <li key={conversation.id}>
                        <button
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-box text-left transition-colors ${isSelected ? "bg-primary text-primary-content" : "hover:bg-base-200"}`}
                            onClick={() => onSelect(conversation.id)}
                        >
                            <div className="avatar placeholder shrink-0">
                                <div className="bg-neutral text-neutral-content rounded-full w-10">
                                    <span className="text-sm">
                                        {other?.username?.charAt(0).toUpperCase() ?? "?"}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col min-w-0">
                                <span className="font-medium text-sm truncate">
                                    {other?.username ?? "Utilisateur inconnu"}
                                </span>
                                {lastMessage && (
                                    <span className={`text-xs truncate ${isSelected ? "text-primary-content/70" : "text-base-content/50"}`}>
                                        {lastMessage.content}
                                    </span>
                                )}
                            </div>
                        </button>
                    </li>
                )
            })}
        </ul>
    )
}