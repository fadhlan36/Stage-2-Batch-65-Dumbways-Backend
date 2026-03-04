import { Request, Response } from "express"
import { prisma } from "../lib/prisma"

// GET ALL ORDERS
export const getOrders = async (req: Request, res: Response) => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                user: true,
                product: true
            }
        })
        res.json(orders)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Failed to get orders" })
    }
}

// CREATE ORDER
export const createOrder = async (req: Request, res: Response) => {
    try {
        const { userId, productId, quantity } = req.body
        const newOrder = await prisma.order.create({
            data: {
                userId: Number(userId),
                productId: Number(productId),
                quantity: Number(quantity)
            }
        })
        res.status(201).json(newOrder)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Failed to create order" })
    }
}

// UPDATE ORDER
export const updateOrder = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)
        const { quantity } = req.body
        const updated = await prisma.order.update({
            where: { id },
            data: { quantity: Number(quantity) }
        })
        res.json({ message: "Order updated successfully", data: updated })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Failed to update order" })
    }
}

// DELETE ORDER
export const deleteOrder = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)
        await prisma.order.delete({ where: { id } })
        res.json({ message: "Order deleted successfully" })
    } catch (error) {
        console.error(error)
        res.status(404).json({ message: "Order not found" })
    }
}

// GET ORDER SUMMARY
export const getOrderSummary = async (req: Request, res: Response) => {
    try {
        const { page, limit } = req.query

        const currentPage = Number(page) || 1
        const pageSize = Number(limit) || 10
        const skip = (currentPage - 1) * pageSize

        const [summary, total] = await Promise.all([
            prisma.order.groupBy({
                by: ["userId"],
                _count: { id: true },
                _sum: { quantity: true },
                orderBy: { userId: "asc" },
                skip,
                take: pageSize
            }),
            prisma.order.groupBy({
                by: ["userId"],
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
        console.error(error)
        res.status(500).json({ message: "Failed to get order summary" })
    }
}