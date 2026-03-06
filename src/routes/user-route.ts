import express from "express"
import { getUsers, transferPoints } from "../controllers/user-controller"
import { authMiddleware, authorizeRoles } from "../middlewares/auth-middleware"

const router = express.Router()

// Hanya ADMIN
router.get("/users", authMiddleware, authorizeRoles("ADMIN"), getUsers)

// USER dan ADMIN
router.post("/transfer-points", authMiddleware, authorizeRoles("USER", "ADMIN"), transferPoints)

export default router