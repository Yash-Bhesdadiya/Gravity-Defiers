import prisma from "../config/prisma.js";

export const getAboutUs = async () => {
    return await prisma.aboutUs.findFirst();
};

export const updateAboutUs = async (data) => {
    const existing = await prisma.aboutUs.findFirst();
    if (existing) {
        return await prisma.aboutUs.update({
            where: { id: existing.id },
            data,
        });
    } else {
        return await prisma.aboutUs.create({ data });
    }
};
