import express from 'express';
import { 
    fetchAllTourAvailabilities, 
    fetchTourAvailabilityById, 
    createNewTourAvailability, 
    modifyTourAvailability, 
    removeTourAvailability 
} from '../controllers/tourAvailabilityController.js';

const router = express.Router();

// Get all tour availabilities
router.get('/', fetchAllTourAvailabilities);

// Get tour availability by ID
router.get('/:id', fetchTourAvailabilityById);

// Create a new tour availability
router.post('/', createNewTourAvailability);

// Update a tour availability
router.put('/:id', modifyTourAvailability);

// Delete a tour availability
router.delete('/:id', removeTourAvailability);

export default router;
