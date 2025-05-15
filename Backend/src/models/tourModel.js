import prisma from "../config/prisma.js";

export const getAllTours = async () => {
    return await prisma.tour.findMany({
        include: {
            difficulty:{
                select: {
                    level: true  // Only fetch level instead of id
                } 
            } ,  // Include difficulty level data
            availability: true  // Include availability data
        }
    });
};

export const getTourById = async (id) => {
    return await prisma.tour.findUnique({
        where: { id: Number(id) },
        include: {
            difficulty:{
                select: {
                    level: true  // Only fetch level instead of id
                } 
            } , 
            availability: true
        }
    });
};

export const createTour = async (tourName, duration, difficultyId, ageGroup, maxAltitude) => {
    return await prisma.tour.create({
        data: {
            tourName,
            duration: Number(duration),
            difficultyId: Number(difficultyId),
            ageGroup,
            maxAltitude: Number(maxAltitude)
        }
    });
};

export const updateTour = async (id, data) => {
    return await prisma.tour.update({
        where: { id: Number(id) },
        data
    });
};

export const deleteTour = async (id) => {
    return await prisma.tour.delete({
        where: { id: Number(id) }
    });
};
