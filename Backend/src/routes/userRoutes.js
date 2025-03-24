import express from "express";
import { getUserData,getAllUsersData } from "../controllers/userController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get('/data',verifyToken, getUserData);
router.get('/user-detail', getAllUsersData);


export default router;
