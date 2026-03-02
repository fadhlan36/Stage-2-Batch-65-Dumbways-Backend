import express from "express"
import { createOrder, getOrders } from "../controllers/order-controller"

const router = express.Router()

router.get("/orders", getOrders)
router.post("/orders", createOrder)

export default router