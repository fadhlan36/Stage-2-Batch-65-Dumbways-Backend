import express from "express"
import cors from "cors"
import rateLimit from "express-rate-limit"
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
    origin: ["http://localhost:3000", "https://yourdomain.com"], // ganti sesuai frontend nya nanti
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}))

// ── Rate Limiting ─────────────────────────────────────
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit
    max: 5,                  // maks 5 request per IP per window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Terlalu banyak request dari IP ini, coba lagi setelah 15 menit."
    }
})
app.use(limiter)

// ── Body Parser ───────────────────────────────────────
app.use(express.json())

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