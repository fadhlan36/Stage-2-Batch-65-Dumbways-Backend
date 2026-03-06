import { Response, NextFunction } from "express"
import { prisma } from "../lib/prisma"
import { AuthRequest } from "../middleware/auth-middleware"

// GET ALL SUPPLIERS
export const getSuppliers = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const suppliers = await prisma.supplier.findMany({
            include: { stocks: true }
        })
        res.json(suppliers)
    } catch (error) {
        next(error)
    }
}

// UPDATE STOCK FROM MULTIPLE SUPPLIERS (Batch Queries + Transaction)
export const updateSupplierStock = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { updates } = req.body

        for (const update of updates) {
            if (update.quantity < 0) {
                const error: any = new Error(`Stock quantity cannot be negative`)
                error.status = 400
                throw error
            }

            // Jika role SUPPLIER, hanya boleh update stock miliknya sendiri
            if (req.supplier?.role === "SUPPLIER" && update.supplierId !== req.supplier.id) {
                const error: any = new Error(`You are not allowed to update stock for supplier id ${update.supplierId}`)
                error.status = 403
                throw error
            }

            // Cek supplier ada
            const supplier = await prisma.supplier.findUnique({ where: { id: update.supplierId } })
            if (!supplier) {
                const error: any = new Error(`Supplier with id ${update.supplierId} not found`)
                error.status = 404
                throw error
            }

            // Cek product ada
            const product = await prisma.product.findUnique({ where: { id: update.productId } })
            if (!product) {
                const error: any = new Error(`Product with id ${update.productId} not found`)
                error.status = 404
                throw error
            }

            // Cek apakah supplier memiliki relasi dengan produk ini di tabel Stock
            const existingRelation = await prisma.stock.findFirst({
                where: {
                    supplierId: update.supplierId,
                    productId: update.productId
                }
            })
            if (!existingRelation) {
                const error: any = new Error(`Supplier "${supplier.name}" does not have access to update stock for product "${product.name}"`)
                error.status = 403
                throw error
            }
        }

        const result = await prisma.$transaction(
            updates.map((update: { supplierId: number, productId: number, quantity: number }) => [
                prisma.stock.create({
                    data: {
                        supplierId: update.supplierId,
                        productId: update.productId,
                        quantity: update.quantity
                    }
                }),
                prisma.product.update({
                    where: { id: update.productId },
                    data: { stock: { increment: update.quantity } }
                })
            ]).flat()
        )

        res.json({
            message: "Stock updated successfully",
            data: result
        })
    } catch (error) {
        next(error)
    }
}