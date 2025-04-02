import express from 'express';
import { 
    fetchAllTours, 
    fetchTourById, 
    createNewTour, 
    modifyTour, 
    removeTour 
} from '../controllers/tourController.js';

const router = express.Router();

// Get all tours
router.get('/', fetchAllTours);

// Get a tour by ID
router.get('/:id', fetchTourById);

// Create a new tour
router.post('/', createNewTour);

// Update a tour
router.put('/:id', modifyTour);

// Delete a tour
router.delete('/:id', removeTour);

export default router;
