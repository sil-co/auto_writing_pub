import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function updateEnabled() {
    try {
        const result = await prisma.user.updateMany({
            where: {
                name: "name",
                email: "mail@gmail.com"
            },
            data: {
                gptEnabled: true,
            },
        });
        console.log(`${result} users updated.`);
    } catch (error) {
        console.error('Error updating users:', error);
    } finally {
        await prisma.$disconnect();
    }
}

updateEnabled();
