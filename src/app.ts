import express from "express"
import cors from "cors"
import rateLimit from "express-rate-limit"
import cookieParser from "cookie-parser" // ← tambah
import productRouter from "./routes/product-route"
import orderRouter from "./routes/order-route"
import supplierRouter from "./routes/supplier-route"
import authSupplierRouter from "./routes/auth-suplier-route"
import uploadRouter from "./routes/upload-route"
import { errorMiddleware } from "./middleware/error-middleware"

const app = express()
const PORT = 4000

// ── CORS ──────────────────────────────────────────────
app.use(cors({
    origin: ["http://localhost:4000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // ← tambah ini agar cookie bisa dikirim
}))

// ── Rate Limiting ─────────────────────────────────────
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Terlalu banyak request dari IP ini, coba lagi setelah 15 menit."
    }
})
app.use(limiter)

// ── Body Parser & Cookie ──────────────────────────────
app.use(express.json())
app.use(cookieParser())

// ── Static Files ──────────────────────────────────────
app.use("/uploads", express.static("uploads")) // ← tambah agar gambar bisa diakses

// ── Routes ────────────────────────────────────────────
app.use("/api/v1", authSupplierRouter)
app.use("/api/v1", productRouter)
app.use("/api/v1", orderRouter)
app.use("/api/v1", supplierRouter)
app.use("/api/v1", uploadRouter)

app.use(errorMiddleware)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})

export default app