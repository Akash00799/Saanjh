import { memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed icon paths for better performance
const ICON_PATHS = {
  // Navigation icons
  home: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  menu: "M4 6h16M4 12h16M4 18h16",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",

  // Action icons
  heart:
    "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  share:
    "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z",
  cart: "M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01",
  plus: "M12 6v6m0 0v6m0-6h6m-6 0H6",
  minus: "M18 12H6",
  close: "M6 18L18 6M6 6l12 12",

  // Arrow icons
  left: "M15 19l-7-7 7-7",
  right: "M9 5l7 7-7 7",
  up: "M5 15l7-7 7 7",
  down: "M19 9l-7 7-7-7",

  // Status icons
  check: "M5 13l4 4L19 7",
  error: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  warning:
    "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z",
  info: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",

  // Social icons
  facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  instagram:
    "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  twitter:
    "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",

  // E-commerce icons
  star: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  filter:
    "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z",
  sort: "M3 4h13M3 8h9m-9 4h6m4 0l3-3m0 0l3 3m-3-3v12",
  grid: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
  list: "M4 6h16M4 10h16M4 14h16M4 18h16",
};

const ICON_SIZES = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
  xl: "w-8 h-8",
  "2xl": "w-12 h-12",
};

const ICON_COLORS = {
  default: "text-gray-600",
  primary: "text-blue-600",
  secondary: "text-gray-500",
  success: "text-green-600",
  danger: "text-red-600",
  warning: "text-yellow-600",
  white: "text-white",
  black: "text-black",
};

const BASE_ICON_STYLES = "inline-block";

// Memoized Icon component
const Icon = memo(
  ({
    name,
    size = "md",
    color = "default",
    className = "",
    filled = false,
    ...props
  }) => {
    // Memoize icon styles
    const iconStyles = useMemo(() => {
      const sizeStyle = ICON_SIZES[size];
      const colorStyle = ICON_COLORS[color];

      return cn(BASE_ICON_STYLES, sizeStyle, colorStyle, className);
    }, [size, color, className]);

    // Get icon path
    const iconPath = ICON_PATHS[name] || ICON_PATHS.close;

    return (
      <svg
        className={iconStyles}
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        viewBox="0 0 24 24"
        {...props}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d={iconPath}
        />
      </svg>
    );
  }
);

Icon.displayName = "Icon";

// Memoized HeartIcon component
const HeartIcon = memo(
  ({ filled = false, onClick, className = "", ...props }) => (
    <Icon
      name="heart"
      filled={filled}
      onClick={onClick}
      className={cn(
        "cursor-pointer transition-colors duration-200",
        filled ? "text-red-500" : "text-gray-400 hover:text-red-500",
        className
      )}
      {...props}
    />
  )
);

HeartIcon.displayName = "HeartIcon";

// Memoized ShareIcon component
const ShareIcon = memo(({ onClick, className = "", ...props }) => (
  <Icon
    name="share"
    onClick={onClick}
    className={cn(
      "cursor-pointer text-gray-400 hover:text-gray-600 transition-colors duration-200",
      className
    )}
    {...props}
  />
));

ShareIcon.displayName = "ShareIcon";

// Memoized CartIcon component
const CartIcon = memo(({ count = 0, onClick, className = "", ...props }) => (
  <div className="relative">
    <Icon
      name="cart"
      onClick={onClick}
      className={cn(
        "cursor-pointer text-gray-600 hover:text-gray-800 transition-colors duration-200",
        className
      )}
      {...props}
    />
    {count > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
        {count > 99 ? "99+" : count}
      </span>
    )}
  </div>
));

CartIcon.displayName = "CartIcon";

// Memoized SearchIcon component
const SearchIcon = memo(({ onClick, className = "", ...props }) => (
  <Icon
    name="search"
    onClick={onClick}
    className={cn(
      "cursor-pointer text-gray-400 hover:text-gray-600 transition-colors duration-200",
      className
    )}
    {...props}
  />
));

SearchIcon.displayName = "SearchIcon";

// Memoized StarIcon component
const StarIcon = memo(
  ({ filled = false, onClick, className = "", ...props }) => (
    <Icon
      name="star"
      filled={filled}
      onClick={onClick}
      className={cn(
        "transition-colors duration-200",
        filled ? "text-yellow-400" : "text-gray-300",
        onClick && "cursor-pointer hover:text-yellow-400",
        className
      )}
      {...props}
    />
  )
);

StarIcon.displayName = "StarIcon";

// Memoized RatingStars component
const RatingStars = memo(
  ({
    rating = 0,
    maxRating = 5,
    size = "sm",
    interactive = false,
    onRatingChange,
    className = "",
    ...props
  }) => {
    // Memoize stars array
    const stars = useMemo(() => {
      return Array.from({ length: maxRating }, (_, index) => ({
        index,
        filled: index < Math.floor(rating),
        half: index === Math.floor(rating) && rating % 1 !== 0,
      }));
    }, [rating, maxRating]);

    const handleStarClick = (starIndex) => {
      if (interactive && onRatingChange) {
        onRatingChange(starIndex + 1);
      }
    };

    return (
      <div className={cn("flex items-center space-x-1", className)} {...props}>
        {stars.map((star) => (
          <StarIcon
            key={star.index}
            filled={star.filled || star.half}
            onClick={
              interactive ? () => handleStarClick(star.index) : undefined
            }
            size={size}
            className={interactive ? "cursor-pointer" : ""}
          />
        ))}
      </div>
    );
  }
);

RatingStars.displayName = "RatingStars";

// Memoized SocialIcon component
const SocialIcon = memo(
  ({ platform, size = "md", className = "", ...props }) => {
    // Memoize platform colors
    const platformColors = useMemo(() => {
      const colors = {
        facebook: "text-blue-600 hover:text-blue-700",
        instagram: "text-pink-600 hover:text-pink-700",
        twitter: "text-blue-400 hover:text-blue-500",
      };
      return colors[platform] || "text-gray-600 hover:text-gray-700";
    }, [platform]);

    return (
      <Icon
        name={platform}
        size={size}
        className={cn(
          "cursor-pointer transition-colors duration-200",
          platformColors,
          className
        )}
        {...props}
      />
    );
  }
);

SocialIcon.displayName = "SocialIcon";

// Export all icon components
export {
  Icon,
  HeartIcon,
  ShareIcon,
  CartIcon,
  SearchIcon,
  StarIcon,
  RatingStars,
  SocialIcon,
};
export default Icon;
