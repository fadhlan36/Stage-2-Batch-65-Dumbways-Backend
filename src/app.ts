import express from "express"
import productRouter from "./routes/product-route"
import orderRouter from "./routes/order-route"
import supplierRouter from "./routes/supplier-route"
import authSupplierRouter from "./routes/auth-suplier-route"
import { errorMiddleware } from "./middleware/error-middleware"

const app = express()
const PORT = 4000

app.use(express.json())
app.use("/api/v1", authSupplierRouter)
app.use("/api/v1", productRouter)
app.use("/api/v1", orderRouter)
app.use("/api/v1", supplierRouter)
app.use(errorMiddleware)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})

export default app