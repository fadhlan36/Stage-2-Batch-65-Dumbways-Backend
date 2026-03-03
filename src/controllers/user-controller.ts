import { Request, Response } from "express"
import prisma from "../prisma"

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({
            include: {
                posts: true
            }
        })
        res.json(users)
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch users" })
    }
}

export const getUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const user = await prisma.user.findUnique({
            where: { id: Number(id) },
            include: { posts: true }
        })

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        res.json(user)
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch user" })
    }
}

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email } = req.body

        const newUser = await prisma.user.create({
            data: { name, email }
        })

        res.status(201).json(newUser)
    } catch (error) {
        res.status(500).json({ message: "Failed to create user" })
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { name, email } = req.body

        const updatedUser = await prisma.user.update({
            where: { id: Number(id) },
            data: { name, email }
        })

        res.json(updatedUser)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to update user" })
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        // Hapus semua post milik user ini dulu
        await prisma.post.deleteMany({
            where: { userId: Number(id) }
        })

        // Baru hapus usernya
        await prisma.user.delete({
            where: { id: Number(id) }
        })

        res.json({ message: "User deleted successfully" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Failed to delete user" })
    }
}