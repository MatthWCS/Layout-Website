import { PrismaMariaDb } from "@prisma/adapter-mariadb"
import { PrismaClient } from "../../generated/prisma/client.js"
import { env } from "../config/env.js"

// Driver Adapter : gère la connexion TCP avec MySQL
const adapter = new PrismaMariaDb({
    host: env.db.host,
    user: env.db.user,
    password: env.db.password,
    database: env.db.name,
    port: env.db.port,
    connectionLimit: 5,
    allowPublicKeyRetrieval: true,
})

// Prisma Client : API de requêtes TypeScript
export const prisma = new PrismaClient({ adapter })