import express from "express";
import { fetchAboutUs, editAboutUs } from "../controllers/aboutController.js";

const router = express.Router();

router.get("/", fetchAboutUs);
router.put("/", editAboutUs);

export default router;
