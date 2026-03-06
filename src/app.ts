import express from "express"
import userRouter from "./routes/user-route"
import authRouter from "./routes/auth-route"
import { errorMiddleware } from "./middlewares/error-middleware"

const app = express()
const PORT = 3000

app.use(express.json())
app.use("/api/v1", authRouter)
app.use("/api/v1", userRouter)
app.use(errorMiddleware)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})

export default app