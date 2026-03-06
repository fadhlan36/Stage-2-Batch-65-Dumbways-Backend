import express from "express"
import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/product-controller"
import { authMiddleware, authorizeRoles } from "../middleware/auth-middleware"

const router = express.Router()

// Semua supplier yang login bisa lihat products
router.get("/products", authMiddleware, authorizeRoles("ADMIN", "SUPPLIER"), getProducts)

// Hanya ADMIN yang bisa create, update, delete
router.post("/products", authMiddleware, authorizeRoles("ADMIN"), createProduct)
router.put("/products/:id", authMiddleware, authorizeRoles("ADMIN"), updateProduct)
router.delete("/products/:id", authMiddleware, authorizeRoles("ADMIN"), deleteProduct)

export default router