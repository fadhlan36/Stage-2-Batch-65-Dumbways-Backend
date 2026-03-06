import prisma from "../src/lib/prisma"
import bcrypt from "bcrypt"

async function main() {
    await prisma.user.deleteMany()

    const hashedPassword = await bcrypt.hash("password123", 10)

    await prisma.user.createMany({
        data: [
            { name: "Alice", email: "alice@gmail.com", points: 100, password: hashedPassword, role: "USER" },
            { name: "Budi", email: "budi@gmail.com", points: 50, password: hashedPassword, role: "USER" },
            { name: "Citra", email: "citra@gmail.com", points: 200, password: hashedPassword, role: "ADMIN" },
        ]
    })

    console.log("Seeding completed")
}

main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect())