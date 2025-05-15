import prisma from "../config/prisma.js";

export const getAllTransportations = async () => {
    return await prisma.transportation.findMany({
        include: {
            pickupCity: {
                select: {
                    cityName: true  // Only fetch cityName instead of full city object
                }
            } 
        }
    }); 
};

export const getTransportationById = async (id) => {
    return await prisma.transportation.findUnique({
        where: { id: Number(id) },
        include: {
            pickupCity: {
                select: {
                    cityName: true  // Only fetch cityName instead of full city object
                }
            }
        }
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
    const { type, priceAdjustment, pickupCityId } = data;

    return await prisma.transportation.update({
        where: { id: Number(id) },
        data: {
            type,
            priceAdjustment: parseFloat(priceAdjustment),
            pickupCity: {
                connect: { id: Number(pickupCityId) }
            }
        }
    });
};


export const deleteTransportation = async (id) => {
    try {
      return await prisma.transportation.delete({ 
        where: { id: Number(id) } 
      });
    } catch (error) {
      console.error("Delete Transportation Error:", error);
      throw error; // rethrow to frontend
    }
  };
   