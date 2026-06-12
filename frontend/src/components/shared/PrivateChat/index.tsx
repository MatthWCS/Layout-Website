import { useEffect, useRef, useState } from "react"
import { useAuth } from "@hooks"
import { useSocket } from "@context"
import { Button, Spinner, EmptyState, CustomInput } from "@ui"
import type { Message } from "@apiSlice"

interface PrivateChatProps {
    conversationId: number
}

export const PrivateChat = ({ conversationId }: PrivateChatProps) => {
    const { socket, isConnected } = useSocket()
    const { user } = useAuth()
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState("")
    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!socket || !isConnected) return

        socket.emit("conversation:join", conversationId)

        socket.on("conversation:history", ({ messages: history }: { conversationId: number, messages: Message[] }) => {
            setMessages(history)
        })

        socket.on("conversation:message", (message: Message) => {
            if (message.conversationId === conversationId) {
                setMessages(prev => [...prev, message])
            }
        })

        return () => {
            socket.off("conversation:history")
            socket.off("conversation:message")
        }
    }, [socket, isConnected, conversationId])

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    const handleSend = () => {
        if (!input.trim() || !socket) return
        socket.emit("conversation:message", { conversationId, content: input.trim() })
        setInput("")
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSend()
    }

    return (
        <div className="flex flex-col h-full bg-base-100 rounded-box shadow-md">

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
                {!isConnected && (
                    <div className="flex justify-center mt-8">
                        <Spinner type="spinner" size="md" />
                    </div>
                )}
                {isConnected && messages.length === 0 && (
                    <EmptyState
                        icon="💬"
                        title="Aucun message"
                        message="Démarrez la conversation !"
                    />
                )}
                {messages.map((msg) => {
                    const isOwn = msg.senderId === parseInt(user!.id, 10)
                    return (
                        <div key={msg.id} className={`flex flex-col gap-1 ${isOwn ? "items-end" : "items-start"}`}>
                            <span className="text-xs text-base-content/50">
                                {msg.sender.username} · {new Date(msg.createdAt).toLocaleTimeString()}
                            </span>
                            <div className={`px-4 py-2 rounded-2xl max-w-xs lg:max-w-md text-sm ${isOwn ? "bg-primary text-primary-content rounded-tr-none" : "bg-base-200 rounded-tl-none"}`}>
                                {msg.content}
                            </div>
                        </div>
                    )
                })}
                <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-base-300 flex gap-2">
                <CustomInput
                    inputName="private-message"
                    inputValue={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Écrire un message..."
                    disabled={!isConnected}
                    onKeyDown={handleKeyDown}
                />
                <Button
                    text="Envoyer"
                    variant="btn-primary btn-sm"
                    onClick={handleSend}
                    disabled={!isConnected || !input.trim()}
                />
            </div>

        </div>
    )
}