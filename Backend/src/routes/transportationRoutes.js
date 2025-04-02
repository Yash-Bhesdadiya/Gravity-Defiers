import express from "express";
import { fetchAllTransportations, fetchTransportationById, createNewTransportation, modifyTransportation, removeTransportation } from "../controllers/transportationController.js";

const router = express.Router();

router.get("/", fetchAllTransportations);
router.get("/:id", fetchTransportationById);
router.post("/", createNewTransportation);
router.put("/:id", modifyTransportation);
router.delete("/:id", removeTransportation);

export default router;
