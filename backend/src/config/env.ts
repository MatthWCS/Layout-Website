import "dotenv/config"
import jwt from "jsonwebtoken"

function requireEnv(key: string): string {
    const value = process.env[key]
    if (!value) throw new Error(`Variable d'env manquante : ${key}`)
    return value
}

// Algorithmes JWT signés acceptés (exclut "none" explicitement)
const ALLOWED_JWT_ALGOS: jwt.Algorithm[] = [
    "HS256", "HS384", "HS512",
    "RS256", "RS384", "RS512",
    "ES256", "ES384", "ES512",
]

function requireJwtAlgo(key: string): jwt.Algorithm {
    const value = process.env[key] || "HS256"
    if (!ALLOWED_JWT_ALGOS.includes(value as jwt.Algorithm)) {
        throw new Error(`Variable d'env invalide : ${key}="${value}" — valeurs autorisées : ${ALLOWED_JWT_ALGOS.join(", ")}`)
    }
    return value as jwt.Algorithm
}

// Toutes les variables validées et typées en un seul endroit
export const env = {
    port: Number(process.env.PORT) || 9000,
    host: process.env.HOST || "localhost",
    nodeEnv: process.env.NODE_ENV || "development",
    corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
    db: {
        host: requireEnv("DATABASE_HOST"),
        port: Number(process.env.DATABASE_PORT) || 3306,
        user: requireEnv("DATABASE_USER"),
        password: requireEnv("DATABASE_PASSWORD"),
        name: requireEnv("DATABASE_NAME"),
    },
    jwt: {
        algo: process.env.JWT_ALGO || "HS256",
        accessSecret: requireEnv("JWT_SECRET_KEY"),
        refreshSecret: requireEnv("JWT_SECRET_REFRESH_KEY"),
        accessExpires: (process.env.JWT_SECRET_KEY_EXPIRES || "15m"),
        refreshExpires: (process.env.JWT_SECRET_REFRESH_KEY_EXPIRES || "7d"),
    },
    resend: {
        apiKey: requireEnv("RESEND_API_KEY"),
        contactEmail: requireEnv("CONTACT_EMAIL"),
    }
} as const