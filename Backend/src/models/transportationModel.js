import prisma from "../config/prisma.js";

export const getAllTransportations = async () => {
    return await prisma.transportation.findMany({
        
    }); 
};

export const getTransportationById = async (id) => {
    return await prisma.transportation.findUnique({
        where: { id: Number(id) },
       
    });
};

export const createTransportation = async (type, priceAdjustment) => {
    return await prisma.transportation.create({
        data: { 
            type, 
            priceAdjustment: parseFloat(priceAdjustment), 
        }
    });   
};

export const updateTransportation = async (id, data) => {
    const { type, priceAdjustment } = data;

    return await prisma.transportation.update({
        where: { id: Number(id) },
        data: {
            type,
            priceAdjustment: parseFloat(priceAdjustment)
            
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
   