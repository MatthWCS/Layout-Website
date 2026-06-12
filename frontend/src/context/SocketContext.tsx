import { createContext, useContext, useEffect, useRef, useState } from "react"
import { io, type Socket } from "socket.io-client"
import { useAuth } from "@hooks"

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:9000"

interface SocketContextValue {
    socket: Socket | null
    isConnected: boolean
    error: string | null
}

const SocketContext = createContext<SocketContextValue>({
    socket: null,
    isConnected: false,
    error: null,
})

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
    const { accessToken, isAuthenticated } = useAuth()
    const socketRef = useRef<Socket | null>(null)
    const [isConnected, setIsConnected] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!isAuthenticated || !accessToken) {
            if (socketRef.current) {
                socketRef.current.disconnect()
                socketRef.current = null
                setIsConnected(false)
            }
            return
        }

        // Évite de recréer une connexion si elle existe déjà
        if (socketRef.current?.connected) return

        const socket = io(SOCKET_URL, {
            auth: { token: accessToken },
            autoConnect: true,
        })

        socketRef.current = socket

        socket.on("connect", () => {
            setIsConnected(true)
            setError(null)
        })

        socket.on("disconnect", () => {
            setIsConnected(false)
        })

        socket.on("connect_error", (err) => {
            setError(err.message)
            setIsConnected(false)
        })

        return () => {
            socket.disconnect()
            socketRef.current = null
        }
    }, [isAuthenticated, accessToken])

    return (
        <SocketContext.Provider value={{ socket: socketRef.current, isConnected, error }}>
            {children}
        </SocketContext.Provider>
    )
}

export const useSocket = () => useContext(SocketContext)