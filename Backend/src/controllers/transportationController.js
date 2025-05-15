import { 
    getAllTransportations, 
    getTransportationById, 
    createTransportation, 
    updateTransportation, 
    deleteTransportation 
} from "../models/transportationModel.js";

export const fetchAllTransportations = async (req, res) => {
    try {
        const transportations = await getAllTransportations();
        res.json(transportations);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch transportations" });
    }
};

export const fetchTransportationById = async (req, res) => {
    try {
        const transportation = await getTransportationById(req.params.id);
        if (!transportation) {
            return res.status(404).json({ error: "Transportation not found" });
        }
        res.json(transportation);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch transportation" });
    }
};

export const createNewTransportation = async (req, res) => {
    try {
        const { type, priceAdjustment, pickupCityId } = req.body;
        const newTransportation = await createTransportation(type, priceAdjustment, pickupCityId);
        res.status(201).json(newTransportation);
    } catch (error) {
        res.status(500).json({ error: "Failed to create transportation" });
    }
};

export const modifyTransportation = async (req, res) => {
    try {
        const updatedTransportation = await updateTransportation(req.params.id, req.body);
        res.json(updatedTransportation);
    } catch (error) {
        res.status(500).json({ error: "Failed to update transportation" });
    }
};

export const removeTransportation = async (req, res) => {
    try {
        await deleteTransportation(req.params.id);
        res.json({ message: "Transportation deleted successfully" });
    } catch (error) {
        console.error("❌ Delete error:", error); // Add this line!
        res.status(500).json({ error: "Failed to delete transportation" });
    }
};

