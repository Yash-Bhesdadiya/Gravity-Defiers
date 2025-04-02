import prisma from "../config/prisma.js";

export const getAllTourPickupPrices = async () => {
    return await prisma.tourPickupPrice.findMany({
        include: { 
            tour: true,
            pickupCity: true,
            transportation: true 
        }
    });
};

export const getTourPickupPriceById = async (id) => {
    return await prisma.tourPickupPrice.findUnique({
        where: { id: Number(id) },
        include: { 
            tour: true,
            pickupCity: true,
            transportation: true 
        }
    });
};

export const createTourPickupPrice = async (tourId, pickupCityId, transportationId, price) => {
    return await prisma.tourPickupPrice.create({
        data: { 
            tourId: Number(tourId),
            pickupCityId: Number(pickupCityId),
            transportationId: Number(transportationId),
            price: parseFloat(price)
        }
    });
};

export const updateTourPickupPrice = async (id, data) => {
    return await prisma.tourPickupPrice.update({
        where: { id: Number(id) },
        data
    });
};

export const deleteTourPickupPrice = async (id) => {
    return await prisma.tourPickupPrice.delete({
        where: { id: Number(id) }
    });
};
