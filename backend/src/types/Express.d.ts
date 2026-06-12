import { JwtPayload } from "jsonwebtoken"
import type { Role } from "../../generated/prisma/enums.ts"

// Payload JWT tel que signé dans auth.service.ts
export interface AppJwtPayload extends JwtPayload {
    id: string
    email: string
    role: Role
    username: string
    firstName: string | null
    lastName: string | null
}

declare global {
    namespace Express {
        interface Request {
            user?: AppJwtPayload | null
        }
    }
}
