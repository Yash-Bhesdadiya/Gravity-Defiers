import { 
    getAllTourPickupPrices, 
    getTourPickupPriceById, 
    createTourPickupPrice, 
    updateTourPickupPrice, 
    deleteTourPickupPrice 
} from "../models/tourPickupPriceModel.js";

export const fetchAllTourPickupPrices = async (req, res) => {
    try {
        const tourPickupPrices = await getAllTourPickupPrices();
        res.json(tourPickupPrices);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch tour pickup prices" });
    }
};
 
export const fetchTourPickupPriceById = async (req, res) => {
    try {
        const tourPickupPrice = await getTourPickupPriceById(req.params.id);
        if (!tourPickupPrice) {
            return res.status(404).json({ error: "Tour pickup price not found" });
        } 
        res.json(tourPickupPrice);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch tour pickup price" });
    }
};

export const createNewTourPickupPrice = async (req, res) => {
    try {
        const { tourId, pickupCityId, transportationId, price } = req.body;
        const newTourPickupPrice = await createTourPickupPrice(tourId, pickupCityId, transportationId, price);
        res.status(201).json(newTourPickupPrice);
    } catch (error) {
        res.status(500).json({ error: "Failed to create tour pickup price" , error:error.message});
    }
};

export const modifyTourPickupPrice = async (req, res) => {
    try {
        const updatedTourPickupPrice = await updateTourPickupPrice(req.params.id, req.body);
        res.json(updatedTourPickupPrice);
    } catch (error) {
        res.status(500).json({ error: "Failed to update tour pickup price" });
    }
};

export const removeTourPickupPrice = async (req, res) => {
    try {
        await deleteTourPickupPrice(req.params.id);
        res.json({ message: "Tour pickup price deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete tour pickup price" });
    }
};
