import prisma from "../config/prisma.js";

// Get all pickup cities
export const getAllPickupCities = async () => {
    return await prisma.pickupCity.findMany({
        include: { transportation: true, tourPickupPrices: true }
    });
};

// Get pickup city by ID
export const getPickupCityById = async (id) => {
    return await prisma.pickupCity.findUnique({
        where: { id: Number(id) },
        include: { transportation: true, tourPickupPrices: true }
    });
};

// Create a new pickup city
export const createPickupCity = async (cityName) => {
    return await prisma.pickupCity.create({
        data: { cityName }
    });
};

// Update a pickup city
export const updatePickupCity = async (id, cityName) => {
    return await prisma.pickupCity.update({
        where: { id: Number(id) },
        data: { cityName }
    });
};

// Delete a pickup city
export const deletePickupCity = async (id) => {
    return await prisma.pickupCity.delete({ where: { id: Number(id) } });
};
