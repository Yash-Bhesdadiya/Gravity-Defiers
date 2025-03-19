import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();


const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587, // Port 587 for TLS, not 465
    secure: false, // Use `false` for port 587
    auth: {
        user: process.env.SENDER_EMAIL,
        pass: process.env.SENDER_PASS,
    },
    tls: {
        rejectUnauthorized: false // Prevent TLS issues
    }
});

// Send OTP email
export const sendOtpEmail = async (email, otp) => {
    try {
        let info = await transporter.sendMail({
            from: `"Support" <${process.env.SENDER_EMAIL}>`,
            to: email,
            subject: "Password Reset OTP",
            text: `Your OTP is: ${otp}. Expires in 10 minutes.`,
            html: `<h3>Your OTP:</h3><h2>${otp}</h2><p>Expires in 10 minutes.</p>`,
        });

        console.log("📧 OTP Email Sent: ", info.response);
        return { success: true, message: "OTP sent successfully" };
    } catch (error) {
        console.error("❌ Error sending OTP email:", error);
        return { success: false, message: "Failed to send OTP email", error };
    }
};

export default transporter;
