import express from "express";
import { addBooking, fetchBookings, fetchBookingById, cancelBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", addBooking); // Create booking
router.get("/", fetchBookings); // Get all bookings
router.get("/:id", fetchBookingById); // Get single booking
router.delete("/:id", cancelBooking); // Cancel booking

export default router;
 