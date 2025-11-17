import express from 'express';
import Review from '../models/Review.model.js';
import Turf from '../models/Turf.model.js';
import Booking from '../models/Booking.model.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Get reviews for a turf
router.get('/turf/:turfId', async (req, res) => {
  try {
    const reviews = await Review.find({ turf: req.params.turfId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's review for a turf
router.get('/turf/:turfId/my-review', authenticate, async (req, res) => {
  try {
    const review = await Review.findOne({
      turf: req.params.turfId,
      user: req.user._id,
    }).populate('user', 'name email');
    res.json(review || null);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create or update review
router.post(
  '/',
  authenticate,
  [
    body('turf').notEmpty().withMessage('Turf ID is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').optional(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { turf: turfId, rating, comment, booking } = req.body;

      // Check if turf exists
      const turf = await Turf.findById(turfId);
      if (!turf) {
        return res.status(404).json({ message: 'Turf not found' });
      }

      // Check if user has booked this turf (optional verification)
      if (booking) {
        const userBooking = await Booking.findOne({
          _id: booking,
          user: req.user._id,
          turf: turfId,
          status: { $in: ['confirmed', 'completed'] },
        });
        if (!userBooking) {
          return res.status(403).json({ message: 'You can only review turfs you have booked' });
        }
      }

      // Create or update review
      let review = await Review.findOne({
        user: req.user._id,
        turf: turfId,
      });

      if (review) {
        review.rating = rating;
        review.comment = comment || '';
        review.verified = !!booking;
      } else {
        review = new Review({
          user: req.user._id,
          turf: turfId,
          rating,
          comment: comment || '',
          booking: booking || null,
          verified: !!booking,
        });
      }

      await review.save();
      await review.populate('user', 'name email');

      // Update turf average rating
      const stats = await Review.getAverageRating(turfId);
      await Turf.findByIdAndUpdate(turfId, {
        averageRating: Math.round(stats.averageRating * 10) / 10,
        reviewCount: stats.count,
      });

      res.status(201).json(review);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// Delete review
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own reviews' });
    }

    const turfId = review.turf;
    await Review.findByIdAndDelete(req.params.id);

    // Update turf average rating
    const stats = await Review.getAverageRating(turfId);
    await Turf.findByIdAndUpdate(turfId, {
      averageRating: Math.round(stats.averageRating * 10) / 10,
      reviewCount: stats.count,
    });

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

