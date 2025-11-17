import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Stats.css';

const Stats = () => {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const endpoint = isAdmin ? '/api/stats/admin' : '/api/stats/user';
      const response = await axios.get(`${API_URL}${endpoint}`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="stats-page">
        <div className="loading">Loading statistics...</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="stats-page">
        <div className="error">Failed to load statistics</div>
      </div>
    );
  }

  return (
    <div className="stats-page">
      <div className="stats-header">
        <h1>{isAdmin ? 'Admin Dashboard Statistics' : 'My Booking Statistics'}</h1>
      </div>

      {isAdmin ? (
        <div className="stats-grid">
          <div className="stat-card primary">
            <div className="stat-icon">🏏</div>
            <div className="stat-value">{stats.totalTurfs}</div>
            <div className="stat-label">Total Turfs</div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">📅</div>
            <div className="stat-value">{stats.totalBookings}</div>
            <div className="stat-label">Total Bookings</div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">💰</div>
            <div className="stat-value">₹{stats.totalRevenue.toFixed(2)}</div>
            <div className="stat-label">Total Revenue</div>
          </div>

          <div className="stat-card info">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💵</div>
            <div className="stat-value">₹{stats.revenueThisMonth.toFixed(2)}</div>
            <div className="stat-label">Revenue This Month</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-value">
              {stats.mostPopularTurf?.name || 'N/A'}
            </div>
            <div className="stat-label">Most Popular Turf</div>
          </div>
        </div>
      ) : (
        <div className="stats-grid">
          <div className="stat-card primary">
            <div className="stat-icon">📅</div>
            <div className="stat-value">{stats.totalBookings}</div>
            <div className="stat-label">Total Bookings</div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">💰</div>
            <div className="stat-value">₹{stats.totalSpent.toFixed(2)}</div>
            <div className="stat-label">Total Spent</div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">📊</div>
            <div className="stat-value">{stats.bookingsThisMonth}</div>
            <div className="stat-label">Bookings This Month</div>
          </div>

          <div className="stat-card info">
            <div className="stat-icon">⭐</div>
            <div className="stat-value">
              {stats.mostBookedTurf?.name || 'N/A'}
            </div>
            <div className="stat-label">Favorite Turf</div>
          </div>
        </div>
      )}

      <div className="status-breakdown">
        <h2>Bookings by Status</h2>
        <div className="status-grid">
          {stats.bookingsByStatus &&
            Object.entries(stats.bookingsByStatus).map(([status, count]) => (
              <div key={status} className="status-card">
                <span className="status-name">{status.toUpperCase()}</span>
                <span className="status-count">{count}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;

