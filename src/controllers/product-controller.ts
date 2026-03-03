import { Request, Response } from "express"
import { prisma } from "../lib/prisma"

// GET ALL PRODUCTS
export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await prisma.product.findMany()
        res.json(products)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Failed to get products" })
    }
}

// CREATE PRODUCT
export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, price, stock } = req.body

        if (!name || !price) {
            return res.status(400).json({ message: "Name and price are required" })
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
    const id = Number(req.params.id);
    const { name, price, stock } = req.body;

    try {
        const updated = await prisma.product.update({
            where: { id },
            data: {
                ...(name !== undefined && { name }),
                ...(price !== undefined && { price }),
                ...(stock !== undefined && { stock }),
            },
        });

        res.json({
            message: "Product updated successfully",
            data: updated,
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to update product",
            error,
        });
    }
};

// DELETE PRODUCT
export const deleteProduct = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
        await prisma.product.delete({
            where: { id },
        });

        res.json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        res.status(404).json({
            message: "Product not found",
        });
    }
};