import express from "express";
import { addBooking, fetchBookings, fetchBookingById, cancelBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", addBooking); 
router.get("/", fetchBookings); 
router.get("/:id", fetchBookingById); 
router.delete("/:id", cancelBooking); 

export default router;
 