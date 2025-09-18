"use client";

import { useState, useEffect, useMemo, useCallback, memo } from "react";
import { useProducts } from "@/hooks/useRedux";
import { MOCK_PRODUCTS } from "@/data/products";
import Breadcrumb from "@/components/Breadcrumb";
import ScrollArrow from "@/components/ScrollArrow";
import CollectionsHeader from "@/components/CollectionsHeader";
import CollectionsGrid from "@/components/CollectionsGrid";
import FeaturedCollectionsSection from "@/components/FeaturedCollectionsSection";
import CTASection from "@/components/CTASection";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  COLLECTION_LIMIT: 8,
  FEATURED_LIMIT: 4,
  ANIMATION_DELAY: 100,
  LOADING_DELAY: 200,
};

// Pre-computed collection configurations
const COLLECTION_CONFIGS = [
  {
    id: "wedding",
    title: "Wedding Collection",
    description: "Elegant bridal wear and wedding essentials",
    gradient: "from-pink-500 to-rose-600",
    filterFn: (product) =>
      product.category === "lehengas" ||
      product.category === "sarees" ||
      product.title.toLowerCase().includes("wedding") ||
      product.title.toLowerCase().includes("bridal"),
  },
  {
    id: "festive",
    title: "Festive Collection",
    description: "Traditional wear for festivals and celebrations",
    gradient: "from-orange-500 to-red-600",
    filterFn: (product) =>
      product.category === "sarees" ||
      product.category === "suits" ||
      product.title.toLowerCase().includes("festive") ||
      product.title.toLowerCase().includes("traditional"),
  },
  {
    id: "summer",
    title: "Summer Collection",
    description: "Light and breezy summer essentials",
    gradient: "from-yellow-400 to-orange-500",
    filterFn: (product) =>
      product.category === "apparel" ||
      product.subcategory === "summer" ||
      product.title.toLowerCase().includes("summer") ||
      product.title.toLowerCase().includes("cotton"),
  },
  {
    id: "new-arrivals",
    title: "New Arrivals",
    description: "Latest trends and newest additions",
    gradient: "from-purple-500 to-indigo-600",
    filterFn: (product) => true, // Will be sorted separately
    sortFn: (a, b) =>
      new Date(b.dateAdded || b.id) - new Date(a.dateAdded || a.id),
  },
  {
    id: "casual",
    title: "Casual Wear",
    description: "Comfortable everyday fashion",
    gradient: "from-green-500 to-teal-600",
    filterFn: (product) =>
      product.category === "apparel" ||
      product.subcategory === "casual" ||
      product.title.toLowerCase().includes("casual") ||
      product.title.toLowerCase().includes("everyday"),
  },
  {
    id: "party",
    title: "Party Wear",
    description: "Glamorous outfits for special occasions",
    gradient: "from-purple-600 to-pink-600",
    filterFn: (product) =>
      product.category === "lehengas" ||
      product.subcategory === "party" ||
      product.title.toLowerCase().includes("party") ||
      product.title.toLowerCase().includes("glamorous"),
  },
];

// Pre-computed styles for maximum performance
const STYLES = {
  container: "min-h-screen bg-gray-50",
  mainContainer: "max-w-7xl mx-auto px-4 py-6 sm:py-8",
};

export default function CollectionsPage() {
  const { products, setProducts } = useProducts();
  const [isLoading, setIsLoading] = useState(true);

  // Optimized product loading with debouncing
  useEffect(() => {
    if (!products || products.length === 0) {
      setProducts(MOCK_PRODUCTS);
    }
    // Add small delay to prevent flash of loading state
    const timer = setTimeout(
      () => setIsLoading(false),
      CONSTANTS.LOADING_DELAY
    );
    return () => clearTimeout(timer);
  }, [setProducts, products]);

  // Ultra-optimized collections processing with memoization
  const collections = useMemo(() => {
    if (!products?.length) return [];

    return COLLECTION_CONFIGS.map((config) => {
      let filteredProducts = products.filter(config.filterFn);

      // Apply sorting if specified
      if (config.sortFn) {
        filteredProducts = [...filteredProducts].sort(config.sortFn);
      }

      return {
        ...config,
        products: filteredProducts.slice(0, CONSTANTS.COLLECTION_LIMIT),
      };
    });
  }, [products]);

  // Memoized featured collections
  const featuredCollections = useMemo(
    () => collections.slice(0, CONSTANTS.FEATURED_LIMIT),
    [collections]
  );

  // Memoized callbacks for performance
  const handleCollectionClick = useCallback((collectionId) => {
    // Analytics tracking could go here
    console.log(`Collection clicked: ${collectionId}`);
  }, []);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading collections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={STYLES.container}>
      <div className={STYLES.mainContainer}>
        {/* Breadcrumb */}
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Collections" }]}
        />

        {/* Header */}
        <CollectionsHeader />

        {/* Collections Grid */}
        <CollectionsGrid
          collections={collections}
          onCollectionClick={handleCollectionClick}
          className="mb-16"
        />

        {/* Featured Collections Section */}
        <FeaturedCollectionsSection
          collections={featuredCollections}
          onCollectionClick={handleCollectionClick}
        />

        {/* Call to Action */}
        <CTASection />
      </div>

      {/* Scroll Arrow */}
      <ScrollArrow />

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
