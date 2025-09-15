"use client";

import { useEffect, useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "@/store/productsSlice";
import { MOCK_PRODUCTS } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";
import ProductFilters from "@/components/ProductFilters";
import Footer from "@/components/Footer";

function ProductsPageContent() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const products = useSelector((s) => s.products.list);
  const [filters, setFilters] = useState({});
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  const [sortBy, setSortBy] = useState("popularity"); // "popularity", "price-low", "price-high", "rating", "newest"

  // Get search query and category from URL
  const searchQuery = searchParams.get("search") || "";
  const categoryQuery = searchParams.get("category") || "";

  useEffect(() => {
    if (!products?.length) {
      dispatch(setProducts(MOCK_PRODUCTS));
    }
  }, [dispatch, products?.length]);

  // Force re-render when URL parameters change
  useEffect(() => {
    // URL parameters changed, component will re-render automatically
  }, [searchQuery, categoryQuery]);

  const handleFilterChange = (filterType, value) => {
    if (filterType === "clearAll") {
      setFilters({});
    } else if (value === null) {
      setFilters((prev) => {
        const newFilters = { ...prev };
        delete newFilters[filterType];
        return newFilters;
      });
    } else {
      setFilters((prev) => ({
        ...prev,
        [filterType]: value,
      }));
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    if (!products?.length) return [];

    // First apply search query
    let filtered = products;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = products.filter((product) => {
        return (
          product.title?.toLowerCase().includes(query) ||
          product.description?.toLowerCase().includes(query) ||
          product.category?.toLowerCase().includes(query) ||
          product.brand?.toLowerCase().includes(query) ||
          product.colors?.some((color) =>
            color.name?.toLowerCase().includes(query)
          ) ||
          product.sizes?.some((size) =>
            size.name?.toLowerCase().includes(query)
          ) ||
          product.specifications?.fabric?.toLowerCase().includes(query) ||
          product.specifications?.occasion?.toLowerCase().includes(query)
        );
      });
    }

    // Apply category filter from URL
    if (categoryQuery) {
      const category = categoryQuery.toLowerCase();
      filtered = filtered.filter((product) => {
        const productCategory = product.category?.toLowerCase() || "";
        const productSubcategory = product.subcategory?.toLowerCase() || "";
        const productOccasion =
          product.specifications?.occasion?.toLowerCase() || "";
        const productBrand = product.brand?.toLowerCase() || "";

        // Exact match for category first
        if (productCategory === category) {
          return true;
        }

        // Then check if category contains the query
        if (productCategory.includes(category)) {
          return true;
        }

        // Check subcategory
        if (productSubcategory.includes(category)) {
          return true;
        }

        // Check occasion
        if (productOccasion.includes(category)) {
          return true;
        }

        // Check brand
        if (productBrand.includes(category)) {
          return true;
        }

        return false;
      });
    }

    // Then apply filters
    filtered = filtered.filter((product) => {
      // Department filter
      if (filters.department && filters.department !== "women") return false;

      // Category filter
      if (filters.category && filters.category !== "ethnic") return false;

      // Product Type filter
      if (filters.productType && product.category !== filters.productType)
        return false;

      // Color filter
      if (filters.color) {
        const hasColor = product.colors?.some(
          (color) => color.name === filters.color
        );
        if (!hasColor) return false;
      }

      // Brand filter
      if (filters.brand) {
        const brandMap = {
          "heritage-weaves": "Heritage Weaves",
          "fashion-hub": "Fashion Hub",
          "royal-couture": "Royal Couture",
          "trendy-wear": "Trendy Wear",
          "elegant-wear": "Elegant Wear",
          "traditional-wear": "Traditional Wear",
        };
        if (product.brand !== brandMap[filters.brand]) return false;
      }

      // Size filter
      if (filters.size) {
        const hasSize = product.sizes?.some(
          (size) => size.name === filters.size
        );
        if (!hasSize) return false;
      }

      // Price range filter
      if (filters.priceRange) {
        const price = product.price;
        switch (filters.priceRange) {
          case "under-500":
            if (price >= 500) return false;
            break;
          case "500-1000":
            if (price < 500 || price > 1000) return false;
            break;
          case "1000-2000":
            if (price < 1000 || price > 2000) return false;
            break;
          case "2000-5000":
            if (price < 2000 || price > 5000) return false;
            break;
          case "above-5000":
            if (price <= 5000) return false;
            break;
        }
      }

      // Custom price range
      if (filters.priceMin && product.price < parseInt(filters.priceMin))
        return false;
      if (filters.priceMax && product.price > parseInt(filters.priceMax))
        return false;

      // Discount filter
      if (filters.discount) {
        const discount = product.discount || 0;
        const minDiscount = parseInt(filters.discount.replace("+", ""));
        if (discount < minDiscount) return false;
      }

      // Fabric filter
      if (filters.fabric) {
        const fabricMap = {
          cotton: "100% Cotton",
          silk: "Pure Silk",
          georgette: "Pure Georgette",
          chiffon: "Chiffon",
        };
        if (product.specifications?.fabric !== fabricMap[filters.fabric])
          return false;
      }

      // Occasion filter
      if (filters.occasion) {
        const occasionMap = {
          casual: "Casual",
          festive: "Festive",
          wedding: "Wedding",
          traditional: "Traditional",
          evening: "Evening",
        };
        if (product.specifications?.occasion !== occasionMap[filters.occasion])
          return false;
      }

      return true;
    });

    // Then apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        case "newest":
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        case "popularity":
        default:
          return (b.reviewCount || 0) - (a.reviewCount || 0);
      }
    });

    return sorted;
  }, [products, filters, sortBy, searchQuery, categoryQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {searchQuery
                ? `Search Results for "${searchQuery}"`
                : categoryQuery
                ? `${
                    categoryQuery.charAt(0).toUpperCase() +
                    categoryQuery.slice(1)
                  } Products`
                : "Products"}
            </h1>
            {(searchQuery || categoryQuery) && (
              <p className="text-sm text-gray-600 mt-1">
                Found {filteredAndSortedProducts.length} products
                {searchQuery
                  ? " matching your search"
                  : ` in ${categoryQuery} category`}
              </p>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              {filteredAndSortedProducts.length} products found
            </div>

            {/* Desktop Controls */}
            <div className="hidden md:flex items-center gap-4">
              {/* View Toggle Buttons */}
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${
                    viewMode === "list"
                      ? "bg-gray-100 text-gray-900"
                      : "bg-white text-gray-500 hover:text-gray-700"
                  }`}
                  title="List View"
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
                      d="M4 6h16M4 10h16M4 14h16M4 18h16"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${
                    viewMode === "grid"
                      ? "bg-gray-100 text-gray-900"
                      : "bg-white text-gray-500 hover:text-gray-700"
                  }`}
                  title="Grid View"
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
                      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                  </svg>
                </button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="popularity">Sort by: Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                  <option value="newest">Newest First</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {/* Filter Icon Button */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                title="Filters"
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
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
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
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"
                />
              </svg>
              Filters
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block">
            <ProductFilters
              onFilterChange={handleFilterChange}
              appliedFilters={filters}
            />
          </div>

          {/* Mobile Filters Overlay */}
          {showMobileFilters && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <div
                className="fixed inset-0 bg-black bg-opacity-50"
                onClick={() => setShowMobileFilters(false)}
              ></div>
              <div className="relative bg-white w-80 h-full overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Filters</h2>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <ProductFilters
                  onFilterChange={handleFilterChange}
                  appliedFilters={filters}
                />
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <ProductGrid
              products={filteredAndSortedProducts}
              viewMode={viewMode}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
}
