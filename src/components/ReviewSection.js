"use client";

import { useState, useMemo, useCallback, memo } from "react";
import StarRating from "./StarRating";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  DEFAULT_RATING: 0,
  MAX_RATING: 5,
  RATING_DISTRIBUTION: [
    { stars: 5, percentage: 70 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 10 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 2 },
  ],
  DEFAULT_REVIEWS: [
    {
      id: 1,
      name: "John Doe",
      rating: 5,
      title: "Excellent Product",
      text: "This product exceeded my expectations. Great quality and fast delivery!",
      date: "2024-01-15",
      helpful: 12,
    },
    {
      id: 2,
      name: "Jane Smith",
      rating: 4,
      title: "Very Good",
      text: "Good product overall, minor issues but nothing major. Would recommend.",
      date: "2024-01-10",
      helpful: 8,
    },
    {
      id: 3,
      name: "Mike Johnson",
      rating: 5,
      title: "Amazing Quality",
      text: "Perfect product! Exactly as described. Will definitely buy again.",
      date: "2024-01-05",
      helpful: 15,
    },
  ],
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "space-y-6",
  header: "flex items-center justify-between mb-6",
  title: "text-2xl font-bold text-gray-800",
  ratingSummary: "flex items-center space-x-4",
  averageRating: "text-4xl font-bold text-gray-900",
  ratingDetails: "space-y-2",
  ratingBreakdown: "space-y-3",
  ratingRow: "flex items-center justify-center space-x-4",
  ratingBar: "flex-1 bg-gray-200 rounded-full h-3 relative max-w-32",
  ratingFill: "bg-[#04465E] h-3 rounded-full",
  ratingStars: "flex",
  ratingPercentage: "text-blue-600 font-semibold text-sm w-12 text-right",
  reviewsList: "space-y-6",
  reviewCard: "bg-white rounded-lg p-6 shadow-sm border border-gray-200",
  reviewHeader: "flex items-center space-x-4 mb-4",
  reviewAvatar:
    "w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center",
  reviewInfo: "flex-1",
  reviewName: "font-semibold text-gray-800",
  reviewDate: "text-sm text-gray-500",
  reviewRating: "flex mb-3",
  reviewTitle: "font-semibold text-gray-800 mb-2",
  reviewText: "text-gray-600 text-sm leading-relaxed mb-4",
  reviewActions: "flex items-center space-x-4",
  reviewButton:
    "flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors",
  reviewButtonIcon: "w-4 h-4",
  reviewButtonText: "text-sm",
  replyButton: "text-sm text-red-500 hover:text-red-700 transition-colors",
  viewAllButton: "text-center mt-8",
  viewAllLink:
    "text-red-500 underline hover:text-red-700 transition-colors font-medium",
  reviewForm: "bg-white rounded-lg p-8 shadow-sm border border-gray-200",
  formTitle: "text-2xl font-bold text-gray-800 mb-6",
  formField: "space-y-6",
  formGroup: "space-y-2",
  formLabel: "block text-sm font-medium text-gray-700",
  formInput:
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
  formTextarea:
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none",
  formButton:
    "px-8 py-3 bg-[#04465E] text-white font-semibold rounded-lg hover:bg-[#033a4f] transition-colors duration-200",
  formButtonContainer: "text-center",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Calculate average rating
  calculateAverageRating: (reviews) => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / reviews.length;
  },

  // Format date
  formatDate: (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  },

  // Get initials from name
  getInitials: (name) => {
    if (!name || typeof name !== "string") {
      return "U"; // Default initial for undefined/null names
    }
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  },

  // Sort reviews by date (newest first)
  sortReviewsByDate: (reviews) => {
    return [...reviews].sort((a, b) => new Date(b.date) - new Date(a.date));
  },
};

// Highly optimized rating breakdown component
const RatingBreakdown = memo(
  ({
    ratingDistribution = CONSTANTS.RATING_DISTRIBUTION,
    totalReviews = 0,
  }) => {
    const breakdownItems = useMemo(
      () =>
        ratingDistribution.map((item) => ({
          ...item,
          percentage: totalReviews > 0 ? item.percentage : 0,
        })),
      [ratingDistribution, totalReviews]
    );

    return (
      <div className={STYLES.ratingBreakdown}>
        {breakdownItems.map((item) => (
          <div key={item.stars} className={STYLES.ratingRow}>
            <div className={STYLES.ratingBar}>
              <div
                className={STYLES.ratingFill}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
            <div className={STYLES.ratingStars}>
              <StarRating rating={item.stars} size="sm" />
            </div>
            <span className={STYLES.ratingPercentage}>{item.percentage}%</span>
          </div>
        ))}
      </div>
    );
  }
);

// Highly optimized review card component
const ReviewCard = memo(({ review, onLike, onReply }) => {
  // Handle both 'name' and 'author' properties for backward compatibility
  const reviewName = review.name || review.author || "Anonymous";
  const reviewText = review.text || review.content || "";

  const initials = useMemo(() => UTILS.getInitials(reviewName), [reviewName]);

  const formattedDate = useMemo(
    () => UTILS.formatDate(review.date),
    [review.date]
  );

  const handleLike = useCallback(() => {
    if (onLike) {
      onLike(review.id);
    }
  }, [review.id, onLike]);

  const handleReply = useCallback(() => {
    if (onReply) {
      onReply(review.id);
    }
  }, [review.id, onReply]);

  return (
    <div className={STYLES.reviewCard}>
      <div className={STYLES.reviewHeader}>
        <div className={STYLES.reviewAvatar}>
          <span className="text-sm font-semibold text-gray-600">
            {initials}
          </span>
        </div>
        <div className={STYLES.reviewInfo}>
          <div className={STYLES.reviewName}>{reviewName}</div>
          <div className={STYLES.reviewDate}>{formattedDate}</div>
        </div>
      </div>

      <div className={STYLES.reviewRating}>
        <StarRating rating={review.rating} size="sm" />
      </div>

      <h5 className={STYLES.reviewTitle}>{review.title}</h5>
      <p className={STYLES.reviewText}>{reviewText}</p>

      <div className={STYLES.reviewActions}>
        <button
          onClick={handleLike}
          className={STYLES.reviewButton}
          aria-label="Like this review"
          type="button"
        >
          <svg
            className={STYLES.reviewButtonIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
            />
          </svg>
          <span className={STYLES.reviewButtonText}>
            Like ({review.helpful || 0})
          </span>
        </button>
        <button
          onClick={handleReply}
          className={STYLES.replyButton}
          aria-label="Reply to this review"
          type="button"
        >
          Reply
        </button>
      </div>
    </div>
  );
});

// Main highly optimized ReviewSection component
const ReviewSection = memo(
  ({
    reviews = CONSTANTS.DEFAULT_REVIEWS,
    ratingDistribution = CONSTANTS.RATING_DISTRIBUTION,
    averageRating = null,
    ratingBreakdown = null,
    onLikeReview = null,
    onReplyReview = null,
    onSubmitReview = null,
    onViewAllReviews = null,
    showReviewForm = true,
    className = "",
  }) => {
    // State management
    const [newReview, setNewReview] = useState({
      rating: CONSTANTS.DEFAULT_RATING,
      title: "",
      content: "",
    });

    // Pre-computed data for maximum performance
    const sortedReviews = useMemo(
      () => UTILS.sortReviewsByDate(reviews),
      [reviews]
    );

    const computedAverageRating = useMemo(
      () =>
        averageRating !== null
          ? averageRating
          : UTILS.calculateAverageRating(reviews),
      [averageRating, reviews]
    );

    const computedRatingDistribution = useMemo(() => {
      if (ratingBreakdown) {
        // Convert ratingBreakdown object to array format
        return Object.entries(ratingBreakdown).map(([stars, percentage]) => ({
          stars: parseInt(stars),
          percentage: percentage,
        }));
      }
      return ratingDistribution;
    }, [ratingBreakdown, ratingDistribution]);

    const totalReviews = useMemo(() => reviews.length, [reviews]);

    // Optimized event handlers
    const handleReviewSubmit = useCallback(
      (e) => {
        e.preventDefault();
        if (onSubmitReview) {
          onSubmitReview(newReview);
          setNewReview({
            rating: CONSTANTS.DEFAULT_RATING,
            title: "",
            content: "",
          });
        }
      },
      [newReview, onSubmitReview]
    );

    const handleRatingChange = useCallback((rating) => {
      setNewReview((prev) => ({ ...prev, rating }));
    }, []);

    const handleInputChange = useCallback(
      (field) => (e) => {
        setNewReview((prev) => ({ ...prev, [field]: e.target.value }));
      },
      []
    );

    const handleViewAllReviews = useCallback(() => {
      if (onViewAllReviews) {
        onViewAllReviews();
      }
    }, [onViewAllReviews]);

    return (
      <div className={`${STYLES.container} ${className}`}>
        {/* Reviews Header */}
        <div className={STYLES.header}>
          <h3 className={STYLES.title}>Reviews</h3>
          <div className={STYLES.ratingSummary}>
            <div className={STYLES.averageRating}>
              {computedAverageRating.toFixed(1)}
            </div>
            <div className={STYLES.ratingDetails}>
              <StarRating rating={computedAverageRating} size="lg" />
              <div className="text-sm text-gray-600">
                Based on {totalReviews} reviews
              </div>
            </div>
          </div>
        </div>

        {/* Rating Breakdown */}
        <RatingBreakdown
          ratingDistribution={computedRatingDistribution}
          totalReviews={totalReviews}
        />

        {/* Reviews List */}
        <div className={STYLES.reviewsList}>
          {sortedReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onLike={onLikeReview}
              onReply={onReplyReview}
            />
          ))}
        </div>

        {/* View All Reviews Link */}
        <div className={STYLES.viewAllButton}>
          <button
            onClick={handleViewAllReviews}
            className={STYLES.viewAllLink}
            aria-label="View all reviews"
            type="button"
          >
            View All Reviews
          </button>
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <div className={STYLES.reviewForm}>
            <h3 className={STYLES.formTitle}>Write a Review</h3>
            <form onSubmit={handleReviewSubmit} className={STYLES.formField}>
              <div className={STYLES.formGroup}>
                <h4 className={STYLES.formLabel}>
                  What is it like to Product?
                </h4>
                <StarRating
                  rating={newReview.rating}
                  onRatingChange={handleRatingChange}
                  interactive
                  size="lg"
                />
              </div>

              <div className={STYLES.formGroup}>
                <label className={STYLES.formLabel}>Review Title</label>
                <input
                  type="text"
                  value={newReview.title}
                  onChange={handleInputChange("title")}
                  placeholder="Great Products"
                  className={STYLES.formInput}
                  required
                />
              </div>

              <div className={STYLES.formGroup}>
                <label className={STYLES.formLabel}>Review Content</label>
                <textarea
                  value={newReview.content}
                  onChange={handleInputChange("content")}
                  placeholder="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English."
                  rows={6}
                  className={STYLES.formTextarea}
                  required
                />
              </div>

              <div className={STYLES.formButtonContainer}>
                <button
                  type="submit"
                  className={STYLES.formButton}
                  disabled={
                    !newReview.rating || !newReview.title || !newReview.content
                  }
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }
);

// Add display names for debugging
RatingBreakdown.displayName = "RatingBreakdown";
ReviewCard.displayName = "ReviewCard";
ReviewSection.displayName = "ReviewSection";

export default ReviewSection;
