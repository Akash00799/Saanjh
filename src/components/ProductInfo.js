"use client";

import { useState, useMemo, useCallback, useEffect, memo } from "react";
import { useCart, useWishlist } from "@/hooks/useRedux";
import Toast from "@/components/Toast";
import DeliveryReturnInfo from "@/components/DeliveryReturnInfo";
import { createCartItem, CART_CONSTANTS } from "@/lib/cartHelpers";
import {
  processProductColors,
  processProductSizes,
} from "@/lib/productVariants";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  MAX_QUANTITY: 99,
  MIN_QUANTITY: 1,
  DEFAULT_QUANTITY: 1,
  RATING_STARS: 5,
  CURRENCY_SYMBOL: "₹",
  SHARE_TEXT: "Check out this amazing product!",
  CLIPBOARD_MESSAGE: "Product link copied to clipboard!",
  WISHLIST_ADD_TITLE: "Add to wishlist",
  WISHLIST_REMOVE_TITLE: "Remove from wishlist",
  SHARE_TITLE: "Share product",
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "space-y-6",
  title: "text-3xl font-bold text-gray-900 mb-2",
  description: "text-gray-600 leading-relaxed",
  separator:
    "w-full h-px bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 mb-6",
  priceSection: "flex items-start justify-between mb-4",
  priceContainer: "flex flex-col",
  currentPrice: "text-3xl font-bold text-gray-900 mb-2",
  priceDetails: "flex items-center space-x-3",
  originalPrice: "text-xl text-gray-500 line-through",
  discount: "text-sm bg-green-100 text-green-800 px-2 py-1 rounded",
  ratingSection: "flex items-center space-x-3",
  ratingBadge:
    "flex items-center space-x-2 bg-amber-50 px-3 py-2 rounded-full border border-amber-200",
  ratingIcon: "w-4 h-4 text-amber-600",
  ratingText: "text-sm font-medium text-amber-700",
  reviewBadge:
    "flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-full border border-blue-200",
  reviewIcon: "w-4 h-4 text-blue-600",
  reviewText: "text-sm font-medium text-blue-700",
  colorSection: "mb-6",
  colorTitle: "text-lg font-semibold text-gray-800 mb-4",
  colorGrid: "flex space-x-4",
  colorButton: "relative w-12 h-12 rounded-full border-2 cursor-pointer",
  colorButtonSelected: "ring-2 ring-blue-500 ring-offset-2",
  colorButtonUnselected: "hover:scale-110",
  colorCheck: "absolute inset-0 flex items-center justify-center",
  checkIcon: "w-6 h-6 text-white",
  sizeSection: "mb-6",
  sizeTitle: "text-lg font-semibold text-gray-800 mb-4",
  sizeGrid: "grid grid-cols-3 sm:grid-cols-5 gap-3",
  sizeButton:
    "px-4 py-3 text-center border-2 rounded-lg font-medium transition-all duration-200 cursor-pointer",
  sizeButtonSelected: "border-blue-500 bg-blue-50 text-blue-700",
  sizeButtonUnselected: "border-gray-200 hover:border-gray-300",
  sizeButtonUnavailable:
    "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed",
  quantitySection: "mb-6",
  quantityTitle: "text-lg font-semibold text-gray-800 mb-4",
  quantityContainer: "flex items-center space-x-4",
  quantityButton:
    "w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer",
  quantityInput:
    "w-16 text-center border border-gray-300 rounded-lg py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
  actionButtons: "flex space-x-4 mb-6",
  addToCartButton:
    "w-full bg-[#04465E] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#033a4f] transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer",
  wishlistButton:
    "flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors cursor-pointer",
  wishlistIcon: "w-5 h-5",
  wishlistText: "text-sm font-medium",
  shareButton:
    "flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors cursor-pointer",
  shareIcon: "w-5 h-5",
  shareText: "text-sm font-medium",
  actionButtonsContainer: "flex items-center space-x-6",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Format price with currency
  formatPrice: (price) =>
    `${CONSTANTS.CURRENCY_SYMBOL}${price?.toFixed(2) || "0.00"}`,

  // Calculate discount percentage
  calculateDiscount: (originalPrice, currentPrice) => {
    if (!originalPrice || !currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  },

  // Generate star rating
  generateStars: (rating) => {
    return Array.from({ length: CONSTANTS.RATING_STARS }, (_, i) => ({
      id: i,
      filled: i < Math.floor(rating),
      half: i === Math.floor(rating) && rating % 1 !== 0,
    }));
  },

  // Validate quantity
  validateQuantity: (quantity) => {
    return Math.max(
      CONSTANTS.MIN_QUANTITY,
      Math.min(CONSTANTS.MAX_QUANTITY, quantity)
    );
  },

  // Share product functionality
  shareProduct: async (product, productUrl) => {
    const shareData = {
      title: product?.title || "Amazing Product",
      text: CONSTANTS.SHARE_TEXT,
      url: productUrl,
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        return { success: true, message: "Product shared successfully!" };
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(productUrl);
        return { success: true, message: CONSTANTS.CLIPBOARD_MESSAGE };
      }
    } catch (error) {
      console.error("Error sharing product:", error);
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(productUrl);
        return { success: true, message: CONSTANTS.CLIPBOARD_MESSAGE };
      } catch (clipboardError) {
        console.error("Error copying to clipboard:", clipboardError);
        throw new Error("Failed to share product");
      }
    }
  },
};

// Highly optimized color button component
const ColorButton = memo(({ color, isSelected, onSelect, index }) => {
  const handleClick = useCallback(() => {
    onSelect(index);
  }, [index, onSelect]);

  const buttonClasses = useMemo(() => {
    const classes = `${STYLES.colorButton} ${color.class} ${
      isSelected ? STYLES.colorButtonSelected : STYLES.colorButtonUnselected
    }`;
    console.log(`ColorButton classes for ${color.name}:`, {
      colorName: color.name,
      colorClass: color.class,
      finalClasses: classes,
    });
    return classes;
  }, [color.class, color.name, isSelected]);

  return (
    <button
      onClick={handleClick}
      className={buttonClasses}
      aria-label={`Select ${color.name} color`}
      type="button"
      style={{
        backgroundColor: color.hex,
        border: isSelected ? "2px solid #000" : "1px solid #ccc",
      }}
    >
      {isSelected && (
        <div className={STYLES.colorCheck}>
          <svg
            className={STYLES.checkIcon}
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </button>
  );
});

// Highly optimized size button component
const SizeButton = memo(({ size, isSelected, isAvailable, onSelect }) => {
  const handleClick = useCallback(() => {
    if (isAvailable) {
      onSelect(size.name);
    }
  }, [size.name, isAvailable, onSelect]);

  const buttonClasses = useMemo(() => {
    if (!isAvailable) return STYLES.sizeButtonUnavailable;
    return `${STYLES.sizeButton} ${
      isSelected ? STYLES.sizeButtonSelected : STYLES.sizeButtonUnselected
    }`;
  }, [isSelected, isAvailable]);

  return (
    <button
      onClick={handleClick}
      className={buttonClasses}
      disabled={!isAvailable}
      aria-label={`Select ${size.name} size`}
      type="button"
    >
      {size.name}
    </button>
  );
});

// Highly optimized quantity selector component
const QuantitySelector = memo(({ quantity, onQuantityChange }) => {
  const handleDecrease = useCallback(() => {
    onQuantityChange(quantity - 1);
  }, [quantity, onQuantityChange]);

  const handleIncrease = useCallback(() => {
    onQuantityChange(quantity + 1);
  }, [quantity, onQuantityChange]);

  const handleInputChange = useCallback(
    (e) => {
      const newQuantity = parseInt(e.target.value) || CONSTANTS.MIN_QUANTITY;
      onQuantityChange(UTILS.validateQuantity(newQuantity));
    },
    [onQuantityChange]
  );

  return (
    <div className={STYLES.quantityContainer}>
      <button
        onClick={handleDecrease}
        disabled={quantity <= CONSTANTS.MIN_QUANTITY}
        className={STYLES.quantityButton}
        aria-label="Decrease quantity"
        type="button"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 12H4"
          />
        </svg>
      </button>

      <input
        type="number"
        value={quantity}
        onChange={handleInputChange}
        min={CONSTANTS.MIN_QUANTITY}
        max={CONSTANTS.MAX_QUANTITY}
        className={STYLES.quantityInput}
        aria-label="Quantity"
      />

      <button
        onClick={handleIncrease}
        disabled={quantity >= CONSTANTS.MAX_QUANTITY}
        className={STYLES.quantityButton}
        aria-label="Increase quantity"
        type="button"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
      </button>
    </div>
  );
});

// Main highly optimized ProductInfo component
const ProductInfo = memo(
  ({
    product = {},
    onAddToCart = null,
    onAddToWishlist = null,
    onRemoveFromWishlist = null,
    isInWishlist = null,
    productUrl = "",
    className = "",
    selectedColor: propSelectedColor = null,
    selectedSize: propSelectedSize = null,
    quantity: propQuantity = null,
    onColorSelect = null,
    onSizeSelect = null,
    onQuantityChange = null,
    ...props
  }) => {
    const { addToCart } = useCart();
    const {
      addToWishlist: addToWishlistRedux,
      removeFromWishlist: removeFromWishlistRedux,
      isInWishlist: isInWishlistRedux,
    } = useWishlist();

    // State management
    const [selectedColor, setSelectedColor] = useState(
      propSelectedColor !== null ? propSelectedColor : 0
    );
    const [selectedSize, setSelectedSize] = useState(propSelectedSize || "");
    const [quantity, setQuantity] = useState(
      propQuantity !== null ? propQuantity : CONSTANTS.DEFAULT_QUANTITY
    );
    const [toast, setToast] = useState({
      show: false,
      message: "",
      type: "success",
    });

    // Pre-computed product data for maximum performance
    const productColors = useMemo(() => {
      console.log("=== PRODUCT COLORS DEBUG ===");
      console.log("ProductInfo - Product colors check:", {
        hasProduct: !!product,
        productId: product?.id,
        productColors: product?.colors,
        colorsLength: product?.colors?.length,
        willUseFallback: !(product?.colors?.length > 0),
      });

      // Debug the actual product colors
      if (product?.colors) {
        console.log(
          "ProductInfo - Raw product colors from database:",
          product.colors
        );
        console.log(
          "ProductInfo - Actual product colors:",
          product.colors.map((c) => ({ id: c.id, name: c.name }))
        );
      }

      // Debug the entire product object to see where the extra colors are coming from
      if (product) {
        console.log("ProductInfo - Full product object:", {
          id: product.id,
          title: product.title,
          colorsCount: product.colors?.length,
          colors: product.colors,
          sizesCount: product.sizes?.length,
          sizes: product.sizes,
        });

        // Show exactly what colors will be displayed
        console.log(
          "ProductInfo - Colors that will be displayed:",
          product.colors?.map((c) => c.name) || []
        );
        console.log(
          "ProductInfo - Sizes that will be displayed:",
          product.sizes?.map((s) => s.name) || []
        );
      }

      // Process colors using the dynamic system
      const processedColors = processProductColors(product?.colors);

      console.log(
        "ProductInfo - Processed colors:",
        processedColors.map((c) => c.name)
      );
      console.log("ProductInfo - Colors count:", processedColors.length);
      console.log("=== END PRODUCT COLORS DEBUG ===");

      return processedColors;
    }, [product?.colors]);

    const productSizes = useMemo(() => {
      console.log("=== PRODUCT SIZES DEBUG ===");
      console.log(
        "ProductInfo - Raw product sizes from database:",
        product?.sizes
      );
      // Process sizes using the dynamic system
      const processedSizes = processProductSizes(product?.sizes);

      console.log(
        "ProductInfo - Processed sizes:",
        processedSizes.map((s) => s.name)
      );
      console.log("ProductInfo - Sizes count:", processedSizes.length);
      console.log("=== END PRODUCT SIZES DEBUG ===");

      return processedSizes;
    }, [product?.sizes]);

    const discountPercentage = useMemo(
      () => UTILS.calculateDiscount(product?.originalPrice, product?.price),
      [product?.originalPrice, product?.price]
    );

    const stars = useMemo(
      () => UTILS.generateStars(product?.rating || 0),
      [product?.rating]
    );

    // Optimized event handlers
    const handleAddToCart = useCallback(() => {
      console.log("ProductInfo - Adding product to cart:", product.id);
      console.log("ProductInfo - Selected color index:", selectedColor);
      console.log("ProductInfo - Selected size:", selectedSize);
      console.log("ProductInfo - Product colors (original):", product?.colors);
      console.log("ProductInfo - Product colors (processed):", productColors);
      console.log(
        "ProductInfo - Selected color name:",
        productColors[selectedColor]?.name
      );

      // Check if user has selected size (required for all products)
      if (productSizes.length > 0 && !selectedSize) {
        alert("Please select a size before adding to cart");
        return;
      }

      // Check if user has selected color (only if product has colors)
      if (
        productColors.length > 0 &&
        (!productColors[selectedColor] || selectedColor >= productColors.length)
      ) {
        alert("Please select a color before adding to cart");
        return;
      }

      const cartItem = createCartItem(
        product,
        selectedSize, // Pass the actual selected size
        productColors.length > 0 ? productColors[selectedColor]?.name : null, // Pass the actual selected color or null if no colors
        quantity
      );

      console.log("ProductInfo - Created cart item:", cartItem);

      if (onAddToCart) {
        onAddToCart(cartItem);
      } else {
        addToCart(cartItem);
      }
    }, [
      addToCart,
      product,
      quantity,
      selectedColor,
      selectedSize,
      productColors,
      onAddToCart,
    ]);

    // Check if product is in wishlist
    const isProductInWishlist = useMemo(() => {
      if (isInWishlist) {
        return isInWishlist(product.id);
      }
      return isInWishlistRedux(product.id);
    }, [isInWishlist, isInWishlistRedux, product.id]);

    const handleToggleWishlist = useCallback(() => {
      if (isProductInWishlist) {
        if (onRemoveFromWishlist) {
          onRemoveFromWishlist(product.id);
        } else {
          removeFromWishlistRedux(product.id);
        }
        setToast({
          show: true,
          message: "Removed from wishlist",
          type: "info",
        });
      } else {
        if (onAddToWishlist) {
          onAddToWishlist(product);
        } else {
          addToWishlistRedux(product);
        }
        setToast({
          show: true,
          message: "Added to wishlist",
          type: "success",
        });
      }
    }, [
      isProductInWishlist,
      onAddToWishlist,
      onRemoveFromWishlist,
      addToWishlistRedux,
      removeFromWishlistRedux,
      product,
    ]);

    const handleShareProduct = useCallback(async () => {
      const currentUrl = productUrl || window.location.href;
      try {
        const result = await UTILS.shareProduct(product, currentUrl);
        setToast({
          show: true,
          message: result.message,
          type: "success",
        });
      } catch (error) {
        setToast({
          show: true,
          message: "Failed to share product",
          type: "error",
        });
      }
    }, [product, productUrl]);

    const handleQuantityChange = useCallback(
      (newQuantity) => {
        const validatedQuantity = UTILS.validateQuantity(newQuantity);
        setQuantity(validatedQuantity);
        if (onQuantityChange) {
          onQuantityChange(validatedQuantity);
        }
      },
      [onQuantityChange]
    );

    const handleColorSelect = useCallback(
      (index) => {
        console.log(
          "ProductInfo - Color selected:",
          index,
          "Color name:",
          productColors[index]?.name
        );
        setSelectedColor(index);
        if (onColorSelect) {
          onColorSelect(index);
        }
      },
      [productColors, onColorSelect]
    );

    const handleSizeSelect = useCallback(
      (sizeName) => {
        console.log("ProductInfo - Size selected:", sizeName);
        setSelectedSize(sizeName);
        if (onSizeSelect) {
          onSizeSelect(sizeName);
        }
      },
      [onSizeSelect]
    );

    // Reset selected color when product changes - no default
    useEffect(() => {
      setSelectedColor(0); // Reset to first index but don't auto-select
    }, [product?.id]);

    // Sync with props when they change
    useEffect(() => {
      if (propSelectedColor !== null) {
        setSelectedColor(propSelectedColor);
      }
    }, [propSelectedColor]);

    useEffect(() => {
      if (propSelectedSize !== null) {
        setSelectedSize(propSelectedSize);
      }
    }, [propSelectedSize]);

    useEffect(() => {
      if (propQuantity !== null) {
        setQuantity(propQuantity);
      }
    }, [propQuantity]);

    // Debug current state
    useEffect(() => {
      console.log("ProductInfo - Current state:", {
        selectedColor,
        selectedSize,
        productColors: productColors.map((c) => c.name),
        selectedColorName: productColors[selectedColor]?.name,
      });
    }, [selectedColor, selectedSize, productColors]);

    // No default size - user must select explicitly
    // Removed default size setting

    return (
      <>
        <div className={`${STYLES.container} ${className}`} {...props}>
          {/* Product Title */}
          <h1 className={STYLES.title}>{product?.title || "Product Title"}</h1>

          {/* Action Buttons */}
          <div className={STYLES.actionButtonsContainer}>
            <button
              onClick={handleToggleWishlist}
              className={STYLES.wishlistButton}
              aria-label={
                isProductInWishlist
                  ? CONSTANTS.WISHLIST_REMOVE_TITLE
                  : CONSTANTS.WISHLIST_ADD_TITLE
              }
              type="button"
            >
              <svg
                className={STYLES.wishlistIcon}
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
              <span className={STYLES.wishlistText}>
                {isProductInWishlist
                  ? "Remove from Wishlist"
                  : "Add to Wishlist"}
              </span>
            </button>

            <button
              onClick={handleShareProduct}
              className={STYLES.shareButton}
              aria-label={CONSTANTS.SHARE_TITLE}
              type="button"
            >
              <svg
                className={STYLES.shareIcon}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
              <span className={STYLES.shareText}>Share</span>
            </button>
          </div>

          {/* Product Description */}
          <p className={STYLES.description}>
            {product?.description || "Product description not available"}
          </p>

          {/* Separator Line */}
          <div className={STYLES.separator}></div>

          {/* Price and Rating Section */}
          <div className={STYLES.priceSection}>
            {/* Price Section */}
            <div className={STYLES.priceContainer}>
              <span className={STYLES.currentPrice}>
                {UTILS.formatPrice(product?.price)}
              </span>
              <div className={STYLES.priceDetails}>
                {product?.originalPrice && (
                  <span className={STYLES.originalPrice}>
                    {UTILS.formatPrice(product?.originalPrice)}
                  </span>
                )}
                {discountPercentage > 0 && (
                  <span className={STYLES.discount}>
                    {discountPercentage}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Rating Section */}
            <div className={STYLES.ratingSection}>
              <div className={STYLES.ratingBadge}>
                <svg
                  className={STYLES.ratingIcon}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
                <span className={STYLES.ratingText}>
                  {product?.rating || "0.0"}
                </span>
              </div>

              <div className={STYLES.reviewBadge}>
                <svg
                  className={STYLES.reviewIcon}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span className={STYLES.reviewText}>
                  {product?.reviewCount || 0} Reviews
                </span>
              </div>
            </div>
          </div>

          {/* Separator Line */}
          <div className={STYLES.separator}></div>

          {/* Color Selection - Only show if product has colors */}
          {productColors.length > 0 && (
            <div className={STYLES.colorSection}>
              <h3 className={STYLES.colorTitle}>
                Choose a Color ({productColors.length} available)
              </h3>
              <div className={STYLES.colorGrid}>
                {productColors.map((color, index) => {
                  console.log(`Rendering color ${index}:`, {
                    id: color.id,
                    name: color.name,
                    class: color.class,
                    hex: color.hex,
                  });
                  return (
                    <ColorButton
                      key={color.id}
                      color={color}
                      isSelected={selectedColor === index}
                      onSelect={handleColorSelect}
                      index={index}
                    />
                  );
                })}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Available colors: {productColors.map((c) => c.name).join(", ")}
              </p>
            </div>
          )}

          {/* Show message if no colors available */}
          {productColors.length === 0 && (
            <div className={STYLES.colorSection}>
              <h3 className={STYLES.colorTitle}>Color</h3>
              <p className="text-gray-500 text-sm">
                No color options available for this product
              </p>
            </div>
          )}

          {/* Size Selection - Only show if product has sizes */}
          {productSizes.length > 0 && (
            <div className={STYLES.sizeSection}>
              <h3 className={STYLES.sizeTitle}>
                Choose a Size ({productSizes.length} available)
              </h3>
              <div className={STYLES.sizeGrid}>
                {productSizes.map((size) => {
                  console.log(`Rendering size:`, size);
                  return (
                    <SizeButton
                      key={size.id}
                      size={size}
                      isSelected={selectedSize === size.name}
                      isAvailable={size.available}
                      onSelect={handleSizeSelect}
                    />
                  );
                })}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Available sizes: {productSizes.map((s) => s.name).join(", ")}
              </p>
            </div>
          )}

          {/* Show message if no sizes available */}
          {productSizes.length === 0 && (
            <div className={STYLES.sizeSection}>
              <h3 className={STYLES.sizeTitle}>Size</h3>
              <p className="text-gray-500 text-sm">
                No size options available for this product
              </p>
            </div>
          )}

          {/* Quantity Selection */}
          <div className={STYLES.quantitySection}>
            <h3 className={STYLES.quantityTitle}>Quantity</h3>
            <QuantitySelector
              quantity={quantity}
              onQuantityChange={handleQuantityChange}
            />
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={STYLES.addToCartButton}
            aria-label="Add to cart"
            type="button"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
              />
            </svg>
            <span>Add to Cart</span>
          </button>

          {/* Delivery & Return Information */}
          <DeliveryReturnInfo />
        </div>

        {/* Toast Notification */}
        <Toast
          message={toast.message}
          type={toast.type}
          isVisible={toast.show}
          onClose={() => setToast((prev) => ({ ...prev, show: false }))}
        />
      </>
    );
  }
);

// Add display names for debugging
ColorButton.displayName = "ColorButton";
SizeButton.displayName = "SizeButton";
QuantitySelector.displayName = "QuantitySelector";
ProductInfo.displayName = "ProductInfo";

export default ProductInfo;
