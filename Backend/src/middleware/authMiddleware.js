import jwt from "jsonwebtoken";
import dotenv from "dotenv";


dotenv.config();


export const verifyToken = async (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({ message: "Access denied, no token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.userId){
            req.userId = decoded.userId;
        }else{
            return res.status(404).json({ message: "User not found" });

        }
        req.user = decoded;
        next();
    } catch (error) {
        res.status(400).json({ message: "Invalid token", error: error.message });
    }
};


// export const verifyToken = async (req, res, next) => {
//     const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];

//     if (!token) {
//         return res.status(401).json({ message: "Access denied, no token provided" });
//     }

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
//         if (!decoded.userId) {
//             return res.status(404).json({ message: "User not found" });
//         }
        
//         // Attach the entire decoded user object
//         req.user = {
//             id: decoded.userId,
//             ...decoded
//         };
        
//         next();
//     } catch (error) {
//         res.status(400).json({ message: "Invalid token", error: error.message });
//     }
// };