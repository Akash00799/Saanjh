"use client";

import {
  useEffect,
  useState,
  useMemo,
  Suspense,
  useCallback,
  useRef,
  memo,
} from "react";
import { useSearchParams } from "next/navigation";
import { useProducts, useCart, useWishlist } from "@/hooks/useRedux";
import { MOCK_PRODUCTS } from "@/data/products";
import { createCartItem, CART_CONSTANTS } from "@/lib/cartHelpers";
import ProductGrid from "@/components/ProductGrid";
import ProductFilters from "@/components/ProductFilters";
import Footer from "@/components/Footer";
import ScrollArrow from "@/components/ScrollArrow";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceBenefits from "@/components/sections/ServiceBenefits";
import InstagramFollow from "@/components/sections/InstagramFollow";
import { PageHeader, ProductsPageControls } from "@/components";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  DEFAULT_SIZE: "M",
  DEFAULT_QUANTITY: 1,
  WISHLIST_KEY: "wishlist",
  WISHLIST_EVENT: "wishlistUpdated",
  SORT_OPTIONS: {
    popularity: "Popularity",
    "price-low": "Price: Low to High",
    "price-high": "Price: High to Low",
    rating: "Rating",
    newest: "Newest",
  },
  VIEW_MODES: {
    grid: "grid",
    list: "list",
  },
  FILTER_TYPES: {
    department: "department",
    category: "category",
    productType: "productType",
    color: "color",
    brand: "brand",
    rating: "rating",
    priceRange: "priceRange",
    size: "size",
  },
  SORT_VALUES: {
    popularity: "popularity",
    priceLow: "price-low",
    priceHigh: "price-high",
    rating: "rating",
    newest: "newest",
  },
  DEFAULT_FILTERS: {},
  DEFAULT_VIEW_MODE: "grid",
  DEFAULT_SORT_BY: "popularity",
  INITIAL_WISHLIST: [],
  REDUX_INITIALIZED: false,
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Product filtering utilities
  filterBySearch: (products, query) => {
    if (!query) return products;
    const lowercaseQuery = query.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowercaseQuery) ||
        product.description?.toLowerCase().includes(lowercaseQuery) ||
        product.brand?.toLowerCase().includes(lowercaseQuery) ||
        product.category?.toLowerCase().includes(lowercaseQuery)
    );
  },

  filterByCategory: (products, category) => {
    if (!category) return products;
    return products.filter((product) => product.category === category);
  },

  filterByCollection: (products, collection) => {
    if (!collection) return products;

    const collectionFilters = {
      wedding: (product) =>
        product.category === "lehengas" ||
        product.category === "sarees" ||
        product.title.toLowerCase().includes("wedding") ||
        product.title.toLowerCase().includes("bridal"),
      festive: (product) =>
        product.category === "sarees" ||
        product.category === "suits" ||
        product.title.toLowerCase().includes("festive") ||
        product.title.toLowerCase().includes("traditional"),
      summer: (product) =>
        product.category === "apparel" ||
        product.subcategory === "summer" ||
        product.title.toLowerCase().includes("summer") ||
        product.title.toLowerCase().includes("cotton"),
      "new-arrivals": (product) =>
        product.isNew ||
        product.title.toLowerCase().includes("new") ||
        product.title.toLowerCase().includes("latest"),
      casual: (product) =>
        product.category === "apparel" ||
        product.subcategory === "casual" ||
        product.title.toLowerCase().includes("casual") ||
        product.title.toLowerCase().includes("everyday"),
      party: (product) =>
        product.category === "lehengas" ||
        product.subcategory === "party" ||
        product.title.toLowerCase().includes("party") ||
        product.title.toLowerCase().includes("glamorous"),
    };

    const filter = collectionFilters[collection];
    return filter ? products.filter(filter) : products;
  },

  filterBySale: (products, isSale) => {
    if (!isSale) return products;
    return products.filter(
      (product) =>
        (product.discount && product.discount > 0) ||
        (product.originalPrice && product.originalPrice > product.price)
    );
  },

  filterByFilters: (products, filters) => {
    if (!filters || Object.keys(filters).length === 0) return products;

    return products.filter((product) => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value || value.length === 0) return true;

        switch (key) {
          case "department":
            return product.department === value;
          case "category":
            return product.category === value;
          case "productType":
            return product.productType === value;
          case "color":
            return product.color === value;
          case "brand":
            return product.brand === value;
          case "rating":
            return product.rating >= value;
          case "priceRange":
            const [min, max] = value;
            return product.price >= min && product.price <= max;
          case "size":
            return product.sizes?.includes(value);
          default:
            return true;
        }
      });
    });
  },

  // Product sorting utilities
  sortProducts: (products, sortBy) => {
    const sortedProducts = [...products];

    switch (sortBy) {
      case "price-low":
        return sortedProducts.sort((a, b) => a.price - b.price);
      case "price-high":
        return sortedProducts.sort((a, b) => b.price - a.price);
      case "rating":
        return sortedProducts.sort((a, b) => b.rating - a.rating);
      case "newest":
        return sortedProducts.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
      case "popularity":
      default:
        return sortedProducts.sort((a, b) => b.popularity - a.popularity);
    }
  },

  // Wishlist utilities
  loadWishlist: () => {
    try {
      const stored = localStorage.getItem(CONSTANTS.WISHLIST_KEY);
      return stored ? JSON.parse(stored) : CONSTANTS.INITIAL_WISHLIST;
    } catch {
      return CONSTANTS.INITIAL_WISHLIST;
    }
  },

  saveWishlist: (wishlist) => {
    try {
      localStorage.setItem(CONSTANTS.WISHLIST_KEY, JSON.stringify(wishlist));
    } catch (error) {
      console.error("Failed to save wishlist:", error);
    }
  },

  // Cart utilities - now using unified createCartItem from cartHelpers

  // Header content utilities
  getHeaderContent: (
    products,
    searchQuery,
    categoryQuery,
    collectionQuery,
    saleQuery
  ) => {
    const count = products.length;
    let title = "Products";
    let subtitle = null;

    if (searchQuery) {
      title = `Search Results for "${searchQuery}"`;
      subtitle = `${count} products found`;
    } else if (collectionQuery) {
      const collectionNames = {
        wedding: "Wedding Collection",
        festive: "Festive Collection",
        summer: "Summer Collection",
        "new-arrivals": "New Arrivals",
        casual: "Casual Wear",
        party: "Party Wear",
      };
      title = collectionNames[collectionQuery] || "Collection";
      subtitle = `${count} products in this collection`;
    } else if (saleQuery) {
      title = "Sale";
      subtitle = `${count} products on sale`;
    } else if (categoryQuery) {
      title = categoryQuery;
      subtitle = `${count} products in this category`;
    }

    return {
      title,
      subtitle,
      count: `${count} product${count !== 1 ? "s" : ""} found`,
    };
  },
};

// Pre-computed styles for maximum performance
const PAGE_STYLES = {
  container: "min-h-screen bg-gray-50",
  main: "max-w-7xl mx-auto px-4 py-8",
  content: "flex flex-col lg:flex-row gap-8",
  filters: "hidden lg:block lg:w-64 flex-shrink-0",
  products: "flex-1",
  loading: "min-h-screen flex items-center justify-center",
  loadingSpinner:
    "w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4",
  loadingText: "text-gray-600",
};

// Pre-computed inline styles for maximum performance
const INLINE_STYLES = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
  },
  main: {
    maxWidth: "80rem",
    margin: "0 auto",
    padding: "2rem 1rem",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
  },
  filters: {
    display: "none",
    width: "16rem",
    flexShrink: 0,
  },
  products: {
    flex: 1,
  },
  loading: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

// Highly optimized ProductsPageContent component
const ProductsPageContent = memo(() => {
  const searchParams = useSearchParams();
  const { products, setProducts, status: productsStatus } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [filters, setFilters] = useState(CONSTANTS.DEFAULT_FILTERS);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState(CONSTANTS.DEFAULT_VIEW_MODE);
  const [sortBy, setSortBy] = useState(CONSTANTS.DEFAULT_SORT_BY);
  const initializedRef = useRef(CONSTANTS.REDUX_INITIALIZED);

  // Get search query, category, and collection from URL
  const searchQuery = searchParams.get("search") || "";
  const categoryQuery = searchParams.get("category") || "";
  const collectionQuery = searchParams.get("collection") || "";
  const saleQuery = searchParams.get("sale") || "";

  // Initialize Redux store with products data - runs only once
  useEffect(() => {
    if (!initializedRef.current && (!products || products.length === 0)) {
      setProducts(MOCK_PRODUCTS);
      initializedRef.current = true;
    }
  }, [setProducts, products]);

  // Optimized wishlist functions with useCallback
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

  const isInWishlistValue = useCallback(
    (productId) => isInWishlist(productId),
    [isInWishlist]
  );

  // Highly optimized add to cart function with useCallback
  const handleAddToCart = useCallback(
    (product) => {
      console.log("Products page - Adding product to cart:", product.id);

      // Create cart item with smart defaults
      const cartItem = createCartItem(
        product,
        null, // selectedSize - will use first available if product has sizes
        null, // selectedColor - will use first available if product has colors
        CART_CONSTANTS.DEFAULT_QUANTITY
      );
      console.log("Products page - Created cart item:", cartItem);
      addToCart(cartItem);
    },
    [addToCart]
  );

  // Pre-computed filter utilities for maximum performance
  const filterUtils = useMemo(
    () => ({
      clearAll: () => setFilters({}),
      removeFilter: (filterType) => {
        setFilters((prev) => {
          const newFilters = { ...prev };
          delete newFilters[filterType];
          return newFilters;
        });
      },
      setFilter: (filterType, value) => {
        setFilters((prev) => ({
          ...prev,
          [filterType]: value,
        }));
      },
    }),
    []
  );

  // Highly optimized filter change handler
  const handleFilterChange = useCallback(
    (filterType, value) => {
      if (filterType === "clearAll") {
        filterUtils.clearAll();
      } else if (value === null) {
        filterUtils.removeFilter(filterType);
      } else {
        filterUtils.setFilter(filterType, value);
      }
    },
    [filterUtils]
  );

  // Highly optimized product filtering and sorting
  const filteredAndSortedProducts = useMemo(() => {
    if (!products?.length) return [];

    // Apply search query filter
    let filtered = UTILS.filterBySearch(products, searchQuery);

    // Apply category filter
    filtered = UTILS.filterByCategory(filtered, categoryQuery);

    // Apply collection filter
    filtered = UTILS.filterByCollection(filtered, collectionQuery);

    // Apply sale filter
    filtered = UTILS.filterBySale(filtered, saleQuery);

    // Apply other filters
    filtered = UTILS.filterByFilters(filtered, filters);

    // Apply sorting
    return UTILS.sortProducts(filtered, sortBy);
  }, [
    products,
    searchQuery,
    categoryQuery,
    collectionQuery,
    saleQuery,
    filters,
    sortBy,
  ]);

  // Pre-computed header content for maximum performance
  const headerContent = useMemo(
    () =>
      UTILS.getHeaderContent(
        filteredAndSortedProducts,
        searchQuery,
        categoryQuery,
        collectionQuery,
        saleQuery
      ),
    [
      filteredAndSortedProducts,
      searchQuery,
      categoryQuery,
      collectionQuery,
      saleQuery,
    ]
  );

  // Pre-computed sort options for maximum performance
  const sortOptions = useMemo(
    () => [
      { value: "popularity", label: "Sort by: Popularity" },
      { value: "price-low", label: "Price: Low to High" },
      { value: "price-high", label: "Price: High to Low" },
      { value: "rating", label: "Rating" },
      { value: "newest", label: "Newest" },
    ],
    []
  );

  return (
    <div className={PAGE_STYLES.container} style={INLINE_STYLES.container}>
      <div className={PAGE_STYLES.main} style={INLINE_STYLES.main}>
        {/* Breadcrumb Navigation */}
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Products" }]}
        />

        <PageHeader
          title={headerContent.title}
          subtitle={headerContent.subtitle}
          count={headerContent.count}
        >
          <ProductsPageControls
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onToggleMobileFilters={() =>
              setShowMobileFilters(!showMobileFilters)
            }
            showMobileFilters={showMobileFilters}
            onApplyFilters={() => setShowMobileFilters(false)}
            onClearFilters={() => {
              setFilters(CONSTANTS.DEFAULT_FILTERS);
              setShowMobileFilters(false);
            }}
          >
            <ProductFilters
              onFilterChange={handleFilterChange}
              appliedFilters={filters}
            />
          </ProductsPageControls>
        </PageHeader>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:w-64 flex-shrink-0">
            <ProductFilters
              onFilterChange={handleFilterChange}
              appliedFilters={filters}
            />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <ProductGrid
              products={filteredAndSortedProducts}
              viewMode={viewMode}
              onAddToCart={handleAddToCart}
              onToggleWishlist={toggleWishlist}
              isInWishlist={isInWishlistValue}
              showShare={true}
              showDiscount={true}
            />
          </div>
        </div>
      </div>

      {/* Service Benefits Section */}
      <ServiceBenefits />

      {/* Instagram Follow Section */}
      <InstagramFollow />

      {/* Footer */}
      <Footer />

      {/* Scroll Arrow */}
      <ScrollArrow />
    </div>
  );
});

// Add display name for debugging
ProductsPageContent.displayName = "ProductsPageContent";

// Highly optimized ProductsPage component with memo
const ProductsPage = memo(() => {
  return (
    <Suspense
      fallback={
        <div className={PAGE_STYLES.loading} style={INLINE_STYLES.loading}>
          <div className="text-center">
            <div className={PAGE_STYLES.loadingSpinner}></div>
            <p className={PAGE_STYLES.loadingText}>Loading products...</p>
          </div>
        </div>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
});

// Add display name for debugging
ProductsPage.displayName = "ProductsPage";

export default ProductsPage;
