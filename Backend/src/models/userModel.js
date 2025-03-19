import prisma from "../config/prisma.js";

export const findUserByEmail = async (email) => {
    return await prisma.user.findUnique({ where: { email } });
};

export const createUser = async (name, email, hashedPassword) => {
    return await prisma.user.create({
        data: { name, email, password: hashedPassword },
    });
};

export const findUserById = async (id) => {
    return await prisma.user.findUnique({ where: { id } });
};

export const getAllUser = async ()=>{
    return await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
        },
      });
}