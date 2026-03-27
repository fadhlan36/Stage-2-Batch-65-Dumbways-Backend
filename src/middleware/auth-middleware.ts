import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "secret_key"

export interface AuthRequest extends Request {
    supplier?: {
        id: number
        email: string
        role: string
    }
}

// Verifikasi JWT token
export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        // Cek dari header dulu, kalau tidak ada cek dari cookie
        const tokenFromHeader = req.header("Authorization")?.split(" ")[1]
        const tokenFromCookie = req.cookies?.token
        const token = tokenFromHeader || tokenFromCookie

        if (!token) {
            const error: any = new Error("Access denied. No token provided.")
            error.status = 401
            throw error
        }

        const decoded = jwt.verify(token, JWT_SECRET) as { id: number; email: string; role: string }
        req.supplier = decoded
        next()
    } catch (error: any) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            error.status = 401
            error.message = "Invalid or expired token"
        }
        next(error)
    }
}

// Batasi akses berdasarkan role
export const authorizeRoles = (...roles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.supplier) {
            const error: any = new Error("Unauthorized")
            error.status = 401
            throw error
        }

        if (!roles.includes(req.supplier.role)) {
            const error: any = new Error("Forbidden. You don't have permission.")
            error.status = 403
            throw error
        }

        next()
    }
}