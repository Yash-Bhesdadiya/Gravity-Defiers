import express from "express";
import { editFooter, fetchFooter } from "../controllers/footerController.js";
 
const router = express.Router();


router.get("/", fetchFooter)
router.put("/", editFooter)

export default router;
