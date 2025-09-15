"use client";

import {
  useEffect,
  useState,
  useMemo,
  useCallback,
  memo,
  lazy,
  Suspense,
  use,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "@/store/cartSlice";
import { useProduct } from "@/hooks/useProducts";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";

// Constants
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=800&fit=crop&crop=center";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=center";
const MAX_SIMILAR_PRODUCTS = 4;
const THUMBNAILS_PER_PAGE = 5;

// Memoized components for better performance
const MemoizedImage = memo(({ src, alt, className, ...props }) => (
  <Image src={src} alt={alt} className={className} {...props} />
));
MemoizedImage.displayName = "MemoizedImage";

const MemoizedButton = memo(({ children, className, onClick, ...props }) => (
  <button className={className} onClick={onClick} {...props}>
    {children}
  </button>
));
MemoizedButton.displayName = "MemoizedButton";

// Accordion Section Component
const AccordionSection = memo(
  ({ title, content, items, isExpanded, onToggle }) => (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 px-1 text-left hover:bg-gray-50 transition-colors duration-200 product-accordion-button"
      >
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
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
      </button>

      {isExpanded && (
        <div className="pb-4 px-1 product-accordion-content">
          {content && (
            <p className="text-gray-600 leading-relaxed mb-4">{content}</p>
          )}
          {items && (
            <ul className="space-y-3">
              {items.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <svg
                    className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
);
AccordionSection.displayName = "AccordionSection";

// Error Boundary Component
const ErrorBoundary = memo(({ children, fallback }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = (event) => {
      setHasError(true);
      console.error("Product page error:", event.error);
    };

    const handleUnhandledRejection = (event) => {
      setHasError(true);
      console.error("Product page unhandled rejection:", event.reason);
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener(
        "unhandledrejection",
        handleUnhandledRejection
      );
    };
  }, []);

  if (hasError) {
    return (
      fallback || (
        <div className="text-center py-8 text-red-500">
          Something went wrong
        </div>
      )
    );
  }

  return children;
});
ErrorBoundary.displayName = "ErrorBoundary";

function ProductDetailPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams || {};
  const dispatch = useDispatch();
  const { product, isLoading, notFound } = useProduct(id);

  // Client-side state management with hydration safety
  const [isClient, setIsClient] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [currentPage, setCurrentPage] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    productDescription: true,
    benefits: false,
    productDetails: false,
    moreDetails: false,
  });
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: "",
    content: "",
  });

  // Ensure client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setCurrentPage(0);
      setQuantity(1);
    }
  }, [product]);

  // Optimized data processing with memoization
  const productImages = useMemo(
    () => product?.images || [DEFAULT_IMAGE],
    [product?.images]
  );

  const totalPages = useMemo(
    () => Math.ceil(productImages.length / THUMBNAILS_PER_PAGE),
    [productImages.length]
  );

  // Optimized color and size data
  const productColors = useMemo(
    () => [
      { id: 1, name: "Pink", class: "bg-pink-200" },
      { id: 2, name: "Blue", class: "bg-blue-200" },
      { id: 3, name: "Green", class: "bg-green-200" },
      { id: 4, name: "Yellow", class: "bg-yellow-200" },
    ],
    []
  );

  const productSizes = useMemo(
    () =>
      product?.sizes || [
        { id: 1, name: "S", available: true },
        { id: 2, name: "M", available: true },
        { id: 3, name: "L", available: true },
        { id: 4, name: "XL", available: false },
      ],
    [product?.sizes]
  );

  // Optimized event handlers
  const handleAddToCart = useCallback(() => {
    dispatch(
      addItem({
        ...product,
        quantity,
        selectedColor: productColors[selectedColor]?.name,
        selectedSize: selectedSize,
      })
    );
  }, [dispatch, product, quantity, selectedColor, selectedSize, productColors]);

  const handleQuantityChange = useCallback((newQuantity) => {
    setQuantity(Math.max(1, Math.min(99, newQuantity)));
  }, []);

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  const toggleSection = useCallback((section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  // Set default size when product loads
  useEffect(() => {
    if (productSizes?.length && !selectedSize) {
      const firstAvailableSize = productSizes.find((size) => size.available);
      if (firstAvailableSize) {
        setSelectedSize(firstAvailableSize.name);
      }
    }
  }, [productSizes, selectedSize]);

  // Debug logging
  useEffect(() => {
    console.log("Product Detail Page Debug:", {
      isClient,
      isLoading,
      notFound,
      productId: id,
      hasProduct: !!product,
    });
  }, [isClient, isLoading, notFound, id, product]);

  // Show loading state if not client-side or still loading
  if (!isClient || isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Skeleton */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="flex justify-center space-x-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-20 h-20 bg-gray-200 rounded-lg animate-pulse"
                ></div>
              ))}
            </div>
          </div>
          {/* Content Skeleton */}
          <div className="space-y-6">
            <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
            <div className="h-12 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Product Not Found
        </h1>
        <p className="text-gray-600 mb-8">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  // Safety check for product data
  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <div className="w-full px-4 py-8 flex-1 product-detail-container">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 product-detail-grid">
              {/* Left Side - Product Images */}
              <div className="space-y-4 product-images-section">
                {/* Main Image */}
                <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden product-main-image">
                  <MemoizedImage
                    src={productImages[selectedImage]}
                    alt={product?.title || "Product Image"}
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Heart Icon */}
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <svg
                      className="w-5 h-5 text-gray-600"
                      fill="none"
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

                {/* Thumbnail Images with Pagination */}
                <div className="space-y-3 product-thumbnails">
                  <div className="flex justify-center space-x-3">
                    {productImages
                      .slice(
                        currentPage * THUMBNAILS_PER_PAGE,
                        (currentPage + 1) * THUMBNAILS_PER_PAGE
                      )
                      .map((image, index) => {
                        const actualIndex =
                          currentPage * THUMBNAILS_PER_PAGE + index;
                        return (
                          <button
                            key={actualIndex}
                            onClick={() => setSelectedImage(actualIndex)}
                            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 bg-gray-50 flex items-center justify-center product-thumbnail ${
                              selectedImage === actualIndex
                                ? "border-blue-500 ring-2 ring-blue-200"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <MemoizedImage
                              src={image}
                              alt={`${product?.title} - View ${
                                actualIndex + 1
                              }`}
                              width={60}
                              height={60}
                              className="object-contain max-w-full max-h-full"
                            />
                          </button>
                        );
                      })}
                  </div>
                  {totalPages > 1 && (
                    <div className="flex justify-center space-x-2">
                      <MemoizedButton
                        onClick={() =>
                          setCurrentPage(Math.max(0, currentPage - 1))
                        }
                        disabled={currentPage === 0}
                        className="px-3 py-1 text-sm bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        ‹
                      </MemoizedButton>
                      {Array.from({ length: totalPages }, (_, i) => (
                        <MemoizedButton
                          key={i}
                          onClick={() => setCurrentPage(i)}
                          className={`px-3 py-1 text-sm rounded-md ${
                            currentPage === i
                              ? "bg-blue-500 text-white"
                              : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                          }`}
                        >
                          {i + 1}
                        </MemoizedButton>
                      ))}
                      <MemoizedButton
                        onClick={() =>
                          setCurrentPage(
                            Math.min(totalPages - 1, currentPage + 1)
                          )
                        }
                        disabled={currentPage === totalPages - 1}
                        className="px-3 py-1 text-sm bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        ›
                      </MemoizedButton>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side - Product Details */}
              <div className="space-y-6 product-info-section">
                {/* Breadcrumb Navigation */}
                <nav
                  className="w-fit bg-gray-100 px-4 py-3 rounded-lg"
                  aria-label="Breadcrumb navigation"
                >
                  <ol className="flex items-center space-x-2 text-sm">
                    <li>
                      <Link
                        href="/"
                        className="text-slate-600 hover:text-slate-800 transition-colors duration-200"
                      >
                        Home
                      </Link>
                    </li>
                    <li className="text-slate-500">/</li>
                    <li>
                      <Link
                        href="/products"
                        className="text-slate-600 hover:text-slate-800 transition-colors duration-200"
                      >
                        Products
                      </Link>
                    </li>
                    <li className="text-slate-500">/</li>
                    <li className="text-slate-700 font-medium">
                      {product?.title}
                    </li>
                  </ol>
                </nav>

                {/* Product Title and Price */}
                <div className="flex items-start justify-between mb-2">
                  <h1 className="text-3xl font-bold text-gray-900 flex-1 product-title">
                    {product?.shortTitle || product?.title}
                  </h1>
                  <div className="flex items-center space-x-3 ml-4">
                    <MemoizedButton
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                      aria-label="Share product"
                    >
                      <svg
                        className="w-5 h-5 text-gray-600"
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
                      <span className="text-sm font-medium text-gray-700">
                        Share
                      </span>
                    </MemoizedButton>
                    <MemoizedButton
                      className="flex items-center space-x-2 px-4 py-2 bg-red-50 hover:bg-red-100 rounded-lg transition-colors duration-200"
                      aria-label="Add to wishlist"
                    >
                      <svg
                        className="w-5 h-5 text-red-500"
                        fill="none"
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
                      <span className="text-sm font-medium text-red-600">
                        Wishlist
                      </span>
                    </MemoizedButton>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed product-description">
                  {product?.description}
                </p>

                {/* Separator Line */}
                <div className="w-full h-px bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 mb-6"></div>

                {/* Price and Rating Section */}
                <div className="flex items-start justify-between mb-4 product-price">
                  {/* Price Section */}
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-gray-900 mb-2">
                      ₹{product?.price?.toFixed(2)}
                    </span>
                    <div className="flex items-center space-x-3">
                      {product?.originalPrice && (
                        <span className="text-xl text-gray-500 line-through">
                          ₹{product?.originalPrice?.toFixed(2)}
                        </span>
                      )}
                      {product?.discount && (
                        <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
                          {product?.discount}% OFF
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Rating Section */}
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2 bg-amber-50 px-3 py-2 rounded-full border border-amber-200">
                      <svg
                        className="w-4 h-4 text-amber-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-amber-700">
                        {product?.rating}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-full border border-blue-200">
                      <svg
                        className="w-4 h-4 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-blue-700">
                        {product?.reviewCount} Reviews
                      </span>
                    </div>
                  </div>
                </div>

                {/* Separator Line */}
                <div className="w-full h-px bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 mb-6"></div>

                {/* Color Selection */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Choose a Color
                  </h3>
                  <div className="flex space-x-4">
                    {productColors.map((color, index) => (
                      <MemoizedButton
                        key={color.id}
                        onClick={() => setSelectedColor(index)}
                        className={`relative w-12 h-12 rounded-full ${
                          color.class
                        } border-2 ${
                          selectedColor === index
                            ? "border-gray-600 ring-2 ring-gray-200"
                            : "border-gray-200 hover:border-gray-400"
                        } transition-all duration-200`}
                        title={color.name}
                      >
                        {selectedColor === index && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-6 h-6 rounded-full border-2 border-white bg-black/30 flex items-center justify-center">
                              <svg
                                className="w-4 h-4 text-white drop-shadow-lg"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                          </div>
                        )}
                      </MemoizedButton>
                    ))}
                  </div>
                </div>

                {/* Separator Line */}
                <div className="w-full h-px bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 mb-6"></div>

                {/* Size Selection */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Choose a Size
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {productSizes.map((size) => (
                      <MemoizedButton
                        key={size.id}
                        onClick={() => setSelectedSize(size.name)}
                        disabled={!size.available}
                        className={`relative flex items-center space-x-2 px-4 py-3 rounded-full border-2 transition-all duration-200 ${
                          selectedSize === size.name
                            ? "border-orange-500 bg-orange-50 text-orange-600 shadow-md"
                            : size.available
                            ? "border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-gray-100"
                            : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedSize === size.name
                              ? "border-orange-500 bg-orange-500"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {selectedSize === size.name && (
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          )}
                        </div>
                        <span className="font-medium">{size.name}</span>
                      </MemoizedButton>
                    ))}
                  </div>
                </div>

                {/* Separator Line */}
                <div className="w-full h-px bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 mb-6"></div>

                {/* Quantity and Add to Cart */}
                <div className="flex items-center space-x-4 product-actions">
                  {/* Quantity Selector */}
                  <div
                    className="flex items-center rounded-full px-2 py-2 product-quantity-selector"
                    style={{ backgroundColor: "#F3F3F3" }}
                  >
                    <MemoizedButton
                      onClick={() => handleQuantityChange(quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-800 hover:bg-gray-200 rounded-full transition-colors duration-200 product-quantity-btn"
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
                          d="M20 12H4"
                        />
                      </svg>
                    </MemoizedButton>
                    <span className="px-4 py-2 text-slate-700 font-semibold text-lg min-w-[2rem] text-center product-quantity-number">
                      {quantity}
                    </span>
                    <MemoizedButton
                      onClick={() => handleQuantityChange(quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-800 hover:bg-gray-200 rounded-full transition-colors duration-200 product-quantity-btn"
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
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                    </MemoizedButton>
                  </div>
                  {/* Add to Cart Button */}
                  <MemoizedButton
                    onClick={handleAddToCart}
                    disabled={!product?.inStock || product?.stockQuantity <= 0}
                    className={`px-24 py-3 rounded-full transition-all duration-200 flex items-center justify-center space-x-2 product-action-button ${
                      product?.inStock && product?.stockQuantity > 0
                        ? "text-white shadow-lg hover:shadow-xl hover:opacity-90"
                        : "bg-gray-400 text-gray-200 cursor-not-allowed"
                    }`}
                    style={
                      product?.inStock && product?.stockQuantity > 0
                        ? { backgroundColor: "#04465E" }
                        : {}
                    }
                  >
                    <svg
                      className="w-5 h-5"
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
                    <span className="font-medium">
                      {product?.inStock && product?.stockQuantity > 0
                        ? "Add To Cart"
                        : "Out of Stock"}
                    </span>
                  </MemoizedButton>
                </div>

                {/* Delivery Info */}
                <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                  {/* Free Delivery Section */}
                  <div className="flex items-start space-x-3 pb-4">
                    <svg
                      className="w-6 h-6 text-red-500 mt-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                      />
                    </svg>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-base mb-1">
                        Free Delivery
                      </h4>
                      <p className="text-gray-500 text-sm underline cursor-pointer">
                        Enter your Postal code for Delivery Availability
                      </p>
                    </div>
                  </div>
                  {/* Separator Line */}
                  <div className="w-full h-px bg-gray-300 my-4"></div>
                  {/* Return Delivery Section */}
                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-6 h-6 text-red-500 mt-1"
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
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-base mb-1">
                        Return Delivery
                      </h4>
                      <p className="text-gray-500 text-sm">
                        Free 30 days Delivery Return.{" "}
                        <span className="underline cursor-pointer">
                          Details
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Tabs */}
            <div className="mt-16 product-tabs">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 product-tabs-nav">
                  <MemoizedButton
                    onClick={() => handleTabChange("description")}
                    className={`py-4 px-1 border-b-2 font-medium text-sm product-tab-button ${
                      activeTab === "description"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    Description
                  </MemoizedButton>
                  <MemoizedButton
                    onClick={() => handleTabChange("reviews")}
                    className={`py-4 px-1 border-b-2 font-medium text-sm product-tab-button ${
                      activeTab === "reviews"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    Reviews
                  </MemoizedButton>
                </nav>
              </div>

              <div className="py-8">
                {activeTab === "description" && (
                  <div className="prose max-w-none w-full">
                    {/* Expandable Product Details Sections */}
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden product-accordion">
                      <AccordionSection
                        title="Product Description"
                        content={
                          product?.longDescription || product?.description
                        }
                        isExpanded={expandedSections.productDescription}
                        onToggle={() => toggleSection("productDescription")}
                      />

                      <AccordionSection
                        title="Benefits"
                        items={product?.benefits}
                        isExpanded={expandedSections.benefits}
                        onToggle={() => toggleSection("benefits")}
                      />

                      <AccordionSection
                        title="Product Details"
                        items={product?.productDetails}
                        isExpanded={expandedSections.productDetails}
                        onToggle={() => toggleSection("productDetails")}
                      />

                      <AccordionSection
                        title="More Details"
                        items={product?.moreDetails}
                        isExpanded={expandedSections.moreDetails}
                        onToggle={() => toggleSection("moreDetails")}
                      />
                    </div>

                    {/* Service Benefits Section */}
                    <div
                      className="mt-16 py-12 -mx-4 px-4 rounded-lg"
                      style={{ backgroundColor: "#F3EFECC2" }}
                    >
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 product-benefits-grid">
                        {/* High Quality */}
                        <div className="text-center product-benefit-card">
                          <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-sm product-benefit-icon">
                            <svg
                              className="w-8 h-8 text-gray-700"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2 product-benefit-title">
                            High Quality
                          </h4>
                          <p className="text-sm text-gray-600 product-benefit-description">
                            Premium materials and craftsmanship
                          </p>
                        </div>

                        {/* Warranty Protection */}
                        <div className="text-center">
                          <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <svg
                              className="w-8 h-8 text-gray-700"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                              />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">
                            Warranty Protection
                          </h4>
                          <p className="text-sm text-gray-600">
                            1 year warranty on all products
                          </p>
                        </div>

                        {/* Free Shipping */}
                        <div className="text-center">
                          <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <svg
                              className="w-8 h-8 text-gray-700"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                              />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">
                            Free Shipping
                          </h4>
                          <p className="text-sm text-gray-600">
                            Free delivery on orders over ₹500
                          </p>
                        </div>

                        {/* 24/7 Support */}
                        <div className="text-center">
                          <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <svg
                              className="w-8 h-8 text-gray-700"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z"
                              />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">
                            24/7 Support
                          </h4>
                          <p className="text-sm text-gray-600">
                            Round the clock customer support
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Instagram Follow Section */}
                    <div
                      className="mt-16 py-12 -mx-4 px-4"
                      style={{ backgroundColor: "#F3EFECC2" }}
                    >
                      <div className="max-w-7xl mx-auto">
                        {/* Header */}
                        <div className="mb-8">
                          <div className="flex items-center mb-4">
                            <div className="w-1 h-8 bg-red-500 mr-4"></div>
                            <h2 className="text-3xl font-bold text-gray-800">
                              Follow us on Instagram @s
                            </h2>
                          </div>
                          <p className="text-lg text-gray-600">
                            Explore Our Most Popular Categories
                          </p>
                        </div>

                        {/* Product Carousel */}
                        <div className="relative">
                          {/* Navigation Arrows */}
                          <button className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg items-center justify-center hover:bg-gray-50 transition-colors hidden md:flex">
                            <svg
                              className="w-5 h-5 text-gray-600"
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

                          <button className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg items-center justify-center hover:bg-gray-50 transition-colors hidden md:flex">
                            <svg
                              className="w-5 h-5 text-gray-600"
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

                          {/* Product Images Grid */}
                          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 px-12">
                            {/* Image 1 - Light textured fabric */}
                            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center"
                                alt="Light textured fabric"
                                width={300}
                                height={300}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Image 2 - Colorful fabric bundles */}
                            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center"
                                alt="Colorful fabric bundles"
                                width={300}
                                height={300}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Image 3 - Green fabric with pattern */}
                            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=center"
                                alt="Green fabric with pattern"
                                width={300}
                                height={300}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Image 4 - Dark olive fabric */}
                            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=300&fit=crop&crop=center"
                                alt="Dark olive fabric"
                                width={300}
                                height={300}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Image 5 - Golden brown fabric */}
                            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center"
                                alt="Golden brown fabric"
                                width={300}
                                height={300}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Image 6 - Yellow garment with embroidery */}
                            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=center"
                                alt="Yellow garment with embroidery"
                                width={300}
                                height={300}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Image 7 - Pastel fabric collection */}
                            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center"
                                alt="Pastel fabric collection"
                                width={300}
                                height={300}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-8">
                    {/* Customers Feedback Section */}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-6">
                        Customers Feedback
                      </h3>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Overall Rating Card */}
                        <div className="bg-gray-100 rounded-lg p-8 text-center">
                          <div className="text-6xl font-bold text-[#04465E] mb-4">
                            4.8
                          </div>
                          <div className="flex justify-center mb-4">
                            {/* 5 Stars - 4 filled, 1 partially filled */}
                            <div className="flex">
                              {[...Array(4)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-6 h-6 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                              {/* Partially filled star */}
                              <div className="relative">
                                <svg
                                  className="w-6 h-6 text-gray-300"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <div
                                  className="absolute inset-0 overflow-hidden"
                                  style={{ width: "80%" }}
                                >
                                  <svg
                                    className="w-6 h-6 text-yellow-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <p className="text-lg text-gray-700 font-medium">
                            Product Rating
                          </p>
                        </div>

                        {/* Rating Breakdown */}
                        <div className="space-y-4 bg-gray-100 p-6 rounded-lg">
                          {/* 5 Stars */}
                          <div className="flex items-center justify-center space-x-4">
                            <div className="flex-1 bg-gray-200 rounded-full h-3 relative max-w-32">
                              <div
                                className="bg-[#04465E] h-3 rounded-full"
                                style={{ width: "70%" }}
                              ></div>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-5 h-5 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-blue-600 font-semibold text-sm w-12 text-right">
                              70%
                            </span>
                          </div>

                          {/* 4 Stars */}
                          <div className="flex items-center justify-center space-x-4">
                            <div className="flex-1 bg-gray-200 rounded-full h-3 relative max-w-32">
                              <div
                                className="bg-[#04465E] h-3 rounded-full"
                                style={{ width: "15%" }}
                              ></div>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-5 h-5 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-blue-600 font-semibold text-sm w-12 text-right">
                              15%
                            </span>
                          </div>

                          {/* 3 Stars */}
                          <div className="flex items-center justify-center space-x-4">
                            <div className="flex-1 bg-gray-200 rounded-full h-3 relative max-w-32">
                              <div
                                className="bg-[#04465E] h-3 rounded-full"
                                style={{ width: "10%" }}
                              ></div>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-5 h-5 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-blue-600 font-semibold text-sm w-12 text-right">
                              10%
                            </span>
                          </div>

                          {/* 2 Stars */}
                          <div className="flex items-center justify-center space-x-4">
                            <div className="flex-1 bg-gray-200 rounded-full h-3 relative max-w-32">
                              <div
                                className="bg-[#04465E] h-3 rounded-full"
                                style={{ width: "3%" }}
                              ></div>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-5 h-5 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-blue-600 font-semibold text-sm w-12 text-right">
                              3%
                            </span>
                          </div>

                          {/* 1 Star */}
                          <div className="flex items-center justify-center space-x-4">
                            <div className="flex-1 bg-gray-200 rounded-full h-3 relative max-w-32">
                              <div
                                className="bg-[#04465E] h-3 rounded-full"
                                style={{ width: "2%" }}
                              ></div>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-5 h-5 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-blue-600 font-semibold text-sm w-12 text-right">
                              2%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Reviews Section */}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-6">
                        Reviews
                      </h3>
                      <div className="space-y-6">
                        {/* Review 1 */}
                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                          <div className="flex items-start space-x-4">
                            {/* Avatar */}
                            <div className="w-12 h-12 bg-[#04465E] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              M.G
                            </div>

                            <div className="flex-1">
                              {/* User Info */}
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className="font-semibold text-gray-800">
                                  Manisha Gupta
                                </h4>
                                <span className="text-sm text-gray-500">
                                  3 Days ago
                                </span>
                              </div>

                              {/* Star Rating */}
                              <div className="flex mb-3">
                                {[...Array(5)].map((_, i) => (
                                  <svg
                                    key={i}
                                    className="w-4 h-4 text-yellow-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>

                              {/* Review Title */}
                              <h5 className="font-semibold text-gray-800 mb-2">
                                Great Product
                              </h5>

                              {/* Review Text */}
                              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                There are many variations of passages of Lorem
                                Ipsum available, but the majority have suffered
                                alteration in some form, by injected humour.
                              </p>

                              {/* Actions */}
                              <div className="flex items-center space-x-4">
                                <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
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
                                      d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                    />
                                  </svg>
                                  <span>Like</span>
                                </button>
                                <button className="text-sm text-red-500 hover:text-red-700 transition-colors">
                                  Reply
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Review 2 */}
                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                          <div className="flex items-start space-x-4">
                            {/* Avatar */}
                            <div className="w-12 h-12 bg-[#04465E] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              P.S
                            </div>

                            <div className="flex-1">
                              {/* User Info */}
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className="font-semibold text-gray-800">
                                  Pooja Singh
                                </h4>
                                <span className="text-sm text-gray-500">
                                  3 Days ago
                                </span>
                              </div>

                              {/* Star Rating */}
                              <div className="flex mb-3">
                                {[...Array(5)].map((_, i) => (
                                  <svg
                                    key={i}
                                    className="w-4 h-4 text-yellow-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>

                              {/* Review Title */}
                              <h5 className="font-semibold text-gray-800 mb-2">
                                The best product In Market
                              </h5>

                              {/* Review Text */}
                              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                Contrary to popular belief, Lorem Ipsum is not
                                simply random text. It has roots in a piece of
                                classical Latin literature from 45 BC, making it
                                over 2000 years old.
                              </p>

                              {/* Actions */}
                              <div className="flex items-center space-x-4">
                                <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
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
                                      d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                    />
                                  </svg>
                                  <span>Like</span>
                                </button>
                                <button className="text-sm text-red-500 hover:text-red-700 transition-colors">
                                  Reply
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* View All Reviews Link */}
                      <div className="text-center mt-8">
                        <button className="text-red-500 underline hover:text-red-700 transition-colors font-medium">
                          View All Reviews
                        </button>
                      </div>
                    </div>

                    {/* Write a Review Section */}
                    <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                      <h3 className="text-2xl font-bold text-gray-800 mb-6">
                        Write a Review
                      </h3>
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-700 mb-4">
                            What is it like to Product?
                          </h4>
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className="w-8 h-8 text-yellow-400"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Review Title
                          </label>
                          <input
                            type="text"
                            placeholder="Great Products"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Review Content
                          </label>
                          <textarea
                            rows={6}
                            placeholder="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                          />
                        </div>

                        <div className="text-center">
                          <button className="px-8 py-3 bg-[#04465E] text-white font-semibold rounded-lg hover:bg-[#033a4f] transition-colors duration-200">
                            Submit Review
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Full width and bottom */}
        <Footer />
      </div>
    </ErrorBoundary>
  );
}

// Add display name for debugging
ProductDetailPage.displayName = "ProductDetailPage";

// Export memoized component for better performance
export default memo(ProductDetailPage);
