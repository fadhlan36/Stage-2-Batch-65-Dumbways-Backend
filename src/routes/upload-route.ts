import { Router } from "express"
import { uploadProfilePicture } from "../middleware/upload-middleware"
import { uploadProfilePictureController } from "../controllers/upload-controller"
import { authMiddleware } from "../middleware/auth-middleware"

const uploadRouter = Router()

uploadRouter.post(
    "/upload-profile-picture",
    authMiddleware,                        // ← ambil id supplier dari token
    uploadProfilePicture.single("image"),
    uploadProfilePictureController
)

export default uploadRouter