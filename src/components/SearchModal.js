"use client";

import { useState, useEffect, useCallback, memo } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Image from "next/image";

// Search Modal Component
const SearchModal = memo(({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const products = useSelector((state) => state.products.list);

  // Search function
  const performSearch = useCallback(
    (query) => {
      if (!query.trim()) {
        setSearchResults([]);
        return;
      }

      setIsLoading(true);
      const searchTerm = query.toLowerCase();

      const results = products.filter((product) => {
        return (
          product.title?.toLowerCase().includes(searchTerm) ||
          product.description?.toLowerCase().includes(searchTerm) ||
          product.category?.toLowerCase().includes(searchTerm) ||
          product.brand?.toLowerCase().includes(searchTerm) ||
          product.colors?.some((color) =>
            color.name?.toLowerCase().includes(searchTerm)
          ) ||
          product.sizes?.some((size) =>
            size.name?.toLowerCase().includes(searchTerm)
          ) ||
          product.specifications?.fabric?.toLowerCase().includes(searchTerm) ||
          product.specifications?.occasion?.toLowerCase().includes(searchTerm)
        );
      });

      setSearchResults(results.slice(0, 8)); // Limit to 8 results
      setIsLoading(false);
    },
    [products]
  );

  // Handle search input
  const handleSearchChange = useCallback(
    (e) => {
      const value = e.target.value;
      setSearchQuery(value);
      performSearch(value);
    },
    [performSearch]
  );

  // Handle search submit
  const handleSearchSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        router.push(
          `/products?search=${encodeURIComponent(searchQuery.trim())}`
        );
        onClose();
      }
    },
    [searchQuery, router, onClose]
  );

  // Handle result click
  const handleResultClick = useCallback(
    (productId) => {
      router.push(`/products/${productId}`);
      onClose();
    },
    [router, onClose]
  );

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      const input = document.getElementById("search-input");
      if (input) {
        input.focus();
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4">
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="p-4 border-b">
          <div className="relative">
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search products, brands, categories..."
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-lg"
              autoComplete="off"
              spellCheck="false"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M20 20l-3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        </form>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-gray-500">
              <div className="animate-spin w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full mx-auto"></div>
              <p className="mt-2">Searching...</p>
            </div>
          ) : searchQuery && searchResults.length > 0 ? (
            <div className="p-2">
              <p className="px-2 py-1 text-sm text-gray-600 font-medium">
                {searchResults.length} results found
              </p>
              {searchResults.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleResultClick(product.id)}
                  className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 truncate">
                        {product.title}
                      </h3>
                      <p className="text-sm text-gray-600 truncate">
                        {product.brand} • {product.category}
                      </p>
                      <p className="text-sm font-medium text-amber-600">
                        ₹{product.price}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
              <div className="p-2 border-t">
                <button
                  onClick={handleSearchSubmit}
                  className="w-full text-center py-2 text-amber-600 hover:text-amber-700 font-medium"
                >
                  View all results for &quot;{searchQuery}&quot;
                </button>
              </div>
            </div>
          ) : searchQuery && searchResults.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <p>No products found for &quot;{searchQuery}&quot;</p>
              <p className="text-sm mt-1">Try different keywords</p>
            </div>
          ) : (
            <div className="p-4 text-center text-gray-500">
              <p>Start typing to search products</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
SearchModal.displayName = "SearchModal";

export default SearchModal;
