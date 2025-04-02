import prisma from "../config/prisma.js";

// Get all difficulty levels
export const getAllDifficultyLevels = async () => {
    return await prisma.difficulty.findMany({
        include: { tours: true }
    });
};

// Get difficulty level by ID
export const getDifficultyById = async (id) => {
    return await prisma.difficulty.findUnique({
        where: { id: Number(id) },
        include: { tours: true }
    });
};

// Create a new difficulty level
export const createDifficulty = async (level) => {
    return await prisma.difficulty.create({
        data: { level }
    });
};

// Update a difficulty level
export const updateDifficulty = async (id, level) => {
    return await prisma.difficulty.update({
        where: { id: Number(id) },
        data: { level }
    });
};

// Delete a difficulty level
export const deleteDifficulty = async (id) => {
    return await prisma.difficulty.delete({ where: { id: Number(id) } });
};
