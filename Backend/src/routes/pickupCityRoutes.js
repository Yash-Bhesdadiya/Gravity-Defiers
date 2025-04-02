import express from "express";
import { fetchAllPickupCities, fetchPickupCityById, createNewPickupCity, updatePickupCityDetails, deletePickupCityById } from "../controllers/pickupCityController.js";

const router = express.Router();

router.get("/", fetchAllPickupCities);
router.get("/:id", fetchPickupCityById);
router.post("/", createNewPickupCity);
router.put("/:id", updatePickupCityDetails);
router.delete("/:id", deletePickupCityById);

export default router;
