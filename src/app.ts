import express from "express"
import productRouter from "./routes/product-route"
import orderRouter from "./routes/order-route" // ✅ uncomment ini

const app = express()
const PORT = 4000

app.use(express.json())

app.use("/api/v1", productRouter)
app.use("/api/v1", orderRouter)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})