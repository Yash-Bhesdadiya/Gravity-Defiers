import prisma from "../config/prisma.js";


export const getFooter = async () => {
    return await prisma.footer.findFirst();
};


export const updateFooter = async (data) => {
    const existing = await prisma.footer.findFirst();
    if (existing) {
        return await prisma.footer.update({
            where: { id: existing.id },
            data,
        });
    } else {
        return await prisma.footer.create({ data });
    }
};