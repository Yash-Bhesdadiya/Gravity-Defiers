import { createBooking, getBookings, getBookingById, deleteBooking } from "../models/bookingModel.js";
import prisma from "../config/prisma.js";

export const addBooking = async (req, res) => {
  try {
    const { userId, tourId, pickupCityId, transportationId, tourAvailabilityId, travelers } = req.body;

    if (!travelers || travelers.length === 0) {
      return res.status(400).json({ error: "At least one traveler must be provided." });
    }

    const numberOfTravelers = travelers.length;

    // 1. Get tour with basePrice
    const tour = await prisma.tour.findUnique({
      where: { id: tourId },
      select: { basePrice: true }
    });

    if (!tour) {
      return res.status(400).json({ error: "Tour not found." });
    }

    if (tour.basePrice === null || tour.basePrice === undefined) {
      return res.status(400).json({ error: "Tour base price not set." });
    }

    // 2. Get transportation adjustment
    const transportation = await prisma.transportation.findUnique({
      where: { id: transportationId },
      select: { priceAdjustment: true }
    });

    if (!transportation) {
      return res.status(400).json({ error: "Transportation option not found." });
    }

    // 3. Calculate total price
    const basePrice = Number(tour.basePrice);
    const transportAdjustment = Number(transportation.priceAdjustment);
    const pricePerPerson = basePrice + transportAdjustment;
    const totalPrice = pricePerPerson * numberOfTravelers;

    // 4. Create booking
    const booking = await createBooking({
      userId,
      tourId,
      pickupCityId,
      transportationId,
      tourAvailabilityId,
      numberOfTravelers,
      totalPrice,
      travelers
    });

    res.status(201).json({
      ...booking,
      pricePerPerson,
      totalPrice
    });

  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }

};

export const fetchBookings = async (req, res) => {
  try {
    const bookings = await getBookings();
    res.status(200).json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch bookings." });
  }
};

export const fetchBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await getBookingById(id);

    if (!booking) return res.status(404).json({ error: "Booking not found" });

    res.status(200).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching booking details." });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteBooking(id);
    res.status(200).json({ message: "Booking canceled successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to cancel booking" });
  }
};