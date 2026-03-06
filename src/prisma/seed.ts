import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";

async function main() {
    // clear old data
    await prisma.stock.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.supplier.deleteMany();
    await prisma.user.deleteMany();

    const hashedPassword = await bcrypt.hash("password123", 10)

    // create Users
    const alice = await prisma.user.create({ data: { name: "Alice", email: "alice@gmail.com" } });
    const ayu = await prisma.user.create({ data: { name: "Ayu", email: "ayu@gmail.com" } });
    const andini = await prisma.user.create({ data: { name: "Andini", email: "andini@gmail.com" } });

    // create Suppliers
    const supplierA = await prisma.supplier.create({ data: { name: "Supplier A", email: "supplierA@gmail.com", password: hashedPassword, role: "SUPPLIER" } });
    const supplierB = await prisma.supplier.create({ data: { name: "Supplier B", email: "supplierB@gmail.com", password: hashedPassword, role: "ADMIN" } });

    // create Products
    const keyboard = await prisma.product.create({ data: { name: "Keyboard", price: 350_000, stock: 10 } });
    const mouse = await prisma.product.create({ data: { name: "Mouse", price: 30_000, stock: 15 } });
    const monitor = await prisma.product.create({ data: { name: "Monitor", price: 700_000, stock: 20 } });
    const laptop = await prisma.product.create({ data: { name: "Laptop", price: 8_050_000, stock: 5 } });

    // create Stocks
    await prisma.stock.createMany({
        data: [
            { productId: keyboard.id, supplierId: supplierA.id, quantity: 10 },
            { productId: mouse.id, supplierId: supplierA.id, quantity: 15 },
            { productId: monitor.id, supplierId: supplierB.id, quantity: 20 },
            { productId: laptop.id, supplierId: supplierB.id, quantity: 5 },
        ]
    });

    // create Orders
    await prisma.order.createMany({
        data: [
            { userId: alice.id, productId: keyboard.id, quantity: 2 },
            { userId: alice.id, productId: mouse.id, quantity: 1 },
            { userId: ayu.id, productId: monitor.id, quantity: 1 },
            { userId: andini.id, productId: laptop.id, quantity: 4 },
        ]
    });
}

main()
    .then(() => console.log("seeding completed"))
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect())