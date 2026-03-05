import express from "express"
import { getUsers, transferPoints } from "../controllers/user-controller"

const router = express.Router()

router.get("/users", getUsers)
router.post("/transfer-points", transferPoints)

export default router