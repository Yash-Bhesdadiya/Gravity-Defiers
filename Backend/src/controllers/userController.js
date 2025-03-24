import { findUserById,getAllUser } from "../models/userModel.js";

export const getUserData = async (req, res) => {
    try {
        const user = await findUserById(req.userId); 
        if (!user) return res.status(404).json({ message: "User not found" });

        res.json({
            success: true,
            userData: {
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};



export const getAllUsersData = async (req, res) => {
    try {
        const users = await getAllUser();
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ success: false, message: "Internal Server Error" , error:error.message});
    }
};

