import { Request, Response, NextFunction } from "express"

export const uploadProfilePictureController = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.file) {
            res.status(400).json({ message: "Tidak ada file yang diupload." })
            return
        }

        res.status(200).json({
            message: "Foto profil berhasil diupload.",
            data: {
                filename: req.file.filename,
                originalname: req.file.originalname,
                size: req.file.size,
                mimetype: req.file.mimetype,
                path: `/${req.file.path.replace(/\\/g, "/")}`,
            },
        })
    } catch (error) {
        next(error)
    }
}