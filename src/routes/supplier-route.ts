import express from "express"
import { getSuppliers, updateSupplierStock } from "../controllers/supplier-controller"
import { authMiddleware, authorizeRoles } from "../middleware/auth-middleware"

const router = express.Router()

// Hanya ADMIN dan SUPPLIER yang sudah login
router.get("/suppliers", authMiddleware, authorizeRoles("ADMIN", "SUPPLIER"), getSuppliers)

// Hanya SUPPLIER dan ADMIN yang bisa update stock
router.post("/suppliers/stock", authMiddleware, authorizeRoles("ADMIN", "SUPPLIER"), updateSupplierStock)

export default router