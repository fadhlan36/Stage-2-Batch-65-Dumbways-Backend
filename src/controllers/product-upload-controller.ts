import { Response, NextFunction } from "express"
import { AuthRequest } from "../middleware/auth-middleware"
import { prisma } from "../lib/prisma"
import fs from "fs"
import path from "path"

export const uploadProductImageController = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.file) {
            res.status(400).json({ message: "Tidak ada file yang diupload." })
            return
        }

        const productId = Number(req.query.productId) // ← dari query params

        if (isNaN(productId)) {
            res.status(400).json({ message: "ID produk tidak valid." })
            return
        }

        const existingProduct = await prisma.product.findUnique({
            where: { id: productId },
            select: { image: true }
        })

        if (!existingProduct) {
            res.status(404).json({ message: "Produk tidak ditemukan." })
            return
        }

        // Hapus gambar lama kalau ada
        if (existingProduct.image) {
            const oldFilePath = path.join(process.cwd(), existingProduct.image)
            if (fs.existsSync(oldFilePath)) {
                fs.unlinkSync(oldFilePath)
            }
        }

        const filePath = `/${req.file.path.replace(/\\/g, "/")}`

        const updatedProduct = await prisma.product.update({
            where: { id: productId },
            data: { image: filePath },
            select: {
                id: true,
                name: true,
                price: true,
                stock: true,
                image: true,
            }
        })

        res.status(200).json({
            message: "Gambar produk berhasil diupload.",
            data: {
                product: updatedProduct,
                url: `${req.protocol}://${req.get("host")}${filePath}`,
            },
        })
    } catch (error) {
        next(error)
    }
}