"use client";

import { memo } from "react";

// Pre-computed styles for maximum performance
const STYLES = {
  header: "text-center mb-12",
  title: "text-4xl sm:text-5xl font-bold text-gray-900 mb-4",
  subtitle: "text-lg text-gray-600 max-w-2xl mx-auto",
};

// Pre-computed constants
const CONSTANTS = {
  DEFAULT_TITLE: "Our Collections",
  DEFAULT_SUBTITLE:
    "Discover our carefully curated collections, each designed to bring you the perfect pieces for every occasion and style.",
};

/**
 * Highly optimized Collections Header Component
 * Displays a header section with title and subtitle
 */
const CollectionsHeader = memo(
  ({
    title = CONSTANTS.DEFAULT_TITLE,
    subtitle = CONSTANTS.DEFAULT_SUBTITLE,
    className = "",
    ...props
  }) => {
    return (
      <div className={`${STYLES.header} ${className}`} {...props}>
        <h1 className={STYLES.title}>{title}</h1>
        <p className={STYLES.subtitle}>{subtitle}</p>
      </div>
    );
  }
);

CollectionsHeader.displayName = "CollectionsHeader";

export default CollectionsHeader;
