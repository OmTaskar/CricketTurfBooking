import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './TurfCompare.css';

const TurfCompare = () => {
  const [turfs, setTurfs] = useState([]);
  const [selectedTurfs, setSelectedTurfs] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchTurfs();
  }, []);

  const fetchTurfs = async () => {
    try {
      const response = await axios.get(`${API_URL}/turfs`);
      setTurfs(response.data);
    } catch (error) {
      console.error('Error fetching turfs:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTurfSelection = (turfId) => {
    setSelectedTurfs((prev) => {
      if (prev.includes(turfId)) {
        return prev.filter((id) => id !== turfId);
      } else if (prev.length < 3) {
        return [...prev, turfId];
      } else {
        alert('You can compare maximum 3 turfs at a time');
        return prev;
      }
    });
  };

  const compareTurfs = turfs.filter((turf) => selectedTurfs.includes(turf._id));

  if (loading) return <div>Loading...</div>;

  return (
    <div className="compare-page">
      <div className="page-header">
        <h1>Compare Turfs</h1>
        <p>Select up to 3 turfs to compare features and prices</p>
      </div>

      <div className="turf-selection">
        <h3>Select Turfs to Compare</h3>
        <div className="turf-checkboxes">
          {turfs.map((turf) => (
            <label key={turf._id} className="turf-checkbox">
              <input
                type="checkbox"
                checked={selectedTurfs.includes(turf._id)}
                onChange={() => toggleTurfSelection(turf._id)}
                disabled={!selectedTurfs.includes(turf._id) && selectedTurfs.length >= 3}
              />
              <span>{turf.name}</span>
            </label>
          ))}
        </div>
      </div>

      {compareTurfs.length > 0 && (
        <div className="comparison-table">
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                {compareTurfs.map((turf) => (
                  <th key={turf._id}>
                    <Link to={`/turfs/${turf._id}`}>{turf.name}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Location</strong></td>
                {compareTurfs.map((turf) => (
                  <td key={turf._id}>{turf.location}</td>
                ))}
              </tr>
              <tr>
                <td><strong>Price/Hour</strong></td>
                {compareTurfs.map((turf) => (
                  <td key={turf._id}>₹{turf.pricePerHour}</td>
                ))}
              </tr>
              <tr>
                <td><strong>Rating</strong></td>
                {compareTurfs.map((turf) => (
                  <td key={turf._id}>
                    {turf.averageRating > 0 ? (
                      <>
                        ⭐ {turf.averageRating.toFixed(1)} ({turf.reviewCount} reviews)
                      </>
                    ) : (
                      'No ratings yet'
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td><strong>Capacity</strong></td>
                {compareTurfs.map((turf) => (
                  <td key={turf._id}>{turf.capacity} players</td>
                ))}
              </tr>
              <tr>
                <td><strong>Facilities</strong></td>
                {compareTurfs.map((turf) => (
                  <td key={turf._id}>
                    {turf.facilities && turf.facilities.length > 0 ? (
                      <ul className="facilities-list-compare">
                        {turf.facilities.map((facility, idx) => (
                          <li key={idx}>{facility}</li>
                        ))}
                      </ul>
                    ) : (
                      'N/A'
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td><strong>Status</strong></td>
                {compareTurfs.map((turf) => (
                  <td key={turf._id}>
                    <span className={`status-badge ${turf.isAvailable ? 'available' : 'unavailable'}`}>
                      {turf.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="action-row">
                <td><strong>Action</strong></td>
                {compareTurfs.map((turf) => (
                  <td key={turf._id}>
                    <Link to={`/turfs/${turf._id}`} className="btn btn-primary">
                      Book Now
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {compareTurfs.length === 0 && (
        <div className="empty-compare">
          <p>Select turfs from above to start comparing</p>
        </div>
      )}
    </div>
  );
};

export default TurfCompare;

