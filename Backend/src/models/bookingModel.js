import prisma from "../config/prisma.js";

export const createBooking = async (data) => {
    return await prisma.booking.create({
        data: {
            userId: data.userId,
            tourId: data.tourId,
            pickupCityId: data.pickupCityId,
            transportationId: data.transportationId,
            tourAvailabilityId: data.tourAvailabilityId,
            numberOfTravelers: data.travelers.length,
            totalPrice: data.totalPrice,
            travelers: {
                create: data.travelers.map(traveler => ({
                    name: traveler.name,
                    age: traveler.age,
                    contactNo: traveler.contactNo,
                })),
            },
        },
        include: { travelers: true },
    });
};

export const getBookings = async () => {
    return await prisma.booking.findMany({
        include: { user: true, tour: true, pickupCity: true, transportation: true, tourAvailability: true, travelers: true },
    });
};

export const getBookingById = async (id) => {
    return await prisma.booking.findUnique({
        where: { id: parseInt(id) },
        include: { user: true, tour: true, pickupCity: true, transportation: true, tourAvailability: true, travelers: true },
    });
};

export const deleteBooking = async (id) => {
    await prisma.traveler.deleteMany({ where: { bookingId: parseInt(id) } });
    return await prisma.booking.delete({ where: { id: parseInt(id) } });
};
