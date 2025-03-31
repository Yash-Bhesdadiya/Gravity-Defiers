import { getFooter, updateFooter } from "../models/footerModel.js";

export const fetchFooter = async (req, res) => {
    try {
        const footer = await getFooter();
        res.json(footer);
    } catch (error) {
        res.status(500).json({ error: "Error fetching footer details" });
    }
};


export const editFooter = async (req, res) => {
    try {
        const { tagline, companyEmail, facebook,instagram, x, youtube } = req.body;
        const updatedFooter = await updateFooter({ tagline, companyEmail, facebook, instagram, x, youtube });
        res.json(updatedFooter);
    } catch (error) {
        res.status(500).json({ error: "Error updating footer", error:error.message });
    }
};