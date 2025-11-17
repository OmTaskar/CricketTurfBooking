import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🏏</span>
          <span className="brand-text">Turf Booking</span>
        </Link>
        <div className="nav-links">
          <Link to="/turfs" className="nav-link">
            Turfs
          </Link>
          <Link to="/compare" className="nav-link">
            Compare
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/bookings" className="nav-link">
                My Bookings
              </Link>
              <Link to="/stats" className="nav-link">
                Statistics
              </Link>
              {user?.role === 'admin' && (
                <Link to="/dashboard" className="nav-link admin-link">
                  <span>👑</span> Dashboard
                </Link>
              )}
              <div className="user-welcome">
                <span className="welcome-icon">👋</span>
                <span className="welcome-text">Welcome, {user?.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="btn btn-secondary btn-sm">
                Register
              </Link>
              <Link to="/admin/login" className="btn btn-admin">
                <span>🔐</span> Admin Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

