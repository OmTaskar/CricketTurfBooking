import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-container">
      <div className="hero-section fade-in">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">Cricket Turf</span> Booking System
          </h1>
          <p className="hero-subtitle">
            Book your favorite cricket turf with ease. Fast, reliable, and convenient booking at your fingertips.
          </p>
          {!isAuthenticated ? (
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                Get Started
              </Link>
              <Link to="/turfs" className="btn btn-secondary btn-large">
                Browse Turfs
              </Link>
            </div>
          ) : (
            <Link to="/turfs" className="btn btn-primary btn-large">
              Book a Turf Now
            </Link>
          )}
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="grid">
          <div className="feature-card">
            <div className="feature-icon">🏏</div>
            <h3>Wide Selection</h3>
            <p>Choose from multiple premium cricket turfs in your area with state-of-the-art facilities</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏰</div>
            <h3>Flexible Timing</h3>
            <p>Book turfs at your preferred time slots. Available 24/7 booking system</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Competitive pricing with transparent booking. No hidden charges</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Easy Management</h3>
            <p>Manage all your bookings from one place. Instant confirmations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

