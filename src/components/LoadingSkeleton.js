"use client";

import { useMemo, memo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  ANIMATION_DURATION: 1500,
  SKELETON_COLORS: {
    light: "bg-gray-200",
    medium: "bg-gray-300",
    dark: "bg-gray-400",
  },
  SKELETON_SIZES: {
    xs: "h-2",
    sm: "h-3",
    md: "h-4",
    lg: "h-6",
    xl: "h-8",
    "2xl": "h-12",
  },
  SKELETON_WIDTHS: {
    quarter: "w-1/4",
    third: "w-1/3",
    half: "w-1/2",
    "2/3": "w-2/3",
    "3/4": "w-3/4",
    full: "w-full",
  },
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "animate-pulse",
  skeleton: "rounded",
  productPage: "max-w-7xl mx-auto px-4 py-8",
  productGrid: "grid grid-cols-1 lg:grid-cols-2 gap-8",
  imageSection: "space-y-4",
  mainImage: "aspect-[3/4] bg-gray-200 rounded-lg",
  thumbnails: "flex justify-center space-x-3",
  thumbnail: "w-20 h-20 bg-gray-200 rounded-lg",
  contentSection: "space-y-6",
  title: "h-8 bg-gray-200 rounded w-3/4",
  description: "h-4 bg-gray-200 rounded w-full",
  shortDescription: "h-4 bg-gray-200 rounded w-2/3",
  price: "h-12 bg-gray-200 rounded w-1/2",
  button: "h-12 bg-gray-200 rounded w-1/2",
  tabs: "mt-16",
  tabNav: "border-b border-gray-200",
  tabButtons: "flex space-x-8",
  tabButton: "py-4 px-1 border-b-2 border-transparent",
  tabContent: "py-8",
  tabPanel: "space-y-4",
  accordion: "bg-white border border-gray-200 rounded-lg overflow-hidden",
  accordionItem: "border-b border-gray-200 last:border-b-0",
  accordionButton: "w-full flex items-center justify-between py-4 px-1",
  accordionTitle: "h-6 bg-gray-200 rounded w-1/3",
  accordionIcon: "w-5 h-5 bg-gray-200 rounded",
  accordionContent: "pb-4 px-1",
  accordionText: "h-4 bg-gray-200 rounded w-full mb-2",
  benefits: "mt-16 py-12 -mx-4 px-4 rounded-lg bg-gray-100",
  benefitsGrid: "grid grid-cols-2 lg:grid-cols-4 gap-8",
  benefitCard: "text-center",
  benefitIcon: "w-16 h-16 mx-auto mb-4 bg-white rounded-full",
  benefitTitle: "h-6 bg-gray-200 rounded w-3/4 mx-auto mb-2",
  benefitDescription: "h-4 bg-gray-200 rounded w-full",
  reviews: "space-y-6",
  reviewCard: "bg-white rounded-lg p-6 shadow-sm border border-gray-200",
  reviewHeader: "flex items-center space-x-4 mb-4",
  reviewAvatar: "w-12 h-12 bg-gray-200 rounded-full",
  reviewInfo: "flex-1",
  reviewName: "h-4 bg-gray-200 rounded w-1/4 mb-2",
  reviewRating: "h-4 bg-gray-200 rounded w-1/6",
  reviewTitle: "h-5 bg-gray-200 rounded w-1/2 mb-2",
  reviewText: "h-4 bg-gray-200 rounded w-full mb-2",
  reviewActions: "flex items-center space-x-4",
  reviewButton: "h-4 bg-gray-200 rounded w-16",
  reviewForm: "bg-white rounded-lg p-8 shadow-sm border border-gray-200",
  formTitle: "h-8 bg-gray-200 rounded w-1/3 mb-6",
  formField: "space-y-2",
  formLabel: "h-4 bg-gray-200 rounded w-1/4",
  formInput: "w-full h-12 bg-gray-200 rounded-lg",
  formTextarea: "w-full h-32 bg-gray-200 rounded-lg",
  formButton: "h-12 bg-gray-200 rounded w-32",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Get skeleton classes
  getSkeletonClasses: (
    color = "light",
    size = "md",
    width = "full",
    additional = ""
  ) => {
    const colorClass =
      CONSTANTS.SKELETON_COLORS[color] || CONSTANTS.SKELETON_COLORS.light;
    const sizeClass =
      CONSTANTS.SKELETON_SIZES[size] || CONSTANTS.SKELETON_SIZES.md;
    const widthClass =
      CONSTANTS.SKELETON_WIDTHS[width] || CONSTANTS.SKELETON_WIDTHS.full;
    return `${STYLES.skeleton} ${colorClass} ${sizeClass} ${widthClass} ${additional}`;
  },

  // Generate array of skeleton items
  generateSkeletonItems: (count, renderItem) =>
    Array.from({ length: count }, (_, index) => renderItem(index)),
};

// Highly optimized skeleton item component
const SkeletonItem = memo(
  ({
    color = "light",
    size = "md",
    width = "full",
    className = "",
    ...props
  }) => {
    const skeletonClasses = useMemo(
      () => UTILS.getSkeletonClasses(color, size, width, className),
      [color, size, width, className]
    );

    return <div className={skeletonClasses} {...props} />;
  }
);

// Product page skeleton component
const ProductPageSkeleton = memo(({ className = "", ...props }) => {
  const thumbnails = useMemo(
    () =>
      UTILS.generateSkeletonItems(5, (index) => (
        <div key={index} className={STYLES.thumbnail} />
      )),
    []
  );

  return (
    <div className={`${STYLES.productPage} ${className}`} {...props}>
      <div className={STYLES.productGrid}>
        {/* Image Section */}
        <div className={STYLES.imageSection}>
          <div className={STYLES.mainImage}></div>
          <div className={STYLES.thumbnails}>{thumbnails}</div>
        </div>

        {/* Content Section */}
        <div className={STYLES.contentSection}>
          <div className={STYLES.title}></div>
          <div className={STYLES.description}></div>
          <div className={STYLES.shortDescription}></div>
          <div className={STYLES.price}></div>
          <div className={STYLES.button}></div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className={STYLES.tabs}>
        <div className={STYLES.tabNav}>
          <div className={STYLES.tabButtons}>
            <div className={STYLES.tabButton}></div>
            <div className={STYLES.tabButton}></div>
          </div>
        </div>
        <div className={STYLES.tabContent}>
          <div className={STYLES.tabPanel}>
            <div className={STYLES.accordion}>
              {UTILS.generateSkeletonItems(4, (index) => (
                <div key={index} className={STYLES.accordionItem}>
                  <div className={STYLES.accordionButton}>
                    <div className={STYLES.accordionTitle}></div>
                    <div className={STYLES.accordionIcon}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className={STYLES.benefits}>
        <div className={STYLES.benefitsGrid}>
          {UTILS.generateSkeletonItems(4, (index) => (
            <div key={index} className={STYLES.benefitCard}>
              <div className={STYLES.benefitIcon}></div>
              <div className={STYLES.benefitTitle}></div>
              <div className={STYLES.benefitDescription}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div className={STYLES.reviews}>
        {UTILS.generateSkeletonItems(3, (index) => (
          <div key={index} className={STYLES.reviewCard}>
            <div className={STYLES.reviewHeader}>
              <div className={STYLES.reviewAvatar}></div>
              <div className={STYLES.reviewInfo}>
                <div className={STYLES.reviewName}></div>
                <div className={STYLES.reviewRating}></div>
              </div>
            </div>
            <div className={STYLES.reviewTitle}></div>
            <div className={STYLES.reviewText}></div>
            <div className={STYLES.reviewText}></div>
            <div className={STYLES.reviewActions}>
              <div className={STYLES.reviewButton}></div>
              <div className={STYLES.reviewButton}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Review Form */}
      <div className={STYLES.reviewForm}>
        <div className={STYLES.formTitle}></div>
        <div className={STYLES.formField}>
          <div className={STYLES.formLabel}></div>
          <div className={STYLES.formInput}></div>
        </div>
        <div className={STYLES.formField}>
          <div className={STYLES.formLabel}></div>
          <div className={STYLES.formTextarea}></div>
        </div>
        <div className="text-center">
          <div className={STYLES.formButton}></div>
        </div>
      </div>
    </div>
  );
});

// Main highly optimized LoadingSkeleton component
const LoadingSkeleton = memo(
  ({
    type = "product",
    color = "light",
    size = "md",
    width = "full",
    className = "",
    ...props
  }) => {
    const skeletonClasses = useMemo(
      () => UTILS.getSkeletonClasses(color, size, width, className),
      [color, size, width, className]
    );

    // Render different skeleton types
    if (type === "product") {
      return <ProductPageSkeleton className={className} {...props} />;
    }

    // Default skeleton item
    return (
      <div className={`${STYLES.container} ${skeletonClasses}`} {...props} />
    );
  }
);

// Add display names for debugging
SkeletonItem.displayName = "SkeletonItem";
ProductPageSkeleton.displayName = "ProductPageSkeleton";
LoadingSkeleton.displayName = "LoadingSkeleton";

export default LoadingSkeleton;
