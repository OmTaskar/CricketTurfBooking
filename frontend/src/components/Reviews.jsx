import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Reviews.css';

const Reviews = ({ turfId }) => {
  const { isAuthenticated, user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchReviews();
    if (isAuthenticated) {
      fetchUserReview();
    }
  }, [turfId, isAuthenticated]);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API_URL}/reviews/turf/${turfId}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const fetchUserReview = async () => {
    try {
      const response = await axios.get(`${API_URL}/reviews/turf/${turfId}/my-review`);
      if (response.data) {
        setUserReview(response.data);
        setRating(response.data.rating);
        setComment(response.data.comment);
      }
    } catch (error) {
      console.error('Error fetching user review:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/reviews`, {
        turf: turfId,
        rating,
        comment,
      });
      setUserReview(response.data);
      fetchReviews();
      setShowForm(false);
      alert('Review submitted successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your review?')) return;

    try {
      await axios.delete(`${API_URL}/reviews/${userReview._id}`);
      setUserReview(null);
      setComment('');
      setRating(5);
      fetchReviews();
      alert('Review deleted successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete review');
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'star filled' : 'star'}>
        ⭐
      </span>
    ));
  };

  return (
    <div className="reviews-section">
      <h3>Reviews & Ratings</h3>
      
      {isAuthenticated && (
        <div className="review-form-container">
          {!userReview ? (
            <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
              Write a Review
            </button>
          ) : (
            <div className="user-review-header">
              <p>Your Review:</p>
              <button onClick={handleDelete} className="btn btn-danger btn-sm">
                Delete Review
              </button>
            </div>
          )}

          {showForm && (
            <form onSubmit={handleSubmit} className="review-form">
              <div className="rating-input">
                <label>Rating:</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`star-btn ${star <= rating ? 'active' : ''}`}
                    >
                      ⭐
                    </button>
                  ))}
                  <span className="rating-value">{rating}/5</span>
                </div>
              </div>
              <div className="form-group">
                <label>Comment:</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience..."
                  rows={4}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Submitting...' : userReview ? 'Update Review' : 'Submit Review'}
              </button>
            </form>
          )}
        </div>
      )}

      <div className="reviews-list">
        {reviews.length === 0 ? (
          <p className="no-reviews">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <strong>{review.user?.name || 'Anonymous'}</strong>
                  {review.verified && <span className="verified-badge">✓ Verified</span>}
                </div>
                <div className="review-rating">{renderStars(review.rating)}</div>
              </div>
              {review.comment && <p className="review-comment">{review.comment}</p>}
              <small className="review-date">
                {new Date(review.createdAt).toLocaleDateString()}
              </small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Reviews;

