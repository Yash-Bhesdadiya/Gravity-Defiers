import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    // Hash password before saving
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Seeding admin user
    await prisma.user.upsert({
        where: { email: 'admin@gmail.com' },
        update: {},
        create: {
            name: 'Admin',
            email: 'yashbhesdadiya2001@gmail.com',
            password: hashedPassword,
            role: 'ADMIN',
        },
    });

    console.log('Seeding completed.');
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
