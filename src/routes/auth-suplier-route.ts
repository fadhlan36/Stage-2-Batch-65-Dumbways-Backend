import express from "express"
import { registerSupplier, loginSupplier } from "../controllers/auth-supplier-controller"

const router = express.Router()

router.post("/suppliers/register", registerSupplier)
router.post("/suppliers/login", loginSupplier)

export default router