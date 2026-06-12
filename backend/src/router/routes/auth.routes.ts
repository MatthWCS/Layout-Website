import { Router } from "express"
import { AuthController } from "../../controllers/auth.controller.js"
import { authMiddleware } from "../../middlewares/auth.middleware.js"

export const authRoutes = Router()

authRoutes.get("/me", authMiddleware, AuthController.me)
authRoutes.post("/register", AuthController.register)
authRoutes.post("/login", AuthController.login)
authRoutes.post("/refresh", AuthController.refresh)
authRoutes.post("/logout", AuthController.logout)
authRoutes.patch("/me", authMiddleware, AuthController.updateMe)
authRoutes.patch("/me/password", authMiddleware, AuthController.updateMePwd)