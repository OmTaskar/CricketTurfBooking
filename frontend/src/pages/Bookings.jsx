import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Bookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`);
      setBookings(response.data);
    } catch (error) {
      setError('Failed to load bookings');
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await axios.patch(`${API_URL}/bookings/${bookingId}/status`, { status: 'cancelled' });
      fetchBookings();
      alert('Booking cancelled successfully');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return '#28a745';
      case 'pending':
        return '#ffc107';
      case 'cancelled':
        return '#dc3545';
      case 'completed':
        return '#6c757d';
      default:
        return '#6c757d';
    }
  };

  if (loading) return <div>Loading bookings...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '30px' }}>
        {user?.role === 'admin' ? 'All Bookings' : 'My Bookings'}
      </h1>
      {bookings.length === 0 ? (
        <div className="alert alert-info">No bookings found.</div>
      ) : (
        <div>
          {bookings.map((booking) => (
            <div key={booking._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h3>{booking.turf?.name}</h3>
                  <p style={{ color: '#666' }}>📍 {booking.turf?.location}</p>
                  <p>
                    <strong>Date:</strong> {format(new Date(booking.date), 'PPP')}
                  </p>
                  <p>
                    <strong>Time:</strong> {booking.startTime} - {booking.endTime}
                  </p>
                  <p>
                    <strong>Duration:</strong> {booking.totalHours} hour(s)
                  </p>
                  <p>
                    <strong>Amount:</strong> ₹{booking.totalAmount.toFixed(2)}
                  </p>
                  {user?.role === 'admin' && (
                    <p>
                      <strong>Booked by:</strong> {booking.user?.name} ({booking.user?.email})
                    </p>
                  )}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span
                    style={{
                      padding: '5px 15px',
                      borderRadius: '20px',
                      background: getStatusColor(booking.status),
                      color: 'white',
                      fontWeight: 'bold',
                    }}
                  >
                    {booking.status.toUpperCase()}
                  </span>
                  {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                    <button
                      onClick={() => handleCancel(booking._id)}
                      className="btn btn-danger"
                      style={{ marginTop: '10px', display: 'block', width: '100%' }}
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;

