"use client";

import { memo, useCallback, useMemo } from "react";
import { useCart, useWishlist } from "@/hooks/useRedux";
import Image from "next/image";
import Link from "next/link";

// Optimized Product Card using custom Redux hooks
const OptimizedProductCard = memo(({ product }) => {
  const { addToCart, cartStatus } = useCart();
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    count: wishlistCount,
  } = useWishlist();

  // Memoized values
  const isInWishlistValue = useMemo(
    () => isInWishlist(product.id),
    [isInWishlist, product.id]
  );
  const isAddingToCart = useMemo(() => cartStatus === "loading", [cartStatus]);

  // Optimized handlers
  const handleAddToCart = useCallback(() => {
    const cartItem = {
      ...product,
      selectedSize: "M", // Default size
      selectedColor: product.colors?.[0]?.name || "Default",
      quantity: 1,
    };
    addToCart(cartItem);
  }, [addToCart, product]);

  const handleToggleWishlist = useCallback(() => {
    if (isInWishlistValue) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }, [isInWishlistValue, removeFromWishlist, addToWishlist, product]);

  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100">
        <Image
          src={product.images?.[0] || product.image || "/placeholder.jpg"}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200 ${
            isInWishlistValue
              ? "bg-red-500 text-white"
              : "bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white"
          }`}
          disabled={isAddingToCart}
        >
          <svg
            className="w-4 h-4"
            fill={isInWishlistValue ? "currentColor" : "none"}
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

        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {product.discount}% OFF
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight hover:text-blue-600 transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center">
            {Array.from({ length: 5 }, (_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating || 0)
                    ? "text-yellow-400"
                    : "text-gray-300"
                } fill-current`}
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">
            ({product.rating || 0})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price?.toFixed(2) || "0.00"}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ₹{product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAddingToCart}
          className="w-full bg-[#04465E] text-white py-2 px-4 rounded-lg font-medium hover:bg-[#033a4f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isAddingToCart ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Adding...
            </>
          ) : (
            <>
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
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                />
              </svg>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
});

OptimizedProductCard.displayName = "OptimizedProductCard";

export default OptimizedProductCard;
