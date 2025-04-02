import prisma from "../config/prisma.js";

export const getAllTourAvailabilities = async () => {
    return await prisma.tourAvailability.findMany({
        include: {
            tour: true  // Include tour details along with availability
        }
    });
};

export const getTourAvailabilityById = async (id) => {
    return await prisma.tourAvailability.findUnique({
        where: { id: Number(id) },
        include: { 
            tour: true  // Include tour details
        }
    });
};

export const createTourAvailability = async (tourId, date) => {
    return await prisma.tourAvailability.create({
        data: { 
            tourId: Number(tourId),
            date: new Date(date)
        }
    });
};

export const updateTourAvailability = async (id, data) => {
    return await prisma.tourAvailability.update({
        where: { id: Number(id) },
        data
    });
};

export const deleteTourAvailability = async (id) => {
    return await prisma.tourAvailability.delete({
        where: { id: Number(id) }
    });
};
