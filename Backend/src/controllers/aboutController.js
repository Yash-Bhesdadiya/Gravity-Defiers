import { getAboutUs, updateAboutUs } from "../models/aboutModel.js";

export const fetchAboutUs = async (req, res) => {
    try {
        const aboutUs = await getAboutUs();
        res.json(aboutUs);
    } catch (error) {
        res.status(500).json({ error: "Error fetching About Us details" });
    }
};

export const editAboutUs = async (req, res) => {
    try {
        const { vision, mission, objective } = req.body;
        const updatedAboutUs = await updateAboutUs({ vision, mission, objective });
        res.json(updatedAboutUs);
    } catch (error) {
        res.status(500).json({ error: "Error updating About Us" });
    }
};




