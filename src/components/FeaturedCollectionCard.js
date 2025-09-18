"use client";

import { memo, useCallback } from "react";
import Link from "next/link";

// Pre-computed styles for maximum performance
const STYLES = {
  featuredCard:
    "group relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1",
  featuredIcon:
    "w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300",
  featuredIconText: "text-2xl font-bold text-white",
  featuredCardTitle:
    "text-lg font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300",
  featuredCardDescription: "text-sm text-gray-600 mb-3",
  featuredCardFooter: "flex items-center text-sm text-gray-500",
  featuredArrow:
    "w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300",
};

/**
 * Highly optimized Featured Collection Card Component
 * Displays a compact collection card with icon, title, description, and item count
 */
const FeaturedCollectionCard = memo(
  ({
    collection,
    onCollectionClick = null,
    showItemCount = true,
    showArrow = true,
    className = "",
    ...props
  }) => {
    // Memoized click handler
    const handleClick = useCallback(() => {
      if (onCollectionClick) {
        onCollectionClick(collection.id);
      }
    }, [collection.id, onCollectionClick]);

    // Memoized first letter of title
    const firstLetter = collection.title?.charAt(0) || "C";

    return (
      <Link
        href={`/products?collection=${collection.id}`}
        className={`${STYLES.featuredCard} ${className}`}
        onClick={handleClick}
        {...props}
      >
        {/* Collection Icon */}
        <div
          className={`${STYLES.featuredIcon} bg-gradient-to-br ${collection.gradient}`}
        >
          <span className={STYLES.featuredIconText}>{firstLetter}</span>
        </div>

        {/* Collection Title */}
        <h3 className={STYLES.featuredCardTitle}>{collection.title}</h3>

        {/* Collection Description */}
        <p className={STYLES.featuredCardDescription}>
          {collection.description}
        </p>

        {/* Collection Footer with Item Count and Arrow */}
        <div className={STYLES.featuredCardFooter}>
          {showItemCount && (
            <span>{collection.products?.length || 0} items</span>
          )}
          {showArrow && (
            <svg
              className={STYLES.featuredArrow}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          )}
        </div>
      </Link>
    );
  }
);

FeaturedCollectionCard.displayName = "FeaturedCollectionCard";

export default FeaturedCollectionCard;
