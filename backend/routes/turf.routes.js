import express from 'express';
import Turf from '../models/Turf.model.js';
import { authenticate, isAdmin } from '../middleware/auth.middleware.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Get all turfs
router.get('/', async (req, res) => {
  try {
    const turfs = await Turf.find({ isAvailable: true }).populate('createdBy', 'name email');
    res.json(turfs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single turf
router.get('/:id', async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id).populate('createdBy', 'name email');
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create turf (Admin only)
router.post(
  '/',
  authenticate,
  isAdmin,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('pricePerHour').isNumeric().withMessage('Price must be a number'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const turf = new Turf({
        ...req.body,
        createdBy: req.user._id,
      });
      await turf.save();
      res.status(201).json(turf);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// Update turf (Admin only)
router.put('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const turf = await Turf.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete turf (Admin only)
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const turf = await Turf.findByIdAndDelete(req.params.id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json({ message: 'Turf deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

