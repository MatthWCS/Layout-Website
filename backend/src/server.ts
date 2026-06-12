import cors from "cors"
import cookieParser from "cookie-parser"
import express from "express"
import helmet from "helmet"
import { createServer } from "http"
import { rateLimit } from "express-rate-limit"
import { env } from "./config/env.js"
import { router } from "./router/index.js"
import { errorHandler } from "./middlewares/errorHandler.js"
import { initSocket } from "./socket/index.js"

const server = express()
const httpServer = createServer(server)

// Sécurité
server.use(helmet())

// CORS
server.use(cors({
    origin: env.corsOrigin,
    credentials: true,
}))

// Rate limiting global
const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Trop de requêtes, réessayez plus tard." },
})

// Rate limiting strict sur les routes auth
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Trop de tentatives, réessayez dans 15 minutes." },
})

server.use(globalLimiter)
server.use("/api/auth", authLimiter)

// Middlewares globaux
server.use(express.json())
server.use(express.urlencoded({ extended: true }))
server.use(cookieParser())

// Healthcheck
server.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() })
})

// Router central
server.use("/api", router)

// 404 + erreurs (toujours en dernier)
server.use((_req, res) => res.status(404).json({ error: "Route introuvable" }))
server.use(errorHandler)

// Init Socket.io
initSocket(httpServer)

// Démarrage
httpServer.listen(env.port, env.host, () => {
    console.log(`🚀 Serveur sur http://${env.host}:${env.port}`)
})