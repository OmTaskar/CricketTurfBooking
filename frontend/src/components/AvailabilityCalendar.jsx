import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format, addDays, isSameDay, isBefore, startOfDay } from 'date-fns';
import './AvailabilityCalendar.css';

const AvailabilityCalendar = ({ turfId, onSlotSelect }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (turfId) {
      fetchAvailability();
    }
  }, [turfId, selectedDate]);

  const fetchAvailability = async () => {
    setLoading(true);
    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const response = await axios.get(`${API_URL}/availability/turf/${turfId}/${dateStr}`);
      setSlots(response.data.slots || []);
    } catch (error) {
      console.error('Error fetching availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (days) => {
    const newDate = addDays(selectedDate, days);
    if (!isBefore(newDate, startOfDay(new Date()))) {
      setSelectedDate(newDate);
    }
  };

  const handleSlotClick = (slot) => {
    if (slot.available && onSlotSelect) {
      onSlotSelect({
        startTime: slot.start,
        endTime: slot.end,
        date: format(selectedDate, 'yyyy-MM-dd'),
      });
    }
  };

  const availableSlots = slots.filter((slot) => slot.available);
  const bookedSlots = slots.filter((slot) => !slot.available);

  return (
    <div className="availability-calendar">
      <div className="calendar-header">
        <button onClick={() => handleDateChange(-1)} className="btn-nav">
          ← Prev
        </button>
        <h4>{format(selectedDate, 'EEEE, MMMM d, yyyy')}</h4>
        <button onClick={() => handleDateChange(1)} className="btn-nav">
          Next →
        </button>
      </div>

      {loading ? (
        <div className="loading-slots">Loading availability...</div>
      ) : (
        <>
          <div className="slots-summary">
            <span className="available-count">✅ {availableSlots.length} available</span>
            <span className="booked-count">❌ {bookedSlots.length} booked</span>
          </div>

          <div className="time-slots-grid">
            {slots.map((slot, index) => (
              <button
                key={index}
                onClick={() => handleSlotClick(slot)}
                className={`time-slot ${slot.available ? 'available' : 'booked'} ${
                  !slot.available ? 'disabled' : ''
                }`}
                disabled={!slot.available}
              >
                <span className="slot-time">{slot.start}</span>
                <span className="slot-status">
                  {slot.available ? '✓' : '✗'}
                </span>
              </button>
            ))}
          </div>

          <div className="slot-legend">
            <div className="legend-item">
              <span className="legend-color available"></span>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <span className="legend-color booked"></span>
              <span>Booked</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AvailabilityCalendar;

