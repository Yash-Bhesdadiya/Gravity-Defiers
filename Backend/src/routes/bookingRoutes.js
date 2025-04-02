import express from "express";
import { addBooking, fetchBookings, fetchBookingById, cancelBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/bookings", addBooking); // Create booking
router.get("/bookings", fetchBookings); // Get all bookings
router.get("/bookings/:id", fetchBookingById); // Get single booking
router.delete("/bookings/:id", cancelBooking); // Cancel booking

export default router;
