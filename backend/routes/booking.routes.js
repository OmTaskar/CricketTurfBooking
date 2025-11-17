import express from 'express';
import Booking from '../models/Booking.model.js';
import Turf from '../models/Turf.model.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Get all bookings (User sees own, Admin sees all)
router.get('/', authenticate, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { user: req.user._id };
    const bookings = await Booking.find(query)
      .populate('user', 'name email phone')
      .populate('turf', 'name location pricePerHour')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single booking
router.get('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('turf', 'name location pricePerHour');
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Users can only see their own bookings unless admin
    if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create booking
router.post(
  '/',
  authenticate,
  [
    body('turf').notEmpty().withMessage('Turf ID is required'),
    body('date').notEmpty().withMessage('Date is required'),
    body('startTime').notEmpty().withMessage('Start time is required'),
    body('endTime').notEmpty().withMessage('End time is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { turf: turfId, date, startTime, endTime } = req.body;

      // Check if turf exists
      const turf = await Turf.findById(turfId);
      if (!turf || !turf.isAvailable) {
        return res.status(404).json({ message: 'Turf not found or not available' });
      }

      // Check for conflicting bookings
      const existingBooking = await Booking.findOne({
        turf: turfId,
        date: new Date(date),
        status: { $in: ['pending', 'confirmed'] },
        $or: [
          { startTime: { $lt: endTime }, endTime: { $gt: startTime } },
        ],
      });

      if (existingBooking) {
        return res.status(400).json({ message: 'Time slot already booked' });
      }

      // Calculate hours and amount
      const [startHour, startMin] = startTime.split(':').map(Number);
      const [endHour, endMin] = endTime.split(':').map(Number);
      const startMinutes = startHour * 60 + startMin;
      const endMinutes = endHour * 60 + endMin;
      const totalHours = (endMinutes - startMinutes) / 60;
      const totalAmount = totalHours * turf.pricePerHour;

      // Create booking
      const booking = new Booking({
        user: req.user._id,
        turf: turfId,
        date: new Date(date),
        startTime,
        endTime,
        totalHours,
        totalAmount,
      });

      await booking.save();
      await booking.populate('turf', 'name location pricePerHour');

      res.status(201).json(booking);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// Update booking status
router.patch('/:id/status', authenticate, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Users can only cancel their own bookings
    if (req.user.role !== 'admin') {
      if (booking.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Access denied' });
      }
      if (status !== 'cancelled') {
        return res.status(403).json({ message: 'Only admins can change status to other values' });
      }
    }

    booking.status = status;
    await booking.save();

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete booking
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Users can only delete their own bookings
    if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

