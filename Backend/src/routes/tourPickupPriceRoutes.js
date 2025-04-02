import express from 'express';
import { 
    fetchAllTourPickupPrices, 
    fetchTourPickupPriceById, 
    createNewTourPickupPrice, 
    modifyTourPickupPrice, 
    removeTourPickupPrice 
} from '../controllers/tourPickupPriceController.js';

const router = express.Router();

// Get all tour pickup prices
router.get('/', fetchAllTourPickupPrices);

// Get tour pickup price by ID
router.get('/:id', fetchTourPickupPriceById);

// Create a new tour pickup price
router.post('/', createNewTourPickupPrice);

// Update a tour pickup price
router.put('/:id', modifyTourPickupPrice);

// Delete a tour pickup price
router.delete('/:id', removeTourPickupPrice);

export default router;
