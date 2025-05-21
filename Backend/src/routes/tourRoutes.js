import express from 'express';
import {
    fetchAllTours,
    fetchTourById,
    createNewTour,
    modifyTour,
    removeTour
} from '../controllers/tourController.js';

import upload from '../middleware/upload.js';  // <-- Multer middleware

const router = express.Router();

// Get all tours
router.get('/', fetchAllTours);

// Get a tour by ID
router.get('/:id', fetchTourById);

// Create a new tour with images
router.post(
    '/',
    upload.fields([
        { name: 'coverImage', maxCount: 1 },
        { name: 'image1', maxCount: 1 },
        { name: 'image2', maxCount: 1 },
        { name: 'image3', maxCount: 1 }
    ]),
    createNewTour
);

// Update a tour (you can also add file support here later)
router.put(
    '/:id',
    upload.fields([
      { name: 'coverImage', maxCount: 1 },
      { name: 'image1', maxCount: 1 },
      { name: 'image2', maxCount: 1 },
      { name: 'image3', maxCount: 1 }
    ]),
    modifyTour
  );
  
// Delete a tour
router.delete('/:id', removeTour);

export default router;
