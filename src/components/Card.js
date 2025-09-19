import { forwardRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

// Pre-computed styles for better performance
const CARD_VARIANTS = {
  default: "bg-white border border-gray-200 shadow-sm",
  elevated: "bg-white border border-gray-200 shadow-lg hover:shadow-xl",
  outlined: "bg-white border-2 border-gray-300 shadow-none",
  filled: "bg-gray-50 border border-gray-200 shadow-none",
  product:
    "bg-white border border-blue-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
  profile: "bg-white border border-gray-200 shadow-sm rounded-xl",
  order: "bg-white border border-gray-200 shadow-sm",
  coupon:
    "bg-gradient-to-r from-orange-50 to-pink-50 border border-orange-200 shadow-sm",
};

const CARD_SIZES = {
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
  xl: "p-8",
};

const CARD_RADIUS = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  full: "rounded-full",
};

const BASE_CARD_STYLES = "overflow-hidden";

// Memoized Card component
const Card = memo(
  forwardRef(
    (
      {
        children,
        variant = "default",
        size = "md",
        radius = "md",
        className = "",
        hover = false,
        ...props
      },
      ref
    ) => {
      // Memoize card styles
      const cardStyles = useMemo(() => {
        const variantStyle = CARD_VARIANTS[variant];
        const sizeStyle = CARD_SIZES[size];
        const radiusStyle = CARD_RADIUS[radius];
        const hoverStyle = hover
          ? "hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          : "";

        return cn(
          BASE_CARD_STYLES,
          variantStyle,
          sizeStyle,
          radiusStyle,
          hoverStyle,
          className
        );
      }, [variant, size, radius, hover, className]);

      return (
        <div ref={ref} className={cardStyles} {...props}>
          {children}
        </div>
      );
    }
  )
);

Card.displayName = "Card";

// Memoized CardHeader component
const CardHeader = memo(({ children, className = "", ...props }) => (
  <div
    className={cn("border-b border-gray-200 pb-4 mb-4", className)}
    {...props}
  >
    {children}
  </div>
));

CardHeader.displayName = "CardHeader";

// Memoized CardTitle component
const CardTitle = memo(({ children, className = "", ...props }) => (
  <h3
    className={cn("text-lg font-semibold text-gray-900", className)}
    {...props}
  >
    {children}
  </h3>
));

CardTitle.displayName = "CardTitle";

// Memoized CardDescription component
const CardDescription = memo(({ children, className = "", ...props }) => (
  <p className={cn("text-sm text-gray-600 mt-1", className)} {...props}>
    {children}
  </p>
));

CardDescription.displayName = "CardDescription";

// Memoized CardContent component
const CardContent = memo(({ children, className = "", ...props }) => (
  <div className={cn("space-y-3", className)} {...props}>
    {children}
  </div>
));

CardContent.displayName = "CardContent";

// Memoized CardFooter component
const CardFooter = memo(({ children, className = "", ...props }) => (
  <div
    className={cn("border-t border-gray-200 pt-4 mt-4", className)}
    {...props}
  >
    {children}
  </div>
));

CardFooter.displayName = "CardFooter";

// Memoized ProductCard component
const ProductCard = memo(
  forwardRef(
    (
      {
        product,
        onAddToCart,
        onWishlistToggle,
        onShare,
        isWishlisted = false,
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize discount calculation
      const discount = useMemo(() => {
        if (!product.originalPrice || product.originalPrice <= product.price)
          return 0;
        return Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        );
      }, [product.originalPrice, product.price]);

      // Memoize rating stars
      const ratingStars = useMemo(() => {
        const rating = product.rating || 0;
        return Array.from({ length: 5 }, (_, i) => i < rating);
      }, [product.rating]);

      return (
        <Card
          ref={ref}
          variant="product"
          className={cn("group relative", className)}
          {...props}
        >
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100">
            <Image
              src={product.image || product.images?.[0] || "/placeholder.jpg"}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Discount Badge */}
            {discount > 0 && (
              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {discount}% OFF
              </div>
            )}

            {/* Action Buttons */}
            <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={onShare}
                className="p-1.5 bg-white/90 rounded-full text-gray-700 hover:bg-white hover:scale-110 transition-all duration-200"
                title="Share"
              >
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
              </button>
            </div>
          </div>

          {/* Product Info */}
          <CardContent>
            {/* Category */}
            <div className="text-xs text-gray-500 uppercase tracking-wide">
              {product.category || "Clothing"}{" "}
              {product.colors?.[0]?.name || "Pink"}
            </div>

            {/* Title */}
            <CardTitle className="text-sm line-clamp-2 leading-tight">
              {product.title || "Product Title"}
            </CardTitle>

            {/* Rating */}
            <div className="flex items-center gap-1">
              {ratingStars.map((filled, index) => (
                <svg
                  key={index}
                  className={`w-3 h-3 ${
                    filled ? "text-orange-400 fill-current" : "text-gray-300"
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">
                ₹{product.price}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-sm text-gray-500 line-through">
                    ₹{product.originalPrice}
                  </span>
                  <span className="text-sm text-red-600 font-medium">
                    ({discount}% off)
                  </span>
                </>
              )}
            </div>
          </CardContent>

          {/* Action Buttons */}
          <CardFooter>
            <div className="flex items-center gap-2">
              <button
                onClick={onAddToCart}
                className="flex-1 bg-[#04465E] text-white text-sm py-2 px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-1 hover:scale-105 hover:shadow-lg transform"
              >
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
                <span>Add to Bag</span>
              </button>
              <button
                onClick={onWishlistToggle}
                className={`p-2 bg-white border rounded-lg transition-all duration-300 hover:scale-105 transform ${
                  isWishlisted
                    ? "border-red-300 text-red-500 bg-red-50"
                    : "border-gray-300 text-gray-600 hover:bg-red-50 hover:border-red-300 hover:text-red-500"
                }`}
                title={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <svg
                  className="w-5 h-5"
                  fill={isWishlisted ? "currentColor" : "none"}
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
              </button>
            </div>
          </CardFooter>
        </Card>
      );
    }
  )
);

ProductCard.displayName = "ProductCard";

// Export all card components
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  ProductCard,
};
export default Card;
