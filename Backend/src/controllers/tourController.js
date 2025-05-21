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
        const { 
            tourName, 
            duration, 
            difficultyId, 
            ageGroup, 
            maxAltitude, 
            description,
            basePrice // Added basePrice
        } = req.body;
        
        const files = req.files;

        const newTour = await createTour(
            tourName,
            duration,
            difficultyId,
            ageGroup,
            maxAltitude,
            description,
            files.coverImage?.[0]?.filename || null,
            files.image1?.[0]?.filename || null,
            files.image2?.[0]?.filename || null,
            files.image3?.[0]?.filename || null,
            basePrice // Added basePrice
        );

        res.status(201).json(newTour);
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to create tour", 
            message: error.message 
        });
    }
};

export const modifyTour = async (req, res) => {
    try {
        const files = req.files;
        const body = req.body;

        const imageUpdates = {
            coverImage: files?.coverImage?.[0]?.filename,
            image1: files?.image1?.[0]?.filename,
            image2: files?.image2?.[0]?.filename,
            image3: files?.image3?.[0]?.filename
        };

        // Only include images that were actually uploaded
        for (let key in imageUpdates) {
            if (!imageUpdates[key]) delete imageUpdates[key];
        }

        const updateData = {
            ...body,
            description: body.description,
            duration: Number(body.duration),
            difficultyId: Number(body.difficultyId),
            maxAltitude: Number(body.maxAltitude),
            ...(body.basePrice && { basePrice: Number(body.basePrice) }), // Added basePrice conversion
            ...imageUpdates
        };

        const updatedTour = await updateTour(req.params.id, updateData);
        res.json(updatedTour);
    } catch (error) {
        res.status(500).json({ 
            error: "Failed to update tour", 
            details: error.message 
        });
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