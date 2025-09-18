"use client";

import { memo, useCallback } from "react";
import CollectionCard from "@/components/CollectionCard";

// Pre-computed styles for maximum performance
const STYLES = {
  grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
  grid2Col: "grid grid-cols-1 md:grid-cols-2 gap-8",
  grid4Col: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
  grid6Col:
    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6",
};

// Pre-computed constants
const CONSTANTS = {
  GRID_TYPES: {
    DEFAULT: "default",
    TWO_COL: "2col",
    FOUR_COL: "4col",
    SIX_COL: "6col",
  },
  DEFAULT_GRID_TYPE: "default",
};

/**
 * Highly optimized Collections Grid Component
 * Displays a grid of collection cards with customizable layout
 */
const CollectionsGrid = memo(
  ({
    collections = [],
    onCollectionClick = null,
    gridType = CONSTANTS.DEFAULT_GRID_TYPE,
    showProductPreview = true,
    showCountBadge = true,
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

    // Memoized grid class based on type
    const gridClass = useCallback(() => {
      switch (gridType) {
        case CONSTANTS.GRID_TYPES.TWO_COL:
          return STYLES.grid2Col;
        case CONSTANTS.GRID_TYPES.FOUR_COL:
          return STYLES.grid4Col;
        case CONSTANTS.GRID_TYPES.SIX_COL:
          return STYLES.grid6Col;
        default:
          return STYLES.grid;
      }
    }, [gridType]);

    // Early return if no collections
    if (!collections || collections.length === 0) {
      return (
        <div className={`${gridClass()} ${className}`} {...props}>
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500">No collections available</p>
          </div>
        </div>
      );
    }

    return (
      <div className={`${gridClass()} ${className}`} {...props}>
        {collections.map((collection, index) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            index={index}
            onCollectionClick={handleCollectionClick}
            showProductPreview={showProductPreview}
            showCountBadge={showCountBadge}
          />
        ))}
      </div>
    );
  }
);

CollectionsGrid.displayName = "CollectionsGrid";

export default CollectionsGrid;
