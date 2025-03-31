import { getAllContacts, findContactById, createContact, updateContact, deleteContact, getHeadOffice, updateHeadOffice } from "../models/contactModel.js";

export const getContacts = async (req, res) => {
    try {
        const contacts = await getAllContacts();
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ error: "Error fetching contacts" , error: error.message });
    }
};

export const getContactById = async (req, res) => {
    const { id } = req.params;
    try {
        const contact = await findContactById(id);
        if (!contact) return res.status(404).json({ error: "Contact not found" });
        res.json(contact);
    } catch (error) {
        res.status(500).json({ error: "Error fetching contact" , error: error.message });
    }
};

export const createNewContact = async (req, res) => {
    const { officeName, officeAddress, contactNo, officeLocation } = req.body;
    try {
        const newContact = await createContact(officeName, officeAddress, contactNo, officeLocation);
        res.status(201).json(newContact);
    } catch (error) {
        res.status(500).json({ error: "Error creating contact" , error: error.message });
    }
};

export const updateContactById = async (req, res) => {
    const { id } = req.params;
    const { officeName, officeAddress, contactNo, officeLocation } = req.body;

    try {
        const updatedContact = await updateContact(id, {
            ...(officeName && { officeName }),
            ...(officeAddress && { officeAddress }),
            ...(contactNo && { contactNo }),
            ...(officeLocation && { officeLocation })

        });

        res.json(updatedContact);
    } catch (error) {
        res.status(500).json({ error: "Error updating contact", error: error.message });
    }
};


export const deleteContactById = async (req, res) => {
    const { id } = req.params;
    try {
        await deleteContact(id);
        res.json({ message: "Contact deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Error deleting contact" , error: error.message });
    }
};




//HeadOffice


export const fetchHeadOffice = async (req, res) => {
    try {
        const headOffice = await getHeadOffice();
        res.json(headOffice);
    } catch (error) {
        res.status(500).json({ error: "Error fetching Head Office details", error:error.message });
    }
};

export const editHeadOffice = async (req, res) => {
    try {
        const { headOfficeName, headOfficeAddress, headOfficeContactNo, headOfficeLocation } = req.body;
        const updatedHeadOffice = await updateHeadOffice({ headOfficeName, headOfficeAddress, headOfficeContactNo, headOfficeLocation });
        res.json(updatedHeadOffice); 
    } catch (error) {
        res.status(500).json({ error: "Error updating  Head Office" });
    }
};