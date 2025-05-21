import { getAllPickupCities, getPickupCityById, createPickupCity, updatePickupCity, deletePickupCity } from "../models/pickupCityModel.js";

// Get all pickup cities
export const fetchAllPickupCities = async (req, res) => {
    try {
        const cities = await getAllPickupCities();
        res.json(cities);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch pickup cities" ,error: error.message });
    }
};

// Get pickup city by ID
export const fetchPickupCityById = async (req, res) => {
    try {
        const { id } = req.params;
        const city = await getPickupCityById(id);
        if (!city) return res.status(404).json({ error: "Pickup city not found" });
        res.json(city);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch pickup city" });
    }
};

// Create a new pickup city
export const createNewPickupCity = async (req, res) => {
    try {
        const { cityName } = req.body;
        const city = await createPickupCity(cityName);
        res.status(201).json(city);
    } catch (error) {
        res.status(500).json({ error: "Failed to create pickup city" });
    }
};

// Update a pickup city
export const updatePickupCityDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const { cityName } = req.body;
        const updatedCity = await updatePickupCity(id, cityName);
        res.json(updatedCity);
    } catch (error) {
        res.status(500).json({ error: "Failed to update pickup city" });
    }
};

// Delete a pickup city
export const deletePickupCityById = async (req, res) => {
    try {
        const { id } = req.params;
        await deletePickupCity(id);
        res.status(200).json({ message: "Pickup city deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete pickup city" , error:error.message});
    }
};
