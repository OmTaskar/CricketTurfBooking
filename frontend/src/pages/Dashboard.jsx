import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showAddTurf, setShowAddTurf] = useState(false);
  const [turfData, setTurfData] = useState({
    name: '',
    location: '',
    pricePerHour: '',
    description: '',
    facilities: '',
    capacity: 22,
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchTurfs();
      fetchBookings();
    }
  }, [user]);

  const fetchTurfs = async () => {
    try {
      const response = await axios.get(`${API_URL}/turfs`);
      setTurfs(response.data);
    } catch (error) {
      console.error('Error fetching turfs:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`);
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleAddTurf = async (e) => {
    e.preventDefault();
    try {
      const facilities = turfData.facilities
        .split(',')
        .map((f) => f.trim())
        .filter((f) => f);

      await axios.post(`${API_URL}/turfs`, {
        ...turfData,
        pricePerHour: Number(turfData.pricePerHour),
        facilities,
        capacity: Number(turfData.capacity),
      });

      alert('Turf added successfully!');
      setShowAddTurf(false);
      setTurfData({
        name: '',
        location: '',
        pricePerHour: '',
        description: '',
        facilities: '',
        capacity: 22,
      });
      fetchTurfs();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add turf');
    }
  };

  const handleDeleteTurf = async (id) => {
    if (!window.confirm('Are you sure you want to delete this turf?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/turfs/${id}`);
      alert('Turf deleted successfully!');
      fetchTurfs();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete turf');
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      await axios.patch(`${API_URL}/bookings/${bookingId}/status`, { status });
      alert('Booking status updated!');
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update status');
    }
  };

  if (user?.role !== 'admin') {
    return <div className="alert alert-error">Access denied. Admin only.</div>;
  }

  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed').length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending').length;
  const totalRevenue = bookings
    .filter((b) => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={() => setShowAddTurf(!showAddTurf)} className="btn btn-primary">
          {showAddTurf ? 'Cancel' : 'Add New Turf'}
        </button>
      </div>

      {showAddTurf && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <h2>Add New Turf</h2>
          <form onSubmit={handleAddTurf}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={turfData.name}
                onChange={(e) => setTurfData({ ...turfData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={turfData.location}
                onChange={(e) => setTurfData({ ...turfData, location: e.target.value })}
                required
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Price per Hour (₹)</label>
                <input
                  type="number"
                  value={turfData.pricePerHour}
                  onChange={(e) => setTurfData({ ...turfData, pricePerHour: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div className="form-group">
                <label>Capacity</label>
                <input
                  type="number"
                  value={turfData.capacity}
                  onChange={(e) => setTurfData({ ...turfData, capacity: e.target.value })}
                  required
                  min="1"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={turfData.description}
                onChange={(e) => setTurfData({ ...turfData, description: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Facilities (comma separated)</label>
              <input
                type="text"
                value={turfData.facilities}
                onChange={(e) => setTurfData({ ...turfData, facilities: e.target.value })}
                placeholder="e.g., Parking, Restroom, Water"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Add Turf
            </button>
          </form>
        </div>
      )}

      <div className="grid" style={{ marginBottom: '30px' }}>
        <div className="card">
          <h3>Total Turfs</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#007bff' }}>{turfs.length}</p>
        </div>
        <div className="card">
          <h3>Total Bookings</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#28a745' }}>{bookings.length}</p>
        </div>
        <div className="card">
          <h3>Pending Bookings</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#ffc107' }}>{pendingBookings}</p>
        </div>
        <div className="card">
          <h3>Total Revenue</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#28a745' }}>₹{totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      <div className="card">
        <h2>Manage Turfs</h2>
        {turfs.length === 0 ? (
          <p>No turfs added yet.</p>
        ) : (
          <div>
            {turfs.map((turf) => (
              <div
                key={turf._id}
                style={{
                  padding: '15px',
                  borderBottom: '1px solid #ddd',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h4>{turf.name}</h4>
                  <p style={{ color: '#666' }}>{turf.location} - ₹{turf.pricePerHour}/hour</p>
                </div>
                <button onClick={() => handleDeleteTurf(turf._id)} className="btn btn-danger">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

