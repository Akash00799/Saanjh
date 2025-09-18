"use client";

import { memo, useCallback } from "react";
import FeaturedCollectionCard from "@/components/FeaturedCollectionCard";

// Pre-computed styles for maximum performance
const STYLES = {
  featuredSection: "bg-white rounded-2xl shadow-lg p-8 mb-16",
  featuredHeader: "text-center mb-8",
  featuredTitle: "text-3xl font-bold text-gray-900 mb-4",
  featuredSubtitle: "text-gray-600",
  featuredGrid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
};

// Pre-computed constants
const CONSTANTS = {
  DEFAULT_TITLE: "Featured Collections",
  DEFAULT_SUBTITLE: "Handpicked collections that are trending right now",
  DEFAULT_LIMIT: 4,
};

/**
 * Highly optimized Featured Collections Section Component
 * Displays a section with featured collection cards
 */
const FeaturedCollectionsSection = memo(
  ({
    collections = [],
    title = CONSTANTS.DEFAULT_TITLE,
    subtitle = CONSTANTS.DEFAULT_SUBTITLE,
    limit = CONSTANTS.DEFAULT_LIMIT,
    onCollectionClick = null,
    showItemCount = true,
    showArrow = true,
    className = "",
    ...props
  }) => {
    // Memoized collection click handler
    const handleCollectionClick = useCallback(
      (collectionId) => {
        if (onCollectionClick) {
          onCollectionClick(collectionId);
        }
      },
      [onCollectionClick]
    );

    // Memoized featured collections (limited)
    const featuredCollections = collections.slice(0, limit);

    // Early return if no collections
    if (!featuredCollections || featuredCollections.length === 0) {
      return null;
    }

    return (
      <div className={`${STYLES.featuredSection} ${className}`} {...props}>
        {/* Section Header */}
        <div className={STYLES.featuredHeader}>
          <h2 className={STYLES.featuredTitle}>{title}</h2>
          <p className={STYLES.featuredSubtitle}>{subtitle}</p>
        </div>

        {/* Featured Collections Grid */}
        <div className={STYLES.featuredGrid}>
          {featuredCollections.map((collection) => (
            <FeaturedCollectionCard
              key={collection.id}
              collection={collection}
              onCollectionClick={handleCollectionClick}
              showItemCount={showItemCount}
              showArrow={showArrow}
            />
          ))}
        </div>
      </div>
    );
  }
);

FeaturedCollectionsSection.displayName = "FeaturedCollectionsSection";

export default FeaturedCollectionsSection;
