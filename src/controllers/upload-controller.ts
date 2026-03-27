import { Response, NextFunction } from "express"
import { AuthRequest } from "../middleware/auth-middleware"
import { prisma } from "../lib/prisma"
import fs from "fs"
import path from "path"

export const uploadProfilePictureController = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.file) {
            res.status(400).json({ message: "Tidak ada file yang diupload." })
            return
        }

        const supplierId = req.supplier?.id

        if (!supplierId) {
            res.status(401).json({ message: "Unauthorized." })
            return
        }

        // Ambil foto lama dari database
        const existingSupplier = await prisma.supplier.findUnique({
            where: { id: supplierId },
            select: { profilePicture: true }
        })

        // Hapus file lama kalau ada
        if (existingSupplier?.profilePicture) {
            const oldFilePath = path.join(process.cwd(), existingSupplier.profilePicture)
            if (fs.existsSync(oldFilePath)) {
                fs.unlinkSync(oldFilePath)
            }
        }

        const filePath = `/${req.file.path.replace(/\\/g, "/")}`

        const updatedSupplier = await prisma.supplier.update({
            where: { id: supplierId },
            data: { profilePicture: filePath },
            select: {
                id: true,
                name: true,
                email: true,
                profilePicture: true,
            }
        })

        res.status(200).json({
            message: "Foto profil berhasil diupload.",
            data: {
                supplier: updatedSupplier,
                url: `${req.protocol}://${req.get("host")}${filePath}`,
            },
        })
    } catch (error) {
        next(error)
    }
}