import prisma from "../config/prisma.js";

export const getAllTours = async () => {
    return await prisma.tour.findMany({
        include: {
            difficulty: {
                select: {
                    level: true
                } 
            },
            availability: true
        }
    });
};

export const getTourById = async (id) => {
    return await prisma.tour.findUnique({
        where: { id: Number(id) },
        include: {
            difficulty: {
                select: {
                    level: true
                } 
            }, 
            availability: true
        }
    });
};

export const createTour = async (
    tourName,
    duration,
    difficultyId,
    ageGroup,
    maxAltitude,
    description,  
    coverImage,
    image1,
    image2,
    image3,
    basePrice // Added new parameter
) => {
    return await prisma.tour.create({
        data: {
            tourName,
            duration: Number(duration),
            difficultyId: Number(difficultyId),
            ageGroup,
            maxAltitude: Number(maxAltitude),
            description,  
            coverImage,
            image1,
            image2,
            image3,
            basePrice: basePrice ? Number(basePrice) : 0 // Added with default value
        }
    });
};

export const updateTour = async (id, data) => {
    // Convert basePrice to number if it exists in the update data
    if (data.basePrice !== undefined) {
        data.basePrice = Number(data.basePrice);
    }
    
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