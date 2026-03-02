import { Request, Response } from "express"
import { orders, Order } from "../models/order-model"
import { products } from "../models/product-model"

export const createOrder = (req: Request, res: Response) => {
    const { productIds } = req.body

    // validasi dasar
    if (!productIds || !Array.isArray(productIds)) {
        return res.status(400).json({
            message: "productIds harus berupa array"
        })
    }

    let total = 0

    // hitung total dan cek apakah product ada
    for (const id of productIds) {
        const product = products.find(p => p.id === id)

        if (!product) {
            return res.status(404).json({
                message: `Product dengan id ${id} tidak ditemukan`
            })
        }

        total += product.price
    }

    const newOrder: Order = {
        id: orders.length + 1,
        productIds,
        total
    }

    orders.push(newOrder)

    res.status(201).json(newOrder)
}

export const getOrders = (req: Request, res: Response) => {
    res.json(orders)
}