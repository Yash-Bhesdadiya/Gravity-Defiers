import prisma from "../config/prisma.js";
import bcrypt from "bcryptjs";


class PasswordResetModel {
    static async findUserByEmail(email) {
      return await prisma.user.findUnique({ where: { email } });
    }
  
    static async createOtp(userId, otp, expiresAt) {
      try {
          console.log(`Creating OTP for userId: ${userId}, OTP: ${otp}`);
          
          const otpRecord = await prisma.passwordresetotp.create({
            data: { userId, otp, expiresAt },
          });

    console.log("OTP stored successfully:", otpRecord);
    return otpRecord;
  } catch (error) {
    console.error("Error storing OTP:", error);
    throw error;
  }
}

  
    static async findOtp(userId, otp) {
      return await prisma.passwordresetotp.findFirst({
        where: {
          userId,
          otp,
          used: false,  
          expiresAt: { gte: new Date() }, // ✅ Ensure OTP is not expired
        },
      });
    }
  
    static async markOtpAsUsed(id) {
      return await prisma.passwordresetotp.update({
        where: { id },
        data: { used: true },
      });
    }
    static async findUserById (userId) {
      return await prisma.passwordresetotp.findFirst({ where: { userId } });
  };
  static async resetPassword(id, newPassword) {
    try {
      if (!id) {
        throw new Error("User ID is required for password reset.");
      }
  
      const hashedPassword = await bcrypt.hash(newPassword, 10);
  
      const updatedUser = await prisma.user.update({
        where: { id },
        data: { password: hashedPassword },
      });
  
      if (!updatedUser) {
        throw new Error("User not found or password update failed.");
      }
  
      return { success: true, message: "Password reset successfully." };
    } catch (error) {
      console.error("Error resetting password:", error);
      throw new Error("Failed to reset password.");
    }
  }
  
}






  
  export default PasswordResetModel;