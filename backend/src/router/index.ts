import { Router } from "express"
import {
    authRoutes,
    chatRoutes,
    contactRoutes,
    userRoutes,
} from "./routes/index.js"

export const router = Router()

router.use("/auth", authRoutes)
router.use("/chat", chatRoutes)
router.use("/contact", contactRoutes)
router.use("/user", userRoutes)