import prisma from "../config/prisma.js";

export const getAllTransportations = async () => {
    return await prisma.transportation.findMany({
        include: { pickupCity: true }
    });
};

export const getTransportationById = async (id) => {
    return await prisma.transportation.findUnique({
        where: { id: Number(id) },
        include: { pickupCity: true }
    });
};

export const createTransportation = async (type, priceAdjustment, pickupCityId) => {
    return await prisma.transportation.create({
        data: { 
            type, 
            priceAdjustment: parseFloat(priceAdjustment), 
            pickupCityId: Number(pickupCityId) 
        }
    });   
};

export const updateTransportation = async (id, data) => {
    return await prisma.transportation.update({
        where: { id: Number(id) },
        data
    });
};

export const deleteTransportation = async (id) => {
    return await prisma.transportation.delete({ 
        where: { id: Number(id) } 
    });
};
