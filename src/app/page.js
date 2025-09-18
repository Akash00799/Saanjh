"use client";

import { useEffect, Suspense, lazy, useState } from "react";
import { useProducts, useWishlist } from "@/hooks/useRedux";
import { MOCK_PRODUCTS } from "@/data/products";
import ScrollArrow from "@/components/ScrollArrow";

// Critical components (above the fold) - load immediately
import MovingTextBanner from "@/components/sections/MovingTextBanner";
import Hero from "@/components/sections/Hero";
import CategoryScroller from "@/components/sections/CategoryScroller";
import PromoBanner from "@/components/sections/PromoBanner";

// Non-critical components (below the fold) - lazy load
const HeroBanner = lazy(() => import("@/components/sections/HeroBanner"));
const OurLatestProducts = lazy(() =>
  import("@/components/sections/OurLatestProducts")
);
const BandhaniBanner = lazy(() =>
  import("@/components/sections/BandhaniBanner")
);
const StylesSheRules = lazy(() =>
  import("@/components/sections/StylesSheRules")
);
const HottestProducts = lazy(() =>
  import("@/components/sections/HottestProducts")
);
const StyledShots = lazy(() => import("@/components/sections/StyledShots"));
const FabricRoom = lazy(() => import("@/components/sections/FabricRoom"));
const ServiceBenefits = lazy(() =>
  import("@/components/sections/ServiceBenefits")
);
const InstagramFollow = lazy(() =>
  import("@/components/sections/InstagramFollow")
);
const Footer = lazy(() => import("@/components/Footer"));

// Optimized loading component
const SectionSkeleton = () => (
  <div className="animate-pulse bg-gray-50 py-16">
    <div className="max-w-6xl mx-auto px-4">
      <div className="h-64 bg-gray-200 rounded-lg"></div>
    </div>
  </div>
);

// Error boundary component
const ErrorBoundary = ({ children, fallback }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = () => setHasError(true);
    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  if (hasError) {
    return (
      fallback || (
        <div className="text-center py-8 text-gray-500">
          Something went wrong
        </div>
      )
    );
  }

  return children;
};

export default function Home() {
  const { setProducts, products, status } = useProducts();
  const { fetchWishlist } = useWishlist();

  // Initialize Redux store with all products data on app load
  useEffect(() => {
    if (!products || products.length === 0) {
      setProducts(MOCK_PRODUCTS);
    }
    // Initialize wishlist from localStorage
    fetchWishlist();
  }, [setProducts, products, fetchWishlist]);

  // Performance monitoring
  useEffect(() => {
    // Track page load performance
    if (typeof window !== "undefined" && "performance" in window) {
      const loadTime = performance.now();
      console.log(`Home page loaded in ${loadTime.toFixed(2)}ms`);
    }
  }, []);
  return (
    <div className="min-h-screen">
      {/* Critical sections - load immediately */}
      <ErrorBoundary>
        <MovingTextBanner />
      </ErrorBoundary>

      <ErrorBoundary>
        <Hero />
      </ErrorBoundary>

      <ErrorBoundary>
        <CategoryScroller />
      </ErrorBoundary>

      <ErrorBoundary>
        <PromoBanner />
      </ErrorBoundary>

      {/* Non-critical sections - lazy loaded with error boundaries */}
      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <HeroBanner />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <OurLatestProducts />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <BandhaniBanner />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <StylesSheRules />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <HottestProducts />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <StyledShots />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <FabricRoom />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <ServiceBenefits />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <InstagramFollow />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<SectionSkeleton />}>
          <Footer />
        </Suspense>
      </ErrorBoundary>

      {/* Scroll Arrow */}
      <ScrollArrow />
    </div>
  );
}
