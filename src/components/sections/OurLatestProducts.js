"use client";

import { useState, useEffect, memo, useCallback, useMemo, useRef } from "react";
import { useCart, useWishlist } from "@/hooks/useRedux";
import { usePopularProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import { createCartItem, CART_CONSTANTS } from "@/lib/cartHelpers";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  HOME_PRODUCTS_COUNT: 5,
  DEFAULT_SIZE: "M",
  DEFAULT_QUANTITY: 1,
  SECTION_BACKGROUND: "#F3EFECC2",
  WISHLIST_KEY: "wishlist",
  WISHLIST_EVENT: "wishlistUpdated",
};

// Pre-computed styles for maximum performance
const SECTION_STYLES = {
  container: "py-16",
  innerContainer: "max-w-7xl mx-auto px-4",
  header: "text-center mb-12",
  title: "text-4xl lg:text-5xl font-bold text-gray-800 mb-4",
  description: "text-lg text-gray-600 max-w-2xl mx-auto",
  grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6",
};

// Pre-computed inline styles for maximum performance
const INLINE_STYLES = {
  section: { backgroundColor: CONSTANTS.SECTION_BACKGROUND },
};

// This function is no longer needed as we'll use usePopularProducts hook

// Pre-computed wishlist utilities for maximum performance
const WISHLIST_UTILS = {
  load: () => {
    try {
      const saved = localStorage.getItem(CONSTANTS.WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error parsing wishlist:", error);
      return [];
    }
  },
  save: (wishlist) => {
    try {
      localStorage.setItem(CONSTANTS.WISHLIST_KEY, JSON.stringify(wishlist));
      window.dispatchEvent(new CustomEvent(CONSTANTS.WISHLIST_EVENT));
    } catch (error) {
      console.error("Error saving wishlist:", error);
    }
  },
  toggle: (prev, productId) => {
    return prev.includes(productId)
      ? prev.filter((id) => id !== productId)
      : [...prev, productId];
  },
};

// Main highly optimized component
function OurLatestProducts() {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Get popular products using the new hook
  const { products, isLoading } = usePopularProducts(
    CONSTANTS.HOME_PRODUCTS_COUNT
  );

  // Highly optimized wishlist functions with useCallback
  const toggleWishlist = useCallback(
    (productId) => {
      const product = products.find((p) => p.id === productId);
      if (product) {
        if (isInWishlist(productId)) {
          removeFromWishlist(productId);
        } else {
          addToWishlist(product);
        }
      }
    },
    [products, isInWishlist, removeFromWishlist, addToWishlist]
  );

  // Highly optimized add to cart function with useCallback
  const handleAddToCart = useCallback(
    (product) => {
      console.log("OurLatestProducts - Adding product to cart:", product.id);

      // Create cart item with smart defaults
      const cartItem = createCartItem(
        product,
        null, // selectedSize - will use first available if product has sizes
        null, // selectedColor - will use first available if product has colors
        CART_CONSTANTS.DEFAULT_QUANTITY
      );

      console.log("OurLatestProducts - Created cart item:", cartItem);
      addToCart(cartItem);
    },
    [addToCart]
  );

  // Pre-computed section style for maximum performance
  const sectionStyle = useMemo(() => INLINE_STYLES.section, []);

  // Show loading state if products are still loading
  if (isLoading) {
    return (
      <section className={SECTION_STYLES.container} style={sectionStyle}>
        <div className={SECTION_STYLES.innerContainer}>
          <div className={SECTION_STYLES.header}>
            <h2 className={SECTION_STYLES.title}>Our Latest Products</h2>
            <p className={SECTION_STYLES.description}>
              Discover our most popular and trending pieces that are perfect for
              your wardrobe.
            </p>
          </div>
          <div className="flex justify-center items-center py-12">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={SECTION_STYLES.container} style={sectionStyle}>
      <div className={SECTION_STYLES.innerContainer}>
        {/* Section Header */}
        <div className={SECTION_STYLES.header}>
          <h2 className={SECTION_STYLES.title}>Our Latest Products</h2>
          <p className={SECTION_STYLES.description}>
            Discover our most popular and trending pieces that are perfect for
            your wardrobe.
          </p>
        </div>

        {/* Products Grid */}
        <div className={SECTION_STYLES.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onToggleWishlist={toggleWishlist}
              isInWishlist={isInWishlist(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(OurLatestProducts);
