import { Request, Response } from "express"
import { products, Product } from "../models/product-model"

// FUNCTION GET ALL PRODUCTS
export const getProducts = (req: Request, res: Response) => {
    res.json(products)
}

// FUNCTION GET PRODUCT BY ID
export const getProductById = (req: Request, res: Response) => {
    const id = Number(req.params.id)

    const product = products.find(p => p.id === id)

    if (!product) {
        return res.status(404).json({ message: "Product not found" })
    }

    res.json(product)
}

// FUNCTION CREATE PRODUCT
export const createProduct = (req: Request, res: Response) => {
    const { name, price } = req.body

    if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" })
    }

    const newProduct: Product = {
        id: products.length + 1,
        name,
        price: Number(price)
    }

    products.push(newProduct)

    res.status(201).json(newProduct)
}

// FUNCTION EDIT PRODUCT
export const updateProduct = (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const { name, price } = req.body

    const product = products.find(p => p.id === id)

    if (!product) {
        return res.status(404).json({ message: "Product not found" })
    }

    if (name !== undefined) product.name = name
    if (price !== undefined) product.price = price

    res.json(product)
}

// FUNCTION DELETE PRODUCT
export const deleteProduct = (req: Request, res: Response) => {
    const id = Number(req.params.id)

    const index = products.findIndex(p => p.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" })
    }

    products.splice(index, 1)

    res.json({ message: "Product deleted successfully" })
}