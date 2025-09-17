"use client";

import { useState, useEffect, memo, useCallback, useMemo, useRef } from "react";
import { useProducts, useCart, useWishlist } from "@/hooks/useRedux";
import { MOCK_PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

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

// Pre-computed product data extraction for maximum performance
const getHomePageProducts = () =>
  MOCK_PRODUCTS.slice(0, CONSTANTS.HOME_PRODUCTS_COUNT);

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
  const { setProducts } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const initializedRef = useRef(false);

  // Pre-computed products data for maximum performance
  const products = useMemo(() => getHomePageProducts(), []);

  // Initialize Redux store with products data - runs only once
  useEffect(() => {
    if (!initializedRef.current) {
      setProducts(MOCK_PRODUCTS);
      initializedRef.current = true;
    }
  }, [setProducts]);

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
      const cartItem = {
        ...product,
        selectedSize: CONSTANTS.DEFAULT_SIZE,
        quantity: CONSTANTS.DEFAULT_QUANTITY,
        cartItemId: `${product.id}-${CONSTANTS.DEFAULT_SIZE}`,
      };
      addToCart(cartItem);
    },
    [addToCart]
  );

  // Pre-computed section style for maximum performance
  const sectionStyle = useMemo(() => INLINE_STYLES.section, []);

  return (
    <section className={SECTION_STYLES.container} style={sectionStyle}>
      <div className={SECTION_STYLES.innerContainer}>
        {/* Section Header */}
        <div className={SECTION_STYLES.header}>
          <h2 className={SECTION_STYLES.title}>Our Latest Products</h2>
          <p className={SECTION_STYLES.description}>
            Discover our newest arrivals and trending pieces that are perfect
            for your wardrobe.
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
