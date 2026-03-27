import express from "express"
import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/product-controller"
import { uploadProductImageController } from "../controllers/product-upload-controller"
import { authMiddleware, authorizeRoles } from "../middleware/auth-middleware"
import { uploadProductImage } from "../middleware/upload-middleware" // ← ganti

const router = express.Router()

// Semua supplier yang login bisa lihat products
router.get("/products", authMiddleware, authorizeRoles("ADMIN", "SUPPLIER"), getProducts)

// Hanya ADMIN yang bisa create, update, delete
router.post("/products", authMiddleware, authorizeRoles("ADMIN"), createProduct)
router.put("/products/:id", authMiddleware, authorizeRoles("ADMIN"), updateProduct)
router.delete("/products/:id", authMiddleware, authorizeRoles("ADMIN"), deleteProduct)

// Upload gambar produk
router.post("/products/upload-image", authMiddleware, authorizeRoles("ADMIN"), uploadProductImage.single("image"), uploadProductImageController) // ← ganti

export default router