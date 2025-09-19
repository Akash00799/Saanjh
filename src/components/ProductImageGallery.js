"use client";

import { useState, useMemo, useCallback, memo } from "react";
import Image from "next/image";
import { useWishlist } from "@/hooks/useRedux";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  THUMBNAILS_PER_PAGE: 5,
  IMAGE_ASPECT_RATIO: "aspect-[3/4]",
  THUMBNAIL_SIZE: 80,
  THUMBNAIL_GRID_SIZE: 60,
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "space-y-4",
  mainImage: "relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden",
  mainImageInner: "object-cover",
  heartButton:
    "absolute top-4 right-4 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors cursor-pointer",
  heartButtonActive: "text-red-500",
  heartButtonInactive: "text-gray-600",
  heartIcon: "w-5 h-5",
  thumbnails: "space-y-3",
  thumbnailGrid: "flex justify-center space-x-3",
  thumbnailButton:
    "flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 bg-gray-50 flex items-center justify-center cursor-pointer",
  thumbnailButtonSelected: "border-blue-500 ring-2 ring-blue-200",
  thumbnailButtonUnselected: "border-gray-200 hover:border-gray-300",
  thumbnailImage: "object-contain max-w-full max-h-full",
  pagination: "flex justify-center space-x-2",
  paginationButton:
    "px-3 py-1 text-sm bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
  paginationInfo: "text-sm text-gray-500 flex items-center",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Calculate pagination info
  getPaginationInfo: (
    currentPage,
    totalPages,
    thumbnailsPerPage,
    totalImages
  ) => {
    const startIndex = currentPage * thumbnailsPerPage + 1;
    const endIndex = Math.min(
      (currentPage + 1) * thumbnailsPerPage,
      totalImages
    );
    return { startIndex, endIndex };
  },

  // Get visible thumbnails
  getVisibleThumbnails: (images, currentPage, thumbnailsPerPage) => {
    return images.slice(
      currentPage * thumbnailsPerPage,
      (currentPage + 1) * thumbnailsPerPage
    );
  },
};

// Highly optimized thumbnail button component
const ThumbnailButton = memo(
  ({ image, index, actualIndex, isSelected, onSelect, productTitle }) => {
    const handleClick = useCallback(() => {
      onSelect(actualIndex);
    }, [actualIndex, onSelect]);

    const buttonClasses = useMemo(
      () =>
        `${STYLES.thumbnailButton} ${
          isSelected
            ? STYLES.thumbnailButtonSelected
            : STYLES.thumbnailButtonUnselected
        }`,
      [isSelected]
    );

    return (
      <button
        onClick={handleClick}
        className={buttonClasses}
        aria-label={`View ${productTitle} - Image ${actualIndex + 1}`}
        type="button"
      >
        <Image
          src={image}
          alt={`${productTitle} - View ${actualIndex + 1}`}
          width={CONSTANTS.THUMBNAIL_GRID_SIZE}
          height={CONSTANTS.THUMBNAIL_GRID_SIZE}
          className={STYLES.thumbnailImage}
          loading="lazy"
          decoding="async"
        />
      </button>
    );
  }
);

// Highly optimized pagination component
const Pagination = memo(
  ({
    currentPage,
    totalPages,
    onPageChange,
    startIndex,
    endIndex,
    totalImages,
  }) => {
    const handlePrevPage = useCallback(() => {
      onPageChange(Math.max(0, currentPage - 1));
    }, [currentPage, onPageChange]);

    const handleNextPage = useCallback(() => {
      onPageChange(Math.min(totalPages - 1, currentPage + 1));
    }, [currentPage, totalPages, onPageChange]);

    if (totalPages <= 1) return null;

    return (
      <div className={STYLES.pagination}>
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 0}
          className={STYLES.paginationButton}
          aria-label="Previous page"
          type="button"
        >
          Previous
        </button>

        <div className={STYLES.paginationInfo}>
          {startIndex}-{endIndex} of {totalImages}
        </div>

        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages - 1}
          className={STYLES.paginationButton}
          aria-label="Next page"
          type="button"
        >
          Next
        </button>
      </div>
    );
  }
);

// Main highly optimized ProductImageGallery component
const ProductImageGallery = memo(
  ({
    images = [],
    productTitle = "Product",
    product = null,
    onImageChange = null,
    onAddToWishlist = null,
    onRemoveFromWishlist = null,
    isInWishlist = null,
    className = "",
    ...props
  }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);

    // Wishlist functionality
    const {
      addToWishlist: addToWishlistRedux,
      removeFromWishlist: removeFromWishlistRedux,
      isInWishlist: isInWishlistRedux,
    } = useWishlist();

    // Pre-computed values for maximum performance
    const totalImages = images.length;
    const totalPages = Math.ceil(totalImages / CONSTANTS.THUMBNAILS_PER_PAGE);
    const visibleThumbnails = useMemo(
      () =>
        UTILS.getVisibleThumbnails(
          images,
          currentPage,
          CONSTANTS.THUMBNAILS_PER_PAGE
        ),
      [images, currentPage]
    );

    const paginationInfo = useMemo(
      () =>
        UTILS.getPaginationInfo(
          currentPage,
          totalPages,
          CONSTANTS.THUMBNAILS_PER_PAGE,
          totalImages
        ),
      [currentPage, totalPages, totalImages]
    );

    // Optimized event handlers
    const handleImageSelect = useCallback(
      (index) => {
        setSelectedImage(index);
        if (onImageChange) {
          onImageChange(index, images[index]);
        }
      },
      [onImageChange, images]
    );

    const handlePageChange = useCallback((newPage) => {
      setCurrentPage(newPage);
    }, []);

    // Check if product is in wishlist
    const isProductInWishlist = useMemo(() => {
      if (!product?.id) return false;
      if (isInWishlist) {
        return isInWishlist(product.id);
      }
      return isInWishlistRedux(product.id);
    }, [isInWishlist, isInWishlistRedux, product?.id]);

    // Handle wishlist toggle
    const handleToggleWishlist = useCallback(() => {
      if (!product?.id) return;

      if (isProductInWishlist) {
        if (onRemoveFromWishlist) {
          onRemoveFromWishlist(product.id);
        } else {
          removeFromWishlistRedux(product.id);
        }
      } else {
        if (onAddToWishlist) {
          onAddToWishlist(product);
        } else {
          addToWishlistRedux(product);
        }
      }
    }, [
      product,
      isProductInWishlist,
      onAddToWishlist,
      onRemoveFromWishlist,
      addToWishlistRedux,
      removeFromWishlistRedux,
    ]);

    // Reset selected image when images change
    useMemo(() => {
      if (selectedImage >= totalImages) {
        setSelectedImage(0);
      }
    }, [selectedImage, totalImages]);

    // Safety check
    if (!images.length) {
      return (
        <div className={`${STYLES.container} ${className}`} {...props}>
          <div className={STYLES.mainImage}>
            <div className="flex items-center justify-center h-full text-gray-500">
              No images available
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`${STYLES.container} ${className}`} {...props}>
        {/* Main Image */}
        <div className={STYLES.mainImage}>
          <Image
            src={images[selectedImage]}
            alt={productTitle}
            fill
            className={STYLES.mainImageInner}
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Heart Icon */}
          <button
            onClick={handleToggleWishlist}
            className={`${STYLES.heartButton} ${
              isProductInWishlist
                ? STYLES.heartButtonActive
                : STYLES.heartButtonInactive
            }`}
            aria-label={
              isProductInWishlist ? "Remove from wishlist" : "Add to wishlist"
            }
            type="button"
          >
            <svg
              className={STYLES.heartIcon}
              fill={isProductInWishlist ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>

        {/* Thumbnail Images with Pagination */}
        <div className={STYLES.thumbnails}>
          <div className={STYLES.thumbnailGrid}>
            {visibleThumbnails.map((image, index) => {
              const actualIndex =
                currentPage * CONSTANTS.THUMBNAILS_PER_PAGE + index;
              return (
                <ThumbnailButton
                  key={actualIndex}
                  image={image}
                  index={index}
                  actualIndex={actualIndex}
                  isSelected={selectedImage === actualIndex}
                  onSelect={handleImageSelect}
                  productTitle={productTitle}
                />
              );
            })}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            startIndex={paginationInfo.startIndex}
            endIndex={paginationInfo.endIndex}
            totalImages={totalImages}
          />
        </div>
      </div>
    );
  }
);

// Add display names for debugging
ThumbnailButton.displayName = "ThumbnailButton";
Pagination.displayName = "Pagination";
ProductImageGallery.displayName = "ProductImageGallery";

export default ProductImageGallery;
