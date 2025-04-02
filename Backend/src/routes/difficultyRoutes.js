import express from "express";
import { fetchAllDifficultyLevels, fetchDifficultyById, createNewDifficulty, updateDifficultyDetails, deleteDifficultyById } from "../controllers/difficultyController.js";

const router = express.Router();

router.get("/", fetchAllDifficultyLevels);
router.get("/:id", fetchDifficultyById);
router.post("/", createNewDifficulty);
router.put("/:id", updateDifficultyDetails);
router.delete("/:id", deleteDifficultyById);

export default router;
