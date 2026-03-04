import express from "express"
import { getPosts, createPosts, getPostById, updatePost, deletePost } from "../controllers/post-controller"
import { getCommentsByPostId, createComment, getCommentsSummary } from "../controllers/comment-controller"

const router = express.Router()

router.get("/posts", getPosts)
router.get("/posts/comments-summary", getCommentsSummary)
router.get("/posts/:id", getPostById)
router.get("/posts/:id/comments", getCommentsByPostId)
router.post("/posts", createPosts)
router.post("/posts/:id/comments", createComment)
router.put("/posts/:id", updatePost)
router.delete("/posts/:id", deletePost)

export default router