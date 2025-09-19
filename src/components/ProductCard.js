"use client";

import { memo, useCallback, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import { createCartItem, CART_CONSTANTS } from "@/lib/cartHelpers";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  PLACEHOLDER_IMAGE:
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop&crop=face",
  DEFAULT_RATING: 4,
  ADD_TO_CART_BUTTON_COLOR: "#04465E",
  SHARE_TEXT: "Check out this amazing product!",
  CLIPBOARD_MESSAGE: "Product link copied to clipboard!",
  WISHLIST_ADD_TITLE: "Add to wishlist",
  WISHLIST_REMOVE_TITLE: "Remove from wishlist",
  SHARE_TITLE: "Share product",
};

// Pre-computed styles for maximum performance
const CARD_STYLES = {
  // Grid view styles
  grid: {
    container:
      "group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block cursor-pointer",
    imageContainer:
      "relative aspect-square overflow-hidden rounded-t-lg bg-gray-100",
    image:
      "object-cover group-hover:scale-105 transition-transform duration-300",
    content: "p-4 space-y-3",
    title: "text-sm font-medium text-gray-800 line-clamp-2 leading-tight",
    actions: "flex items-center gap-4",
  },
  // List view styles
  list: {
    container:
      "group relative bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 block cursor-pointer",
    imageContainer:
      "relative w-24 h-24 overflow-hidden rounded-lg bg-gray-100 flex-shrink-0",
    image:
      "object-cover group-hover:scale-105 transition-transform duration-300",
    content: "flex-1 p-4 space-y-2",
    title: "text-base font-medium text-gray-800 line-clamp-2 leading-tight",
    actions: "flex items-center gap-4 mt-2",
  },
  // Common styles
  discountBadge:
    "absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full",
  actionsContainer:
    "absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
  rating: "flex items-center gap-1",
  price: "flex items-center gap-2",
  currentPrice: "text-base font-bold text-gray-800",
  originalPrice: "text-sm text-gray-500 line-through",
  discountText: "text-xs text-green-600 font-medium",
  actions: "flex items-center gap-2",
  addToCartButton:
    "flex-1 text-white text-sm py-2 px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-1 hover:scale-105 hover:shadow-lg transform min-w-[160px] cursor-pointer",
  wishlistButton:
    "p-2 bg-white border rounded-lg transition-all duration-300 hover:scale-105 transform cursor-pointer",
  shareButton:
    "p-1.5 bg-white/90 rounded-full text-gray-700 hover:bg-white hover:scale-110 transition-all duration-200 cursor-pointer",
};

// Pre-computed inline styles for maximum performance
const INLINE_STYLES = {
  addToCartButton: { backgroundColor: CONSTANTS.ADD_TO_CART_BUTTON_COLOR },
  wishlistActive: "border-red-300 text-red-500 bg-red-50",
  wishlistInactive:
    "border-gray-300 text-gray-600 hover:bg-red-50 hover:border-red-300 hover:text-red-500",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  getProductImage: (product) => {
    const image =
      product.images?.[0] || product.image || CONSTANTS.PLACEHOLDER_IMAGE;
    console.log("Product image for", product.id, ":", image);
    return image;
  },
  getProductTitle: (product) => product.shortTitle || product.title,
  getProductHref: (productId) => `/products/${productId}`,
  hasDiscount: (product) => product.discount && product.discount > 0,
  formatPrice: (price) => price?.toFixed(2) || "0.00",
  createShareData: (product) => ({
    title: product.title,
    text: CONSTANTS.SHARE_TEXT,
    url: `${window.location.origin}/products/${product.id}`,
  }),
  createCartItem: (product, size, quantity) => {
    console.log("ProductCard - Creating cart item for product:", product.id);

    // Create cart item with smart defaults
    return createCartItem(product, size, null, quantity);
  },
  getImageSizes: (viewMode) =>
    viewMode === "list"
      ? "96px"
      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw",
  getContainerClasses: (viewMode, className) => {
    const baseClasses = CARD_STYLES[viewMode].container;
    return viewMode === "list"
      ? `${baseClasses} ${className} flex items-start gap-4`
      : `${baseClasses} ${className}`;
  },
  // Pre-computed style getters for maximum performance
  getActionsClasses: (viewMode) =>
    CARD_STYLES[viewMode]?.actions || CARD_STYLES.actions,
  getImageClasses: (viewMode) => CARD_STYLES[viewMode].image,
  getImageContainerClasses: (viewMode) => CARD_STYLES[viewMode].imageContainer,
  getContentClasses: (viewMode) => CARD_STYLES[viewMode].content,
  getTitleClasses: (viewMode) => CARD_STYLES[viewMode].title,
  // Pre-computed discount badge for maximum performance
  getDiscountBadge: (product, showDiscount) => {
    if (!showDiscount || !UTILS.hasDiscount(product)) return null;
    return (
      <div className={CARD_STYLES.discountBadge}>{product.discount}% OFF</div>
    );
  },
  // Pre-computed share button for maximum performance
  getShareButton: (product, showShare, viewMode) => {
    if (!showShare) return null;
    return viewMode === "list" ? (
      <div className="flex-shrink-0">
        <ShareButton product={product} />
      </div>
    ) : (
      <div className={CARD_STYLES.actionsContainer}>
        <ShareButton product={product} />
      </div>
    );
  },
};

// Memoized SVG components for better performance
const StarIcon = memo(({ filled, className }) => (
  <svg className={className} viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
));
StarIcon.displayName = "StarIcon";

const CartIcon = memo(() => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z"
    />
  </svg>
));
CartIcon.displayName = "CartIcon";

const HeartIcon = memo(({ filled = false }) => (
  <svg
    className="w-4 h-4"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
    />
  </svg>
));
HeartIcon.displayName = "HeartIcon";

const ShareIcon = memo(() => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
    />
  </svg>
));
ShareIcon.displayName = "ShareIcon";

// Highly optimized star rating component
const StarRating = memo(({ rating = CONSTANTS.DEFAULT_RATING }) => {
  const stars = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          filled={i < Math.floor(rating)}
          className={`w-4 h-4 ${
            i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
          } fill-current`}
        />
      )),
    [rating]
  );

  return (
    <div className={CARD_STYLES.rating}>
      {stars}
      <span className="text-xs text-gray-500 ml-1">({rating})</span>
    </div>
  );
});

// Optimized product price component
const ProductPrice = memo(({ product }) => {
  const { price, originalPrice, discount } = product;

  const priceDisplay = useMemo(
    () => ({
      current: UTILS.formatPrice(price),
      original: UTILS.formatPrice(originalPrice),
      hasDiscount: originalPrice && originalPrice > price,
      showDiscount: discount && discount > 0,
    }),
    [price, originalPrice, discount]
  );

  return (
    <div className={CARD_STYLES.price}>
      <span className={CARD_STYLES.currentPrice}>₹{priceDisplay.current}</span>
      {priceDisplay.hasDiscount && (
        <span className={CARD_STYLES.originalPrice}>
          ₹{priceDisplay.original}
        </span>
      )}
      {priceDisplay.showDiscount && (
        <span className={CARD_STYLES.discountText}>({discount}% off)</span>
      )}
    </div>
  );
});

// Highly optimized share button component
const ShareButton = memo(({ product }) => {
  const handleShare = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();

      const shareData = UTILS.createShareData(product);

      if (navigator.share) {
        navigator.share(shareData).catch(console.error);
      } else {
        navigator.clipboard
          ?.writeText(shareData.url)
          .then(() => {
            alert(CONSTANTS.CLIPBOARD_MESSAGE);
          })
          .catch(console.error);
      }
    },
    [product]
  );

  return (
    <button
      onClick={handleShare}
      className={CARD_STYLES.shareButton}
      title={CONSTANTS.SHARE_TITLE}
      aria-label={CONSTANTS.SHARE_TITLE}
    >
      <ShareIcon />
    </button>
  );
});

// Highly optimized product action buttons component
const ProductActions = memo(
  ({ product, onAddToCart, onToggleWishlist, isInWishlist }) => {
    const handleAddToCart = useCallback(
      (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Add product to cart with smart defaults
        onAddToCart(product);
      },
      [product, onAddToCart]
    );

    const handleToggleWishlist = useCallback(
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggleWishlist(product.id);
      },
      [product.id, onToggleWishlist]
    );

    const wishlistClasses = useMemo(
      () =>
        `${CARD_STYLES.wishlistButton} ${
          isInWishlist
            ? INLINE_STYLES.wishlistActive
            : INLINE_STYLES.wishlistInactive
        }`,
      [isInWishlist]
    );

    const wishlistTitle = useMemo(
      () =>
        isInWishlist
          ? CONSTANTS.WISHLIST_REMOVE_TITLE
          : CONSTANTS.WISHLIST_ADD_TITLE,
      [isInWishlist]
    );

    return (
      <div className={CARD_STYLES.actions}>
        <Button
          onClick={handleAddToCart}
          className={CARD_STYLES.addToCartButton}
          style={INLINE_STYLES.addToCartButton}
        >
          <CartIcon />
          <span>Add to Bag</span>
        </Button>
        <button
          onClick={handleToggleWishlist}
          className={wishlistClasses}
          title={wishlistTitle}
          aria-label={wishlistTitle}
        >
          <HeartIcon filled={isInWishlist} />
        </button>
      </div>
    );
  }
);

// Main highly optimized ProductCard component
const ProductCard = memo(
  ({
    product,
    onAddToCart,
    onToggleWishlist,
    isInWishlist,
    showShare = true,
    showDiscount = true,
    viewMode = "grid",
    className = "",
    ...props
  }) => {
    // Pre-computed product data for maximum performance
    const productData = useMemo(
      () => ({
        image: UTILS.getProductImage(product),
        title: UTILS.getProductTitle(product),
        hasDiscount: UTILS.hasDiscount(product),
        discount: product.discount,
        rating: product.rating || CONSTANTS.DEFAULT_RATING,
      }),
      [product]
    );

    // Pre-computed link href for maximum performance
    const productHref = useMemo(
      () => UTILS.getProductHref(product.id),
      [product.id]
    );

    // Pre-computed styles and data for maximum performance
    const currentStyles = useMemo(() => CARD_STYLES[viewMode], [viewMode]);
    const containerClasses = useMemo(
      () => UTILS.getContainerClasses(viewMode, className),
      [viewMode, className]
    );
    const imageSizes = useMemo(() => UTILS.getImageSizes(viewMode), [viewMode]);
    const actionsClasses = useMemo(
      () => UTILS.getActionsClasses(viewMode),
      [viewMode]
    );
    const imageClasses = useMemo(
      () => UTILS.getImageClasses(viewMode),
      [viewMode]
    );
    const imageContainerClasses = useMemo(
      () => UTILS.getImageContainerClasses(viewMode),
      [viewMode]
    );
    const contentClasses = useMemo(
      () => UTILS.getContentClasses(viewMode),
      [viewMode]
    );
    const titleClasses = useMemo(
      () => UTILS.getTitleClasses(viewMode),
      [viewMode]
    );

    // Pre-computed discount badge for maximum performance
    const discountBadge = useMemo(
      () => UTILS.getDiscountBadge(product, showDiscount),
      [product, showDiscount]
    );

    // Pre-computed share button for maximum performance
    const shareButton = useMemo(
      () => UTILS.getShareButton(product, showShare, viewMode),
      [product, showShare, viewMode]
    );

    if (viewMode === "list") {
      return (
        <Link href={productHref} className={containerClasses} {...props}>
          {/* Product Image */}
          <div className={imageContainerClasses}>
            <Image
              src={productData.image}
              alt={productData.title}
              fill
              sizes={imageSizes}
              className={imageClasses}
              priority={false}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                console.error("Image failed to load:", productData.image, e);
                e.target.src = CONSTANTS.PLACEHOLDER_IMAGE;
              }}
              onLoad={() => {
                console.log("Image loaded successfully:", productData.image);
              }}
            />
            {discountBadge}
          </div>

          {/* Product Info */}
          <div className={contentClasses}>
            <h3 className={titleClasses}>{productData.title}</h3>
            <StarRating rating={productData.rating} />
            <ProductPrice product={product} />
            <ProductActions
              product={product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isInWishlist={isInWishlist}
            />
          </div>
          {shareButton}
        </Link>
      );
    }

    return (
      <Link href={productHref} className={containerClasses} {...props}>
        {/* Product Image */}
        <div className={imageContainerClasses}>
          <Image
            src={productData.image}
            alt={productData.title}
            fill
            sizes={imageSizes}
            className={imageClasses}
            priority={false}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              console.error("Image failed to load:", productData.image, e);
              e.target.src = CONSTANTS.PLACEHOLDER_IMAGE;
            }}
            onLoad={() => {
              console.log("Image loaded successfully:", productData.image);
            }}
          />
          {discountBadge}
          {shareButton}
        </div>

        {/* Product Info */}
        <div className={contentClasses}>
          <h3 className={titleClasses}>{productData.title}</h3>
          <StarRating rating={productData.rating} />
          <ProductPrice product={product} />
          <ProductActions
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isInWishlist={isInWishlist}
          />
        </div>
      </Link>
    );
  }
);

// Add display names for debugging
StarRating.displayName = "StarRating";
ProductPrice.displayName = "ProductPrice";
ShareButton.displayName = "ShareButton";
ProductActions.displayName = "ProductActions";
ProductCard.displayName = "ProductCard";

export default ProductCard;
export { StarRating, ProductPrice, ShareButton, ProductActions };
