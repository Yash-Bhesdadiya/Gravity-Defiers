import prisma from "../config/prisma.js";

export const createBooking = async (bookingData) => {
  return await prisma.booking.create({
    data: {
      userId: bookingData.userId,
      tourId: bookingData.tourId,
      pickupCityId: bookingData.pickupCityId,
      transportationId: bookingData.transportationId,
      tourAvailabilityId: bookingData.tourAvailabilityId,
      numberOfTravelers: bookingData.numberOfTravelers,
      totalPrice: bookingData.totalPrice,
      travelers: {
        create: bookingData.travelers.map(traveler => ({
          name: traveler.name,
          age: traveler.age,
          contactNo: traveler.contactNo
        }))
      }
    },
    include: {
      travelers: true,
      user: {
          select: {
            name: true,
            email: true
          }
        },
      tour: {
        select: {
          tourName: true,
          basePrice: true
        }
      },
      transportation: {
        select: {
          type: true,
          priceAdjustment: true
        }
      },
      pickupCity: {
        select: {
          cityName: true
        }
      },
     tourAvailability: {
          select: {
            date: true
          }
        },
    }
  });
};

export const getBookings = async () => {
  return await prisma.booking.findMany({
    include: {
      travelers: true,
      user: {
          select: {
            name: true,
            email: true
          }
        },
      tour: {
        select: {
          tourName: true
        }
      },
      transportation: {
        select: {
          type: true
        }
      },
      pickupCity: {
        select: {
          cityName: true
        }
      },
        tourAvailability: {
          select: {
            date: true
          }
        },
    }
  });
};

export const getBookingById = async (id) => {
  return await prisma.booking.findUnique({
    where: { id: Number(id) },
    include: {
      travelers: true,
      user: {
          select: {
            name: true,
            email: true
          }
        },
      tour: {
        select: {
          tourName: true,
          basePrice: true
        }
      },
      transportation: {
        select: {
          type: true,
          priceAdjustment: true
        }
      },
      pickupCity: {
        select: {
          cityName: true
        }
      },
      tourAvailability: {
          select: {
            date: true
          }
        },
    }
  });
};

export const deleteBooking = async (id) => {
  return await prisma.booking.delete({
    where: { id: Number(id) }
  });
};