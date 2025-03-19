import { findUserById } from "../models/userModel.js";

export const getUserData = async (req, res) => {
    try {
        const user = await findUserById(req.userId); 
        if (!user) return res.status(404).json({ message: "User not found" });

        res.json({
            success: true,
            userData: {
                name: user.name,
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

