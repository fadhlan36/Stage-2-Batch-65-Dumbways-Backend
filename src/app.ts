import express from "express" ;
import router from "./routes/post-route"
import userRoute from "./routes/user-route"

const app = express()
const PORT = 3000

app.use(express.json())
app.use("/api/v1", router)
app.use("/api/users", userRoute)

app.listen(PORT, () => {
    console.log("server is running");
})