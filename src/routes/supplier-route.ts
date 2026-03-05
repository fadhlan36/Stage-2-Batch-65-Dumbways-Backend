import express from "express"
import { getSuppliers, updateSupplierStock } from "../controllers/supplier-controller"

const router = express.Router()

router.get("/suppliers", getSuppliers)
router.post("/suppliers/stock", updateSupplierStock)

export default router