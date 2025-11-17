import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './TurfCard.css';

const Turfs = () => {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchTurfs();
  }, []);

  const fetchTurfs = async () => {
    try {
      const response = await axios.get(`${API_URL}/turfs`);
      setTurfs(response.data);
    } catch (error) {
      setError('Failed to load turfs');
      console.error('Error fetching turfs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '20px', color: '#666' }}>Loading turfs...</p>
      </div>
    );
  }
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div className="turfs-page">
      <div className="page-header">
        <h1 className="page-title">Available Turfs</h1>
        <p className="page-subtitle">Select from our premium cricket turfs</p>
      </div>
      {turfs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏏</div>
          <h3>No turfs available at the moment</h3>
          <p>Check back soon for new turf listings!</p>
        </div>
      ) : (
        <div className="grid">
          {turfs.map((turf) => (
            <div key={turf._id} className="turf-card">
              <div className="turf-card-header">
                <h3>{turf.name}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <div className="price-badge">
                    ₹{turf.pricePerHour}
                    <span className="price-unit">/hr</span>
                  </div>
                  {turf.averageRating > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px' }}>
                      <span>⭐</span>
                      <strong>{turf.averageRating.toFixed(1)}</strong>
                      <span style={{ color: '#999', fontSize: '12px' }}>({turf.reviewCount})</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="turf-location">
                <span className="location-icon">📍</span>
                {turf.location}
              </div>
              <p className="turf-description">{turf.description || 'Premium cricket turf with excellent facilities'}</p>
              {turf.facilities && turf.facilities.length > 0 && (
                <div className="turf-facilities">
                  <strong>Facilities:</strong>
                  <div className="facilities-list">
                    {turf.facilities.map((facility, index) => (
                      <span key={index} className="facility-tag">
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <Link to={`/turfs/${turf._id}`} className="btn btn-primary btn-full">
                View Details & Book →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Turfs;

