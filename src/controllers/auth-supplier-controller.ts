import { Request, Response, NextFunction } from "express"
import { prisma } from "../lib/prisma"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "secret_key"

// POST /suppliers/register
export const registerSupplier = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, password, role } = req.body

        if (!name || !email || !password) {
            const error: any = new Error("Name, email, and password are required")
            error.status = 400
            throw error
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            const error: any = new Error("Invalid email format")
            error.status = 400
            throw error
        }

        if (password.length < 8) {
            const error: any = new Error("Password must be at least 8 characters")
            error.status = 400
            throw error
        }

        const existingSupplier = await prisma.supplier.findUnique({ where: { email } })
        if (existingSupplier) {
            const error: any = new Error("Email already registered")
            error.status = 409
            throw error
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const supplier = await prisma.supplier.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role === "ADMIN" ? "ADMIN" : "SUPPLIER",
            },
            select: { id: true, name: true, email: true, role: true, createdAt: true }
        })

        res.status(201).json({ message: "Supplier registered successfully", supplier })
    } catch (error) {
        next(error)
    }
}

// POST /suppliers/login
export const loginSupplier = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            const error: any = new Error("Email and password are required")
            error.status = 400
            throw error
        }

        const supplier = await prisma.supplier.findUnique({ where: { email } })
        if (!supplier) {
            const error: any = new Error("Invalid email or password")
            error.status = 401
            throw error
        }

        const isPasswordValid = await bcrypt.compare(password, supplier.password)
        if (!isPasswordValid) {
            const error: any = new Error("Invalid email or password")
            error.status = 401
            throw error
        }

        const token = jwt.sign(
            { id: supplier.id, email: supplier.email, role: supplier.role },
            JWT_SECRET,
            { expiresIn: "1d" }
        )

        // Menyimpan token ke dalam cookie
        res.cookie("token", token, {
            httpOnly: true,   // tidak bisa diakses JavaScript (aman dari XSS)
            secure: false,    // ganti true kalau sudah pakai HTTPS
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000, // 1 hari
        })

        res.json({
            message: "Login successful",
            token,
            supplier: { id: supplier.id, name: supplier.name, email: supplier.email, role: supplier.role }
        })
    } catch (error) {
        next(error)
    }
}