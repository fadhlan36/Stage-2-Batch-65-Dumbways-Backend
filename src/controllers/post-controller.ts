import { Request, Response } from "express"
import prisma from "../prisma"

export const getPosts = async (req: Request, res: Response) => {
    try {
        const posts = await prisma.post.findMany({
            include: {
                user: true
            }
        })

        res.json(posts)
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch posts" })
    }
}

export const createPosts = async (req: Request, res: Response) => {
    try {
        const { title, content, userId } = req.body

        const newPost = await prisma.post.create({
            data: {
                title,
                content,
                userId: Number(userId)  // ✅ gunakan FK langsung
            }
        })

        res.status(201).json(newPost)
    } catch (error) {
        res.status(500).json({ message: "Failed to create post" })
    }
}

export const getPostById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const post = await prisma.post.findUnique({
            where: { id: Number(id) },
            include: { user: true }
        })
        if (!post) {
            return res.status(404).json({ message: "Post not found" })
        }
        res.json(post)
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch post" })
    }
}

export const updatePost = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { title, content } = req.body
        const updatedPost = await prisma.post.update({
            where: { id: Number(id) },
            data: { title, content }
        })
        res.json(updatedPost)
    } catch (error) {
        res.status(500).json({ message: "Failed to update post" })
    }
}

export const deletePost = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        await prisma.post.delete({
            where: { id: Number(id) }
        })
        res.json({ message: "Post deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: "Failed to delete post" })
    }
}