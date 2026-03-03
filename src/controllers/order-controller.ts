// import { Request, Response } from "express"
// // import { orders, Order } from "../models/order-model"

// // FUNCTION CREATE ORDER
// export const createOrder = (req: Request, res: Response) => {
//     const { productIds } = req.body

//     // validasi dasar
//     if (!productIds || !Array.isArray(productIds)) {
//         return res.status(400).json({
//             message: "productIds harus berupa array"
//         })
//     }

//     let total = 0

//     // hitung total dan cek apakah product ada
//     for (const id of productIds) {
//         const product = products.find(p => p.id === id)

//         if (!product) {
//             return res.status(404).json({
//                 message: `Product dengan id ${id} tidak ditemukan`
//             })
//         }

//         total += product.price
//     }

//     const newOrder: Order = {
//         id: orders.length + 1,
//         productIds,
//         total
//     }

//     orders.push(newOrder)

//     res.status(201).json(newOrder)
// }

// // FUNCTION GET ORDERS
// export const getOrders = (req: Request, res: Response) => {
//     res.json(orders)
// }

// // FUNCTION UPDATE ORDER
// export const updateOrder = (req: Request, res: Response) => {
//     const id = Number(req.params.id)
//     const { productIds } = req.body

//     const order = orders.find(o => o.id === id)

//     if (!order) {
//         return res.status(404).json({ message: "Order not found" })
//     }

//     if (!productIds || !Array.isArray(productIds)) {
//         return res.status(400).json({ message: "productIds must be an array" })
//     }

//     let total = 0

//     for (const pid of productIds) {
//         const product = products.find(p => p.id === pid)

//         if (!product) {
//             return res.status(404).json({
//                 message: `Product with id ${pid} not found`
//             })
//         }

//         total += product.price
//     }

//     order.productIds = productIds
//     order.total = total

//     res.json(order)
// }

// // FUNCTION DELETE ORDER
// export const deleteOrder = (req: Request, res: Response) => {
//     const id = Number(req.params.id)

//     const index = orders.findIndex(o => o.id === id)

//     if (index === -1) {
//         return res.status(404).json({ message: "Order not found" })
//     }

//     orders.splice(index, 1)

//     res.json({ message: "Order deleted successfully" })
// }