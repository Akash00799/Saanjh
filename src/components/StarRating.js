"use client";

import { useMemo, useCallback, memo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  MAX_STARS: 5,
  DEFAULT_RATING: 0,
  DEFAULT_SIZE: "w-4 h-4",
  SIZES: {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
    xl: "w-6 h-6",
  },
  COLORS: {
    yellow: "text-yellow-400",
    amber: "text-amber-400",
    gray: "text-gray-300",
  },
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "flex items-center",
  star: "transition-colors duration-200",
  starInteractive:
    "cursor-pointer hover:scale-110 transition-transform duration-200",
  starDisabled: "cursor-not-allowed opacity-50",
  rating: "ml-2 text-sm font-medium text-gray-600",
  ratingHidden: "sr-only",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Generate star data
  generateStars: (rating, maxStars = CONSTANTS.MAX_STARS) => {
    return Array.from({ length: maxStars }, (_, index) => ({
      id: index,
      filled: index < Math.floor(rating),
      half: index === Math.floor(rating) && rating % 1 !== 0,
      empty: index >= Math.ceil(rating),
    }));
  },

  // Calculate star fill percentage
  getStarFill: (starIndex, rating) => {
    const starValue = starIndex + 1;
    if (rating >= starValue) return 100;
    if (rating > starIndex) return (rating - starIndex) * 100;
    return 0;
  },

  // Format rating display
  formatRating: (rating, showDecimal = false) => {
    if (showDecimal) return rating.toFixed(1);
    return Math.round(rating).toString();
  },
};

// Highly optimized star icon component
const StarIcon = memo(
  ({
    filled,
    half,
    size,
    color,
    interactive,
    disabled,
    onHover,
    onLeave,
    onClick,
    index,
  }) => {
    const handleMouseEnter = useCallback(() => {
      if (interactive && !disabled && onHover) {
        onHover(index + 1);
      }
    }, [interactive, disabled, onHover, index]);

    const handleMouseLeave = useCallback(() => {
      if (interactive && !disabled && onLeave) {
        onLeave();
      }
    }, [interactive, disabled, onLeave]);

    const handleClick = useCallback(() => {
      if (interactive && !disabled && onClick) {
        onClick(index + 1);
      }
    }, [interactive, disabled, onClick, index]);

    const starClasses = useMemo(() => {
      const baseClasses = `${CONSTANTS.SIZES[size] || CONSTANTS.DEFAULT_SIZE} ${
        CONSTANTS.COLORS[color] || CONSTANTS.COLORS.yellow
      }`;
      const stateClasses = filled ? "fill-current" : "fill-none";
      const interactiveClasses = interactive
        ? STYLES.starInteractive
        : STYLES.star;
      const disabledClasses = disabled ? STYLES.starDisabled : "";

      return `${baseClasses} ${stateClasses} ${interactiveClasses} ${disabledClasses}`;
    }, [size, color, filled, interactive, disabled]);

    const starPath =
      "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z";

    return (
      <svg
        className={starClasses}
        fill="currentColor"
        viewBox="0 0 20 20"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        aria-hidden="true"
      >
        <path d={starPath} />
        {half && (
          <defs>
            <linearGradient
              id={`half-${index}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
        )}
        {half && <path d={starPath} fill={`url(#half-${index})`} />}
      </svg>
    );
  }
);

// Main highly optimized StarRating component
const StarRating = memo(
  ({
    rating = CONSTANTS.DEFAULT_RATING,
    maxStars = CONSTANTS.MAX_STARS,
    size = "md",
    color = "yellow",
    interactive = false,
    disabled = false,
    showRating = false,
    showDecimal = false,
    onRatingChange = null,
    onHover = null,
    onLeave = null,
    className = "",
    ...props
  }) => {
    // Pre-computed star data for maximum performance
    const stars = useMemo(
      () => UTILS.generateStars(rating, maxStars),
      [rating, maxStars]
    );

    const formattedRating = useMemo(
      () => UTILS.formatRating(rating, showDecimal),
      [rating, showDecimal]
    );

    // Optimized event handlers
    const handleStarClick = useCallback(
      (starRating) => {
        if (onRatingChange && !disabled) {
          onRatingChange(starRating);
        }
      },
      [onRatingChange, disabled]
    );

    const handleStarHover = useCallback(
      (starRating) => {
        if (onHover && !disabled) {
          onHover(starRating);
        }
      },
      [onHover, disabled]
    );

    const handleStarLeave = useCallback(() => {
      if (onLeave && !disabled) {
        onLeave();
      }
    }, [onLeave, disabled]);

    return (
      <div className={`${STYLES.container} ${className}`} {...props}>
        {stars.map((star) => (
          <StarIcon
            key={star.id}
            filled={star.filled}
            half={star.half}
            size={size}
            color={color}
            interactive={interactive}
            disabled={disabled}
            onHover={handleStarHover}
            onLeave={handleStarLeave}
            onClick={handleStarClick}
            index={star.id}
          />
        ))}

        {showRating && <span className={STYLES.rating}>{formattedRating}</span>}
      </div>
    );
  }
);

// Add display names for debugging
StarIcon.displayName = "StarIcon";
StarRating.displayName = "StarRating";

export default StarRating;
