"use client";

import { useState, useMemo } from "react";
import { useSelector } from "react-redux";

// Simple color combinations for categories
const categoryColors = [
  "from-yellow-200 to-yellow-300",
  "from-blue-200 to-blue-300",
  "from-purple-200 to-purple-300",
  "from-pink-200 to-pink-300",
  "from-green-200 to-green-300",
  "from-red-200 to-red-300",
  "from-indigo-200 to-indigo-300",
  "from-teal-200 to-teal-300",
];

// Category images mapping
const categoryImages = {
  sarees: "/saree.webp",
  suits: "/anarkali.webp",
  lehengas: "/lehenga.jpeg",
  kurtis: "/kurti.jpeg",
  dresses: "/dress.avif",
  blouses: "/blouse.jpg",
  shararas: "/sharara.jpeg",
  pallezzos: "/palazzo.jpeg",
  footwear: "/products/shoes.jpg",
  accessories: "/products/wallet.svg",
  apparel: "/products/tee.svg",
  anarkalis: "/anarkali.webp",
  "cotton-sarees": "/saree.webp",
  "georgette-sarees": "/saree2.webp",
  "silk-lehengas": "/lehenga.jpeg",
  "cotton-kurtis": "/kurti2.jpeg",
  "evening-dresses": "/dress2.webp",
  "cotton-blouses": "/blouse2.webp",
  "embroidered-shararas": "/sharara.jpeg",
  "cotton-pallezzos": "/palazzo.jpeg",
  "evening-gowns": "/dress.avif",
  "casual-shoes": "/products/shoes.jpg",
  wallets: "/products/wallet.svg",
  "t-shirts": "/products/tee.svg",
  "anarkali-sets": "/anarkali.webp",
  "cotton-anarkalis": "/anarkali.webp",
};

// Extract unique categories from products
const extractCategories = (products) => {
  const categoryMap = new Map();

  products?.forEach((product) => {
    if (product.category && !categoryMap.has(product.category)) {
      const categoryName =
        product.category.charAt(0).toUpperCase() + product.category.slice(1);
      const colorIndex = categoryMap.size % categoryColors.length;

      categoryMap.set(product.category, {
        id: product.category,
        name: categoryName,
        category: product.category,
        bgColor: categoryColors[colorIndex],
        image:
          categoryImages[product.category] ||
          categoryImages[product.subcategory] ||
          "/saree.webp",
      });
    }
  });

  return Array.from(categoryMap.values());
};

export default function CategoryScroller() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Get products from Redux store
  const products = useSelector((state) => state.products.list);

  // Extract categories from products
  const categories = useMemo(() => extractCategories(products), [products]);

  // Calculate pagination
  const totalPages = Math.ceil(categories.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCategories = categories.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Handle page change
  const handlePageChange = (page) => setCurrentPage(page);

  // Handle category click
  const handleCategoryClick = (category) => {
    console.log(`Clicked category: ${category.name}`);
    // Navigate to category page or filter products
  };

  // Show loading or empty state if no categories
  if (categories.length === 0) {
    return (
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-500">Loading categories...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 py-16 category-scroller-mobile">
      <div className="w-full px-4">
        {/* Categories Row with Pagination - Desktop Only */}
        <div className="md:flex items-center justify-center space-x-4">
          {/* Left Arrow */}
          {totalPages > 1 && (
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center justify-center w-10 h-10 bg-white border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-md flex-shrink-0 navigation-arrows"
            >
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          {/* Categories Row - Desktop: 5 at a time, Mobile: 2x2 grid */}
          <div className="hidden md:flex space-x-24 py-4">
            {currentCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col items-center group cursor-pointer flex-shrink-0"
                onClick={() => handleCategoryClick(category)}
              >
                {/* Circular Image Container */}
                <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 border-dashed border-gray-300">
                  {category.image ? (
                    <div
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                      style={{ backgroundImage: `url(${category.image})` }}
                    />
                  ) : (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${category.bgColor}`}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/10" />
                </div>

                {/* Category Name */}
                <div className="mt-4 text-center">
                  <h3 className="text-base font-medium text-gray-800 group-hover:text-amber-600 transition-colors whitespace-nowrap">
                    {category.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Grid Layout - 2x2 pairs */}
          <div className="md:hidden grid grid-cols-2 gap-6 py-4">
            {currentCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col items-center group cursor-pointer"
                onClick={() => handleCategoryClick(category)}
              >
                {/* Circular Image Container */}
                <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 border-dashed border-gray-300">
                  {category.image ? (
                    <div
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                      style={{ backgroundImage: `url(${category.image})` }}
                    />
                  ) : (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${category.bgColor}`}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/10" />
                </div>

                {/* Category Name */}
                <div className="mt-3 text-center">
                  <h3 className="text-sm font-medium text-gray-800 group-hover:text-amber-600 transition-colors whitespace-nowrap">
                    {category.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          {totalPages > 1 && (
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center w-10 h-10 bg-white border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-md flex-shrink-0 navigation-arrows"
            >
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Dots Indicator - Desktop Only */}
        {totalPages > 1 && (
          <div className="hidden md:flex justify-center mt-6 dots-indicator">
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    currentPage === i + 1
                      ? "bg-amber-600 w-6"
                      : "bg-gray-300 w-2"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
