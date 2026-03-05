import { Request, Response, NextFunction } from "express"
import prisma from "../lib/prisma"

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await prisma.user.findMany()
        res.json(users)
    } catch (error) {
        next(error)
    }
}

export const transferPoints = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { senderId, receiverId, points } = req.body

        if (points <= 0) {
            const error: any = new Error("Points must be greater than 0")
            error.status = 400
            throw error
        }

        const sender = await prisma.user.findUnique({ where: { id: Number(senderId) } })
        if (!sender) {
            const error: any = new Error("Sender not found")
            error.status = 404
            throw error
        }

        const receiver = await prisma.user.findUnique({ where: { id: Number(receiverId) } })
        if (!receiver) {
            const error: any = new Error("Receiver not found")
            error.status = 404
            throw error
        }

        if (sender.points < points) {
            const error: any = new Error("Insufficient points")
            error.status = 400
            throw error
        }

        const result = await prisma.$transaction([
            prisma.user.update({
                where: { id: Number(senderId) },
                data: { points: { decrement: points } }
            }),
            prisma.user.update({
                where: { id: Number(receiverId) },
                data: { points: { increment: points } }
            })
        ])

        res.json({
            message: "Points transferred successfully",
            sender: result[0],
            receiver: result[1]
        })
    } catch (error) {
        next(error)
    }
}