import { Router } from "express"
import { uploadProfilePicture } from "../middleware/upload-middleware"
import { uploadProfilePictureController } from "../controllers/upload-controller"
import { authMiddleware } from "../middleware/auth-middleware"

const uploadRouter = Router()

// POST /api/v1/upload-profile-picture
uploadRouter.post(
    "/upload-profile-picture",
    authMiddleware,                          // pastikan user sudah login
    uploadProfilePicture.single("image"),    // "image" = nama field di form-data
    uploadProfilePictureController
)

export default uploadRouter