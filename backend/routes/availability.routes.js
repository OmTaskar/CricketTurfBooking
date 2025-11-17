import express from 'express';
import Booking from '../models/Booking.model.js';
import Turf from '../models/Turf.model.js';

const router = express.Router();

// Get available time slots for a turf on a specific date
router.get('/turf/:turfId/:date', async (req, res) => {
  try {
    const { turfId, date } = req.params;
    const selectedDate = new Date(date);
    selectedDate.setHours(0, 0, 0, 0);

    // Get all bookings for this turf on this date
    const bookings = await Booking.find({
      turf: turfId,
      date: selectedDate,
      status: { $in: ['pending', 'confirmed'] },
    }).select('startTime endTime');

    // Define available hours (6 AM to 11 PM)
    const availableSlots = [];
    const bookedSlots = [];

    // Convert bookings to time ranges
    bookings.forEach((booking) => {
      bookedSlots.push({
        start: booking.startTime,
        end: booking.endTime,
      });
    });

    // Generate all possible time slots (hourly)
    const startHour = 6;
    const endHour = 23;

    for (let hour = startHour; hour < endHour; hour++) {
      const slotStart = `${hour.toString().padStart(2, '0')}:00`;
      const slotEnd = `${(hour + 1).toString().padStart(2, '0')}:00`;

      // Check if this slot conflicts with any booking
      const isBooked = bookedSlots.some((booked) => {
        const [bookedStartHour, bookedStartMin] = booked.start.split(':').map(Number);
        const [bookedEndHour, bookedEndMin] = booked.end.split(':').map(Number);
        const [slotStartHour, slotStartMin] = slotStart.split(':').map(Number);
        const [slotEndHour, slotEndMin] = slotEnd.split(':').map(Number);

        const bookedStart = bookedStartHour * 60 + bookedStartMin;
        const bookedEnd = bookedEndHour * 60 + bookedEndMin;
        const slotStartMinutes = slotStartHour * 60 + slotStartMin;
        const slotEndMinutes = slotEndHour * 60 + slotEndMin;

        return !(slotEndMinutes <= bookedStart || slotStartMinutes >= bookedEnd);
      });

      availableSlots.push({
        start: slotStart,
        end: slotEnd,
        available: !isBooked,
      });
    }

    res.json({
      date: date,
      turfId: turfId,
      slots: availableSlots,
      bookedCount: bookings.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get monthly availability overview
router.get('/turf/:turfId/calendar/:year/:month', async (req, res) => {
  try {
    const { turfId, year, month } = req.params;
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const bookings = await Booking.find({
      turf: turfId,
      date: {
        $gte: startDate,
        $lte: endDate,
      },
      status: { $in: ['pending', 'confirmed'] },
    }).select('date');

    // Count bookings per day
    const dayCounts = {};
    bookings.forEach((booking) => {
      const day = booking.date.getDate();
      dayCounts[day] = (dayCounts[day] || 0) + 1;
    });

    res.json({
      year: parseInt(year),
      month: parseInt(month),
      bookingsByDay: dayCounts,
      totalBookings: bookings.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

