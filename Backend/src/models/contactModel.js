import prisma from "../config/prisma.js";

export const getAllContacts = async () => {
    return await prisma.contact.findMany();
};

export const findContactById = async (id) => {
    return await prisma.contact.findUnique({ where: { id: parseInt(id) } });
};

export const createContact = async (officeName, officeAddress, contactNo, officeLocation) => {
    return await prisma.contact.create({
        data: { officeName, officeAddress, contactNo, officeLocation },
    });
};

export const updateContact = async (id, data) => {
    return await prisma.contact.update({
        where: { id: parseInt(id) }, // Ensure ID is an integer
        data, 
    });
};



export const deleteContact = async (id) => {
    return await prisma.contact.delete({ where: { id: parseInt(id) } });
};




//HeadOffice

export const getHeadOffice = async () => {
    return await prisma.headOffice.findFirst();
};

export const updateHeadOffice = async (data) => {
    const existing = await prisma.headOffice.findFirst();
    if (existing) {
        return await prisma.headOffice.update({
            where: { id: existing.id },
            data,
        });
    } else {
        return await prisma.headOffice.create({ data });
    }
};
 



