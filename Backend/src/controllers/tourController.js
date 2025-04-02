import { 
    getAllTours, 
    getTourById, 
    createTour, 
    updateTour, 
    deleteTour 
} from "../models/tourModel.js";

export const fetchAllTours = async (req, res) => {
    try {
        const tours = await getAllTours();
        res.json(tours);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch tours" });
    }
};

export const fetchTourById = async (req, res) => {
    try {
        const tour = await getTourById(req.params.id);
        if (!tour) {
            return res.status(404).json({ error: "Tour not found" });
        }
        res.json(tour);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch tour" });
    }
};

export const createNewTour = async (req, res) => {
    try {
        const { tourName, duration, difficultyId, ageGroup, maxAltitude } = req.body;
        const newTour = await createTour(tourName, duration, difficultyId, ageGroup, maxAltitude);
        res.status(201).json(newTour);
    } catch (error) {
        res.status(500).json({ error: "Failed to create tour" });
    }
};

export const modifyTour = async (req, res) => {
    try {
        const updatedTour = await updateTour(req.params.id, req.body);
        res.json(updatedTour);
    } catch (error) {
        res.status(500).json({ error: "Failed to update tour" });
    }
};

export const removeTour = async (req, res) => {
    try {
        await deleteTour(req.params.id);
        res.json({ message: "Tour deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete tour" });
    }
};
