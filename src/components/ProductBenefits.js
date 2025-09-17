"use client";

import { useMemo, memo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  DEFAULT_BENEFITS: [
    {
      id: 1,
      title: "High Quality",
      description: "Premium materials and craftsmanship",
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      id: 2,
      title: "Free Shipping",
      description: "Free delivery on all orders",
      icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
    },
    {
      id: 3,
      title: "Easy Returns",
      description: "30-day return policy",
      icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    },
    {
      id: 4,
      title: "24/7 Support",
      description: "Round-the-clock customer service",
      icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z",
    },
  ],
  GRID_COLUMNS: {
    sm: "grid-cols-1",
    md: "grid-cols-2",
    lg: "grid-cols-4",
  },
  ICON_SIZE: "w-8 h-8",
  ICON_STROKE_WIDTH: 1.5,
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "mt-16 py-12 -mx-4 px-4 rounded-lg",
  background: "bg-gradient-to-br from-gray-50 to-gray-100",
  grid: "grid gap-8",
  card: "text-center",
  iconContainer:
    "w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-sm",
  icon: "text-gray-700",
  title: "text-lg font-semibold text-gray-800 mb-2",
  description: "text-sm text-gray-600 leading-relaxed",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Get grid classes based on columns
  getGridClasses: (columns) => {
    const baseClasses = STYLES.grid;
    const columnClasses =
      CONSTANTS.GRID_COLUMNS[columns] || CONSTANTS.GRID_COLUMNS.lg;
    return `${baseClasses} ${columnClasses}`;
  },

  // Get container classes with background
  getContainerClasses: (background) => {
    const baseClasses = STYLES.container;
    const backgroundClasses = background ? STYLES.background : "";
    return `${baseClasses} ${backgroundClasses}`;
  },

  // Validate benefit data
  validateBenefit: (benefit) => ({
    id: benefit.id || Math.random(),
    title: benefit.title || "Benefit",
    description: benefit.description || "Description not available",
    icon: benefit.icon || CONSTANTS.DEFAULT_BENEFITS[0].icon,
  }),
};

// Highly optimized benefit card component
const BenefitCard = memo(({ benefit, iconSize = CONSTANTS.ICON_SIZE }) => {
  const validatedBenefit = useMemo(
    () => UTILS.validateBenefit(benefit),
    [benefit]
  );

  return (
    <div className={STYLES.card}>
      <div className={STYLES.iconContainer}>
        <svg
          className={`${iconSize} ${STYLES.icon}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={CONSTANTS.ICON_STROKE_WIDTH}
            d={validatedBenefit.icon}
          />
        </svg>
      </div>
      <h4 className={STYLES.title}>{validatedBenefit.title}</h4>
      <p className={STYLES.description}>{validatedBenefit.description}</p>
    </div>
  );
});

// Main highly optimized ProductBenefits component
const ProductBenefits = memo(
  ({
    benefits = CONSTANTS.DEFAULT_BENEFITS,
    columns = "lg",
    background = true,
    iconSize = CONSTANTS.ICON_SIZE,
    className = "",
    ...props
  }) => {
    // Pre-computed data for maximum performance
    const validatedBenefits = useMemo(
      () => benefits.map(UTILS.validateBenefit),
      [benefits]
    );

    const gridClasses = useMemo(() => UTILS.getGridClasses(columns), [columns]);

    const containerClasses = useMemo(
      () => UTILS.getContainerClasses(background),
      [background]
    );

    // Safety check
    if (!validatedBenefits.length) {
      return (
        <div className={`${containerClasses} ${className}`} {...props}>
          <div className="text-center py-8 text-gray-500">
            No benefits available
          </div>
        </div>
      );
    }

    return (
      <div className={`${containerClasses} ${className}`} {...props}>
        <div className={gridClasses}>
          {validatedBenefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              benefit={benefit}
              iconSize={iconSize}
            />
          ))}
        </div>
      </div>
    );
  }
);

// Add display names for debugging
BenefitCard.displayName = "BenefitCard";
ProductBenefits.displayName = "ProductBenefits";

export default ProductBenefits;
