import prisma from "../src/lib/prisma"

async function main() {
    // clear old data
    await prisma.user.deleteMany()

    // create Users
    await prisma.user.createMany({
        data: [
            { name: "Alice", email: "alice@gmail.com", points: 100 },
            { name: "Budi", email: "budi@gmail.com", points: 50 },
            { name: "Citra", email: "citra@gmail.com", points: 200 },
        ]
    })

    console.log("Seeding completed")
}

main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect())