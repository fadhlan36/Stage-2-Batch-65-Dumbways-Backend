import express from "express"
import { getPosts, createPosts, getPostById, updatePost, deletePost } from "../controllers/post-controller"

const router = express.Router()

router.get("/posts", getPosts)
router.get("/posts/:id", getPostById)
router.post("/posts", createPosts)
router.put("/posts/:id", updatePost)
router.delete("/posts/:id", deletePost)

export default router