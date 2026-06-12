import type { Server as HttpServer } from "http"
import { Server } from "socket.io"
import jwt from "jsonwebtoken"
import { env } from "../config/env.js"
import type { AppJwtPayload } from "../types/Express.js"
import { registerHandlers } from "./handlers.js"

declare module "socket.io" {
    interface Socket {
        user: AppJwtPayload
    }
}

export const initSocket = (httpServer: HttpServer): Server => {
    const io = new Server(httpServer, {
        cors: {
            origin: env.corsOrigin,
            credentials: true,
        },
    })

    // Middleware auth JWT sur le handshake
    io.use((socket, next) => {
        const token = socket.handshake.auth?.token as string | undefined

        if (!token) {
            return next(new Error("Authentication required"))
        }

        try {
            const decoded = jwt.verify(token, env.jwt.accessSecret) as AppJwtPayload

            if (!decoded.id || !decoded.email || !decoded.role) {
                return next(new Error("Invalid token payload"))
            }

            socket.user = decoded
            next()
        } catch (err) {
            if (err instanceof Error && err.name === "TokenExpiredError") {
                return next(new Error("Token expired"))
            }
            return next(new Error("Invalid token"))
        }
    })

    io.on("connection", (socket) => {
        console.log(`🔌 ${socket.user.username} connecté (${socket.id})`)
        registerHandlers(io, socket)

        socket.on("disconnect", () => {
            console.log(`❌ ${socket.user.username} déconnecté`)
        })
    })

    return io
}