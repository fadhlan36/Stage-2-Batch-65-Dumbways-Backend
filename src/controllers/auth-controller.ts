import { Request, Response, NextFunction } from "express"
import prisma from "../lib/prisma"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "secret_key"

// POST /register
export const register = async (req: Request, res: Response, next: NextFunction) => {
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

        const existingUser = await prisma.user.findUnique({ where: { email } })
        if (existingUser) {
            const error: any = new Error("Email already registered")
            error.status = 409
            throw error
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role === "ADMIN" ? "ADMIN" : "USER",
            },
            select: { id: true, name: true, email: true, role: true, createdAt: true }
        })

        res.status(201).json({ message: "User registered successfully", user })
    } catch (error) {
        next(error)
    }
}

// POST /login
export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            const error: any = new Error("Email and password are required")
            error.status = 400
            throw error
        }

        const user = await prisma.user.findUnique({ where: { email } })
        if (!user) {
            const error: any = new Error("Invalid email or password")
            error.status = 401
            throw error
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            const error: any = new Error("Invalid email or password")
            error.status = 401
            throw error
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.json({
            message: "Login successful",
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        })
    } catch (error) {
        next(error)
    }
}