import { getAllTourAvailabilities, getTourAvailabilityById, createTourAvailability, updateTourAvailability, deleteTourAvailability } from "../models/tourAvailabilityModel.js";

export const fetchAllTourAvailabilities = async (req, res) => {
    try {
        const tourAvailabilities = await getAllTourAvailabilities();
        res.json(tourAvailabilities);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch tour availabilities", error:error.message });
    }
};

export const fetchTourAvailabilityById = async (req, res) => {
    try {
        const tourAvailability = await getTourAvailabilityById(req.params.id);
        if (!tourAvailability) {
            return res.status(404).json({ error: "Tour availability not found" });
        }
        res.json(tourAvailability);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch tour availability", error:error.message });
    }
};

export const createNewTourAvailability = async (req, res) => {
    try {
        const { tourId, date } = req.body;
        const newTourAvailability = await createTourAvailability(tourId, date);
        res.status(201).json(newTourAvailability);
    } catch (error) {
        res.status(500).json({ error: "Failed to create tour availability", error:error.message });
    }
};

export const modifyTourAvailability = async (req, res) => {
    try {
        const updatedTourAvailability = await updateTourAvailability(req.params.id, req.body);
        res.json(updatedTourAvailability);
    } catch (error) {
        res.status(500).json({ error: "Failed to update tour availability", error:error.message });
    }
};

export const removeTourAvailability = async (req, res) => {
    try {
        await deleteTourAvailability(req.params.id);
        res.json({ message: "Tour availability deleted successfully" });
    } catch (error) {
        if (error.message === "Tour availability not found") {
            return res.status(404).json({ error: error.message });
        }
        if (error.message === "Cannot delete. It is linked to another record.") {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: "Failed to delete tour availability", error: error.message });
    }
};

