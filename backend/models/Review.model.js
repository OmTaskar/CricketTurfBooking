import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    turf: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Turf',
      required: true,
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      default: '',
    },
    verified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// One review per user per turf
reviewSchema.index({ user: 1, turf: 1 }, { unique: true });

// Calculate average rating
reviewSchema.statics.getAverageRating = async function (turfId) {
  const result = await this.aggregate([
    { $match: { turf: turfId } },
    { $group: { _id: null, averageRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  return result[0] || { averageRating: 0, count: 0 };
};

const Review = mongoose.model('Review', reviewSchema);

export default Review;

