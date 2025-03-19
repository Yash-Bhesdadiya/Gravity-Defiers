import express from "express";
import { generateOtp, verifyOtp, resetPassword } from "../controllers/passwordResetController.js";

const router = express.Router();

router.post("/generate-otp", generateOtp);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);

export default router;
