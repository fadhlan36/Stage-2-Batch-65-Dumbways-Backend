import prisma from "../src/prisma"

async function main() {
    // clear old data
    await prisma.comment.deleteMany()
    await prisma.post.deleteMany()
    await prisma.category.deleteMany()
    await prisma.user.deleteMany()

    // create Categories
    const tech = await prisma.category.create({ data: { name: "Technology" } })
    const lifestyle = await prisma.category.create({ data: { name: "Lifestyle" } })
    const food = await prisma.category.create({ data: { name: "Food" } })

    // create Users
    const alice = await prisma.user.create({ data: { name: "Alice", email: "alice@gmail.com" } })
    const budi = await prisma.user.create({ data: { name: "Budi", email: "budi@gmail.com" } })

    // create Posts
    const post1 = await prisma.post.create({ data: { title: "Intro to TypeScript", content: "TypeScript is great!", userId: alice.id, categoryId: tech.id } })
    const post2 = await prisma.post.create({ data: { title: "Healthy Living", content: "Stay healthy!", userId: budi.id, categoryId: lifestyle.id } })
    const post3 = await prisma.post.create({ data: { title: "Best Foods", content: "Food is life!", userId: alice.id, categoryId: food.id } })

    // create Comments
    await prisma.comment.createMany({
        data: [
            { content: "Great post!", postId: post1.id, userId: budi.id },
            { content: "Very helpful!", postId: post1.id, userId: alice.id },
            { content: "Thanks for sharing!", postId: post2.id, userId: alice.id },
            { content: "I agree!", postId: post3.id, userId: budi.id },
        ]
    })
}

main()
    .then(() => console.log("Seeding completed"))
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect())