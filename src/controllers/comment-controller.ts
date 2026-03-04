import { Request, Response } from "express"
import prisma from "../prisma"

// GET COMMENTS BY POST ID (dengan pagination)
export const getCommentsByPostId = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { page, limit } = req.query

        const currentPage = Number(page) || 1
        const pageSize = Number(limit) || 10
        const skip = (currentPage - 1) * pageSize

        const [comments, total] = await Promise.all([
            prisma.comment.findMany({
                where: { postId: Number(id) },
                include: { user: true },
                skip,
                take: pageSize
            }),
            prisma.comment.count({
                where: { postId: Number(id) }
            })
        ])

        res.json({
            data: comments,
            meta: {
                total,
                page: currentPage,
                limit: pageSize,
                totalPages: Math.ceil(total / pageSize)
            }
        })
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch comments" })
    }
}

// GET COMMENTS SUMMARY (grouping by postId)
export const getCommentsSummary = async (req: Request, res: Response) => {
    try {
        const { page, limit, minComments } = req.query

        const currentPage = Number(page) || 1
        const pageSize = Number(limit) || 10
        const skip = (currentPage - 1) * pageSize

        const [summary, total] = await Promise.all([
            prisma.comment.groupBy({
                by: ["postId"],
                _count: { id: true },
                ...(minComments && {
                    having: {
                        id: { _count: { gte: Number(minComments) } }
                    }
                }),
                orderBy: { postId: "asc" },
                skip,
                take: pageSize
            }),
            prisma.comment.groupBy({
                by: ["postId"],
            }).then(r => r.length)
        ])

        res.json({
            data: summary,
            meta: {
                total,
                page: currentPage,
                limit: pageSize,
                totalPages: Math.ceil(total / pageSize)
            }
        })
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch comments summary" })
    }
}

// CREATE COMMENT
export const createComment = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { content, userId } = req.body

        const newComment = await prisma.comment.create({
            data: {
                content,
                postId: Number(id),
                userId: Number(userId)
            }
        })

        res.status(201).json(newComment)
    } catch (error) {
        res.status(500).json({ message: "Failed to create comment" })
    }
}