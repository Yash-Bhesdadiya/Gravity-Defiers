import PasswordResetModel from "../models/passwordResetModel.js";
import { sendOtpEmail } from "../config/nodemailer.js";
import crypto from "crypto";
import bcrypt from "bcryptjs";

export const generateOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await PasswordResetModel.findUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    const otpRecord = await PasswordResetModel.createOtp(user.id, otp, expiresAt);
    
    if (!otpRecord) {
      return res.status(500).json({ message: "Failed to store OTP in the database" });
    }

    const emailResponse = await sendOtpEmail(email, otp);
    if (!emailResponse.success) {
      return res.status(500).json({ message: "Failed to send OTP email" });
    }

    res.json({ message: "OTP sent successfully", otpRecord });
  } catch (error) {
    console.error("Error in generateOtp:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};



// export const verifyOtp = async (req, res) => {
//   try {
//     const { userId, otp } = req.body;


//     const user = await PasswordResetModel.findUserById(userId);
//     if (!user) return res.status(404).json({ message: "User not found" });


//     const otpRecord = await PasswordResetModel.findOtp(userId, otp);
//     if (!otpRecord || new Date() > otpRecord.expiresAt) {
//       return res.status(400).json({ message: "Invalid or expired OTP" });
//     }



//     res.status(200).json({ message: "OTP verified successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Internal Server Error", error: error.message });
// }
// };
export const verifyOtp = async (req, res) => {
  try {
    const { userId, otp } = req.body;

    const user = await PasswordResetModel.findUserById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const otpRecord = await PasswordResetModel.findOtp(userId, otp);
    if (!otpRecord || new Date() > otpRecord.expiresAt) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // Mark OTP as used
    // await PasswordResetModel.markOtpAsUsed(otpRecord.id);

    res.status(200).json({ message: "OTP verified successfully", userId: userId });  // ✅ Return userId
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


export const resetPassword = async (req, res) => {
  try {
    const { otp, newPassword } = req.body; // Only OTP and newPassword as input

    // if (!otp || !newPassword) {
    //   return res.status(400).json({ message: "OTP and new password are required." });
    // }

    // Fetch user ID using OTP
    const otpRecord = await PasswordResetModel.findOtp(otp);
    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }

    const userId = otpRecord.userId; // Extract userId
    if (!userId) {
      return res.status(500).json({ message: "User ID not found in OTP record." });
    }

    // Reset the password
    await PasswordResetModel.resetPassword(userId, newPassword);

    res.status(200).json({ message: "Password reset successful." });
  } catch (error) {
    console.error("Error resetting password:", error);
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};


