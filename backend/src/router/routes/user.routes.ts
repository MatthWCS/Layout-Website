import { Router } from "express"
import { UserController } from "../../controllers/user.controller.js"
import { authMiddleware } from "../../middlewares/auth.middleware.js"
import { requireAdmin, requireModerator } from "../../middlewares/role.middleware.js"

export const userRoutes = Router()

// routes admin
userRoutes.post("/", authMiddleware, requireAdmin, UserController.create)
userRoutes.delete("/:id", authMiddleware, requireAdmin, UserController.remove)
userRoutes.patch("/:id/role", authMiddleware, requireModerator, UserController.adminUpdateRole)

// routes moderator et admin
userRoutes.get("/", authMiddleware, requireModerator, UserController.getAll)
userRoutes.get("/:id", authMiddleware, requireModerator, UserController.getOne)
userRoutes.patch("/:id/activate", authMiddleware, requireModerator, UserController.activate)
userRoutes.patch("/:id/disactivate", authMiddleware, requireModerator, UserController.disactivate)
userRoutes.patch("/:id/username", authMiddleware, requireModerator, UserController.adminUpdateUser)
userRoutes.patch("/:id/password", authMiddleware, requireModerator, UserController.adminUpdateUserPwd)

// route admin update complet
userRoutes.patch("/:id", authMiddleware, requireAdmin, UserController.update)