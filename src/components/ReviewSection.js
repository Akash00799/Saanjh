"use client";

import { useState, useMemo, useCallback, memo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  DEFAULT_RATING: 0,
  MAX_RATING: 5,
  AVATAR_COLORS: [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-red-500",
    "bg-yellow-500",
    "bg-teal-500",
  ],
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "space-y-6",
  title: "text-2xl font-bold text-gray-800 mb-6",
  reviewsList: "space-y-6",
  reviewCard:
    "bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300",
  reviewHeader: "flex items-start space-x-4 mb-4",
  reviewAvatar:
    "w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0",
  reviewInfo: "flex-1 min-w-0",
  reviewName: "font-semibold text-gray-800 text-base",
  reviewDate: "text-sm text-gray-500 mt-1",
  reviewRating: "flex items-center mb-3",
  reviewTitle: "font-semibold text-gray-800 mb-2 text-base",
  reviewText: "text-gray-600 text-sm leading-relaxed mb-4",
  reviewActions: "flex items-center space-x-6",
  likeButton:
    "flex items-center space-x-2 text-sm text-gray-500 hover:text-gray-700 transition-colors duration-200 cursor-pointer group",
  likeIcon: "w-4 h-4 group-hover:scale-110 transition-transform duration-200",
  likeText: "text-sm font-medium",
  replyButton:
    "text-sm text-orange-500 hover:text-orange-600 transition-colors duration-200 cursor-pointer font-medium",
  viewAllButton: "text-center mt-8",
  viewAllLink:
    "text-orange-500 underline hover:text-orange-600 transition-colors font-medium text-base",
  divider: "w-full h-px bg-gray-200 my-6",
  reviewForm: "bg-gray-50 rounded-xl p-8 mt-8",
  formTitle: "text-2xl font-bold text-gray-800 mb-6",
  formField: "space-y-6",
  formGroup: "space-y-3",
  formLabel: "block text-sm font-medium text-gray-700",
  formInput:
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm",
  formTextarea:
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm",
  formButton:
    "px-8 py-3 bg-[#04465E] text-white font-semibold rounded-lg hover:bg-[#033a4f] transition-colors duration-200",
  formButtonContainer: "flex justify-start",
};

// Utility functions for maximum performance
const UTILS = {
  // Get initials from name
  getInitials: (name) => {
    if (!name || typeof name !== "string") {
      return "U";
    }
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  },

  // Get avatar color based on name hash
  getAvatarColor: (name) => {
    if (!name) return CONSTANTS.AVATAR_COLORS[0];
    const hash = name.split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);
    return CONSTANTS.AVATAR_COLORS[
      Math.abs(hash) % CONSTANTS.AVATAR_COLORS.length
    ];
  },

  // Format date to relative time
  formatRelativeDate: (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "1 Day ago";
    if (diffInDays < 7) return `${diffInDays} Days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} Weeks ago`;
    return `${Math.floor(diffInDays / 30)} Months ago`;
  },
};

// Highly optimized Star Rating component
const StarRating = memo(
  ({ rating, size = "sm", interactive = false, onRatingChange }) => {
    const sizeClasses = {
      sm: "w-4 h-4",
      md: "w-5 h-5",
      lg: "w-6 h-6",
    };

    const handleClick = useCallback(
      (newRating) => {
        if (interactive && onRatingChange) {
          onRatingChange(newRating);
        }
      },
      [interactive, onRatingChange]
    );

    return (
      <div className="flex items-center space-x-1">
        {[...Array(CONSTANTS.MAX_RATING)].map((_, index) => {
          const starRating = index + 1;
          const isFilled = starRating <= rating;

          return (
            <button
              key={index}
              type="button"
              onClick={() => handleClick(starRating)}
              disabled={!interactive}
              className={`${
                interactive
                  ? "cursor-pointer hover:scale-110"
                  : "cursor-default"
              } transition-transform duration-200`}
              aria-label={`Rate ${starRating} star${starRating > 1 ? "s" : ""}`}
            >
              <svg
                className={`${sizeClasses[size]} ${
                  isFilled ? "text-yellow-400" : "text-gray-300"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          );
        })}
      </div>
    );
  }
);

StarRating.displayName = "StarRating";

// Highly optimized Review Card component
const ReviewCard = memo(
  ({ review, onLike, onReply, isLiked = false, isReplying = false }) => {
    const reviewName = review.name || review.author || "Anonymous";
    const reviewText = review.text || review.content || "";
    const reviewTitle = review.title || "";

    const initials = useMemo(() => UTILS.getInitials(reviewName), [reviewName]);
    const avatarColor = useMemo(
      () => UTILS.getAvatarColor(reviewName),
      [reviewName]
    );
    const formattedDate = useMemo(
      () => UTILS.formatRelativeDate(review.date),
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
        {/* Review Header */}
        <div className={STYLES.reviewHeader}>
          <div className={`${STYLES.reviewAvatar} ${avatarColor}`}>
            {initials}
          </div>
          <div className={STYLES.reviewInfo}>
            <div className={STYLES.reviewName}>{reviewName}</div>
            <div className={STYLES.reviewDate}>{formattedDate}</div>
          </div>
        </div>

        {/* Rating */}
        <div className={STYLES.reviewRating}>
          <StarRating rating={review.rating} size="sm" />
        </div>

        {/* Review Title */}
        {reviewTitle && <h5 className={STYLES.reviewTitle}>{reviewTitle}</h5>}

        {/* Review Text */}
        <p className={STYLES.reviewText}>{reviewText}</p>

        {/* Review Actions */}
        <div className={STYLES.reviewActions}>
          <button
            onClick={handleLike}
            className={`${STYLES.likeButton} ${isLiked ? "text-blue-600" : ""}`}
            aria-label={isLiked ? "Unlike this review" : "Like this review"}
            type="button"
          >
            <svg
              className={`${STYLES.likeIcon} ${isLiked ? "text-blue-600" : ""}`}
              fill={isLiked ? "currentColor" : "none"}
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
            <span
              className={`${STYLES.likeText} ${isLiked ? "text-blue-600" : ""}`}
            >
              {isLiked ? "Liked" : "Like"}
            </span>
          </button>
          <button
            onClick={handleReply}
            className={`${STYLES.replyButton} ${
              isReplying ? "text-orange-600 font-bold" : ""
            }`}
            aria-label={isReplying ? "Cancel reply" : "Reply to this review"}
            type="button"
          >
            {isReplying ? "Replying..." : "Reply"}
          </button>
        </div>

        {/* Reply Section */}
        {isReplying && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                You
              </div>
              <div className="flex-1">
                <textarea
                  placeholder="Write your reply..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-sm"
                  rows={3}
                  autoFocus
                />
                <div className="flex justify-end space-x-2 mt-2">
                  <button
                    onClick={() => onReply && onReply(review.id)}
                    className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="px-4 py-1 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-600 transition-colors"
                    type="button"
                  >
                    Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

ReviewCard.displayName = "ReviewCard";

// Main highly optimized ReviewSection component
const ReviewSection = memo(
  ({
    reviews = [],
    averageRating = 4.8,
    ratingBreakdown = {},
    onLikeReview = null,
    onReplyReview = null,
    onViewAllReviews = null,
    onSubmitReview = null,
    className = "",
  }) => {
    // State management for likes and replies
    const [likedReviews, setLikedReviews] = useState(new Set());
    const [replyStates, setReplyStates] = useState(new Set());

    // State management for review form
    const [newReview, setNewReview] = useState({
      rating: 0,
      title: "",
      content: "",
    });

    // Pre-computed data for maximum performance
    const sortedReviews = useMemo(
      () => [...reviews].sort((a, b) => new Date(b.date) - new Date(a.date)),
      [reviews]
    );

    const totalReviews = useMemo(() => reviews.length, [reviews]);

    // Like functionality
    const handleLikeReview = useCallback(
      (reviewId) => {
        setLikedReviews((prev) => {
          const newLiked = new Set(prev);
          if (newLiked.has(reviewId)) {
            newLiked.delete(reviewId);
          } else {
            newLiked.add(reviewId);
          }
          return newLiked;
        });

        if (onLikeReview) {
          onLikeReview(reviewId);
        }
      },
      [onLikeReview]
    );

    // Reply functionality
    const handleReplyReview = useCallback(
      (reviewId) => {
        setReplyStates((prev) => {
          const newReplyStates = new Set(prev);
          if (newReplyStates.has(reviewId)) {
            newReplyStates.delete(reviewId);
          } else {
            newReplyStates.add(reviewId);
          }
          return newReplyStates;
        });

        if (onReplyReview) {
          onReplyReview(reviewId);
        }
      },
      [onReplyReview]
    );

    // View all reviews functionality
    const handleViewAllReviews = useCallback(() => {
      if (onViewAllReviews) {
        onViewAllReviews();
      } else {
        // Default behavior - scroll to top or show all reviews
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, [onViewAllReviews]);

    // Review form handlers
    const handleRatingChange = useCallback((rating) => {
      setNewReview((prev) => ({ ...prev, rating }));
    }, []);

    const handleInputChange = useCallback(
      (field) => (e) => {
        setNewReview((prev) => ({ ...prev, [field]: e.target.value }));
      },
      []
    );

    const handleReviewSubmit = useCallback(
      (e) => {
        e.preventDefault();
        if (
          onSubmitReview &&
          newReview.rating > 0 &&
          newReview.title &&
          newReview.content
        ) {
          onSubmitReview(newReview);
          setNewReview({
            rating: 0,
            title: "",
            content: "",
          });
        }
      },
      [newReview, onSubmitReview]
    );

    return (
      <div className={`${STYLES.container} ${className}`}>
        {/* Reviews Title */}
        <h3 className={STYLES.title}>Reviews</h3>

        {/* Reviews List */}
        <div className={STYLES.reviewsList}>
          {sortedReviews.map((review, index) => (
            <div key={review.id || index}>
              <ReviewCard
                review={review}
                onLike={handleLikeReview}
                onReply={handleReplyReview}
                isLiked={likedReviews.has(review.id)}
                isReplying={replyStates.has(review.id)}
              />
              {index < sortedReviews.length - 1 && (
                <div className={STYLES.divider} />
              )}
            </div>
          ))}
        </div>

        {/* View All Reviews Link */}
        {totalReviews > 0 && (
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
        )}

        {/* Write a Review Form */}
        <div className={STYLES.reviewForm}>
          <h3 className={STYLES.formTitle}>Write a Review</h3>
          <form onSubmit={handleReviewSubmit} className={STYLES.formField}>
            {/* Rating Section */}
            <div className={STYLES.formGroup}>
              <h4 className={STYLES.formLabel}>What is it like to Product?</h4>
              <StarRating
                rating={newReview.rating}
                onRatingChange={handleRatingChange}
                interactive
                size="md"
              />
            </div>

            {/* Review Title */}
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

            {/* Review Content */}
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

            {/* Submit Button */}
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
      </div>
    );
  }
);

ReviewSection.displayName = "ReviewSection";

export default ReviewSection;
