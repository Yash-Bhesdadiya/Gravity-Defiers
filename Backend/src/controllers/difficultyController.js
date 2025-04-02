import { getAllDifficultyLevels, getDifficultyById, createDifficulty, updateDifficulty, deleteDifficulty } from "../models/difficultyModel.js";

// Get all difficulty levels
export const fetchAllDifficultyLevels = async (req, res) => {
    try {
        const levels = await getAllDifficultyLevels();
        res.json(levels);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch difficulty levels" });
    }
};

// Get difficulty level by ID
export const fetchDifficultyById = async (req, res) => {
    try {
        const { id } = req.params;
        const level = await getDifficultyById(id);
        if (!level) return res.status(404).json({ error: "Difficulty level not found" });
        res.json(level);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch difficulty level" });
    }
};

// Create a new difficulty level
export const createNewDifficulty = async (req, res) => {
    try {
        const { level } = req.body;
        const newLevel = await createDifficulty(level);
        res.status(201).json(newLevel);
    } catch (error) {
        res.status(500).json({ error: "Failed to create difficulty level" });
    }
};

// Update a difficulty level
export const updateDifficultyDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const { level } = req.body;
        const updatedLevel = await updateDifficulty(id, level);
        res.json(updatedLevel);
    } catch (error) {
        res.status(500).json({ error: "Failed to update difficulty level" });
    }
};

// Delete a difficulty level
export const deleteDifficultyById = async (req, res) => {
    try {
        const { id } = req.params;
        await deleteDifficulty(id);
        res.status(200).json({ message: "Difficulty level deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete difficulty level" });
    }
};
