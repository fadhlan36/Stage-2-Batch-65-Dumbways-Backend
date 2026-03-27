import multer from "multer"
import path from "path"
import fs from "fs"

// Pastikan folder uploads/ ada
const uploadDir = "uploads"
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}

const fileFilter = (_req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"]

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error("Tipe file tidak didukung. Hanya JPEG, PNG, dan WebP yang diizinkan."))
    }
}

// ── Middleware untuk profile picture ──────────────────
const profileStorage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir)
    },
    filename: (_req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
        const ext = path.extname(file.originalname)
        cb(null, `profile-${uniqueSuffix}${ext}`) // Prefix profile- digunakan agar file profile picture mudah dikenali
    },
})

export const uploadProfilePicture = multer({
    storage: profileStorage,
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
})

// ── Middleware untuk product image ────────────────────
const productStorage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir)
    },
    filename: (_req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
        const ext = path.extname(file.originalname)
        cb(null, `product-${uniqueSuffix}${ext}`) // ← prefix berbeda
    },
})

export const uploadProductImage = multer({
    storage: productStorage,
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
})