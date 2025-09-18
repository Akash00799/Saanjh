"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";

// Pre-computed styles for maximum performance
const STYLES = {
  collectionCard:
    "group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden",
  collectionImage: "relative h-64 overflow-hidden",
  gradientOverlay: "absolute inset-0 opacity-90",
  blackOverlay:
    "absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300",
  titleOverlay: "absolute inset-0 flex items-center justify-center p-6",
  titleText: "text-center text-white",
  titleHeading:
    "text-2xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300",
  titleDescription:
    "text-sm opacity-90 group-hover:opacity-100 transition-opacity duration-300",
  countBadge:
    "absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold text-gray-800",
  hoverOverlay:
    "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300",
  collectionContent: "p-6",
  contentHeader: "flex items-center justify-between mb-4",
  contentTitle: "text-xl font-bold text-gray-900",
  contentCount: "text-sm text-gray-500",
  contentDescription: "text-gray-600 mb-4 text-sm",
  productsPreview: "flex -space-x-2 mb-4",
  productImage:
    "relative w-12 h-12 rounded-full border-2 border-white shadow-md overflow-hidden",
  moreProducts:
    "relative w-12 h-12 rounded-full border-2 border-white shadow-md bg-gray-100 flex items-center justify-center",
  moreProductsText: "text-xs font-semibold text-gray-600",
  viewButton:
    "w-full bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white py-2.5 rounded-lg transition-all duration-300 transform hover:scale-105",
};

// Pre-computed constants
const CONSTANTS = {
  ANIMATION_DELAY: 100,
  MAX_PREVIEW_PRODUCTS: 4,
};

/**
 * Highly optimized Collection Card Component
 * Displays a collection with image, title, description, product preview, and action button
 */
const CollectionCard = memo(
  ({
    collection,
    index = 0,
    onCollectionClick = null,
    showProductPreview = true,
    showCountBadge = true,
    className = "",
    ...props
  }) => {
    // Memoized click handler
    const handleClick = useCallback(() => {
      if (onCollectionClick) {
        onCollectionClick(collection.id);
      }
    }, [collection.id, onCollectionClick]);

    // Memoized animation delay
    const animationDelay = index * CONSTANTS.ANIMATION_DELAY;

    return (
      <div
        className={`${STYLES.collectionCard} ${className}`}
        style={{
          animationDelay: `${animationDelay}ms`,
          animation: "fadeInUp 0.6s ease-out forwards",
        }}
        {...props}
      >
        {/* Collection Image */}
        <div className={STYLES.collectionImage}>
          <div
            className={`${STYLES.gradientOverlay} bg-gradient-to-br ${collection.gradient}`}
          />
          <div className={STYLES.blackOverlay} />

          {/* Collection Title Overlay */}
          <div className={STYLES.titleOverlay}>
            <div className={STYLES.titleText}>
              <h3 className={STYLES.titleHeading}>{collection.title}</h3>
              <p className={STYLES.titleDescription}>
                {collection.description}
              </p>
            </div>
          </div>

          {/* Product Count Badge */}
          {showCountBadge && (
            <div className={STYLES.countBadge}>
              {collection.products?.length || 0} items
            </div>
          )}

          {/* Hover Overlay */}
          <div className={STYLES.hoverOverlay} />
        </div>

        {/* Collection Content */}
        <div className={STYLES.collectionContent}>
          <div className={STYLES.contentHeader}>
            <h3 className={STYLES.contentTitle}>{collection.title}</h3>
            <span className={STYLES.contentCount}>
              {collection.products?.length || 0} items
            </span>
          </div>

          <p className={STYLES.contentDescription}>{collection.description}</p>

          {/* Sample Products Preview */}
          {showProductPreview && collection.products && (
            <div className={STYLES.productsPreview}>
              {collection.products
                .slice(0, CONSTANTS.MAX_PREVIEW_PRODUCTS)
                .map((product, productIndex) => (
                  <div
                    key={product.id}
                    className={STYLES.productImage}
                    style={{
                      zIndex: CONSTANTS.MAX_PREVIEW_PRODUCTS - productIndex,
                    }}
                  >
                    <Image
                      src={
                        product.images?.[0] ||
                        product.image ||
                        "/placeholder.jpg"
                      }
                      alt={product.title || product.name || "Product"}
                      fill
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              {collection.products.length > CONSTANTS.MAX_PREVIEW_PRODUCTS && (
                <div className={STYLES.moreProducts}>
                  <span className={STYLES.moreProductsText}>
                    +
                    {collection.products.length -
                      CONSTANTS.MAX_PREVIEW_PRODUCTS}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* View Collection Button */}
          <Link
            href={`/products?collection=${collection.id}`}
            onClick={handleClick}
          >
            <Button className={STYLES.viewButton}>View Collection</Button>
          </Link>
        </div>
      </div>
    );
  }
);

CollectionCard.displayName = "CollectionCard";

export default CollectionCard;
