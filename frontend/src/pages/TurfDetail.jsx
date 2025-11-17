import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Reviews from '../components/Reviews';
import AvailabilityCalendar from '../components/AvailabilityCalendar';

const TurfDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [turf, setTurf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingData, setBookingData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '09:00',
    endTime: '10:00',
  });
  const [submitting, setSubmitting] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchTurf();
  }, [id]);

  const fetchTurf = async () => {
    try {
      const response = await axios.get(`${API_URL}/turfs/${id}`);
      setTurf(response.data);
    } catch (error) {
      setError('Failed to load turf details');
      console.error('Error fetching turf:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/bookings`, {
        turf: id,
        date: bookingData.date,
        startTime: bookingData.startTime,
        endTime: bookingData.endTime,
      });

      alert('Booking successful!');
      navigate('/bookings');
    } catch (error) {
      setError(error.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  const calculateTotal = () => {
    if (!turf) return 0;
    const [startHour, startMin] = bookingData.startTime.split(':').map(Number);
    const [endHour, endMin] = bookingData.endTime.split(':').map(Number);
    const startMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;
    const totalHours = (endMinutes - startMinutes) / 60;
    return totalHours * turf.pricePerHour;
  };

  if (loading) return <div>Loading...</div>;
  if (!turf) return <div className="alert alert-error">Turf not found</div>;

  return (
    <div>
      <div className="card" style={{ marginBottom: '30px' }}>
        <h1>{turf.name}</h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>📍 {turf.location}</p>
        <p style={{ marginBottom: '15px' }}>{turf.description || 'Premium cricket turf'}</p>
        {turf.facilities && turf.facilities.length > 0 && (
          <div style={{ marginBottom: '15px' }}>
            <strong>Facilities:</strong>
            <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
              {turf.facilities.map((facility, index) => (
                <li key={index}>{facility}</li>
              ))}
            </ul>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
            ₹{turf.pricePerHour}/hour
          </p>
          {turf.averageRating > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>⭐</span>
              <strong style={{ fontSize: '20px' }}>{turf.averageRating.toFixed(1)}</strong>
              <span style={{ color: '#666' }}>({turf.reviewCount} reviews)</span>
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ marginBottom: '30px' }}>
        <h2>Check Availability</h2>
        <AvailabilityCalendar
          turfId={id}
          onSlotSelect={(slot) => {
            setBookingData({
              date: slot.date,
              startTime: slot.startTime,
              endTime: slot.endTime,
            });
          }}
        />
      </div>

      <div className="card">
        <h2>Book This Turf</h2>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleBooking}>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={bookingData.date}
              onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
              min={format(new Date(), 'yyyy-MM-dd')}
              required
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Start Time</label>
              <input
                type="time"
                value={bookingData.startTime}
                onChange={(e) => setBookingData({ ...bookingData, startTime: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>End Time</label>
              <input
                type="time"
                value={bookingData.endTime}
                onChange={(e) => setBookingData({ ...bookingData, endTime: e.target.value })}
                required
              />
            </div>
          </div>
          <div style={{ marginBottom: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '5px' }}>
            <strong>Total Amount: ₹{calculateTotal().toFixed(2)}</strong>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>

      <div className="card">
        <Reviews turfId={id} />
      </div>
    </div>
  );
};

export default TurfDetail;

