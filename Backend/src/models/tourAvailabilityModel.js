import prisma from "../config/prisma.js";

export const getAllTourAvailabilities = async () => {
    return await prisma.tourAvailability.findMany({
        include: {
            tour: true  
        }
    });
};

export const getTourAvailabilityById = async (id) => {
    return await prisma.tourAvailability.findUnique({
        where: { id: Number(id) },
        include: { 
            tour: true  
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
        data: {
            tour: { connect: { id: Number(data.tourId) } },
            date: new Date(data.date)  
        }
    });
};



export const deleteTourAvailability = async (id) => {
    try {
        return await prisma.tourAvailability.delete({
            where: { id: Number(id) }
        });
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2025') {
               
                throw new Error("Tour availability not found");
            }
            if (error.code === 'P2003') {
                
                throw new Error("Cannot delete. It is linked to another record.");
            }
        }
        throw error;  
    }
};

