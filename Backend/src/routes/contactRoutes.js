import express from "express";
import { getContacts, getContactById, createNewContact, updateContactById, deleteContactById, fetchHeadOffice, editHeadOffice } from "../controllers/contactController.js";

const router = express.Router();

router.get("/head-office", fetchHeadOffice);
router.put("/head-office", editHeadOffice);

router.get("/", getContacts);
router.get("/:id", getContactById);
router.post("/", createNewContact);
router.put("/:id", updateContactById);
router.delete("/:id", deleteContactById);


export default router;
