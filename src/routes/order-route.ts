import express from "express"
import { createOrder, deleteOrder, getOrders, updateOrder, getOrderSummary } from "../controllers/order-controller"

const router = express.Router()

router.get("/orders", getOrders)
router.get("/orders/summary", getOrderSummary) // ✅ tambahkan ini
router.post("/orders", createOrder)
router.put("/orders/:id", updateOrder)
router.delete("/orders/:id", deleteOrder)

export default router