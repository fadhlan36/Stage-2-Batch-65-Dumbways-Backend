import { Request, Response, NextFunction } from "express"
import { prisma } from "../lib/prisma"

// GET ALL SUPPLIERS
export const getSuppliers = async (req: Request, res: Response, next: NextFunction) => {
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
export const updateSupplierStock = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { updates } = req.body

        // Validasi setiap update
        for (const update of updates) {
            if (update.quantity < 0) {
                const error: any = new Error(`Stock quantity cannot be negative`)
                error.status = 400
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
        }

        // Batch queries dalam transaction
        const result = await prisma.$transaction(
            updates.map((update: { supplierId: number, productId: number, quantity: number }) => [
                // Tambah riwayat stock
                prisma.stock.create({
                    data: {
                        supplierId: update.supplierId,
                        productId: update.productId,
                        quantity: update.quantity
                    }
                }),
                // Update stock di tabel Product ✅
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