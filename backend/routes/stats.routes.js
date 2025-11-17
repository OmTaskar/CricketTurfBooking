import express from 'express';
import Booking from '../models/Booking.model.js';
import Turf from '../models/Turf.model.js';
import User from '../models/User.model.js';
import { authenticate, isAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get user booking statistics
router.get('/user', authenticate, async (req, res) => {
  try {
    const userId = req.user._id;

    // Total bookings
    const totalBookings = await Booking.countDocuments({ user: userId });

    // Bookings by status
    const bookingsByStatus = await Booking.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Total amount spent
    const totalSpent = await Booking.aggregate([
      { $match: { user: userId, status: { $in: ['confirmed', 'completed'] } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    // Most booked turf
    const mostBookedTurf = await Booking.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$turf', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 },
      {
        $lookup: {
          from: 'turfs',
          localField: '_id',
          foreignField: '_id',
          as: 'turf',
        },
      },
    ]);

    // Bookings this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const bookingsThisMonth = await Booking.countDocuments({
      user: userId,
      createdAt: { $gte: startOfMonth },
    });

    res.json({
      totalBookings,
      bookingsByStatus: bookingsByStatus.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
      totalSpent: totalSpent[0]?.total || 0,
      mostBookedTurf: mostBookedTurf[0]?.turf[0] || null,
      bookingsThisMonth,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get admin dashboard statistics
router.get('/admin', authenticate, isAdmin, async (req, res) => {
  try {
    // Total turfs
    const totalTurfs = await Turf.countDocuments();

    // Total bookings
    const totalBookings = await Booking.countDocuments();

    // Total revenue
    const totalRevenue = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    // Total users
    const totalUsers = await User.countDocuments();

    // Bookings by status
    const bookingsByStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Revenue this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const revenueThisMonth = await Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfMonth },
          status: { $in: ['confirmed', 'completed'] },
        },
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    // Most popular turf
    const mostPopularTurf = await Booking.aggregate([
      { $group: { _id: '$turf', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 },
      {
        $lookup: {
          from: 'turfs',
          localField: '_id',
          foreignField: '_id',
          as: 'turf',
        },
      },
    ]);

    res.json({
      totalTurfs,
      totalBookings,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalUsers,
      bookingsByStatus: bookingsByStatus.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
      revenueThisMonth: revenueThisMonth[0]?.total || 0,
      mostPopularTurf: mostPopularTurf[0]?.turf[0] || null,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

