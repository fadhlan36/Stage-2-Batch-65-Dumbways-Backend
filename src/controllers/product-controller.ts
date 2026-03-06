import { Request, Response } from "express"
import { prisma } from "../lib/prisma"

// GET ALL PRODUCTS
export const getProducts = async (req: Request, res: Response) => {
    try {
        const { name, minPrice, maxPrice, minStock, maxStock, sortBy, order, page, limit } = req.query

        const currentPage = Number(page) || 1
        const pageSize = Number(limit) || 10
        const skip = (currentPage - 1) * pageSize

        const where = {
            ...(name && { name: { contains: String(name), mode: "insensitive" as const } }),
            ...((minPrice || maxPrice) && {
                price: {
                    ...(minPrice && { gte: Number(minPrice) }),
                    ...(maxPrice && { lte: Number(maxPrice) }),
                }
            }),
            ...((minStock || maxStock) && {
                stock: {
                    ...(minStock && { gte: Number(minStock) }),
                    ...(maxStock && { lte: Number(maxStock) }),
                }
            }),
        }

        const [products, total] = await Promise.all([
            prisma.product.findMany({
                where,
                ...(sortBy && {
                    orderBy: {
                        [String(sortBy)]: order === "desc" ? "desc" : "asc"
                    }
                }),
                skip,
                take: pageSize
            }),
            prisma.product.count({ where })
        ])

        res.json({
            data: products,
            meta: {
                total,
                page: currentPage,
                limit: pageSize,
                totalPages: Math.ceil(total / pageSize)
            }
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Failed to get products" })
    }
}

// CREATE PRODUCT
export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, price, stock } = req.body

        if (!name || price === undefined) {
            return res.status(400).json({ message: "Name and price are required" })
        }

        if (name.length < 3) {
            return res.status(400).json({ message: "Product name must be at least 3 characters" })
        }

        if (Number(price) < 0) {
            return res.status(400).json({ message: "Price cannot be negative" })
        }

        if (stock !== undefined && Number(stock) < 0) {
            return res.status(400).json({ message: "Stock cannot be negative" })
        }

        const newProduct = await prisma.product.create({
            data: {
                name,
                price: Number(price),
                stock: Number(stock) || 0
            }
        })

        res.status(201).json(newProduct)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Failed to create product" })
    }
}

// UPDATE PRODUCT
export const updateProduct = async (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const { name, price, stock } = req.body

    try {
        if (name !== undefined && name.length < 3) {
            return res.status(400).json({ message: "Product name must be at least 3 characters" })
        }

        if (price !== undefined && Number(price) < 0) {
            return res.status(400).json({ message: "Price cannot be negative" })
        }

        if (stock !== undefined && Number(stock) < 0) {
            return res.status(400).json({ message: "Stock cannot be negative" })
        }

        const updated = await prisma.product.update({
            where: { id },
            data: {
                ...(name !== undefined && { name }),
                ...(price !== undefined && { price: Number(price) }),
                ...(stock !== undefined && { stock: Number(stock) }),
            },
        })

        res.json({
            message: "Product updated successfully",
            data: updated,
        })
    } catch (error) {
        res.status(400).json({
            message: "Failed to update product",
            error,
        })
    }
}

// DELETE PRODUCT
export const deleteProduct = async (req: Request, res: Response) => {
    const id = Number(req.params.id)

    try {
        await prisma.product.delete({
            where: { id },
        })

        res.json({
            message: "Product deleted successfully",
        })
    } catch (error) {
        res.status(404).json({
            message: "Product not found",
        })
    }
}

// ORDER SUMMARY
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