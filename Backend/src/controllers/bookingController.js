import { createBooking, getBookings, getBookingById, deleteBooking } from "../models/bookingModel.js";
import prisma from "../config/prisma.js";
import { error } from "console";

export const addBooking = async (req, res) => {
    try {
        const { userId, tourId, pickupCityId, transportationId, tourAvailabilityId, travelers } = req.body;

        if (!travelers || travelers.length === 0) {
            return res.status(400).json({ error: "At least one traveler must be provided.", error:error.message });
        }

        const numberOfTravelers = travelers.length;

        // Fetch tour pickup price
        const priceData = await prisma.tourPickupPrice.findFirst({
            where: { tourId, pickupCityId, transportationId },
            select: { price: true },
        });

        if (!priceData) return res.status(400).json({ error: "Price not found for the selected options.", error:error.message });

        // Fetch additional transportation cost
        const transportationData = await prisma.transportation.findUnique({
            where: { id: transportationId },
            select: { priceAdjustment: true },
        });

        if (!transportationData) return res.status(400).json({ error: "Transportation option not found.", error:error.message });

        // Calculate total price
        const totalPrice = (priceData.price + transportationData.priceAdjustment) * numberOfTravelers;

        // Create booking
        const booking = await createBooking({
            userId, tourId, pickupCityId, transportationId, tourAvailabilityId, travelers, totalPrice
        });

        res.status(201).json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong while creating the booking." });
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
