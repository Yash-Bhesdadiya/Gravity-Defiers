import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { findUserByEmail, createUser } from "../models/userModel.js";
import transporter from "../config/nodemailer.js";

dotenv.config();

export const signup = async (req, res) => {
    try {
        const { name, email, password, role  } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await createUser(name, email, hashedPassword, role);
        const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });


        res.cookie('token', token, {
                httpOnly : true,
                secure : process.env.NODE_ENV === 'production',
                sameSite :  process.env.NODE_ENV === 'production' ? 'none' : 'strict',
                maxAge : 7 * 24 * 60 * 60* 1000

        });

        res.status(201).json({ success: true, message: "User registered successfully", user: { id: user.id, role: user.role } });


        const mailOptions = {
            from: `"Info" <${process.env.SENDER_EMAIL}>`,
            to: email,
            subject : 'Welcome to Tours and Travel Company',
            html: `Your account has been successfully created with ${email}`

        }
        await transporter.sendMail(mailOptions);
    



    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password,role } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });


        res.cookie('token', token, {
                httpOnly : true,
                secure : process.env.NODE_ENV === 'production',
                sameSite :  process.env.NODE_ENV === 'production' ? 'none' : 'strict',
                maxAge : 7 * 24 * 60 * 60* 1000

        });

        res.status(200).json({ success: true, message: "Login successful", token ,user: { id: user.id, role: user.role }});
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};


export const logout = async (req, res) => {
    try {

        res.clearCookie('token' ,{
            httpOnly : true,
                secure : process.env.NODE_ENV === 'production',
                sameSite :  process.env.NODE_ENV === 'production' ? 'none' : 'strict'

        })
        res.status(200).json({ success: true, message: "Logout successful" });

        
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });

    }

}


export const isAuthenticated = async (req, res) => {
    try {
        return res.json({ success: true, user: { id: req.userId, role: req.user?.role } });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

